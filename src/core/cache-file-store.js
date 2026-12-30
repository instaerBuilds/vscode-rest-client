var __importDefault =
  (this && this.__importDefault) ||
  function (e) {
    if (e && e.__esModule) {
      return e;
    } else {
      return {
        default: e
      };
    }
  };
Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.CacheFileStore = undefined;
const r = require('path');
const a = __importDefault(require('os'));
const s = require('./app-constants.js');
const o = require('../utils/file-util.js');
const c = require('./app-settings.js');
const u = require('../engine/script-package-manager.js');
class l {
  static async readCacheData() {
    let e = this.getCacheFilePath();
    return (await o.FileUtil.readJsonFile(e)) || {};
  }
  static async saveData(e) {
    let t = this.getCacheFilePath();
    await o.FileUtil.writeJsonFile(t, e, 0);
  }
  static async setCacheEntry(e, t) {
    let n = (await this.readCacheData()) || {};
    n[e] = t;
    await this.saveData(n);
  }
  static async clearCacheTempData() {
    await this.setCacheEntry(s.StorageKeys.TempDataKey, '');
  }
  static getCacheFilePath() {
    return (0, r.join)(this.getClientDir(), s.StorageKeys.CacheFileName);
  }
  static getCookiesFilePath() {
    return (0, r.join)(this.getClientDir(), s.StorageKeys.CookiesFileName);
  }
  static async saveExtPlugins(e) {
    await this.setCacheEntry(s.StorageKeys.ExtPluginsKey, e);
  }
  static async saveCliPlugins(e) {
    await this.setCacheEntry(s.StorageKeys.CliPluginsKey, e);
  }
  static getClientDir() {
    return (0, r.join)(a.default.homedir(), s.StorageKeys.ClientDirName);
  }
  static async loadCacheData() {
    await this.ensureClientDir();
    let e = await this.readCacheData();
    if (c.AppSettings.isVscodeExtension) {
      if (e.extPlugins) {
        u.ScriptPackageManager.installedPlugins = e.extPlugins;
      }
      return e;
    } else {
      if (e.cliPlugins) {
        u.ScriptPackageManager.installedPlugins = e.cliPlugins;
      }
      return e;
    }
  }
  static async ensureClientDir() {
    var e = this.getClientDir();
    await o.FileUtil.ensureDirectory(e);
  }
}
exports.CacheFileStore = l;
l.isWritingToDisk = false;
