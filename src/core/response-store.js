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
exports.ResponseStore = undefined;
const r = __importDefault(require('path'));
const a = require('../utils/common-util.js');
const s = require('../utils/file-util.js');
const o = require('../models/request-model.js');
const c = require('./activity-store.js');
const u = require('../utils/data-file-util.js');
const l = require('./collection-store.js');
class p {
  static async initStore(e) {
    this.storeFilePath = e;
    var t = await s.FileUtil.readJsonFile(e);
    if (t) {
      this.itemList = t;
    }
  }
  static getAll() {
    var e = this.itemList ?? [];
    return a.CommonUtil.deepClone(e);
  }
  static getById(e, t) {
    if (!this.itemList) {
      return;
    }
    let n;
    let i = t || undefined;
    n = this.itemList.find((t) => t._id === e && t.iteration === i);
    if (n) {
      return a.CommonUtil.deepClone(n);
    } else {
      return undefined;
    }
  }
  static async removeCollectionResponses(e) {
    this.itemList = this.itemList.filter((t) => t.colId !== e);
    await this.sortAndSave();
  }
  static async readResponseTextFile(e, t) {
    if (!e) {
      return '';
    }
    let n = t ? `_${t}` : '';
    var i = r.default.join(a.CommonUtil.responseFilesDir, `${e}${n}.txt`);
    if (s.FileUtil.pathExists(i)) {
      return await s.FileUtil.readTextFile(i);
    } else {
      return '';
    }
  }
  static async writeResponseTextFile(e, t, n) {
    t = t || '';
    let i = n ? `_${n}` : '';
    var o = r.default.join(a.CommonUtil.responseFilesDir, `${e}${i}.txt`);
    await s.FileUtil.writeTextFile(o, t);
  }
  static async addItem(e) {
    let t = a.CommonUtil.deepClone(e);
    await this.writeResponseTextFile(t._id, t.response?.responseText, t.iteration);
    if (t.response) {
      t.response.responseText = '';
    }
    var n = this.getById(t._id, e.iteration);
    if (n) {
      t.created = n.created;
      await this.refresh(t._id, t);
      await this.sortAndSave();
      return;
    }
    this.itemList.push(t);
    await this.sortAndSave();
  }
  static async refresh(e, t) {
    let n;
    let i = a.CommonUtil.deepClone(t);
    n = this.itemList.findIndex((n) => n._id === e && n.iteration === t.iteration);
    if (n > -1) {
      this.itemList[n] = i;
      await this.sortAndSave();
    }
  }
  static getLatestRequest() {
    let e = this.getMostRecentResponseData();
    if (e) {
      if (e.colId && e.colId != o.HISTORY_COL_ID) {
        return l.CollectionStore.getRequestById(e._id);
      } else {
        return c.ActivityStore.getById(e._id);
      }
    }
  }
  static getMostRecentResponseData() {
    let e = this.getAll();
    if (e.length !== 0) {
      e = e.sort(function (e, t) {
        return new Date(t.modified).getTime() - new Date(e.modified).getTime();
      });
      return e[0];
    }
  }
  static async clearResponseHistory() {
    this.itemList = [];
    await this.sortAndSave();
  }
  static async sortAndSave() {
    this.itemList = this.itemList.sort(function (e, t) {
      return new Date(e.created).getTime() - new Date(t.created).getTime();
    });
    u.DataFileUtil.markWritingToDisk();
    await s.FileUtil.writeJsonFile(this.storeFilePath, this.itemList);
  }
}
exports.ResponseStore = p;
p.itemList = [];
p.storeFilePath = '';
