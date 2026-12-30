Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.DataMigration = undefined;
const i = require('path');
const r = require('../utils/common-util.js');
const a = require('../utils/file-util.js');
const s = require('../core/collection-store.js');
const o = require('../core/environment-store.js');
const c = require('../core/logger.js');
const u = require('../core/app-constants.js');
exports.DataMigration = class {
  static async upgradeDb(e) {
    try {
      let t = (0, i.join)(e, u.MiscConstants.DbBackupDir);
      await a.FileUtil.ensureDirectory(t);
      let n = r.CommonUtil.getConfigFilePath(e);
      let c = r.CommonUtil.getConfigFilePath(t);
      let l = await this.readJsonArrayFile(n);
      let p = s.CollectionStore.getItemCount();
      if (p === 0) {
        let i = r.CommonUtil.getCollectionFilePath(e);
        let o = r.CommonUtil.getCollectionFilePath(t);
        let u = await this.readJsonArrayFile(i);
        for (const e of u) {
          let t = l.filter((t) => t.colId === e._id);
          e.requests = t;
        }
        await s.CollectionStore.addItems(u, true);
        await a.FileUtil.moveFile(i, o);
        await a.FileUtil.moveFile(n, c);
      }
      p = o.EnvironmentStore.getItemCount();
      if (p === 0) {
        let n = r.CommonUtil.getEnvironmentFilePath(e);
        let i = r.CommonUtil.getEnvironmentFilePath(t);
        let s = await this.readJsonArrayFile(n);
        await o.EnvironmentStore.addItems(s, true);
        await a.FileUtil.moveFile(n, i);
      }
    } catch (e) {
      c.Logger.logError(u.MiscConstants.MIGRATE_DB_ERROR + e.message);
    }
  }
  static async readJsonArrayFile(e) {
    let t = [];
    if (a.FileUtil.pathExists(e)) {
      t = (await a.FileUtil.readJsonFile(e)) || [];
      return t;
    } else {
      return t;
    }
  }
};
