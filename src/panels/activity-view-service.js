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
const s = require('../models/request-model.js');
const o = __importStar(require('path'));
const c = __importStar(require('vscode'));
const u = require('uuid');
const l = require('../constants.js');
const p = require('../core/index.js');
const d = require('./webview-common.js');
const h = require('./webview-panel-commands.js');
const f = require('./theme-data.js');
const m = 'Activity';
const v = 'rest-client-file';
class b {
  static toRequestModel(e) {
    let t = new s.RequestModel(e.url, e.method);
    if (e.reqId) {
      t._id = e.reqId;
    }
    t.colId = e.colId || s.HISTORY_COL_ID;
    t.headers = e.headers;
    t.params = e.params;
    t.body = e.body;
    let n = t.body;
    if (n && n.files) {
      n.files.forEach((e) => {
        e.value = p.CommonUtil.getProjectRelativePath(e.value);
      });
    }
    if (n && n.binary) {
      n.binary = p.CommonUtil.getProjectRelativePath(n.binary);
    }
    t.auth = e.auth;
    t.tests = e.tests;
    t.docs = e.docs;
    t.preReq = e.preReq;
    t.postReq = e.postReq;
    return t;
  }
  static async saveTextToFile(e, t) {
    try {
      let r = p.CommonUtil.getExtensionForContentType(t);
      let a = (0, u.v4)();
      var n = `${v}_${a.split('-')[0]}.${r}`;
      var i = await d.vscodeWindow.showSaveDialog({
        defaultUri: c.Uri.file(n)
      });
      if (i?.fsPath) {
        await p.FileUtil.writeTextFile(i.fsPath, e);
      }
      return true;
    } catch (e) {
      return false;
    }
  }
  static async saveFileCopy(e) {
    try {
      let i = o.extname(e);
      let r = (0, u.v4)();
      var t = `${v}_${r.split('-')[0]}${i}`;
      var n = await d.vscodeWindow.showSaveDialog({
        defaultUri: c.Uri.file(t)
      });
      if (n?.fsPath) {
        await p.FileUtil.copyFileTo(e, n.fsPath);
      }
      return true;
    } catch (e) {
      return false;
    }
  }
  static async openCustomMethodsSettings() {
    await (0, d.executeVscodeCommand)(l.Commands.VSCODE_OPEN_SETTINGS, l.GeneralConstants.CUSTOM_METHODS_SETTINGS_TITLE);
  }
  static async downloadFile(e) {
    try {
      if (e.filePath) {
        await b.saveFileCopy(e.filePath);
      } else if (e.textData && e.type) {
        await b.saveTextToFile(e.textData, e.type);
      }
    } catch (e) {
      await d.vscodeWindow.showErrorMessage(e.message);
    }
  }
  static async CMD_OPEN_IN_CODE(e) {
    try {
      if (e.filePath) {
        var t = c.Uri.file(e.filePath);
        await (0, d.executeVscodeCommand)(l.Commands.VSCODE_OPEN, t);
      } else if (e.textData && e.type) {
        let t = await c.workspace.openTextDocument({
          language: e.mode,
          content: e.textData
        });
        await d.vscodeWindow.showTextDocument(t);
      }
    } catch (e) {
      await d.vscodeWindow.showErrorMessage(e.message);
    }
  }
  static async sendPreReqDropdownData(e) {
    let t = [];
    let n = [];
    let i = {
      colList: [],
      reqList: []
    };
    let r = p.CollectionStore.getAll();
    let a = p.CollectionStore.getAllRequests();
    let o = p.ActivityStore.getAll();
    t.push({
      colId: s.HISTORY_COL_ID,
      name: m
    });
    r.forEach((e) => {
      t.push({
        colId: e._id,
        name: e.colName
      });
      let i = e.folders || [];
      if (i.length > 0) {
        i = i.sort((e, t) => e.sortNum - t.sortNum);
      }
      let r = a.filter((t) => t.colId == e._id);
      r = r.sort((e, t) => e.sortNum - t.sortNum);
      this.collectFolderRequests('', i, r, n);
    });
    for (const e of n) {
      let t = r.find((t) => t._id == e.colId);
      let n = a.find((t) => t._id == e.reqId);
      let i = '';
      if (t && t.folders && t.folders.length > 0 && n && n.containerId) {
        i = this.getFolderPathLabel(t.folders, n.containerId);
        e.name = i + e.name;
      }
    }
    o.forEach((e) => {
      n.push({
        reqId: e._id,
        name: e.name,
        colId: e.colId
      });
    });
    i.colList = t;
    i.reqList = n;
    await e.postMessage({
      command: h.WebviewPanelCommands.CMD_PRE_REQ_DROPDOWN_DATA,
      data: i
    });
  }
  static collectFolderRequests(e, t, n, i) {
    let r = e || '';
    var a = t.filter((e) => e.containerId == r);
    var s = n.filter((e) => e.containerId == r);
    a.forEach((e) => {
      this.collectFolderRequests(e._id, t, n, i);
    });
    s.forEach((e) => {
      i.push({
        reqId: e._id,
        name: e.name,
        colId: e.colId
      });
    });
  }
  static getFolderPathLabel(e, t, n = '') {
    let i = e.find((e) => e._id == t);
    if (i) {
      n = `(${i.name}) / ${n}`;
      return this.getFolderPathLabel(e, i.containerId, n);
    } else {
      return n;
    }
  }
  static async getThemeDataCached(e) {
    let t;
    t = this.themeCache.id == e ? this.themeCache.value : await (0, f.getThemeData)(e);
    if (this.themeCache.id !== e && t) {
      this.themeCache.id = e;
      this.themeCache.value = t;
    }
    return t;
  }
}
exports.default = b;
b.themeCache = {
  id: '',
  value: undefined
};
