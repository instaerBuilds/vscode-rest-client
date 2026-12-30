Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.LocalEnvironmentStore = undefined;
const i = require('../utils/common-util.js');
const r = require('../models/environment-model.js');
const a = require('../utils/data-file-util.js');
const s = require('../utils/file-util.js');
class o {
  static async initStore(e) {
    this.storeFilePath = e;
    var t = await s.FileUtil.readJsonFile(e);
    if (t) {
      this.itemList = t;
    }
  }
  static getItemCount() {
    return this.itemList.length ?? 0;
  }
  static getAll() {
    return i.CommonUtil.deepClone(this.itemList);
  }
  static getById(e) {
    let t = this.itemList.find((t) => t._id === e);
    if (t) {
      return i.CommonUtil.deepClone(t);
    }
  }
  static async createLocalEnvironment(e, t) {
    let n = new r.EnvironmentModel(e);
    n.sortNum = -1;
    n.global = true;
    n.local = true;
    n._id = t;
    await this.addItem(n);
    return n;
  }
  static async syncEnvironmentVariables(e, t, n, r) {
    var a = this.getById(e);
    a ||= await this.createLocalEnvironment(t, e);
    let s = false;
    if (JSON.stringify(n || []) !== JSON.stringify(a.data || [])) {
      s = true;
    }
    r &&= i.CommonUtil.getProjectRelativePath(r);
    if (a.envFile !== r) {
      s = true;
    }
    if (s) {
      a.modified = new Date().toISOString();
      a.data = n || [];
      a.envFile = r;
      await this.refresh(e, a);
    }
  }
  static async refresh(e, t) {
    let n = i.CommonUtil.deepClone(t);
    let r = this.itemList.findIndex((t) => t._id === e);
    if (r > -1) {
      this.itemList[r] = n;
      await this.sortAndSave();
    }
  }
  static async removeById(e) {
    this.itemList = this.itemList.filter((t) => t._id !== e);
    await this.sortAndSave();
  }
  static async addItem(e) {
    let t = i.CommonUtil.deepClone(e);
    this.itemList.push(t);
    await this.sortAndSave();
  }
  static async addItems(e, t = false) {
    let n = i.CommonUtil.deepClone(e);
    if (t) {
      let e = this.toModels(n);
      this.itemList.push(...e);
    } else {
      this.itemList.push(...n);
    }
    await this.sortAndSave();
  }
  static toModels(e) {
    let t = [];
    for (const n of e) {
      let e = new r.EnvironmentModel(n.name);
      e._id = n._id;
      e.name = n.name;
      e.default = n.default;
      e.global = n.global;
      e.local = n.local;
      e.sortNum = n.sortNum;
      e.created = n.created;
      e.modified = n.modified;
      e.data = n.data;
      e.envFile = n.envFile;
      t.push(e);
    }
    return t;
  }
  static async sortAndSave() {
    this.itemList = this.itemList.sort(function (e, t) {
      return new Date(e.created).getTime() - new Date(t.created).getTime();
    });
    a.DataFileUtil.markWritingToDisk();
    await s.FileUtil.writeJsonFile(this.storeFilePath, this.itemList);
  }
}
exports.LocalEnvironmentStore = o;
o.itemList = [];
o.storeFilePath = '';
