// This suite runs inside the real VS Code extension host, not a mocked API.
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const { setTimeout: delay } = require('node:timers/promises');
const vscode = require('vscode');

const extensionId = 'instaer.vscode-rest-client';
const commandPrefix = 'vscode-rest-client.';
const storage = process.env.VRC_TEST_STORAGE;

async function waitFor(description, probe, timeout = 30000) {
  const deadline = Date.now() + timeout;
  while (Date.now() < deadline) {
    const value = await probe();
    if (value) return value;
    await delay(200);
  }
  throw new Error('Timed out waiting for ' + description);
}

async function readJsonWhenReady(filename) {
  try {
    return JSON.parse(await fs.readFile(filename, 'utf8'));
  } catch (error) {
    // The extension persists JSON asynchronously; allow for incomplete writes.
    if (error.code === 'ENOENT' || error instanceof SyntaxError) return undefined;
    throw error;
  }
}

function hasWebviewTab(viewType) {
  return vscode.window.tabGroups.all.some(group =>
    group.tabs.some(tab => tab.input instanceof vscode.TabInputWebview &&
      (tab.input.viewType === viewType || tab.input.viewType === 'mainThreadWebview-' + viewType)));
}

async function run() {
  assert.ok(storage, 'Missing isolated fixture storage path');
  const fixtures = JSON.parse(process.env.VRC_TEST_FIXTURES);
  const extension = vscode.extensions.getExtension(extensionId);
  assert.ok(extension, 'Development extension must be discovered by VS Code');
  await extension.activate();
  assert.equal(extension.isActive, true);
  console.log('PASS: extension activates in VS Code ' + vscode.version);

  const commands = await vscode.commands.getCommands(true);
  for (const command of ['new-request', 'run-last-request', 'import-curl', 'reload-sidebar', 'sidebar-loaded', 'close-request-view']) {
    assert.ok(commands.includes(commandPrefix + command), 'Missing registered command: ' + command);
  }
  console.log('PASS: extension commands are registered');

  // Opening the actual sidebar runs the extension's storage initialization.
  await vscode.commands.executeCommand('workbench.view.extension.vscode-rest-client');
  await waitFor('sidebar initialization and first-run release notes', async () =>
    vscode.window.tabGroups.all.some(group => group.tabs.some(tab => tab.label === 'Release Notes')));

  for (const fixture of fixtures) {
    // The real request webview loads the stored request and clicks Send via its
    // existing autoRun behavior. No production test hook or HTTP mock is used.
    await vscode.commands.executeCommand(commandPrefix + 'new-request', {
      reqId: fixture.id,
      colId: 'history',
      newTab: true,
      autoRun: true,
    });
    try {
      await waitFor('request webview', () => hasWebviewTab('vrc.request-view'));
      console.log('Request panel tabs:', vscode.window.tabGroups.all.flatMap(group => group.tabs.map(tab => tab.label)));
      const result = await waitFor('persisted response: ' + fixture.id, async () => {
        const records = await readJsonWhenReady(path.join(storage, 'restClientResponses.json'));
        return records?.find(record => record._id === fixture.id);
      });
      assert.equal(result.response.errorMessage || '', '', fixture.id);
      assert.equal(result.response.status, fixture.status, fixture.id);
      assert.equal(result.response.type, 'json', fixture.id);
      assert.ok(result.response.headers.some(header =>
        header.name.toLowerCase() === 'x-integration-response' && header.value === 'ok'));
      const body = await waitFor('response body: ' + fixture.id, () =>
        readJsonWhenReady(path.join(storage, 'res-files', fixture.id + '.txt')));
      assert.deepEqual(body, {
        method: fixture.method,
        path: new URL(fixture.url).pathname + new URL(fixture.url).search,
        header: fixture.id,
        body: fixture.body || null,
      });
      console.log('PASS: ' + fixture.method + ' ' + fixture.id + ' returned HTTP ' + fixture.status + ' with correct headers/body');
    } catch (error) {
      console.error('Fixture profile storage:', await fs.readdir(storage));
      console.error('Activity:', await readJsonWhenReady(path.join(storage, 'restClientActivity.json')));
      console.error('Responses:', await readJsonWhenReady(path.join(storage, 'restClientResponses.json')));
      throw error;
    } finally {
      await vscode.commands.executeCommand(commandPrefix + 'close-request-view', fixture.id);
    }
  }
}

module.exports = { run };
