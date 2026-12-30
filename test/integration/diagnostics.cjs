// Collect Chromium webview errors from the isolated VS Code test instance.
const { setTimeout: delay } = require('node:timers/promises');

function captureWebviews(port) {
  let stopped = false;
  let socket;
  let interval;
  let seq = 0;
  const sessions = new Map();
  const pending = new Map();
  const states = new Map();

  function send(method, params = {}, sessionId) {
    if (socket?.readyState !== WebSocket.OPEN) return;
    const id = ++seq;
    socket.send(JSON.stringify({ id, method, params, ...(sessionId ? { sessionId } : {}) }));
    return id;
  }

  function onMessage(event) {
    const data = JSON.parse(event.data);
    if (data.method === 'Target.attachedToTarget') {
      const { sessionId, targetInfo } = data.params;
      if (['page', 'iframe', 'webview'].includes(targetInfo.type)) {
        sessions.set(sessionId, targetInfo);
        send('Runtime.enable', {}, sessionId);
        send('Log.enable', {}, sessionId);
        send('Target.setAutoAttach', { autoAttach: true, waitForDebuggerOnStart: false, flatten: true }, sessionId);
      }
    } else if (data.method === 'Target.detachedFromTarget') {
      sessions.delete(data.params.sessionId);
    } else if (data.method === 'Runtime.exceptionThrown') {
      const detail = data.params.exceptionDetails;
      console.log('[Webview exception]', detail.exception?.description || detail.text, detail.url || '');
    } else if (data.method === 'Log.entryAdded' && data.params.entry.level === 'error') {
      console.log('[Browser error]', data.params.entry.text);
    } else if (data.id && pending.has(data.id)) {
      const sessionId = pending.get(data.id);
      pending.delete(data.id);
      const value = data.result?.result?.value;
      if (value && states.get(sessionId) !== value) {
        states.set(sessionId, value);
        console.log('[Request webview state]', value);
      }
    }
  }

  async function connect() {
    while (!stopped) {
      try {
        const response = await fetch('http://127.0.0.1:' + port + '/json/version');
        const { webSocketDebuggerUrl } = await response.json();
        socket = new WebSocket(webSocketDebuggerUrl);
        socket.addEventListener('message', onMessage);
        socket.addEventListener('error', () => {});
        socket.addEventListener('open', () => {
          send('Target.setAutoAttach', { autoAttach: true, waitForDebuggerOnStart: false, flatten: true });
          interval = setInterval(() => {
            if (pending.size > 100) pending.clear();
            for (const sessionId of sessions.keys()) {
              const id = send('Runtime.evaluate', {
                expression: `(() => {
                  const button = document.querySelector('#btn-request');
                  return button && JSON.stringify({
                    title: document.title,
                    url: document.querySelector('#req-url')?.innerText,
                    autoRun: button.dataset.autorun,
                    id: button.dataset.reqid,
                    disabled: button.disabled,
                    status: document.querySelector('#res-header')?.innerText
                  });
                })()`,
                returnByValue: true,
              }, sessionId);
              if (id) pending.set(id, sessionId);
            }
          }, 1000);
          interval.unref();
        });
        return;
      } catch {
        await delay(250);
      }
    }
  }

  connect().catch(error => console.log('Could not capture webview diagnostics:', error.message));
  return () => {
    stopped = true;
    clearInterval(interval);
    socket?.close();
  };
}

module.exports = { captureWebviews };
