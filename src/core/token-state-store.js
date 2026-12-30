Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.TokenStateStore = undefined;
const i = require('path');
const r = require('./app-constants.js');
const a = require('../utils/file-util.js');
const s = require('./cache-file-store.js');
class o {
  static async readTokenEntries() {
    let e = this.getTokenStateFilePath();
    return (await a.FileUtil.readJsonFile(e)) || [];
  }
  static async getWorkspaceTokenState() {
    let e = (await this.readTokenEntries()).find((e) => e.workspacePath.toLowerCase() == this.currentWorkspacePath.toLowerCase());
    if (e) {
      return e.tokenState;
    } else {
      return [];
    }
  }
  static async saveStoredState(e) {
    var t = await this.readTokenEntries();
    let n = t.find((e) => e.workspacePath.toLowerCase() == this.currentWorkspacePath.toLowerCase());
    if (n) {
      n.tokenState = e;
    } else {
      let n = {
        workspacePath: this.currentWorkspacePath,
        tokenState: e
      };
      t.push(n);
    }
    let i = this.getTokenStateFilePath();
    await a.FileUtil.writeJsonFile(i, t, 0);
  }
  static getTokenStateFilePath() {
    return (0, i.join)(s.CacheFileStore.getClientDir(), r.StorageKeys.TokensFileName);
  }
}
exports.TokenStateStore = o;
o.currentWorkspacePath = '/';
o.isWritingToDisk = false;
