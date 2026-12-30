const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const http = require('node:http');
const os = require('node:os');
const path = require('node:path');
const { once } = require('node:events');
const net = require('node:net');
const { captureWebviews } = require('./diagnostics.cjs');
const { runTests } = require('@vscode/test-electron');
const { RequestModel } = require('../../src/models/request-model');

const extensionDevelopmentPath = path.resolve(__dirname, '../..');

async function main() {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'vrc-integration-'));
  const home = path.join(root, 'home');
  const profile = path.join(root, 'profile');
  const workspace = path.join(root, 'workspace');
  const storage = path.join(profile, 'User', 'globalStorage', 'instaer.vscode-rest-client');

  // A deterministic fixture server: no network services, API keys or user data.
  const seen = [];
  const server = http.createServer(async (req, res) => {
    try {
      const chunks = [];
      for await (const chunk of req) chunks.push(chunk);
      const raw = Buffer.concat(chunks).toString('utf8');
      const request = {
        method: req.method,
        path: req.url,
        header: req.headers['x-integration-test'],
        body: raw ? JSON.parse(raw) : null,
      };
      seen.push(request);
      console.log('Fixture server received', request.method, request.path, request.header);
      res.writeHead(req.url === '/missing' ? 404 : req.method === 'POST' ? 201 : 200, {
        'content-type': 'application/json',
        'x-integration-response': 'ok',
      });
      res.end(JSON.stringify(request));
    } catch (error) {
      res.writeHead(400, { 'content-type': 'application/json' });
      res.end(JSON.stringify({ error: error.message }));
    }
  });

  let stopDiagnostics;
  try {
    await Promise.all([home, workspace, storage].map(dir => fs.mkdir(dir, { recursive: true })));
    server.listen(0, '127.0.0.1');
    await once(server, 'listening');
    const base = 'http://127.0.0.1:' + server.address().port;
    const fixtures = [
      { id: 'integration-get', url: base + '/get?test=1', method: 'GET', status: 200 },
      { id: 'integration-post', url: base + '/post', method: 'POST', status: 201, body: { hello: 'world', count: 42 } },
      { id: 'integration-missing', url: base + '/missing', method: 'GET', status: 404 },
    ];
    // Seed only this isolated VS Code profile's activity store, like imported requests.
    const requests = fixtures.map(fixture => {
      const model = new RequestModel(fixture.url, fixture.method);
      model._id = fixture.id;
      model.headers = [{ name: 'X-Integration-Test', value: fixture.id }];
      if (fixture.body) {
        model.headers.push({ name: 'Content-Type', value: 'application/json' });
        model.body = { type: 'json', raw: JSON.stringify(fixture.body) };
      }
      return model;
    });
    await fs.writeFile(path.join(storage, 'restClientActivity.json'), JSON.stringify(requests));
    await fs.writeFile(path.join(profile, 'User', 'settings.json'), JSON.stringify({
      'workbench.startupEditor': 'none',
      'telemetry.telemetryLevel': 'off',
      'vscode-rest-client.requestTimeout': 10000,
      'vscode-rest-client.httpLibrary': 'got',
      'vscode-rest-client.saveToWorkspace': false,
      'vscode-rest-client.previewFeatures': false,
      'http.proxy': '',
    }));

    const probe = net.createServer();
    probe.listen(0, '127.0.0.1');
    await once(probe, 'listening');
    const debugPort = probe.address().port;
    await new Promise(resolve => probe.close(resolve));
    stopDiagnostics = captureWebviews(debugPort);

    await runTests({
      version: process.env.VSCODE_TEST_VERSION || '1.96.4',
      extensionDevelopmentPath,
      extensionTestsPath: path.join(__dirname, 'suite.cjs'),
      launchArgs: [
        workspace,
        '--disable-extensions',
        '--disable-gpu',
        '--enable-logging=stderr',
        '--remote-debugging-address=127.0.0.1',
        '--remote-debugging-port=' + debugPort,
        '--user-data-dir=' + profile,
        '--extensions-dir=' + path.join(root, 'extensions'),
      ],
      extensionTestsEnv: {
        HOME: home,
        USERPROFILE: home,
        XDG_CONFIG_HOME: path.join(home, '.config'),
        XDG_CACHE_HOME: path.join(home, '.cache'),
        XDG_DATA_HOME: path.join(home, '.local', 'share'),
        VRC_TEST_STORAGE: storage,
        VRC_TEST_FIXTURES: JSON.stringify(fixtures),
        NO_PROXY: '127.0.0.1,localhost',
        no_proxy: '127.0.0.1,localhost',
      },
    });
    for (const fixture of fixtures) {
      assert.ok(seen.some(req => req.header === fixture.id && req.method === fixture.method),
        'Fixture server did not receive ' + fixture.id);
    }
    console.log('All fixture HTTP requests reached the local server.');
  } finally {
    stopDiagnostics?.();
    console.log('Fixture requests seen:', JSON.stringify(seen));
    if (server.listening) {
      server.closeAllConnections();
      await new Promise(resolve => server.close(resolve));
    }
    await fs.rm(root, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
  }
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
