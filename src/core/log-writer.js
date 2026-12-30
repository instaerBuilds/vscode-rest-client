Object.defineProperty(exports, '__esModule', {
  value: true
});
const i = require('../panels/webview-common.js');
class r {
  static showLogs() {
    this.logTarget.show();
  }
  logLine(e) {
    r.logTarget.appendLine(e);
  }
  logScriptMessage(e, ...t) {
    this.logLabeledMessage(e, ...t);
  }
  logLabeledMessage(e, ...t) {
    let n = t ? t.map((e) => (typeof e != 'string' ? this.Stringify(e) : e)).join(' ') : '';
    r.logTarget.appendLine(`${e} ${n}`);
  }
  logJson(e) {
    let t = this.Stringify(e);
    r.logTarget.appendLine(t);
  }
  logError(e, ...t) {
    let n = t ? t.map((e) => (typeof e != 'string' ? this.Stringify(e) : e)).join(' ') : '';
    r.logTarget.appendLine(`${e} ${n}`);
  }
  logException(e) {
    if (e.stack) {
      r.logTarget.appendLine(e.stack);
    } else {
      r.logTarget.appendLine(e.message);
    }
  }
  Stringify(e) {
    return JSON.stringify(e, null, 2);
  }
}
exports.default = r;
r.logTarget = i.vscodeWindow.createOutputChannel('VSCode REST Client', 'log');
