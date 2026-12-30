var __createBinding =
  (this && this.__createBinding) ||
  (Object.create
    ? function (e, t, n, i = n) {
        var r = Object.getOwnPropertyDescriptor(t, n);
        if (!r || !!('get' in r ? !t.__esModule : r.writable || r.configurable)) {
          r = {
            enumerable: true,
            get: function () {
              return t[n];
            }
          };
        }
        Object.defineProperty(e, i, r);
      }
    : function (e, t, n, i = n) {
        e[i] = t[n];
      });
var __setModuleDefault =
  (this && this.__setModuleDefault) ||
  (Object.create
    ? function (e, t) {
        Object.defineProperty(e, 'default', {
          enumerable: true,
          value: t
        });
      }
    : function (e, t) {
        e.default = t;
      });
var __importStar =
  (this && this.__importStar) ||
  function (e) {
    if (e && e.__esModule) {
      return e;
    }
    var t = {};
    if (e != null) {
      for (var n in e) {
        if (n !== 'default' && Object.prototype.hasOwnProperty.call(e, n)) {
          __createBinding(t, e, n);
        }
      }
    }
    __setModuleDefault(t, e);
    return t;
  };
Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.CollectionStore = undefined;
const s = require('./oauth-token-store.js');
const o = require('../utils/common-util.js');
const c = require('../models/collection-model.js');
const u = require('../models/request-model.js');
const l = require('../utils/data-file-util.js');
const p = require('./environment-store.js');
const d = require('../utils/file-util.js');
const h = __importStar(require('path'));
const f = require('./app-constants.js');
const m = require('uuid');
const v = require('./activity-store.js');
const b = 'oauth2';
class y {
  static setDirectoryPath(e) {
    this.collectionsDir = (0, h.join)(e, f.MiscConstants.CollectionsDir);
  }
  static async initStore(e) {
    this.itemList = [];
    this.collectionsDir = (0, h.join)(e, f.MiscConstants.CollectionsDir);
    let t = [];
    if (d.FileUtil.fileExists(this.collectionsDir)) {
      t = await d.FileUtil.readDirectory(this.collectionsDir);
    }
    for (const e of t) {
      if (e.startsWith(f.MiscConstants.ColFilePrefix)) {
        let t = (0, h.join)(this.collectionsDir, e);
        var n = await d.FileUtil.readJsonFile(t);
        if (n) {
          this.itemList.push({
            collectionData: n,
            storeFilePath: t
          });
        }
      }
    }
  }
  static getAll() {
    var e = this.itemList.map((e) => e.collectionData).filter((e) => e._id != u.HISTORY_COL_ID);
    return o.CommonUtil.deepClone(e).sort((e, t) => e.sortNum - t.sortNum);
  }
  static getAllRequests() {
    return this.getAll()
      .map((e) => e.requests)
      .flat()
      .sort((e, t) => e.sortNum - t.sortNum);
  }
  static getCollectionCount() {
    return this.itemList.length;
  }
  static getCollectionsByEnvId(e) {
    let t = this.itemList.filter((t) => t.collectionData.settings?.envId === e);
    if (t.length > 0) {
      let e = t.map((e) => e.collectionData);
      return o.CommonUtil.deepClone(e);
    }
    return [];
  }
  static getMaxSortNum() {
    var e = this.getAll();
    let t = 0;
    if (e && e.length > 0) {
      t = e[e.length - 1].sortNum || 0;
    }
    return t;
  }
  static getItemCount() {
    return this.itemList.length ?? 0;
  }
  static getById(e) {
    if (e === u.HISTORY_COL_ID) {
      let e = new c.CollectionModel(u.HISTORY_COL_ID);
      e._id = u.HISTORY_COL_ID;
      return e;
    }
    let t = this.itemList.find((t) => t.collectionData._id === e);
    if (!t) {
      return {};
    }
    var n = o.CommonUtil.deepClone(t.collectionData);
    n.folders = n.folders.sort((e, t) => e.sortNum - t.sortNum);
    n.requests = n.requests.sort((e, t) => e.sortNum - t.sortNum);
    return n;
  }
  static findByName(e) {
    let t = this.itemList.find((t) => t.collectionData.colName.toLowerCase() === e.toLowerCase());
    if (t && t.collectionData.folders.length > 0) {
      t.collectionData.folders = t.collectionData.folders.sort((e, t) => e.sortNum - t.sortNum);
    }
    if (t) {
      return o.CommonUtil.deepClone(t.collectionData);
    }
  }
  static getCollectionByFolderId(e) {
    let t = this.itemList.find((t) => t.collectionData.folders.some((t) => t._id === e));
    if (t && t.collectionData.folders.length > 0) {
      t.collectionData.folders = t.collectionData.folders.sort((e, t) => e.sortNum - t.sortNum);
    }
    if (t) {
      return o.CommonUtil.deepClone(t.collectionData);
    } else {
      return {};
    }
  }
  static getCollectionByFolderName(e) {
    let t = this.itemList.find((t) => t.collectionData.folders.some((t) => t.name.toLowerCase() === e.toLowerCase()));
    if (t && t.collectionData.folders.length > 0) {
      t.collectionData.folders = t.collectionData.folders.sort((e, t) => e.sortNum - t.sortNum);
    }
    if (t) {
      return o.CommonUtil.deepClone(t.collectionData);
    } else {
      return {};
    }
  }
  static async createCollection(e, t) {
    let n = new c.CollectionModel(e);
    n.sortNum = t;
    await this.addItem(n);
    return n;
  }
  static async ensureDirectory(e, t, n, i) {
    var r = this.getById(n);
    r.folders ||= [];
    var a = new c.FolderModel(e, t);
    a.sortNum = i;
    r.folders.push(a);
    await this.updateCollection(n, r);
    return a;
  }
  static async addFolderToCollection(e, t) {
    var n = this.getById(t);
    n.folders ||= [];
    n.folders.push(e);
    await this.updateCollection(t, n);
  }
  static async replaceFolderInCollection(e, t) {
    var n = this.getById(t);
    n.folders ||= [];
    n.folders = n.folders.filter((t) => t._id != e._id);
    n.folders.push(e);
    await this.updateCollection(t, n);
  }
  static async removeFolderFromCollection(e, t) {
    var n = this.getById(t);
    n.folders ||= [];
    n.folders = n.folders.filter((t) => t._id != e._id);
    await this.updateCollection(t, n);
  }
  static async renameFolderOrCollection(e, t, n) {
    if (t) {
      var i = this.getById(e);
      if (i.folders) {
        i.folders.forEach((e) => {
          if (e._id == t) {
            e.name = n;
          }
        });
        await this.updateCollection(e, i);
      }
    } else {
      await this.renameCollection(e, n);
    }
  }
  static async renameCollection(e, t) {
    let n = this.itemList.find((t) => t.collectionData._id === e);
    if (!n) {
      return;
    }
    let i = n.storeFilePath;
    n.collectionData.colName = t;
    let r = this.buildFileName(t);
    let a = (0, h.join)(this.collectionsDir, r);
    await this.saveToFile(e);
    await l.DataFileUtil.renameFile(i, a);
    n.storeFilePath = a;
  }
  static async updateCollection(e, t) {
    let n = o.CommonUtil.deepClone(t);
    let i = this.itemList.findIndex((t) => t.collectionData._id === e);
    if (i > -1) {
      this.itemList[i].collectionData = n;
      await this.saveToFile(e);
    }
  }
  static getNestedFolders(e, t) {
    let n = [];
    e.folders = e.folders || [];
    var i = e.folders.filter((e) => e._id == t);
    var r = e.folders.filter((e) => e.containerId == t);
    n.push(...i);
    r.forEach((t) => {
      let i = this.getNestedFolders(e, t._id);
      n.push(...i);
    });
    return n;
  }
  static async deleteFolderOrCollection(e, t) {
    if (t) {
      var n = this.getById(e);
      if (n.folders) {
        var i = n.requests;
        this.getNestedItems(n, t, i).forEach((e) => {
          n.requests = n.requests.filter((t) => t._id !== e._id);
        });
        var r = this.getNestedFolders(n, t);
        n.folders = n.folders.filter((e) => !r.includes(e));
        await this.updateCollection(e, n);
      }
    } else {
      await this.deleteCollection(e);
    }
  }
  static async deleteCollection(e) {
    var t = this.itemList.find((t) => t.collectionData._id == e);
    if (t) {
      await l.DataFileUtil.removeIfExists(t.storeFilePath);
      this.itemList = this.itemList.filter((t) => t.collectionData._id !== e);
    }
  }
  static async setCollectionSortNum(e, t) {
    var n = this.getById(e);
    n.sortNum = t || 0;
    await this.updateCollection(e, n);
  }
  static async addRequestToCollection(e, t) {
    try {
      let r = o.CommonUtil.sortNumStep;
      var n = this.getById(t);
      let a = n.requests;
      if (a && a.length > 0) {
        r += a[a.length - 1].sortNum;
      }
      var i = o.CommonUtil.deepClone(e);
      i._id = (0, m.v4)();
      i.sortNum = r;
      n.requests.push(i);
      this.updateCollection(t, n);
      return i;
    } catch (e) {
      return;
    }
  }
  static async addToCollection(e, t, n, i) {
    try {
      let c = o.CommonUtil.sortNumStep;
      var r = this.getById(n);
      let u = r.requests;
      if (u && u.length > 0) {
        c += u[u.length - 1].sortNum;
      }
      let l = n;
      var a = v.ActivityStore.getById(e);
      if (!a) {
        return;
      }
      var s = o.CommonUtil.deepClone(a);
      s._id = (0, m.v4)();
      s.created = new Date().toISOString();
      s.modified = new Date().toISOString();
      s.name = t;
      s.colId = l;
      s.containerId = i || '';
      s.sortNum = c;
      r.requests.push(s);
      this.updateCollection(n, r);
      return s;
    } catch (e) {
      return;
    }
  }
  static async saveRequest(e) {
    var t = o.CommonUtil.deepClone(e);
    var n = this.findRequestInCollection(e._id, e.colId);
    if (!n) {
      return t;
    }
    o.CommonUtil.normalizeDefaultHeaders(t);
    let i = v.ActivityStore.isSameRequest(t, n);
    t.modified = i ? n.modified : new Date().toISOString();
    t.name = n.name;
    t.created = n.created;
    t.containerId = n.containerId;
    t.sortNum = n.sortNum;
    if (!i) {
      await this.updateRequest(n._id, t);
    }
    return t;
  }
  static findRequestInCollection(e, t) {
    var n = this.getById(t);
    if (!n) {
      return;
    }
    let i = n.requests.find((t) => t._id == e);
    if (i) {
      return o.CommonUtil.deepClone(i);
    } else {
      return undefined;
    }
  }
  static async updateRequest(e, t) {
    var n = this.getById(t.colId);
    let i = o.CommonUtil.deepClone(t);
    let r = n.requests.findIndex((t) => t._id === e);
    if (r > -1) {
      n.requests[r] = i;
      await this.updateCollection(t.colId, n);
    }
  }
  static async assignMissingSortNums(e, t = 0) {
    var n = this.getCollectionRequests(e._id);
    var i = o.CommonUtil.sortNumStep;
    if (n && n.length > 0 && (n[0].sortNum == null || n[0].sortNum == 0)) {
      n = n.sort(function (e, t) {
        return new Date(e.created).getTime() - new Date(t.created).getTime();
      });
      for (const e of n) {
        e.sortNum = i;
        i += o.CommonUtil.sortNumStep;
      }
      await this.updateRequests(n, e._id);
    }
    if (e.folders && e.folders.length > 0) {
      i = o.CommonUtil.sortNumStep;
      if (e.folders[0].sortNum == null || e.folders[0].sortNum == 0) {
        e.folders = e.folders.sort(function (e, t) {
          return new Date(e.created).getTime() - new Date(t.created).getTime();
        });
        for (const t of e.folders) {
          t.sortNum = i;
          i += o.CommonUtil.sortNumStep;
        }
        await this.updateCollection(e._id, e);
      }
    }
    if (t != 0 && (e.sortNum == null || e.sortNum == 0)) {
      e.sortNum = t;
      await this.updateCollection(e._id, e);
    }
  }
  static async normalizeCollectionSortNums(e) {
    let t = this.getById(e);
    await this.assignMissingSortNums(t);
  }
  static getSettings(e, t) {
    var n = this.getById(e);
    if (!n) {
      return;
    }
    if (!t) {
      return n.settings;
    }
    if (!n.folders) {
      return;
    }
    let i = n.folders.find((e) => e._id == t);
    return i?.settings;
  }
  static getCollectionEnvId(e) {
    let t;
    if (!e || e === u.HISTORY_COL_ID) {
      return t;
    }
    var n = this.getById(e);
    if (n && n.settings) {
      t = n.settings.envId;
    }
    return t;
  }
  static async setRunOptions(e, t, n) {
    var i = this.getById(e);
    if (!t) {
      i.settings = i.settings || {};
      if (n) {
        i.settings.runOptions = n;
      } else {
        delete i.settings.runOptions;
      }
      if (o.CommonUtil.isEmptyOrAllFalsy(i.settings)) {
        i.settings = undefined;
      }
      await this.updateCollection(e, i);
      return;
    }
    if (!i.folders) {
      return;
    }
    let r = i.folders.find((e) => e._id == t);
    if (r) {
      r.settings = r.settings || {};
      r.settings.runOptions = n;
      if (n) {
        r.settings.runOptions = n;
      } else {
        delete r.settings.runOptions;
      }
      if (o.CommonUtil.isEmptyOrAllFalsy(r.settings)) {
        r.settings = undefined;
      }
    }
    await this.updateCollection(e, i);
  }
  static async updateSettings(e, t, n) {
    var i = this.getById(e);
    if (!t) {
      i.settings = n;
      await this.updateCollection(e, i);
      return;
    }
    if (!i.folders) {
      return;
    }
    let r = i.folders.find((e) => e._id == t);
    if (r) {
      r.settings = n;
    }
    await this.updateCollection(e, i);
  }
  static async applyBaseUrl(e, t, n, i) {
    if (!t || t._id === u.HISTORY_COL_ID) {
      return e;
    }
    let r = t.settings?.options?.baseUrl;
    if (r) {
      let t = r;
      if (r.includes('{{')) {
        t = await p.EnvironmentStore.replaceVariablesInRequest(r, n, i);
      }
      let a = e.toLowerCase();
      if (!a.startsWith('https://') && !a.startsWith('http://')) {
        e = t + e;
      }
    }
    return e;
  }
  static inheritRunRequests(e, t, n, i) {
    let r = t?.settings?.preReq?.runRequests || [];
    let a = [];
    r.forEach((e) => {
      a.push(e);
    });
    e.preReq?.runRequests?.unshift(...a);
    let s = t?.containerId;
    if (!s) {
      r = i?.preReq?.runRequests || [];
      a = [];
      r.forEach((e) => {
        a.push(e);
      });
      e.preReq?.runRequests?.unshift(...a);
      return;
    }
    let o = n.find((e) => e._id === s);
    if (o) {
      this.inheritRunRequests(e, o, n, i);
    }
  }
  static async applyInheritedRunRequests(e, t) {
    let n = o.CommonUtil.deepClone(e);
    if (!n.colId || n.colId === u.HISTORY_COL_ID) {
      return n;
    }
    let i = this.getRequestById(n._id);
    let r = t.folders || [];
    let a = r.find((e) => e._id == i.containerId);
    n.preReq = n.preReq || {
      runRequests: []
    };
    n.preReq.runRequests = n.preReq.runRequests || [];
    this.inheritRunRequests(n, a, r, t.settings);
    return n;
  }
  static async resolveRequest(e, t) {
    let n = o.CommonUtil.deepClone(e);
    if (!n.colId || n.colId === u.HISTORY_COL_ID) {
      if (n.auth?.type == b && n.auth.oauth2) {
        let e = o.CommonUtil.getRequestDomId(n._id);
        n.auth.oauth2.authId = e;
        let t = s.OAuthTokenStore.getById(e);
        n.auth.oauth2.accessToken = t?.access_token;
      }
      return n;
    }
    let i = this.getRequestById(n._id);
    let r = t.folders || [];
    let a = r.find((e) => e._id == i.containerId);
    n.headers = n.headers || [];
    this.inheritHeaders(n, a, r, t.settings);
    n.tests = n.tests || [];
    this.inheritTests(n, a, r, t.settings);
    this.inheritAuth(n, a, r, t.settings);
    n.preReq = n.preReq || {
      runFilters: []
    };
    n.preReq.runFilters = n.preReq.runFilters || [];
    n.preReq.inlineScripts = n.preReq.inlineScripts || [];
    this.inheritPreRequestScripts(n, a, r, t.settings);
    if (!n.preReq?.options?.clearCookies) {
      n.preReq = n.preReq || {
        options: undefined
      };
      this.inheritPreRequestOptions(n, a, r, t.settings);
    }
    n.postReq = n.postReq || {
      runFilters: []
    };
    n.postReq.runFilters = n.postReq.runFilters || [];
    n.postReq.inlineScripts = n.postReq.inlineScripts || [];
    this.inheritPostResponseScripts(n, a, r, t.settings);
    return n;
  }
  static inheritPreRequestOptions(e, t, n, i) {
    e.preReq = e.preReq || {
      options: undefined
    };
    let r = t?.settings?.preReq?.options;
    if (!e.preReq?.options?.clearCookies) {
      e.preReq.options = r;
    }
    let a = t?.containerId;
    if (!a) {
      r = i?.preReq?.options;
      if (!e.preReq?.options?.clearCookies) {
        e.preReq.options = r;
      }
      return;
    }
    let s = n.find((e) => e._id === a);
    if (s) {
      this.inheritPreRequestOptions(e, s, n, i);
    }
  }
  static inheritPreRequestScripts(e, t, n, i) {
    let r = t?.settings?.preReq?.runFilters || [];
    let a = t?.settings?.preReq?.inlineScripts || [];
    let s = [];
    let o = [];
    r.forEach((e) => {
      s.push(e);
    });
    a.forEach((e) => {
      o.push(e);
    });
    e.preReq?.runFilters?.unshift(...s);
    e.preReq?.inlineScripts?.unshift(...o);
    let c = t?.containerId;
    if (!c) {
      r = i?.preReq?.runFilters || [];
      a = i?.preReq?.inlineScripts || [];
      s = [];
      o = [];
      r.forEach((e) => {
        s.push(e);
      });
      a.forEach((e) => {
        o.push(e);
      });
      e.preReq?.runFilters?.unshift(...s);
      e.preReq?.inlineScripts?.unshift(...o);
      return;
    }
    let u = n.find((e) => e._id === c);
    if (u) {
      this.inheritPreRequestScripts(e, u, n, i);
    }
  }
  static inheritPostResponseScripts(e, t, n, i) {
    let r = t?.settings?.postReq?.runFilters || [];
    let a = t?.settings?.postReq?.inlineScripts || [];
    let s = [];
    let o = [];
    r.forEach((e) => {
      s.push(e);
    });
    a.forEach((e) => {
      o.push(e);
    });
    e.postReq?.runFilters?.unshift(...s);
    e.postReq?.inlineScripts?.unshift(...o);
    let c = t?.containerId;
    if (!c) {
      r = i?.postReq?.runFilters || [];
      a = i?.postReq?.inlineScripts || [];
      s = [];
      o = [];
      r.forEach((e) => {
        s.push(e);
      });
      a.forEach((e) => {
        o.push(e);
      });
      e.postReq?.runFilters?.unshift(...s);
      e.postReq?.inlineScripts?.unshift(...o);
      return;
    }
    let u = n.find((e) => e._id === c);
    if (u) {
      this.inheritPostResponseScripts(e, u, n, i);
    }
  }
  static inheritAuth(e, t, n, i) {
    if ((e.auth?.type || 'inherit') !== 'inherit') {
      if (e.auth?.type == b && e.auth.oauth2) {
        let t = o.CommonUtil.getRequestDomId(e._id);
        e.auth.oauth2.authId = t;
        let n = s.OAuthTokenStore.getById(t);
        e.auth.oauth2.accessToken = n?.access_token;
      }
      return;
    }
    let r = t?.settings?.auth;
    let a = r?.type || 'inherit';
    if (a === 'none') {
      return;
    }
    if (a !== 'inherit') {
      e.auth = r;
      if (e.auth?.type == b && e.auth.oauth2 && t) {
        let n = o.CommonUtil.getFolderDomId(e.colId, t._id);
        e.auth.oauth2.authId = n;
        let i = s.OAuthTokenStore.getById(n);
        e.auth.oauth2.accessToken = i?.access_token;
      }
      return;
    }
    let c = t?.containerId;
    if (!c) {
      let t = i?.auth;
      if ((t?.type || 'none') === 'none') {
        return;
      }
      e.auth = t;
      if (e.auth?.type == b && e.auth.oauth2) {
        let t = o.CommonUtil.getCollectionDomId(e.colId);
        e.auth.oauth2.authId = t;
        let n = s.OAuthTokenStore.getById(t);
        e.auth.oauth2.accessToken = n?.access_token;
      }
      return;
    }
    let u = n.find((e) => e._id === c);
    if (u) {
      this.inheritAuth(e, u, n, i);
    }
  }
  static inheritTests(e, t, n, i) {
    e.tests ||= [];
    let r = t?.settings?.tests || [];
    r.forEach((t) => {
      let n = e.tests?.find(
        (e) =>
          e.type === t.type &&
          e.custom === t.custom &&
          e.action === t.action &&
          (e.action == 'equal' ||
            e.action == 'schema' ||
            e.action == 'istype' ||
            e.action == 'count' ||
            e.action == 'isjson')
      );
      if (!n) {
        e.tests?.push(t);
      }
    });
    let a = t?.containerId;
    if (!a) {
      r = i?.tests || [];
      r.forEach((t) => {
        let n = e.tests?.find(
          (e) =>
            e.type === t.type &&
            e.custom === t.custom &&
            e.action === t.action &&
            (e.action == 'equal' ||
              e.action == 'schema' ||
              e.action == 'istype' ||
              e.action == 'count' ||
              e.action == 'isjson')
        );
        if (!n) {
          e.tests?.push(t);
        }
      });
      return;
    }
    let s = n.find((e) => e._id === a);
    if (s) {
      this.inheritTests(e, s, n, i);
    }
  }
  static inheritBaseUrl(e, t, n, i) {
    let r = t?.settings?.options?.baseUrl;
    if (r) {
      e.url = r + e.url;
      return;
    }
    let a = t?.containerId;
    if (!a) {
      let t = i?.options?.baseUrl;
      if (t) {
        e.url = t + e.url;
      }
      return;
    }
    let s = n.find((e) => e._id === a);
    if (s) {
      this.inheritBaseUrl(e, s, n, i);
    }
  }
  static inheritHeaders(e, t, n, i) {
    let r = t?.settings?.headers || [];
    r.forEach((t) => {
      if (!e.headers.find((e) => e.name === t.name && !e.isDisabled)) {
        e.headers.push(t);
      }
    });
    let a = t?.containerId;
    if (!a) {
      r = i?.headers || [];
      r.forEach((t) => {
        if (!e.headers.find((e) => e.name === t.name && !e.isDisabled)) {
          e.headers.push(t);
        }
      });
      return;
    }
    let s = n.find((e) => e._id === a);
    if (s) {
      this.inheritHeaders(e, s, n, i);
    }
  }
  static assignNewFolderIds(e, t, n) {
    if (e) {
      var i = n.filter((t) => t.containerId == e._id);
      var r = t.filter((t) => t.containerId == e._id);
      let a = (0, m.v4)();
      e._id = a;
      i.forEach((e) => {
        let t = n.findIndex((t) => t._id == e._id);
        n[t].containerId = a;
      });
      r.forEach((e) => {
        let n = t.findIndex((t) => t._id == e._id);
        t[n].containerId = a;
      });
    }
  }
  static async importCollectionData(e, t) {
    try {
      let i = [];
      let r = t.requests.sort(function (e, t) {
        return new Date(e.created).getTime() - new Date(t.created).getTime();
      });
      let a = t.folders.sort(function (e, t) {
        return new Date(e.created).getTime() - new Date(t.created).getTime();
      });
      let s = [];
      if (a && a.length > 0) {
        a.forEach((e) => {
          this.assignNewFolderIds(e, a, r);
        });
        a.forEach((e, n) => {
          let i = new c.FolderModel(e.name, e.containerId);
          i._id = e._id;
          i.sortNum = e.sortNum || 0;
          i.settings = e.settings;
          i.created = o.CommonUtil.addMillisecondsToIsoDate(i.created, n);
          if (t.dataProviderName !== 'VSCode REST Client') {
            i.sortNum = i.sortNum * o.CommonUtil.sortNumStep;
          }
          s.push(i);
        });
      }
      let l = r.length > 0 ? r[0].colId : '';
      let p = [];
      r.forEach((n, r) => {
        let a = new u.RequestModel(n.url, n.method);
        a.containerId = n.containerId || '';
        a.sortNum = n.sortNum || 0;
        if (t.dataProviderName !== 'VSCode REST Client') {
          a.sortNum = a.sortNum * o.CommonUtil.sortNumStep;
        }
        a.name = n.name;
        a.colId = e;
        a.params = n.params;
        a.headers = n.headers;
        o.CommonUtil.normalizeDefaultHeaders(a, false);
        a.body = n.body;
        a.auth = n.auth;
        a.tests = n.tests;
        a.docs = n.docs;
        a.preReq = n.preReq;
        a.postReq = n.postReq;
        let s = o.CommonUtil.addMillisecondsToIsoDate(a.created, r);
        a.created = s;
        a.modified = s;
        i.push({
          oldId: n._id,
          newId: a._id
        });
        p.push(a);
      });
      p.forEach((t) => {
        let n = t.preReq?.runRequests || [];
        for (const t of n) {
          if (t.colId == l) {
            t.colId = e;
            let n = i.find((e) => e.oldId == t.reqId);
            if (n) {
              t.reqId = n.newId;
            }
          }
        }
      });
      (t.settings?.preReq?.runRequests || []).forEach((t) => {
        if (t.colId == l) {
          t.colId = e;
          let n = i.find((e) => e.oldId == t.reqId);
          if (n) {
            t.reqId = n.newId;
          }
        }
      });
      a.forEach((t) => {
        let n = t.settings?.preReq?.runRequests || [];
        for (const t of n) {
          if (t.colId == l) {
            t.colId = e;
            let n = i.find((e) => e.oldId == t.reqId);
            if (n) {
              t.reqId = n.newId;
            }
          }
        }
      });
      var n = y.getById(e);
      n.folders = s;
      n.settings = t.settings;
      n.requests.push(...p);
      await y.updateCollection(e, n);
    } catch (e) {}
  }
  static async addItem(e) {
    let t = o.CommonUtil.deepClone(e);
    let n = this.buildFileName(t.colName);
    let i = (0, h.join)(this.collectionsDir, n);
    this.itemList.push({
      collectionData: t,
      storeFilePath: i
    });
    await this.saveToFile(e._id);
  }
  static async addItems(e, t = false) {
    let n = o.CommonUtil.deepClone(e);
    for (const e of n) {
      await this.addItem(e);
    }
  }
  static buildFileName(e) {
    let t = this.itemList.map((e) => h.default.basename(e.storeFilePath));
    let n = l.DataFileUtil.getUniqueFileName(e, t);
    return `${f.MiscConstants.ColFilePrefix}_${n}.json`;
  }
  static toModels(e) {
    let t = [];
    for (const n of e) {
      let e = new c.CollectionModel(n.colName);
      e._id = n._id;
      e.colName = n.colName;
      e.created = n.created;
      e.sortNum = n.sortNum;
      if (n.folders) {
        let t = [];
        for (const e of n.folders) {
          let n = new c.FolderModel(e.name);
          n._id = e._id;
          n.name = e.name;
          n.containerId = e.containerId;
          n.created = e.created;
          n.sortNum = e.sortNum;
          n.settings = e.settings;
          t.push(n);
        }
        e.folders = t;
      }
      e.settings = n.settings;
      t.push(e);
    }
    return t;
  }
  static async duplicateCollectionOrFolder(e, t, n) {
    if (t) {
      return await this.duplicateFolder(e, t, n);
    } else {
      return await this.duplicateCollection(e, n);
    }
  }
  static async duplicateCollection(e, t) {
    var n = this.getById(e);
    var i = this.getCollectionRequests(e);
    let r = o.CommonUtil.deepClone(i);
    let a = await y.createCollection(`${n.colName} Copy`, t);
    let s = o.CommonUtil.deepClone(n);
    let c = s.folders;
    if (c && c.length > 0) {
      c.forEach((e, t) => {
        this.renewFolderIdsForCopy(e, c, r);
        e.created = o.CommonUtil.addMillisecondsToIsoDate(e.created, t);
      });
    }
    r.forEach((e, t) => {
      e._id = (0, m.v4)();
      e.colId = a._id;
      let n = o.CommonUtil.addMillisecondsToIsoDate(new Date().toISOString(), t);
      e.created = n;
      e.modified = n;
    });
    a.folders = c;
    a.sortNum = t;
    a.settings = s.settings;
    a.requests = r;
    await this.updateCollection(a._id, a);
    a.folders = c?.sort((e, t) => e.sortNum - t.sortNum);
    r = r.sort((e, t) => e.sortNum - t.sortNum);
    return {
      resultId: a._id,
      resultName: a?.colName,
      collection: a,
      allRequests: r
    };
  }
  static async duplicateFolder(e, t, n) {
    var i = this.getById(e);
    var r = this.getCollectionRequests(e);
    let a = [];
    let s = [];
    let c = this.duplicateFolderRecursive(r, i, t, n, undefined, a, s);
    a.forEach((e, t) => {
      e.created = o.CommonUtil.addMillisecondsToIsoDate(e.created, t);
    });
    s.forEach((e, t) => {
      e.created = o.CommonUtil.addMillisecondsToIsoDate(e.created, t);
    });
    i.folders.push(...a);
    i.requests.push(...s);
    await this.updateCollection(e, i);
    r.push(...s);
    i.folders = i.folders?.sort((e, t) => e.sortNum - t.sortNum);
    r = r.sort((e, t) => e.sortNum - t.sortNum);
    return {
      resultId: c?._id,
      resultName: c?.name,
      collection: i,
      allRequests: r
    };
  }
  static renewFolderIdsForCopy(e, t, n) {
    if (e) {
      var i = n.filter((t) => t.containerId == e._id);
      var r = t.filter((t) => t.containerId == e._id);
      let a = (0, m.v4)();
      e._id = a;
      e.created = new Date().toISOString();
      i.forEach((e) => {
        let t = n.findIndex((t) => t._id == e._id);
        n[t].containerId = a;
      });
      r.forEach((e) => {
        let n = t.findIndex((t) => t._id == e._id);
        t[n].containerId = a;
      });
    }
  }
  static duplicateFolderRecursive(e, t, n, i, r, a, s) {
    let c;
    t.folders = t.folders || [];
    let u = t.folders.find((e) => e._id == n);
    if (u) {
      let p = e.filter((e) => e.containerId == n);
      let d = t.folders.filter((e) => e.containerId == n);
      var l = Object.assign({}, u);
      l._id = (0, m.v4)();
      l.created = new Date().toISOString();
      if (r) {
        l.containerId = r;
      } else {
        l.sortNum = i;
        l.name = `${u.name} Copy`;
        c = l;
      }
      a.push(l);
      for (const e of p) {
        let t = o.CommonUtil.deepClone(e);
        t._id = (0, m.v4)();
        t.containerId = l._id;
        t.modified = new Date().toISOString();
        t.created = new Date().toISOString();
        s.push(t);
      }
      for (const n of d) {
        this.duplicateFolderRecursive(e, t, n._id, i, l._id, a, s);
      }
    }
    return c;
  }
  static async moveFolder(e, t, n, i, r) {
    var a = this.getById(e);
    var s = this.getCollectionRequests(e);
    await this.moveFolderRecursive(s, a, t, n, i, r);
    if (e !== n) {
      await this.deleteFolderOrCollection(e, t);
    }
  }
  static async moveFolderRecursive(e, t, n, i, r, a, s = false) {
    t.folders = t.folders || [];
    let o = t.folders.find((e) => e._id == n);
    if (o) {
      let c = e.filter((e) => e.containerId == n);
      let u = t.folders.filter((e) => e.containerId == n);
      if (t._id == i) {
        if (!s) {
          o.containerId = r;
          o.sortNum = a;
          await this.replaceFolderInCollection(o, i);
        }
      } else {
        if (!s) {
          o.containerId = r;
          o.sortNum = a;
        }
        o.created = new Date().toISOString();
        await this.addFolderToCollection(o, i);
        for (const e of c) {
          e.colId = i;
          e.modified = new Date().toISOString();
          e.created = new Date().toISOString();
        }
        await this.addRequestsToCollection(c, i);
      }
      for (const n of u) {
        await this.moveFolderRecursive(e, t, n._id, i, r, a, true);
      }
    }
  }
  static async addRequestsToCollection(e, t) {
    var n = this.getById(t);
    if (!n) {
      return;
    }
    let i = o.CommonUtil.deepClone(e);
    n.requests.push(...i);
    await this.updateCollection(t, n);
  }
  static async updateRequests(e, t) {
    var n = this.itemList.find((e) => e.collectionData._id == t);
    if (!n) {
      return;
    }
    let i = o.CommonUtil.deepClone(e);
    for (const e of i) {
      let t = n.collectionData.requests.findIndex((t) => t._id === e._id);
      if (t > -1) {
        n.collectionData.requests[t] = e;
      }
    }
    await this.saveToFile(t);
  }
  static getRequestById(e) {
    var t = this.itemList.find((t) => t.collectionData.requests.some((t) => t._id == e));
    if (t) {
      var n = t.collectionData.requests.find((t) => t._id == e);
      if (n) {
        return o.CommonUtil.deepClone(n);
      } else {
        return undefined;
      }
    }
  }
  static findRequestByName(e) {
    let t = this.getAllRequests();
    var n = t.find((t) => t.name.toLowerCase() == e.toLowerCase());
    n ||= t.find((t) => t.name.toLowerCase().includes(e.toLowerCase()));
    if (n) {
      return o.CommonUtil.deepClone(n);
    }
  }
  static getCollectionRequests(e) {
    var t = this.getById(e);
    if (t) {
      t.requests.forEach((e) => {
        e.containerId = e.containerId || '';
      });
      return o.CommonUtil.deepClone(t.requests).sort((e, t) => e.sortNum - t.sortNum);
    }
    return [];
  }
  static getNestedItems(e, t, n) {
    let i = [];
    e.folders = e.folders || [];
    let r = t || '';
    let a = n.filter((e) => e.containerId == r);
    e.folders
      .filter((e) => e.containerId == r)
      .forEach((t) => {
        let r = this.getNestedItems(e, t._id, n);
        i.push(...r);
      });
    i.push(...a);
    return i;
  }
  static getNestedFolderRequests(e, t) {
    let n = this.getCollectionRequests(e);
    let i = this.getById(e);
    return this.getNestedItems(i, t, n);
  }
  static async copyRequestToCollection(e, t, n) {
    var i = o.CommonUtil.deepClone(e);
    i._id = (0, m.v4)();
    i.modified = new Date().toISOString();
    i.colId = t;
    i.containerId = n || '';
    var r = this.itemList.find((e) => e.collectionData._id == t);
    if (r) {
      r.collectionData.requests.push(i);
      await this.saveToFile(t);
      return o.CommonUtil.deepClone(i);
    } else {
      return i;
    }
  }
  static async deleteRequest(e, t) {
    if (t && t != u.HISTORY_COL_ID) {
      var n = this.itemList.find((e) => e.collectionData._id == t);
      if (!n) {
        return;
      }
      n.collectionData.requests = n.collectionData.requests.filter((t) => t._id != e);
      await this.saveToFile(t);
    } else {
      await v.ActivityStore.deleteHistoryEntry(e);
    }
  }
  static async toggleSkipRequest(e, t) {
    var n = this.itemList.find((e) => e.collectionData._id == t);
    if (n) {
      var i = n.collectionData.requests.find((t) => t._id == e);
      if (i) {
        let e = i.preReq || {};
        let n = {
          runRequests: e.runRequests || undefined,
          runFilters: e.runFilters || undefined,
          options: e.options || {},
          inlineScripts: e.inlineScripts || undefined
        };
        if (e.options?.skipRequest) {
          n.options.skipRequest = undefined;
          if (!e.options.clearCookies) {
            n.options = undefined;
          }
        } else {
          n.options.skipRequest = true;
        }
        i.preReq = n;
        if (o.CommonUtil.isEmptyOrAllFalsy(n)) {
          i.preReq = undefined;
        }
        await this.saveToFile(t);
      }
    }
  }
  static async renameRequest(e, t, n) {
    if (n && n != u.HISTORY_COL_ID) {
      var i = this.itemList.find((e) => e.collectionData._id == n);
      if (!i) {
        return;
      }
      var r = i.collectionData.requests.find((t) => t._id == e);
      if (r) {
        r.name = t;
        await this.saveToFile(n);
      }
    } else {
      await v.ActivityStore.renameRequest(e, t);
    }
  }
  static async duplicateRequest(e, t) {
    var n = this.itemList.find((t) => t.collectionData.requests.some((t) => t._id == e));
    if (!n) {
      return {};
    }
    let i = n.collectionData._id;
    var r = n.collectionData.requests.find((t) => t._id == e);
    let a = o.CommonUtil.deepClone(r);
    a._id = (0, m.v4)();
    a.sortNum = t;
    a.name = `${a.name} Copy`;
    a.created = new Date().toISOString();
    a.modified = new Date().toISOString();
    n.collectionData.requests.push(a);
    await this.saveToFile(i);
    return o.CommonUtil.deepClone(a);
  }
  static async moveRequest(e, t, n, i) {
    var r = this.getRequestById(e);
    if (!r) {
      return;
    }
    let a = r.colId;
    r.colId = t;
    r.containerId = n;
    r.sortNum = i;
    if (a != t) {
      r.created = new Date().toISOString();
      r.modified = new Date().toISOString();
      await this.deleteRequest(e, a);
      var s = this.itemList.find((e) => e.collectionData._id == t);
      if (s) {
        s.collectionData.requests.push(r);
        await this.saveToFile(t);
      }
    } else {
      await this.updateRequest(e, r);
    }
  }
  static async saveToFile(e) {
    var t = this.itemList.find((t) => t.collectionData._id == e);
    if (t) {
      t.collectionData.folders &&= t.collectionData.folders.sort(function (e, t) {
        return new Date(e.created).getTime() - new Date(t.created).getTime();
      });
      t.collectionData.requests = t.collectionData.requests.sort(function (e, t) {
        return new Date(e.created).getTime() - new Date(t.created).getTime();
      });
      l.DataFileUtil.markWritingToDisk();
      await d.FileUtil.writeJsonFile(t.storeFilePath, t.collectionData);
    }
  }
}
exports.CollectionStore = y;
y.itemList = [];
y.collectionsDir = '';
