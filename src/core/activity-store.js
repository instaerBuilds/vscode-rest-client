Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.ActivityStore = undefined;
const i = require('uuid');
const r = require('../utils/common-util.js');
const a = require('../models/request-model.js');
const s = require('../utils/data-file-util.js');
const o = require('../utils/file-util.js');
class c {
  static async initStore(e) {
    this.itemList = [];
    this.storeFilePath = e;
    var t = await o.FileUtil.readJsonFile(e);
    if (t) {
      this.itemList = t;
    }
  }
  static getAll() {
    var e = this.itemList;
    return r.CommonUtil.deepClone(e).sort(function (e, t) {
      return new Date(t.modified).getTime() - new Date(e.modified).getTime();
    });
  }
  static getItemCount() {
    return this.itemList.length ?? 0;
  }
  static getById(e) {
    let t = this.itemList.find((t) => t._id === e);
    if (t) {
      return r.CommonUtil.deepClone(t);
    }
  }
  static findByName(e) {
    let t = this.itemList.find((t) => t.name.toLowerCase() == e.toLowerCase());
    t ||= this.itemList.find((t) => t.name.toLowerCase().includes(e.toLowerCase()));
    if (t) {
      return r.CommonUtil.deepClone(t);
    }
  }
  static async clearActivity() {
    this.itemList = [];
    await this.sortAndSave();
  }
  static async duplicateRequest(e) {
    var t = this.getById(e);
    let n = r.CommonUtil.deepClone(t);
    n._id = (0, i.v4)();
    n.colId = a.HISTORY_COL_ID;
    n.sortNum = 0;
    n.name = `${n.name} Copy`;
    await this.addItem(n);
    return n;
  }
  static async updateRequest(e, t) {
    let n = r.CommonUtil.deepClone(t);
    let i = this.itemList.findIndex((t) => t._id === e);
    if (i > -1) {
      this.itemList[i] = n;
      await this.sortAndSave();
    }
  }
  static async deleteHistoryEntry(e) {
    this.itemList = this.itemList.filter((t) => t._id !== e);
    await this.sortAndSave();
  }
  static async renameRequest(e, t) {
    let n = this.itemList.find((t) => t._id === e);
    if (n) {
      n.name = t;
      await this.sortAndSave();
    }
  }
  static async saveHistoryEntry(e, t = true) {
    var n = r.CommonUtil.deepClone(e);
    let i = this.getAll();
    let a = i.find((e) => e._id === n._id);
    a ||= i.find((e) => e?.url === n.url && e?.method === n.method && e.name == n.name);
    if (t) {
      r.CommonUtil.normalizeDefaultHeaders(n);
    }
    if (a) {
      n._id = a._id;
      n.name = a.name;
      n.created = a.created;
      let e = this.isSameRequest(n, a);
      n.modified = e ? a.modified : new Date().toISOString();
      if (!e) {
        await this.updateRequest(a._id, n);
      }
      return n;
    }
    await this.addItem(n);
    return n;
  }
  static async trimHistory() {
    let e = r.CommonUtil.maxHistoryEntries;
    var t = this.getAll();
    if (t.length <= e) {
      return 0;
    }
    var n = t.slice(e - t.length);
    for (const e of n) {
      await this.deleteHistoryEntry(e._id);
    }
    return n.length;
  }
  static async deleteHistoryEntries(e) {
    e.forEach((e) => {
      this.itemList = this.itemList.filter((t) => t._id !== e._id);
    });
    await this.sortAndSave();
  }
  static async addItem(e) {
    let t = r.CommonUtil.deepClone(e);
    this.itemList.push(t);
    await this.sortAndSave();
  }
  static async addItems(e, t = false) {
    let n = r.CommonUtil.deepClone(e);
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
      let e = new a.RequestModel(n.url, n.method);
      e._id = n._id;
      e.colId = n.colId;
      e.containerId = n.containerId;
      e.name = n.name;
      e.url = n.url;
      e.method = n.method;
      e.sortNum = n.sortNum;
      e.created = n.created;
      e.modified = n.modified;
      e.headers = n.headers;
      r.CommonUtil.normalizeDefaultHeaders(e);
      e.params = n.params;
      e.body = n.body;
      e.auth = n.auth;
      e.tests = n.tests;
      e.docs = n.docs;
      e.preReq = n.preReq;
      t.push(e);
    }
    return t;
  }
  static isSameRequest(e, t) {
    return (
      e.url === t.url &&
      e.method === t.method &&
      JSON.stringify(e.headers || []) === JSON.stringify(t.headers || []) &&
      JSON.stringify(e.params || []) === JSON.stringify(t.params || []) &&
      JSON.stringify(e.body || {}) === JSON.stringify(t.body || {}) &&
      JSON.stringify(e.auth || {}) === JSON.stringify(t.auth || {}) &&
      JSON.stringify(e.tests || []) === JSON.stringify(t.tests || []) &&
      e.docs === t.docs &&
      JSON.stringify(e.preReq || {}) === JSON.stringify(t.preReq || {}) &&
      JSON.stringify(e.postReq || {}) === JSON.stringify(t.postReq || {})
    );
  }
  static async sortAndSave() {
    this.itemList = this.itemList.sort(function (e, t) {
      return new Date(e.created).getTime() - new Date(t.created).getTime();
    });
    s.DataFileUtil.markWritingToDisk();
    await o.FileUtil.writeJsonFile(this.storeFilePath, this.itemList);
  }
}
exports.ActivityStore = c;
c.itemList = [];
c.storeFilePath = '';
