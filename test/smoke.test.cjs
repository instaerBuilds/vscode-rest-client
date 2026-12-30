const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

test('extension manifest and lockfile versions agree', () => {
  const manifest = require('../package.json');
  const lock = require('../package-lock.json');
  assert.equal(manifest.version, lock.version);
  assert.equal(manifest.version, lock.packages[''].version);
  assert.equal(manifest.main, './dist/extension.js');
});

test('request model normalizes HTTP methods and initializes headers', () => {
  const { RequestModel } = require('../src/models/request-model');
  const request = new RequestModel('https://example.com/api', 'post');
  assert.equal(request.method, 'POST');
  assert.equal(request.url, 'https://example.com/api');
  assert.deepEqual(request.headers, []);
  assert.equal(new RequestModel('https://example.com').method, 'GET');
});

test('cURL import preserves URL, method, header and JSON body', () => {
  const { CurlParser } = require('../src/io/curl-parser');
  const request = CurlParser.importCurl('curl -X POST https://example.com/api -H "Content-Type: application/json" -d \'{"ok":true}\'');
  assert.equal(request.url, 'https://example.com/api');
  assert.equal(request.method, 'POST');
  assert.deepEqual(request.headers, [{ name: 'Content-Type', value: 'application/json' }]);
  assert.deepEqual(JSON.parse(request.body.raw), { ok: true });
});

test('response formatter preserves large JSON integers and formats sizes', () => {
  const { FormatUtil } = require('../src/utils/format-util');
  assert.match(FormatUtil.formatResponseText('{"id":9007199254740993}', 'json'), /9007199254740993/);
  assert.equal(FormatUtil.formatBytes(1024), '1 KB');
  assert.equal(FormatUtil.formatResponseTime(1500), '1.50 s');
});

test('all generated extension and webview bundles parse', () => {
  const { bundles } = require('../webview/build.cjs');
  const root = path.join(__dirname, '..', 'dist');
  for (const file of ['extension.js', ...Object.values(bundles).map(bundle => bundle.out)]) {
    const filename = path.join(root, file);
    new vm.Script(fs.readFileSync(filename, 'utf8'), { filename });
  }
  assert.ok(fs.statSync(path.join(root, 'main.css')).size > 0);
  assert.ok(fs.statSync(path.join(root, 'modes', 'ace.js')).size > 0);
});

test('built extension exports activation function with VS Code API stub', () => {
  const Module = require('node:module');
  const original = Module._load;
  const vscode = {
    commands: { executeCommand() {} },
    window: { createOutputChannel() { return { appendLine() {}, dispose() {} }; } }
  };
  Module._load = function (id, ...args) {
    return id === 'vscode' ? vscode : original.call(this, id, ...args);
  };
  try {
    assert.equal(typeof require('../dist/extension.js').activate, 'function');
  } finally {
    Module._load = original;
  }
});

test('cookie store initializes and persists a cookie using the public file-store API', async () => {
  const os = require('node:os');
  const { CacheFileStore } = require('../src/core/cache-file-store');
  const { CookieStore } = require('../src/core/cookie-store');
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'vrc-cookie-test-'));
  const original = CacheFileStore.getCookiesFilePath;
  try {
    CacheFileStore.getCookiesFilePath = () => path.join(directory, 'cookies.json');
    CookieStore.initialize();
    await CookieStore.SetCookieHeader('https://example.com', 'session', 'fixture');
    await CookieStore.reloadSidebar();
    const cookies = await CookieStore.getCookieJar().getCookies('https://example.com');
    assert.ok(cookies.some(cookie => cookie.key === 'session' && cookie.value === 'fixture'));
  } finally {
    CacheFileStore.getCookiesFilePath = original;
    fs.rmSync(directory, { recursive: true, force: true });
  }
});
