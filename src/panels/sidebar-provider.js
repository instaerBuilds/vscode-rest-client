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
const o = __importStar(require('vscode'));
const c = require('../constants.js');
const u = require('../models/request-model.js');
const l = __importDefault(require('../io/import-export-service.js'));
const p = __importDefault(require('./sidebar-tree-html.js'));
const d = require('./sidebar-commands.js');
const h = require('../core/index.js');
const f = require('./html-util.js');
const m = __importDefault(require('path'));
const v = require('./webview-common.js');
const b = require('../core/index.js');
const y = __importDefault(require('../core/settings-service.js'));
const w = require('../core/app-constants.js');
class x {
  constructor(e) {
    this._extensionUri = e;
  }
  async resolveWebviewView(e, t, n) {
    this._view = e;
    e.webview.options = {
      enableScripts: true,
      localResourceRoots: [this._extensionUri]
    };
    this.renderSidebarPage(e);
    e.webview.onDidReceiveMessage(async (e) => {
      if (
        h.AppSettings.isMultiRootWorkspace &&
        !h.AppSettings.multiRootWorkspaceName &&
        e.command !== f.WebviewCommand.ViewLoaded &&
        e.command !== f.WebviewCommand.ThemeData &&
        e.command !== d.SidebarCommands.Vr
      ) {
        await this.changeMultiWorkspace();
        return;
      }
      let n = e.command === d.SidebarCommands.SIDEBAR_NEW_REQUEST && !e.colId;
      switch (e.command) {
        case d.SidebarCommands.SIDEBAR_NEW_REQUEST:
          let t = {
            reqId: e.reqId,
            colId: e.colId,
            newTab: e.newTab
          };
          await (0, v.executeVscodeCommand)(c.Commands.NEW_REQUEST, t);
          break;
        case f.WebviewCommand.ViewLoaded:
          await this.loadSidebarData();
          await (0, v.executeVscodeCommand)(c.Commands.SIDEBAR_LOADED);
          break;
        case f.WebviewCommand.ThemeData:
          await y.default.saveCliThemeData(e.themeId);
          break;
        case f.WebviewCommand.changeEnvironment:
          await (0, v.executeVscodeCommand)(c.Commands.CHANGE_ENV);
          break;
        case d.SidebarCommands.SIDEBAR_SAVE_TO_COLLECTION:
          await (0, v.executeVscodeCommand)(c.Commands.addToCollection, e.reqId);
          break;
        case d.SidebarCommands.SIDEBAR_DELETE_REQUEST:
          await h.CollectionStore.deleteRequest(e.reqId, e.colId);
          await (0, v.executeVscodeCommand)(c.Commands.CLOSE_REQUEST_VIEW, e.reqId);
          break;
        case d.SidebarCommands.renameRequest:
          if (
            (a = await v.vscodeWindow.showInputBox({
              prompt: c.Messages.ENTER_NEW_NAME,
              value: e.reqName
            }))
          ) {
            await h.CollectionStore.renameRequest(e.reqId, a, e.colId);
            this.postMessageToWebview({
              command: d.SidebarMessages.SIDEBAR_MSG_RENAME_REQUEST,
              reqId: e.reqId,
              oldName: e.reqName,
              newName: a
            });
            await (0, v.executeVscodeCommand)(c.Commands.UPDATE_PANEL_TITLE, e.reqId, a);
          }
          break;
        case d.SidebarCommands.SIDEBAR_DUPLICATE_REQUEST:
          {
            let t;
            t =
              e.colId && e.colId !== u.HISTORY_COL_ID
                ? await h.CollectionStore.duplicateRequest(e.reqId, e.sort)
                : await b.ActivityStore.duplicateRequest(e.reqId);
            var i = p.default.getRequestItemHtml(t, false);
            await this.postMessageToWebview({
              command: d.SidebarMessages.SIDEBAR_DUPLICATE_REQUEST,
              reqId: t._id,
              srcReqId: e.reqId,
              html: i
            });
          }
          break;
        case d.SidebarCommands.SIDEBAR_IMPORT_CURL:
          await this.importCurl();
          break;
        case d.SidebarCommands.SIDEBAR_NEW_COLLECTION:
          let n = await v.vscodeWindow.showInputBox({
            prompt: c.Messages.COLLECTION_NAME
          });
          if (n) {
            let t = await h.CollectionStore.createCollection(n, e.sort);
            var r = p.default.getCollectionItemHtml(t.colName, t._id, t, []);
            await this.postMessageToWebview({
              command: d.SidebarMessages.SIDEBAR_NEW_COLLECTION,
              colId: t._id,
              html: r,
              sort: t.sortNum
            });
          }
          break;
        case d.SidebarCommands.SIDEBAR_OPEN_COLLECTION_SETTINGS:
          await (0, v.executeVscodeCommand)(c.Commands.COLLECTION_SETTINGS_PANEL, e.colId, e.folderId, e.colName);
          break;
        case d.SidebarCommands.SIDEBAR_ADD_FOLDER:
          let k = await v.vscodeWindow.showInputBox({
            prompt: c.Messages.FOLDER_NAME
          });
          if (k) {
            let t = await h.CollectionStore.ensureDirectory(k, e.folderId, e.colId, e.sort);
            let n = h.CollectionStore.getById(e.colId);
            r = p.default.getCollectionItemHtml(k, t._id, n, [], true, t.sortNum);
            let i = e.folderId ? e.folderId : e.colId;
            await this.postMessageToWebview({
              command: d.SidebarMessages.SIDEBAR_MSG_ADD_FOLDER,
              colId: i,
              html: r
            });
          }
          break;
        case d.SidebarCommands.SIDEBAR_ADD_REQUEST:
          var a;
          if (
            (a = await v.vscodeWindow.showInputBox({
              prompt: c.Messages.REQUEST_NAME
            }))
          ) {
            let t = h.AppSettings.defaultURL || '';
            var s = new u.RequestModel(t, c.Messages.METHOD_GET);
            s.name = a;
            s.sortNum = e.sort;
            let n = await h.CollectionStore.copyRequestToCollection(s, e.colId, e.folderId);
            i = p.default.getRequestItemHtml(n, false);
            let r = n.containerId ? n.containerId : n.colId;
            await this.postMessageToWebview({
              command: d.SidebarMessages.SIDEBAR_MSG_ADD_REQUEST,
              reqId: n._id,
              colId: r,
              html: i
            });
            let o = {
              reqId: n._id,
              colId: n.colId
            };
            await (0, v.executeVscodeCommand)(c.Commands.NEW_REQUEST, o);
          }
          break;
        case d.SidebarCommands.SIDEBAR_MOVE_FOLDER:
          var m = e;
          await h.CollectionStore.moveFolder(m.scId, m.sfId, m.dcId, m.dfId, m.sk);
          break;
        case d.SidebarCommands.SIDEBAR_MOVE_REQUEST:
          m = e;
          await h.CollectionStore.moveRequest(m.id, m.dcId, m.dfId, m.sk);
          break;
        case d.SidebarCommands.SIDEBAR_SORT_COLLECTION:
          m = e;
          await h.CollectionStore.setCollectionSortNum(m.id, m.sk);
          break;
        case d.SidebarCommands.SIDEBAR_DUPLICATE_COLLECTION:
          var j = await h.CollectionStore.duplicateCollectionOrFolder(e.colId, e.folderId, e.sort);
          if (j.resultId) {
            let t = '';
            var x = e.colId;
            if (e.folderId) {
              t = p.default.getCollectionItemHtml(
                j.resultName,
                j.resultId,
                j.collection,
                j.allRequests,
                true,
                e.sort
              );
              x = e.folderId;
            } else {
              t = p.default.getCollectionItemHtml(j.resultName, j.resultId, j.collection, j.allRequests);
            }
            await this.postMessageToWebview({
              command: d.SidebarMessages.SIDEBAR_MSG_DUPLICATE_COLLECTION,
              srcId: x,
              html: t
            });
          }
          break;
        case d.SidebarCommands.SIDEBAR_RENAME_COLLECTION:
          let O = await v.vscodeWindow.showInputBox({
            prompt: c.Messages.ENTER_NEW_NAME,
            value: e.colName
          });
          if (O) {
            await h.CollectionStore.renameFolderOrCollection(e.colId, e.folderId, O);
            let t = e.folderId ? e.folderId : e.colId;
            await this.postMessageToWebview({
              command: d.SidebarMessages.SIDEBAR_RENAME_COLLECTION,
              colId: t,
              oldName: e.colName,
              newName: O
            });
          }
          break;
        case d.SidebarCommands.SIDEBAR_DELETE_COLLECTION:
          {
            let t = !!e.folderId;
            let n = t ? c.Messages.DELETE_FOLDER_LABEL : c.Messages.DELETE_COLLECTION_LABEL;
            if (
              (await o.window.showInformationMessage(
                `${n} ${e.colName}? `,
                {
                  modal: true,
                  detail: c.Messages.DELETE_CONFIRM_PROMPT
                },
                c.Messages.YES_OPTION,
                c.Messages.NO_OPTION
              )) == c.Messages.YES_OPTION
            ) {
              await h.CollectionStore.deleteFolderOrCollection(e.colId, e.folderId);
              let n = t ? e.folderId : e.colId;
              await this.postMessageToWebview({
                command: d.SidebarMessages.SIDEBAR_DELETE_COLLECTION,
                colId: n
              });
            }
          }
          break;
        case d.SidebarCommands.SIDEBAR_RUN_COLLECTION:
          let _ = {
            foldId: e.folderId,
            colId: e.colId,
            colName: e.colName
          };
          await (0, v.executeVscodeCommand)(c.Commands.RUN_COLLECTION_PANEL, _);
          break;
        case d.SidebarCommands.SIDEBAR_EXPORT_COLLECTION:
          if (!(await l.default.exportCollectionToFile(e.colId))) {
            await v.vscodeWindow.showErrorMessage(c.Messages.FAILED_TO_EXPORT);
          }
          break;
        case d.SidebarCommands.SIDEBAR_IMPORT_COLLECTION:
          this.importCollection();
          break;
        case d.SidebarCommands.importCollectionFromUrl:
          this.importCollectionFromUrl();
          break;
        case d.SidebarCommands.clearActivity:
          if (
            (await o.window.showInformationMessage(
              c.Messages.CLEAR_ALL_ACTIVITY_PROMPT,
              {
                modal: true,
                detail: c.Messages.DELETE_CONFIRM_PROMPT
              },
              c.Messages.YES_OPTION,
              c.Messages.NO_OPTION
            )) == c.Messages.YES_OPTION
          ) {
            await b.ActivityStore.clearActivity();
            await this.postMessageToWebview({
              command: d.SidebarMessages.clearActivity
            });
          }
          break;
        case d.SidebarCommands.renameEnvironment:
          let D = await v.vscodeWindow.showInputBox({
            prompt: c.Messages.ENTER_NEW_NAME,
            value: e.envName
          });
          if (D) {
            await h.EnvironmentStore.renameEnvironment(e.envId, D);
            await this.postMessageToWebview({
              command: d.SidebarMessages.renameEnvironment,
              envId: e.envId,
              oldName: e.envName,
              newName: D
            });
          }
          break;
        case d.SidebarCommands.duplicateEnvironment:
          let C = await h.EnvironmentStore.duplicateEnvironment(e.envId, e.sort);
          var E = p.default.getEnvironmentItemHtml(C);
          await this.postMessageToWebview({
            command: d.SidebarMessages.SIDEBAR_ADD_ENVIRONMENT,
            srcEnvId: e.envId,
            html: E
          });
          break;
        case d.SidebarCommands.SIDEBAR_DELETE_ENVIRONMENT:
          if (
            (await o.window.showInformationMessage(
              `${c.Messages.DELETE_ENVIRONMENT}: ${e.envName}? `,
              {
                modal: true,
                detail: c.Messages.DELETE_CONFIRM_PROMPT
              },
              c.Messages.YES_OPTION,
              c.Messages.NO_OPTION
            )) == c.Messages.YES_OPTION
          ) {
            await h.EnvironmentStore.removeById(e.envId);
            await this.postMessageToWebview({
              command: d.SidebarMessages.SIDEBAR_DELETE_ENVIRONMENT,
              envId: e.envId
            });
            await (0, v.executeVscodeCommand)(c.Commands.CLOSE_ENV_PANEL, e.envId);
            await (0, v.executeVscodeCommand)(c.Commands.UPDATE_ENV_DATA);
            await (0, v.executeVscodeCommand)(c.Commands.UPDATE_ENV_STATUSBAR);
          }
          break;
        case d.SidebarCommands.SIDEBAR_SORT_ENVIRONMENT:
          m = e;
          await h.EnvironmentStore.updateEnvironmentSortNum(m.id, m.sk);
          break;
        case d.SidebarCommands.SIDEBAR_SET_DEFAULT_ENVIRONMENT:
          await this.changeDefaultEnvironment(e.envId);
          await (0, v.executeVscodeCommand)(c.Commands.UPDATE_ENV_DATA);
          await (0, v.executeVscodeCommand)(c.Commands.UPDATE_ENV_STATUSBAR);
          break;
        case d.SidebarCommands.SIDEBAR_ADD_ENVIRONMENT:
          let N = await v.vscodeWindow.showInputBox({
            prompt: c.Messages.ENVIRONMENT_NAME
          });
          if (N) {
            if (N.trim().toLowerCase() === w.EnvVarConstants.LocalEnvName || N.trim().toLowerCase() === w.EnvVarConstants.GlobalEnvName) {
              await o.window.showErrorMessage(c.Messages.RESERVED_ENV_NAMES);
              return;
            }
            let t = await h.EnvironmentStore.createEnvironment(N, e.sort);
            E = p.default.getEnvironmentItemHtml(t);
            await this.postMessageToWebview({
              command: d.SidebarMessages.SIDEBAR_ADD_ENVIRONMENT,
              html: E,
              sort: t.sortNum
            });
          }
          break;
        case d.SidebarCommands.GLOBAL_ENV:
          if (h.EnvironmentStore.hasGlobalEnvironment()) {
            await v.vscodeWindow.showErrorMessage(c.Messages.GLOBAL_ENV_EXISTS);
            return;
          }
          var S = await h.EnvironmentStore.createGlobalEnvironment(c.Messages.GLOBAL_ENV_SUFFIX);
          E = p.default.getEnvironmentItemHtml(S);
          await this.postMessageToWebview({
            command: d.SidebarMessages.SIDEBAR_ADD_ENVIRONMENT,
            html: E,
            sort: S.sortNum
          });
          break;
        case d.SidebarCommands.LOCAL_ENV:
          if (h.EnvironmentStore.hasLocalEnvironment()) {
            await v.vscodeWindow.showErrorMessage(c.Messages.LOCAL_ENV_EXISTS);
            return;
          }
          var T = await h.EnvironmentStore.createLocalEnvironment(c.Messages.LOCAL_ENV_SUFFIX);
          S = await b.LocalEnvironmentStore.createLocalEnvironment(c.Messages.LOCAL_ENV_SUFFIX, T._id);
          E = p.default.getEnvironmentItemHtml(T);
          await this.postMessageToWebview({
            command: d.SidebarMessages.SIDEBAR_ADD_ENVIRONMENT,
            html: E,
            sort: T.sortNum
          });
          break;
        case d.SidebarCommands.updateEnvironmentData:
          await (0, v.executeVscodeCommand)(c.Commands.ENVIRONMENT_PANEL, e.envId);
          break;
        case d.SidebarCommands.SIDEBAR_EXPORT_ENVIRONMENT:
          if (!(await l.default.exportEnvironmentToFile(e.envId))) {
            await v.vscodeWindow.showErrorMessage(c.Messages.FAILED_TO_EXPORT);
          }
          break;
        case d.SidebarCommands.importEnv:
          await this.importEnv();
          break;
        case d.SidebarCommands.importEnvironmentFromUrl:
          await this.importEnvironmentFromUrl();
      }
    });
    e.onDidChangeVisibility(async (t) => {
      if (e.visible) {
        await this.refreshSidebarTimes();
      }
    });
  }
  async importCollectionFromUrl() {
    var e = await v.vscodeWindow.showInputBox({
      prompt: c.Messages.ENTER_FULL_URL
    });
    if (!e) {
      return;
    }
    let t = '';
    await v.vscodeWindow.withProgress(
      {
        location: o.ProgressLocation.Notification,
        title: '',
        cancellable: false
      },
      async (n, i) => {
        try {
          if (!e) {
            return;
          }
          if (!b.CommonUtil.isValidUrl(e)) {
            t = c.Messages.INVALID_URL_ERROR;
            return;
          }
          n.report({
            increment: 20,
            message: c.Messages.PROCESSING_PLEASE_WAIT
          });
          let i = c.Messages.DEFAULT_JSON_FILENAME;
          var r = await h.HttpClient.fetchUrlContent(e.trim());
          if (
            e.toLowerCase().includes(c.Messages.YAML) ||
            r.contentType.toLowerCase().includes(c.Messages.YAML) ||
            r.response.includes(c.Messages.OPENAPI)
          ) {
            i = c.Messages.DEFAULT_YAML_FILENAME;
          } else if (
            r.contentType.toLowerCase().includes(c.Messages.TEXT_PLAIN) &&
            (r.response.startsWith('{') || r.response.startsWith('['))
          ) {
            i = c.Messages.DEFAULT_JSON_FILENAME;
          } else {
            if (!r.contentType.toLowerCase().includes(c.Messages.JSON)) {
              t = c.Messages.INVALID_FILE_TYPE_JSON_YAML;
              return;
            }
            i = c.Messages.DEFAULT_JSON_FILENAME;
          }
          n.report({
            increment: 70,
            message: c.Messages.PROCESSING_PLEASE_WAIT
          });
          var a = await l.default.importParsedCollection(r.response, i);
          if (a?.isFailed) {
            t = c.Messages.FAILED_TO_IMPORT;
          } else if (a?.importedIds && a?.importedIds.length > 0) {
            for (const e of a.importedIds) {
              await this.addCollectionToSidebar(e);
            }
          }
        } catch (e) {
          t = c.Messages.FAILED_TO_IMPORT;
        }
      }
    );
    if (t) {
      await v.vscodeWindow.showErrorMessage(t);
      h.Logger.logLine(c.Messages.SUPPORTED_IMPORTS_INFO);
    }
  }
  async importCollection() {
    l.default.openApiImportNotSupported = false;
    let e = await l.default.OpenFile();
    if (!e) {
      return;
    }
    let t = [];
    let n = 0;
    await v.vscodeWindow.withProgress(
      {
        location: o.ProgressLocation.Notification,
        title: '',
        cancellable: false
      },
      async (i, r) => {
        if (!e) {
          return;
        }
        let a = 100 / e.length;
        for (const r of e) {
          let o = m.default.basename(r.fsPath);
          if (e.length > 1) {
            i.report({
              increment: a,
              message: `Processing ${o}`
            });
          }
          var s = await l.default.importCollection(r);
          if (s?.isFailed) {
            t.push(o);
          } else if (s?.importedIds && s?.importedIds.length > 0) {
            for (const e of s.importedIds) {
              await this.addCollectionToSidebar(e);
            }
            n += s.failureCount;
          }
        }
      }
    );
    if (t.length > 0) {
      if (l.default.openApiImportNotSupported) {
        h.Logger.logError(c.Messages.OPENAPI_IMPORT_NOT_SUPPORTED);
        await v.vscodeWindow.showErrorMessage(c.Messages.OPENAPI_IMPORT_NOT_SUPPORTED);
        return;
      }
      var i = `${c.Messages.FAILED_TO_IMPORT}: ${t.length} files - ${t.join(', ')}`;
      await v.vscodeWindow.showErrorMessage(i);
      h.Logger.logLine(c.Messages.SUPPORTED_IMPORTS_INFO);
    }
    if (n > 0) {
      await v.vscodeWindow.showErrorMessage(`${c.Messages.FAILED_TO_IMPORT} ${n} requests`);
      h.Logger.logLine(c.Messages.SUPPORTED_IMPORTS_INFO);
    }
  }
  async importEnv() {
    let e = await l.default.OpenFile();
    if (!e) {
      return;
    }
    let t = [];
    await v.vscodeWindow.withProgress(
      {
        location: o.ProgressLocation.Notification,
        title: '',
        cancellable: false
      },
      async (n, i) => {
        if (!e) {
          return;
        }
        let r = 100 / e.length;
        n.report({
          increment: 0
        });
        for (const i of e) {
          let a = m.default.basename(i.fsPath);
          if (e.length > 1) {
            n.report({
              increment: r,
              message: `Processing ${a}`
            });
          }
          let s = await l.default.importEnvFile(i);
          if (s?.isFailed) {
            t.push(a);
          } else if (s?.importedIds) {
            for (const e of s.importedIds) {
              await this.addEnvironmentToSidebar(e);
            }
          }
        }
      }
    );
    if (t.length > 0) {
      var n = `${c.Messages.FAILED_TO_IMPORT}: ${t.length} files - ${t.join(', ')}`;
      await v.vscodeWindow.showErrorMessage(n);
    }
  }
  async addEnvironmentToSidebar(e) {
    let t = h.EnvironmentStore.getById(e);
    if (t) {
      let n = p.default.getEnvironmentItemHtml(t);
      await this.postMessageToWebview({
        command: d.SidebarMessages.SIDEBAR_ADD_ENVIRONMENT,
        envId: e,
        html: n,
        sort: t.sortNum
      });
    }
  }
  async importEnvironmentFromUrl() {
    var e = await v.vscodeWindow.showInputBox({
      prompt: c.Messages.ENTER_FULL_URL
    });
    if (!e) {
      return;
    }
    let t = '';
    await v.vscodeWindow.withProgress(
      {
        location: o.ProgressLocation.Notification,
        title: '',
        cancellable: false
      },
      async (n, i) => {
        try {
          if (!e) {
            return;
          }
          if (!b.CommonUtil.isValidUrl(e)) {
            t = c.Messages.INVALID_URL_ERROR;
            return;
          }
          n.report({
            increment: 20,
            message: c.Messages.PROCESSING_PLEASE_WAIT
          });
          let i = c.Messages.DEFAULT_JSON_FILENAME;
          var r = await h.HttpClient.fetchUrlContent(e.trim());
          if (!r.contentType.toLowerCase().includes(c.Messages.JSON)) {
            t = c.Messages.INVALID_FILE_TYPE_JSON;
            return;
          }
          n.report({
            increment: 70,
            message: c.Messages.PROCESSING_PLEASE_WAIT
          });
          var a = await l.default.importParsedEnvironment(r.response, i);
          if (a?.isFailed) {
            t = c.Messages.FAILED_TO_IMPORT_ENV;
          } else if (a?.importedIds) {
            for (const e of a.importedIds) {
              await this.addEnvironmentToSidebar(e);
            }
          }
        } catch (e) {
          t = c.Messages.FAILED_TO_IMPORT_ENV;
        }
      }
    );
    if (t) {
      await v.vscodeWindow.showErrorMessage(t);
    }
  }
  async loadSidebarData() {
    try {
      if (h.AppSettings.upgradeDb) {
        await h.DataMigration.upgradeDb(h.DataFileUtil.dataDirectoryPath);
        await this.sendSidebarInitData(true);
        h.AppSettings.upgradeDb = false;
      } else {
        await this.loadCollectionsAndEnvironments();
        await this.sendSidebarInitData();
      }
    } catch (e) {
      h.Logger.logLine('Sidebar Load Error: ' + e.message);
    }
  }
  async changeMultiWorkspace() {
    let e = await v.vscodeWindow.showWorkspaceFolderPick({
      placeHolder: c.Messages.SELECT_DATA_FOLDER
    });
    await y.default.setMultiRootWorkspaceName(e);
  }
  async loadCollectionsAndEnvironments() {
    let e = h.DataFileUtil.dataDirectoryPath;
    await h.EnvironmentStore.initStore(e);
    await h.CollectionStore.initStore(e);
  }
  async sendSidebarInitData(e = false) {
    var t = '';
    var n = '';
    var i = '';
    let r = 0;
    let a = 0;
    if (e) {
      t = this.getActivityTabHtml();
    }
    var s = h.CollectionStore.getAll();
    if (s && s.length > 0) {
      r = s[s.length - 1].sortNum;
    }
    s.forEach((e) => {
      var t = e.requests.sort((e, t) => e.sortNum - t.sortNum);
      t.forEach((e) => {
        e.containerId = e.containerId || '';
      });
      if (e.folders && e.folders.length > 0) {
        e.folders = e.folders.sort((e, t) => e.sortNum - t.sortNum);
      }
      n += p.default.getCollectionItemHtml(e.colName, e._id, e, t);
    });
    if (s.length == 0) {
      n = v.NO_COLLECTIONS_HTML;
    }
    var o = h.EnvironmentStore.getAll();
    if (o && o.length > 0) {
      a = o[o.length - 1].sortNum || 0;
      a = a < 0 ? 0 : a;
    }
    o.forEach((e) => {
      i += p.default.getEnvironmentItemHtml(e);
    });
    if (o.length == 0) {
      i = v.NO_ENVIRONMENTS_HTML;
    }
    let c = {
      historyHtml: t,
      collectionHtml: n,
      envHtml: i,
      maxColSort: r,
      maxEnvSort: a
    };
    await this.postMessageToWebview({
      command: d.SidebarMessages.SIDEBAR_MSG_INIT_DATA,
      initData: c
    });
  }
  getActivityTabHtml() {
    let e = '';
    let t = b.ActivityStore.getAll().slice(0, b.CommonUtil.maxHistoryEntries);
    t.forEach((t) => {
      e += p.default.getRequestItemHtml(t);
    });
    if (t.length == 0) {
      e = v.ACTIVITY_WELCOME_HTML;
    }
    return e;
  }
  renderSidebarPage(e) {
    try {
      var t = '';
      var n = '';
      var i = '';
      let r = 0;
      let a = 0;
      t = b.ActivityStore.getAll().length > 0 ? this.getActivityTabHtml() : v.ACTIVITY_WELCOME_HTML;
      n = v.LOADING_HTML;
      i = v.LOADING_HTML;
      if (h.AppSettings.upgradeDb) {
        t = v.UPGRADING_HTML;
        n = v.UPGRADING_HTML;
        i = v.UPGRADING_HTML;
      }
      e.webview.html = this.buildWebviewHtml(e.webview, t, n, i, r, a);
    } catch (e) {
      h.Logger.logLine('Sidebar Error:' + e.message);
    }
  }
  async changeDefaultEnvironment(e) {
    if (e) {
      await h.EnvironmentStore.setDefaultEnvironment(e);
      await this.postMessageToWebview({
        command: d.SidebarMessages.SIDEBAR_SET_DEFAULT_ENVIRONMENT,
        envId: e
      });
    }
  }
  async refreshSidebarTimes() {
    await this.postMessageToWebview({
      command: d.SidebarMessages.SIDEBAR_MSG_REFRESH_TIMES
    });
  }
  async reloadData() {
    if (this._view) {
      await this.sendSidebarInitData(true);
    }
  }
  async updateSidebarStyles() {
    if (this._view) {
      let e = p.default.getTreeIndentCss();
      let t = p.default.getCompactLayoutCss();
      await this.postMessageToWebview({
        command: d.SidebarMessages.SIDEBAR_MSG_UPDATE_STYLES,
        treeStyle: e,
        dateStyle: t
      });
    }
  }
  async importCurl() {
    let e = await v.vscodeWindow.showInputBox({
      prompt: c.Messages.ENTER_CURL_TEXT
    });
    if (e) {
      try {
        let t;
        t = b.CommonUtil.isValidUrl(e) ? new u.RequestModel(e, b.CommonUtil.defaultMethod) : h.CurlParser.importCurl(e);
        let n = await b.ActivityStore.saveHistoryEntry(t, false);
        let i = !!h.AppSettings.autoRunCurl;
        let r = {
          reqId: n._id,
          newTab: true,
          autoRun: i
        };
        await (0, v.executeVscodeCommand)(c.Commands.NEW_REQUEST, r);
        this.addRequestToActivityList(n);
      } catch (e) {
        await v.vscodeWindow.showErrorMessage(c.Messages.FAILED_TO_IMPORT_CURL);
      }
    }
  }
  async highlightRequestInSidebar(e) {
    if (this._view && e) {
      await this.postMessageToWebview({
        command: d.SidebarMessages.SIDEBAR_MSG_HIGHLIGHT_REQUEST,
        reqId: e
      });
    }
  }
  async highlightEnvironmentInSidebar(e) {
    if (this._view && e) {
      await this.postMessageToWebview({
        command: d.SidebarMessages.SIDEBAR_MSG_HIGHLIGHT_ENVIRONMENT,
        envId: e
      });
    }
  }
  addRequestToActivityList(e, t = true) {
    if (this._view) {
      var n = p.default.getRequestItemHtml(e);
      this._view.webview.postMessage({
        command: d.SidebarMessages.addRequestToActivityList,
        html: n,
        reqId: e._id,
        moveReq: t
      });
    }
  }
  addRequestToSidebar(e) {
    if (this._view) {
      var t = p.default.getRequestItemHtml(e, false);
      this._view.webview.postMessage({
        command: d.SidebarMessages.SIDEBAR_MSG_ADD_REQUEST,
        reqId: e._id,
        colId: e.colId,
        html: t
      });
    }
  }
  showRequestInSidebarCollection(e, t, n) {
    if (this._view) {
      var i = p.default.getRequestItemHtml(e, false);
      if (n) {
        var r = p.default.getCollectionItemHtml(t.colName, t._id, t, [e]);
        this._view.webview.postMessage({
          command: d.SidebarMessages.SIDEBAR_NEW_COLLECTION,
          colId: e.colId,
          html: r,
          sort: t.sortNum
        });
        return;
      }
      let a = e.containerId ? e.containerId : e.colId;
      this._view.webview.postMessage({
        command: d.SidebarMessages.SIDEBAR_MSG_ADD_REQUEST,
        reqId: e._id,
        colId: a,
        html: i
      });
      this._view.webview.postMessage({
        command: d.SidebarMessages.SIDEBAR_MSG_UPDATE_COLLECTION_SORT,
        colId: e.colId,
        sort: e.sortNum
      });
    }
  }
  async addCollectionToSidebar(e) {
    await h.CollectionStore.normalizeCollectionSortNums(e);
    var t = h.CollectionStore.getById(e);
    var n = t.requests;
    var i = p.default.getCollectionItemHtml(t.colName, t._id, t, n);
    this._view?.webview.postMessage({
      command: d.SidebarMessages.SIDEBAR_NEW_COLLECTION,
      colId: t._id,
      html: i,
      sort: t.sortNum
    });
  }
  buildWebviewHtml(e, t, n, i, r, a) {
    let s;
    let o = p.default.getTreeIndentCss();
    let u = p.default.getCompactLayoutCss();
    let l = c.Messages.defaultTab;
    let d = '';
    if (h.AppSettings.defaultTab === c.Messages.COLLECTIONS_TAB) {
      s = c.Messages.defaultTab;
      d = l = '';
    } else if (h.AppSettings.defaultTab === c.Messages.ENV_TAB) {
      d = c.Messages.defaultTab;
      l = s = '';
    }
    const f = (0, v.generateNonce)();
    return `<!DOCTYPE html>\n        <html lang="en">\n        <head>\n            <meta charset="UTF-8">\n            <script nonce="${f}">\n                    const bsn = 10000;\n            <\/script>\n            \x3c!--\n\t\t\t\t\tUse a content security policy to only allow loading images from https or from our extension directory,\n\t\t\t\t\tand only allow scripts that have a specific nonce.\n\t\t\t\t--\x3e\n\t\t\t<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src ${e.cspSource} 'unsafe-inline'; img-src ${e.cspSource} https: 'self' data:; script-src 'nonce-${f}';">\n            <meta name="viewport" content="width=device-width, initial-scale=1.0">\n\n            <title>Http Buddy</title>\n            <style>\n                ::-webkit-scrollbar {\n                    width: 4px;\n\t                height: 4px;\n                }\n            </style>\n            <style>\n              :root{--container-paddding:2px;--input-padding-vertical:6px;--input-padding-horizontal:4px;--input-margin-vertical:4px;--input-margin-horizontal:0;--tc-border-color:rgba(100, 100, 100, .22);--custom-outline-color:var(--vscode-focusBorder);--custom-input-border-color:var(--tc-border-color);--custom-input-disabled:rgba(100, 100, 100, .2);--sidebar-selection-color:var(--vscode-list-activeSelectionForeground);--sidebar-selection-background:var(--vscode-list-activeSelectionBackground);--sidebar-item-border-color:rgba(100, 100, 100, .1);--sidebar-sec-line-color:var(--vscode-descriptionForeground, var(--vscode-titleBar-inactiveForeground));--tc-sidebar-color:var(--vscode-sideBar-foreground, var(--vscode-foreground, #777));--tc-checkbox-border:var(--custom-input-border-color);--table-row-foreground:#333;--table-row-hover-background:var(--vscode-list-hoverBackground);--table-row-border-color:var(--tc-border-color);--tc-table-light-color:#f5f5f7;--editor-variable-color:#b11f18;--editor-string-color:#2a65ad;--editor-attribute-color:#be7940;--editor-constant-color:#0897fd;--custom-dropdown-color:#444;--custom-dropdown-shadow-color:rgba(0, 0, 0, 0.2);--custom-drapdrop-highlight:#65A2FF;--custom-env-color:#449c57;--success-color:#2fb12f;--error-color:#ea5b5b;--tc-border-radius:2px;--tc-textarea-radius:3px;--icon-dark-filter:invert(93%) sepia(7%) saturate(14%) hue-rotate(321deg) brightness(123%) contrast(83%)}.vscode-dark,.vscode-high-contrast:not(.vscode-high-contrast-light){--vscode-input-background:var(--vscode-editor-background);--tc-border-color:rgba(128, 128, 128, .40);--custom-outline-color:rgba(230, 230, 230, .6);--custom-input-border-color:var(--tc-border-color);--custom-input-disabled:rgba(128, 128, 128, .2);--sidebar-item-border-color:rgba(128, 128, 128, .15);--table-row-foreground:var(--vscode-editor-foreground);--table-row-border-color:var(--tc-border-color);--tc-checkbox-border:rgba(128, 128, 128, .70);--editor-variable-color:#9cdcfe;--editor-string-color:#e4bc81;--editor-attribute-color:#be7940;--editor-constant-color:#58b2ff;--custom-dropdown-color:#ddd;--custom-dropdown-shadow-color:rgba(0, 0, 0, 0.7)}.vscode-high-contrast:not(.vscode-high-contrast-light){--custom-input-border-color:rgba(170, 170, 170, .60);--sidebar-selection-background:var(--vscode-list-hoverBackground)}body[data-vscode-theme-id="Default Light Modern"],body[data-vscode-theme-id="Default Light+"],body[data-vscode-theme-id="Visual Studio Light"],body[data-vscode-theme-id^="Winter is Coming (Light"]{--table-row-hover-background:var(--tc-table-light-color);--sidebar-selection-background:#e2e3e3;--sidebar-selection-color:var(--tc-sidebar-color);--vscode-list-hoverBackground:#e8e8e8;--vscode-input-placeholderForeground:#a9a9a9}body[data-vscode-theme-id="Default Dark+"],body[data-vscode-theme-id="Visual Studio Dark"]{--sidebar-selection-background:#323435}body[data-vscode-theme-id="Monokai Dimmed"],body[data-vscode-theme-id=Monokai]{--sidebar-selection-background:var(--vscode-list-hoverBackground)}body[data-vscode-theme-id="Atom Material Theme"],body[data-vscode-theme-id="Tomorrow Night Blue"]{--sidebar-selection-background:var(--vscode-list-hoverBackground);--sidebar-selection-color:var(--tc-sidebar-color)}body.vscode-dark[data-vscode-theme-id^=Palenight]{--sidebar-selection-background:#533c7b}body[data-vscode-theme-id^="Winter is Coming (Dark"]{--sidebar-selection-background:#0f3755;--vscode-list-hoverBackground:#072035;--table-row-hover-background:#072035}body.vscode-dark[data-vscode-theme-id^="Night Owl"]{--table-row-hover-background:#072035;--vscode-list-hoverBackground:#072035}body[data-vscode-theme-id="Shades of Purple"]{--table-row-hover-background:#25234d}body[data-vscode-theme-id=Cobalt2]{--table-row-hover-background:#102e43}body{padding:0 var(--container-paddding);color:var(--vscode-foreground);font-size:var(--vscode-font-size);font-weight:var(--vscode-font-weight);font-family:var(--vscode-font-family);background-color:var(--vscode-editor-background)}ol,ul{padding-left:var(--container-paddding)}body>*,form>*{margin-block-start:var(--input-margin-vertical);margin-block-end:var(--input-margin-vertical)}:focus:not(type=button){outline-color:var(--vscode-focusBorder)!important}a{text-decoration:none}code{font-size:var(--vscode-editor-font-size);font-family:var(--vscode-editor-font-family)}button{border:none;width:100%;outline:0;color:var(--vscode-button-foreground);background:var(--vscode-button-background);font-family:var(--vscode-font-family);margin:0;font-size:13px;border-radius:var(--tc-border-radius);display:flex;justify-content:center;align-items:center;min-height:28px;padding-bottom:2px}button:hover{cursor:pointer;background:var(--vscode-button-hoverBackground)}button.secondary{color:var(--vscode-button-secondaryForeground);background:var(--vscode-button-secondaryBackground)}button.secondary:hover{background:var(--vscode-button-secondaryHoverBackground)}.input-editable,input:not([type=checkbox]),select,textarea{display:block;width:100%;border:1px solid var(--custom-input-border-color);font-family:var(--vscode-font-family);padding:var(--input-padding-vertical) var(--input-padding-horizontal);color:var(--vscode-input-foreground);outline:0;background-color:transparent}.textarea-round,textarea{border-radius:var(--tc-textarea-radius)}button.disabled,button:disabled{background:var(--vscode-button-hoverBackground);filter:brightness(.8);opacity:.8}.vscode-high-contrast button{border:1px solid var(--vscode-input-border)}.input-editable{overflow-y:hidden;white-space:nowrap}.input-editable::-webkit-scrollbar{height:0;width:0;background:0 0}.input-editable br{display:none}.input-editable *{display:inline;white-space:nowrap}a:focus{outline:1px solid var(--custom-outline-color)}.input-editable:focus,input:focus,select:focus,textarea:focus{border-color:var(--custom-outline-color);outline:0}input::-webkit-input-placeholder,input::placeholder,select::placeholder,textarea::placeholder{color:var(--vscode-input-placeholderForeground)}[contentEditable]:empty:before{content:attr(placeholder);color:var(--vscode-input-placeholderForeground)}select.placeholder:invalid,select:required:invalid{color:var(--vscode-input-placeholderForeground)}select option{color:var(--vscode-input-foreground)}select option[value=""]{color:var(--vscode-input-placeholderForeground)}::-webkit-scrollbar{width:4px;height:4px}[contenteditable=false],input[type=text]:disabled,input[type=text]:read-only{background:var(--custom-input-disabled)!important}.link-button{background-color:transparent;color:var(--vscode-foreground);padding:5px;margin:0;width:fit-content;opacity:.8;border:transparent!important}.link-button:hover{color:var(--vscode-button-background);background-color:transparent;opacity:1}.vscode-dark .link-button:hover{color:#fff}.clear-button{border:1px solid var(--custom-input-border-color)!important;border-radius:3px;padding:5px 8px}.form-row{display:flex;align-items:center;margin-bottom:5px;font-size:14px}.form-row input{font-size:14px}.form-row label{font-weight:500;width:80px;margin-right:20px}select{font-size:var(--vscode-font-size);font-weight:400;background-image:url("data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTYiIGhlaWdodD0iMTYiIHZpZXdCb3g9IjAgMCAxNiAxNiIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiBmaWxsPSIjNTU1Ij4KICAgIDxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIgogICAgICAgIGQ9Ik03Ljk3NiAxMC4wNzJsNC4zNTctNC4zNTcuNjIuNjE4TDguMjg0IDExaC0uNjE4TDMgNi4zMzNsLjYxOS0uNjE4IDQuMzU3IDQuMzU3eiIgLz4KPC9zdmc+");background-repeat:no-repeat;background-position:right .15rem center;background-size:20px 16px;-webkit-appearance:none;-moz-appearance:none;appearance:none;margin:0;border-radius:0;display:block}.vscode-dark select{background-image:url("data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTYiIGhlaWdodD0iMTYiIHZpZXdCb3g9IjAgMCAxNiAxNiIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiBmaWxsPSIjQ0NDIj4KICAgIDxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIgogICAgICAgIGQ9Ik03Ljk3NiAxMC4wNzJsNC4zNTctNC4zNTcuNjIuNjE4TDguMjg0IDExaC0uNjE4TDMgNi4zMzNsLjYxOS0uNjE4IDQuMzU3IDQuMzU3eiIgLz4KPC9zdmc+")}.form-row .input-editable,.form-row input:not([type=checkbox]),.form-row select{flex:1}.input-editable.form-input,input.form-input,select.form-input{border-top:none;border-left:none;border-right:none;border-bottom:1px solid var(--custom-input-border-color);outline:0;color:var(--vscode-input-foreground);background-color:transparent;font-size:var(--vscode-font-size)}.flex{display:flex}.flex-right{margin-left:auto}select option{background-color:var(--vscode-input-background)}.input-editable.form-input:not(:read-only):focus,input.form-input[type=text]:not(:read-only):focus,select.form-input:focus{border-bottom:1px solid var(--custom-outline-color)}.btn-form{width:200px;padding-top:7px;padding-bottom:7px;margin:40px auto 20px auto}.method{background-color:#9ca5af;color:#fafafa}.m-get{background-color:#57acda}.m-post{background-color:#79bb89}.m-del,.m-delete{background-color:#ec7272}.m-put{background-color:#66c7ba}.m-patch{background-color:#59b3a7}.vscode-dark .m-get{background-color:#5692b3}.vscode-dark .m-post{background-color:#679a73}.vscode-dark .m-del,.vscode-dark .m-delete{background-color:#c56767}.vscode-dark .m-patch{background-color:#51988f}.dropdown-trigger{cursor:pointer}.dropdown{position:relative;display:inline-block}.dropdown-content{display:none;position:absolute;background-color:var(--vscode-editor-background);overflow:auto;box-shadow:0 8px 16px 0 var(--custom-dropdown-shadow-color);z-index:1;white-space:nowrap;border-radius:5px;border:.5px solid var(--custom-input-border-color)}.dropdown-right .dropdown-content{right:0}.dropdown-bottom .dropdown-content{bottom:20px}.dropdown-content a{color:var(--custom-dropdown-color);padding:5px 40px 5px 10px;text-decoration:none;display:block;font-size:13.5px!important;margin:4px 5px;border-radius:5px}.dropdown a:hover{background:var(--vscode-list-activeSelectionBackground);color:var(--vscode-list-activeSelectionForeground)}body[data-vscode-theme-id="Default Light+"] .dropdown a:hover,body[data-vscode-theme-id="Visual Studio Light"] .dropdown a:hover{background:var(--vscode-button-background);filter:brightness(1.1)}.dropdown a:focus{outline:0}.divider{border-top:.3pt solid var(--custom-input-border-color);margin:1px 14px 1px 14px;opacity:.6}.dropdown-content.show{display:block}.tabs-container{display:flex;flex-direction:column;width:100%}.tabs-header{flex-wrap:wrap}.tabs-header>li{cursor:pointer;flex-grow:1;font-size:16px;display:inline-flex;margin:0 6px;padding:5px 5px;color:var(--vscode-tab-inactiveForeground)}.topheader>li.active{border-bottom:2.5px solid var(--vscode-button-background);transition:.25s background ease}.tabs-header>li.active{color:var(--vscode-tab-activeForeground)}.tabs{display:flex;margin:0;padding:0}.tab{width:100%;flex-direction:column}.line{position:absolute;bottom:0;transition:left .5s ease-in-out,width .5s .1s;height:10px;background-color:#00f;left:0;width:69px;pointer-events:none}body{background-color:transparent;overflow:hidden;padding:0;margin:0}ul{list-style-type:none;margin:0}.sidebar-header{margin:0}.no-content{text-align:center;line-height:35px;font-size:13.5px;flex:1;justify-content:center;align-items:center;display:flex;height:calc(80vh - 110px);margin-left:10px;margin-right:10px;white-space:nowrap;text-overflow:ellipsis;overflow:hidden;user-select:none;cursor:default}.contact-link,.migrate-link{margin-top:40px}.sidebar-item:hover{background-color:var(--vscode-list-hoverBackground)}.sidebar-item.active{background-color:var(--sidebar-selection-background);scroll-margin-bottom:100px}.sidebar-item{border-bottom:.5px solid var(--sidebar-item-border-color)}.header-section{margin-top:3px;display:flex;justify-content:center}#new-request{font-size:13px;margin:0 18px}.env-label{font-weight:500}.filter-section{display:flex;margin-bottom:5px}input.input-filter{border:1px solid var(--tc-border-color);border-radius:13px;padding:3px 15px;margin:auto 8px auto 12px;outline:0}input.input-filter:focus{border:1px solid var(--custom-outline-color)}#environment{margin-left:5px;font-size:12px}.tabs-section{display:flex}.tabs-container{flex:1}.tab-content{height:calc(100vh - 145px);overflow-y:auto;overflow-x:hidden}.topheader{border-bottom:1px solid var(--tc-border-color);font-weight:400;display:flex;justify-content:space-evenly;flex-wrap:nowrap}.topheader>li{flex-grow:inherit;padding:7px 4px;font-size:14px;font-weight:500}@media (max-width:200px){.topheader>li{padding:7px 0}#new-request{margin:0 12px}}.tabs{flex:1;margin-top:10px}#history-content{margin:0;padding:0 0 30px 0}.req-item{padding:6px 10px;cursor:pointer}.req-item.dp-2{border-top:solid 2px var(--custom-drapdrop-highlight)}.req-item.dp-3{border-bottom:solid 2px var(--custom-drapdrop-highlight)}#history-content .req-item{padding-right:10px;padding-left:15px}.first-line{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.sec-line{margin-top:2px;text-overflow:ellipsis;color:var(--sidebar-sec-line-color);font-size:13px;font-weight:350}.mac-os .sec-line{font-size:12.5px;font-weight:300}.method{padding:0 5px;border-radius:5px;font-size:11px;font-weight:500;float:left;margin-top:4px;margin-right:5px}.req-name{word-break:break-all;line-height:22px;max-height:46px;overflow:hidden;text-overflow:ellipsis}.sidebar-name{color:var(--tc-sidebar-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.caret-down .col-name,.col-item .caret:hover .col-name,.sidebar-item:hover .sidebar-name{color:var(--vscode-list-hoverForeground)}.sidebar-item.active .sec-line,.sidebar-item.active .sidebar-name{color:var(--sidebar-selection-color)}.icon-more{width:22px;height:22px;content:"";background-color:var(--tc-sidebar-color);-webkit-mask-repeat:no-repeat;-webkit-mask-size:22px;-webkit-mask-image:url("data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTYiIGhlaWdodD0iMTYiIHZpZXdCb3g9IjAgMCAxNiAxNiIKICB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM3NzciPgogIDxwYXRoIGQ9Ik00IDhhMSAxIDAgMSAxLTIgMCAxIDEgMCAwIDEgMiAwem01IDBhMSAxIDAgMSAxLTIgMCAxIDEgMCAwIDEgMiAwem01IDBhMSAxIDAgMSAxLTIgMCAxIDEgMCAwIDEgMiAweiIvPgo8L3N2Zz4K")}.options{float:right;margin-top:5px;display:none}.options.show{display:inline-block}.req-item .options{margin-top:1px}.req-item:hover .options{display:inline-block}.options svg{fill:#aaa}#collections{margin:0;padding:0 0 30px 0;overflow-y:overlay}#collections .col-item{padding:9px 10px 9px 15px}.col-item.dp-1>.caret{background-color:var(--vscode-button-background);filter:brightness(105%);opacity:.7}.col-item.dp-1>.caret>.sidebar-name{color:#fff}.col-item.dp-2>.caret{border-top:solid 2px var(--vscode-button-background)}.col-item.dp-3>.caret{border-bottom:solid 2px var(--vscode-button-background)}#collections .col-item .caret{margin:-9px -10px -9px -15px;padding:9px 10px 9px 15px;font-size:14px}#collections .col-item .caret,.nested .sidebar-item{margin-left:-100%;padding-left:100%}#collections .col-item .caret:hover{background-color:var(--vscode-list-hoverBackground)}#collections .caret:hover>.options{display:inline-block}#collections .nested{margin-left:-20px;margin-right:-10px}#collections .nested:hover #collections li>.options{display:none}#collections .nested{display:none;margin-top:10px}#collections .folder-item{margin-bottom:10px;padding-left:0;padding-top:0;padding-bottom:0}.folder-item .export-col{display:none}#collections .show{display:block}.nested{padding-left:32px}.nested .req-item,.nested>div{padding-right:10px}.caret{cursor:pointer;-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none}.caret .options{margin-top:0}.icon-arrow{content:"";margin-top:0;width:18px;height:18px;float:left;margin-right:8px;background-color:var(--tc-sidebar-color);-webkit-mask-size:18px;-webkit-mask-repeat:no-repeat;-webkit-mask-image:url("data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTYiIGhlaWdodD0iMTYiIHZpZXdCb3g9IjAgMCAxNiAxNiINCiAgICB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM1NTUiPg0KICAgIDxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBkPSJNMTAuMDcyIDguMDI0TDUuNzE1IDMuNjY3bC42MTgtLjYyTDExIDcuNzE2di42MThMNi4zMzMgMTNsLS42MTgtLjYxOSA0LjM1Ny00LjM1N3oiLz4NCjwvc3ZnPg0K")}.caret-down .icon-arrow{-webkit-transform:rotate(90deg);transform:rotate(90deg)}.icon-folder{content:"";margin-top:1px;width:15px;height:15px;float:left;margin-right:8px;background-color:var(--tc-sidebar-color);-webkit-mask-size:100% 100%;-webkit-mask-repeat:no-repeat;-webkit-mask-image:url("data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iMzAwcHgiIGhlaWdodD0iMjYwcHgiIHZpZXdCb3g9IjAgMCAzMDAgMjYwIiB2ZXJzaW9uPSIxLjEiCiAgICB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciCiAgICB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CiAgICA8IS0tIEdlbmVyYXRvcjogU2tldGNoIDYzLjEgKDkyNDUyKSAtIGh0dHBzOi8vc2tldGNoLmNvbSAtLT4KICAgIDx0aXRsZT5mb2xkZXItY2xvc2U8L3RpdGxlPgogICAgPGRlc2M+Q3JlYXRlZCB3aXRoIFNrZXRjaC48L2Rlc2M+CiAgICA8ZyBpZD0iUGFnZS0xIiBzdHJva2U9Im5vbmUiIHN0cm9rZS13aWR0aD0iMSIgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIj4KICAgICAgICA8ZyBpZD0iZm9sZGVyLWNsb3NlIiBmaWxsPSIjNTU1IiBmaWxsLXJ1bGU9Im5vbnplcm8iPgogICAgICAgICAgICA8cGF0aCBkPSJNMjI1LjU1NTU1NiwxMzggTDc0LjQ0NDQ0NDQsMTM4IEM2OS4yMjE2NjY3LDEzOCA2NSwxMzUuNzYgNjUsMTMzIEM2NSwxMzAuMjQgNjkuMjIxNjY2NywxMjggNzQuNDQ0NDQ0NCwxMjggTDIyNS41NTU1NTYsMTI4IEMyMzAuNzc4MzMzLDEyOCAyMzUsMTMwLjI0IDIzNSwxMzMgQzIzNSwxMzUuNzYgMjMwLjc3ODMzMywxMzggMjI1LjU1NTU1NiwxMzgiIGlkPSJQYXRoIj48L3BhdGg+CiAgICAgICAgICAgIDxwYXRoIGQ9Ik0yMCw3MCBDMTQuNDg1LDcwIDEwLDc0LjQ4NSAxMCw4MCBMMTAsMjQwIEMxMCwyNDUuNTE1IDE0LjQ4NSwyNTAgMjAsMjUwIEwyODAsMjUwIEMyODUuNTE1LDI1MCAyOTAsMjQ1LjUxNSAyOTAsMjQwIEwyOTAsODAgQzI5MCw3NC40ODUgMjg1LjUxNSw3MCAyODAsNzAgTDIwLDcwIFogTTI4MCwyNjAgTDIwLDI2MCBDOC45NywyNjAgMCwyNTEuMDMgMCwyNDAgTDAsODAgQzAsNjguOTcgOC45Nyw2MCAyMCw2MCBMMjgwLDYwIEMyOTEuMDMsNjAgMzAwLDY4Ljk3IDMwMCw4MCBMMzAwLDI0MCBDMzAwLDI1MS4wMyAyOTEuMDMsMjYwIDI4MCwyNjAgTDI4MCwyNjAgWiIgaWQ9IlNoYXBlIj48L3BhdGg+CiAgICAgICAgICAgIDxwYXRoIGQ9Ik0yNzUsNzAgQzI3Mi4yMzUsNzAgMjcwLDY3Ljc2IDI3MCw2NSBMMjcwLDUwIEMyNzAsNDQuNDg1IDI2NS41MTUsNDAgMjYwLDQwIEwxMjIuNjA1LDQwIEMxMTkuNDI1LDQwIDExNi40NTUsMzguNTc1IDExNC40NywzNi4wOSBMOTUuMDksMTEuODY1IEM5NC4xNCwxMC42OCA5Mi43MjUsMTAgOTEuMjA1LDEwIEw0MCwxMCBDMzQuNDg1LDEwIDMwLDE0LjQ4NSAzMCwyMCBMMzAsNjUgQzMwLDY3Ljc2IDI3Ljc2NSw3MCAyNSw3MCBDMjIuMjM1LDcwIDIwLDY3Ljc2IDIwLDY1IEwyMCwyMCBDMjAsOC45NyAyOC45NywwIDQwLDAgTDkxLjIwNSwwIEM5NS43NzUsMCAxMDAuMDQsMi4wNSAxMDIuODk1LDUuNjIgTDEyMi4yNzUsMjkuODQgTDI2MCwzMCBDMjcxLjAzLDMwIDI4MCwzOC45NyAyODAsNTAgTDI4MCw2NSBDMjgwLDY3Ljc2IDI3Ny43NjUsNzAgMjc1LDcwIiBpZD0iUGF0aCI+PC9wYXRoPgogICAgICAgIDwvZz4KICAgIDwvZz4KPC9zdmc+")}.caret-down .icon-folder{-webkit-mask-image:url("data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iMzAwcHgiIGhlaWdodD0iMjUwcHgiIHZpZXdCb3g9IjAgMCAzMDAgMjUwIiB2ZXJzaW9uPSIxLjEiCiAgICB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciCiAgICB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CiAgICA8IS0tIEdlbmVyYXRvcjogU2tldGNoIDYzLjEgKDkyNDUyKSAtIGh0dHBzOi8vc2tldGNoLmNvbSAtLT4KICAgIDx0aXRsZT5mb2xkZXItb3BlbjwvdGl0bGU+CiAgICA8ZGVzYz5DcmVhdGVkIHdpdGggU2tldGNoLjwvZGVzYz4KICAgIDxnIGlkPSJQYWdlLTEiIHN0cm9rZT0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIxIiBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPgogICAgICAgIDxnIGlkPSJmb2xkZXItb3BlbiIgZmlsbD0iIzU1NSIgZmlsbC1ydWxlPSJub256ZXJvIj4KICAgICAgICAgICAgPHBhdGggZD0iTTI0MC41NTU1NTYsMTM0IEw4OS40NDQ0NDQ0LDEzNCBDODQuMjIxNjY2NywxMzQgODAsMTMxLjc2NSA4MCwxMjkgQzgwLDEyNi4yMzUgODQuMjIxNjY2NywxMjQgODkuNDQ0NDQ0NCwxMjQgTDI0MC41NTU1NTYsMTI0IEMyNDUuNzc4MzMzLDEyNCAyNTAsMTI2LjIzNSAyNTAsMTI5IEMyNTAsMTMxLjc2NSAyNDUuNzc4MzMzLDEzNCAyNDAuNTU1NTU2LDEzNCIgaWQ9IlBhdGgiPjwvcGF0aD4KICAgICAgICAgICAgPHBhdGggZD0iTTUwLjA2MzUsODAgQzQ2Ljc3ODUsODAgNDMuOTE4NSw4Mi4zIDQzLjI2MzUsODUuNDY1IEwxMi43MTg1LDIzMi40MzUgQzEyLjMyODUsMjM0LjI5NSAxMi43OTg1LDIzNi4yMSAxMy45OTM1LDIzNy42ODUgQzE1LjE5MzUsMjM5LjE1NSAxNi45Njg1LDI0MCAxOC44Njg1LDI0MCBMMjQzLjQ4ODUsMjQwIEMyNTIuMDczNSwyNDAgMjU5LjU3ODUsMjMzLjg5NSAyNjEuMzIzNSwyMjUuNDkgTDI4OS44NTM1LDg4LjIxIEMyOTAuMjY4NSw4Ni4yMSAyODkuNzYzNSw4NC4xNSAyODguNDczNSw4Mi41NjUgQzI4Ny4xNDM1LDgwLjkzNSAyODUuMTY4NSw4MCAyODMuMDUzNSw4MCBMNTAuMDYzNSw4MCBaIE0yNDMuNDg4NSwyNTAgTDE4Ljg2ODUsMjUwIEMxMy45NDM1LDI1MCA5LjM0MzUsMjQ3LjgxNSA2LjIzODUsMjQzLjk5NSBDMy4xMzM1LDI0MC4xNzUgMS45MjM1LDIzNS4yMjUgMi45MjM1LDIzMC40MDUgTDMzLjQ2ODUsODMuNDM1IEMzNS4wODM1LDc1LjY1IDQyLjA2MzUsNzAgNTAuMDYzNSw3MCBMMjgzLjA1MzUsNzAgQzI4OC4xOTM1LDcwIDI5Mi45OTM1LDcyLjI4IDI5Ni4yMjM1LDc2LjI1IEMyOTkuNDI4NSw4MC4xODUgMzAwLjY3MzUsODUuMjg1IDI5OS42NDg1LDkwLjI0IEwyNzEuMTE4NSwyMjcuNTIgQzI2OC40MTM1LDI0MC41NDUgMjU2Ljc5MzUsMjUwIDI0My40ODg1LDI1MCBMMjQzLjQ4ODUsMjUwIFoiIGlkPSJTaGFwZSI+PC9wYXRoPgogICAgICAgICAgICA8cGF0aCBkPSJNMTEuOTg3NSwyNDcuNjQ2NSBDMTEuMDY3NSwyNDcuNjQ2NSAxMC4xNDI1LDI0Ny4zOTY1IDkuMzEyNSwyNDYuODY2NSBDMy40ODI1LDI0My4xNjY1IDAuMDAyNSwyMzYuODYxNSAwLjAwMjUsMjMwLjAwMTUgTDAuMDAyNSwyMC4wMDE1IEMwLjAwMjUsOC45NzE1IDguOTY3NSwwLjAwMTUgMjAuMDAyNSwwLjAwMTUgTDc2LjIwNzUsMC4wMDE1IEM4MC43Nzc1LDAuMDAxNSA4NS4wMzI1LDIuMDQ2NSA4Ny44OTc1LDUuNjE2NSBMMTA3LjI3NzUsMjkuODM2NSBMMjQ1LjAwMjUsMzAuMDAxNSBDMjU2LjAzMjUsMzAuMDAxNSAyNjUuMDAyNSwzOC45NzE1IDI2NS4wMDI1LDUwLjAwMTUgTDI2NS4wMDI1LDc1LjAwMTUgQzI2NS4wMDI1LDc3Ljc2MTUgMjYyLjc2MjUsODAuMDAxNSAyNjAuMDAyNSw4MC4wMDE1IEMyNTcuMjM3NSw4MC4wMDE1IDI1NS4wMDI1LDc3Ljc2MTUgMjU1LjAwMjUsNzUuMDAxNSBMMjU1LjAwMjUsNTAuMDAxNSBDMjU1LjAwMjUsNDQuNDg2NSAyNTAuNTEyNSw0MC4wMDE1IDI0NS4wMDI1LDQwLjAwMTUgTDEwNy42MDc1LDQwLjAwMTUgQzEwNC40Mjc1LDQwLjAwMTUgMTAxLjQ2MjUsMzguNTc2NSA5OS40Njc1LDM2LjA5MTUgTDgwLjA4NzUsMTEuODY2NSBDNzkuMTQyNSwxMC42NzY1IDc3LjcyMjUsMTAuMDAxNSA3Ni4yMDc1LDEwLjAwMTUgTDIwLjAwMjUsMTAuMDAxNSBDMTQuNDg3NSwxMC4wMDE1IDEwLjAwMjUsMTQuNDg2NSAxMC4wMDI1LDIwLjAwMTUgTDEwLjAwMjUsMjMwLjAwMTUgQzEwLjAwMjUsMjMzLjQxNjUgMTEuNzQ3NSwyMzYuNTY2NSAxNC42NzI1LDIzOC40MjY1IEMxNy4wMDI1LDIzOS45MDY1IDE3LjY5NzUsMjQyLjk5NjUgMTYuMjEyNSwyNDUuMzI2NSBDMTUuMjU3NSwyNDYuODI2NSAxMy42NDI1LDI0Ny42NDY1IDExLjk4NzUsMjQ3LjY0NjUiIGlkPSJQYXRoIj48L3BhdGg+CiAgICAgICAgPC9nPgogICAgPC9nPgo8L3N2Zz4=")}.dp-1>.caret-down>.icon-arrow,.dp-1>.caret-down>.icon-folder,.dp-1>.caret>.icon-arrow,.dp-1>.caret>.icon-folder{filter:brightness(10)}.caret__::before{content:"\\25B6";color:#777;display:inline-block;margin-right:6px;font-size:13px}.caret---down::before{-ms-transform:rotate(90deg);-webkit-transform:rotate(90deg);transform:rotate(90deg)}#environment-content .sidebar-item{border-bottom:none}.env-item{padding:9px 10px 9px 15px;font-size:14px;cursor:pointer}.env-item.dp-2{border-top:solid 2px var(--custom-drapdrop-highlight)}.env-item.dp-3{border-bottom:solid 2px var(--custom-drapdrop-highlight)!important}.env-item .options{margin-left:auto;order:2;margin-top:0}.env-item:hover .options{display:inline-block}.env-name{margin-left:30px}.env-name::after{content:"\\2605";color:var(--vscode-button-background);margin-left:0;font-size:15px;visibility:hidden}.env-item.active .env-name::after{color:var(--sidebar-selection-color)}.vscode-dark .env-name::after{filter:brightness(1.3)}.mac-os .env-name::after{font-size:13px}.selected .env-name::after{visibility:visible}.selected .set-default-env{display:none}.icon-env{content:"";margin-top:0;width:24px;height:24px;float:left;background-color:var(--tc-sidebar-color);-webkit-mask-repeat:no-repeat;-webkit-mask-size:24px;-webkit-mask-image:url("data:image/svg+xml;base64,PHN2ZyBoZWlnaHQ9JzMwMHB4JyB3aWR0aD0nMzAwcHgnICBmaWxsPSIjNjY2NjY2IiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiB2ZXJzaW9uPSIxLjEiIHg9IjBweCIgeT0iMHB4IiB2aWV3Qm94PSIwIDAgMTAwIDEwMCIgZW5hYmxlLWJhY2tncm91bmQ9Im5ldyAwIDAgMTAwIDEwMCIgeG1sOnNwYWNlPSJwcmVzZXJ2ZSI+PGc+PHJlY3QgeD0iNDUuNzkyIiB5PSIzMS44MTIiIHdpZHRoPSIyNC4wMSIgaGVpZ2h0PSI0LjEwNCI+PC9yZWN0PjxyZWN0IHg9IjQ1Ljc5MiIgeT0iNDAuNzkyIiB3aWR0aD0iMzAuMTIzIiBoZWlnaHQ9IjQuMTA0Ij48L3JlY3Q+PHJlY3QgeD0iMjUuODY0IiB5PSIzMS44MTIiIHdpZHRoPSIxNS42MjciIGhlaWdodD0iMTMuMDg1Ij48L3JlY3Q+PHJlY3QgeD0iNDUuNzkiIHk9IjU1LjEwNCIgd2lkdGg9IjI0LjAxMiIgaGVpZ2h0PSI0LjEwNCI+PC9yZWN0PjxyZWN0IHg9IjQ1Ljc5MiIgeT0iNjQuMDg1IiB3aWR0aD0iMzAuMTIzIiBoZWlnaHQ9IjQuMTA0Ij48L3JlY3Q+PHJlY3QgeD0iMjUuODY0IiB5PSI1NS4xMDQiIHdpZHRoPSIxNS42MjciIGhlaWdodD0iMTMuMDg0Ij48L3JlY3Q+PC9nPjwvc3ZnPg==")}.mac-os .icon-env{margin-top:-2px}.icon-menu{content:"";margin-right:10px;width:17px;height:17px;margin-top:3.5px;cursor:pointer;background-color:var(--tc-sidebar-color);-webkit-mask-image:url("data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDgiIGhlaWdodD0iNDgiIHZpZXdCb3g9IjAgMCA0OCA0OCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTYgOEM1LjQ2OTU3IDggNC45NjA4NiA4LjE1ODA2IDQuNTg1NzkgOC40MzkzNkM0LjIxMDcxIDguNzIwNjcgNCA5LjEwMjE4IDQgOS41QzQgOS44OTc4MiA0LjIxMDcxIDEwLjI3OTMgNC41ODU3OSAxMC41NjA2QzQuOTYwODYgMTAuODQxOSA1LjQ2OTU3IDExIDYgMTFINDJDNDIuNTMwNCAxMSA0My4wMzkxIDEwLjg0MTkgNDMuNDE0MiAxMC41NjA2QzQzLjc4OTMgMTAuMjc5MyA0NCA5Ljg5NzgyIDQ0IDkuNUM0NCA5LjEwMjE4IDQzLjc4OTMgOC43MjA2NyA0My40MTQyIDguNDM5MzZDNDMuMDM5MSA4LjE1ODA2IDQyLjUzMDQgOCA0MiA4SDZaIiBmaWxsPSJibGFjayIvPgo8cGF0aCBkPSJNNiAzNkM1LjQ2OTU3IDM2IDQuOTYwODYgMzYuMTU4MSA0LjU4NTc5IDM2LjQzOTRDNC4yMTA3MSAzNi43MjA3IDQgMzcuMTAyMiA0IDM3LjVDNCAzNy44OTc4IDQuMjEwNzEgMzguMjc5MyA0LjU4NTc5IDM4LjU2MDZDNC45NjA4NiAzOC44NDE5IDUuNDY5NTcgMzkgNiAzOUg0MkM0Mi41MzA0IDM5IDQzLjAzOTEgMzguODQxOSA0My40MTQyIDM4LjU2MDZDNDMuNzg5MyAzOC4yNzkzIDQ0IDM3Ljg5NzggNDQgMzcuNUM0NCAzNy4xMDIyIDQzLjc4OTMgMzYuNzIwNyA0My40MTQyIDM2LjQzOTRDNDMuMDM5MSAzNi4xNTgxIDQyLjUzMDQgMzYgNDIgMzZINloiIGZpbGw9ImJsYWNrIi8+CjxwYXRoIGQ9Ik02IDIyQzUuNDY5NTcgMjIgNC45NjA4NiAyMi4xNTgxIDQuNTg1NzkgMjIuNDM5NEM0LjIxMDcxIDIyLjcyMDcgNCAyMy4xMDIyIDQgMjMuNUM0IDIzLjg5NzggNC4yMTA3MSAyNC4yNzkzIDQuNTg1NzkgMjQuNTYwNkM0Ljk2MDg2IDI0Ljg0MTkgNS40Njk1NyAyNSA2IDI1SDQyQzQyLjUzMDQgMjUgNDMuMDM5MSAyNC44NDE5IDQzLjQxNDIgMjQuNTYwNkM0My43ODkzIDI0LjI3OTMgNDQgMjMuODk3OCA0NCAyMy41QzQ0IDIzLjEwMjIgNDMuNzg5MyAyMi43MjA3IDQzLjQxNDIgMjIuNDM5NEM0My4wMzkxIDIyLjE1ODEgNDIuNTMwNCAyMiA0MiAyMkg2WiIgZmlsbD0iYmxhY2siLz4KPC9zdmc+Cg==");-webkit-mask-repeat:no-repeat;-webkit-mask-size:17px}.filter-section .dropdown-right .dropdown-content{right:5px}\n            </style>\n            <style id="_cus-tree-style">\n                ${o}\n            </style>\n            <style id="_cus-date-style">\n                ${u}\n            </style>\n        </head>\n        <body class="${b.CommonUtil.macOsBodyClass}">\n        <div class="sidebar-header">\n            <div class="header-section">\n                <button title="New Request" id="new-request">New Request</button>\n            </div>          \n        </div>\n        <div class="tabs-section">\n            <div class="tabs-container">\n                    <ul class="tabs-header topheader">\n                        <li class="${l}" id="tab-activity">Activity</li>\n                        <li class="${s}" id="tab-collections">Collections</li>\n                        <li class="${d}">Env</li>\n                    </ul>\n                    <ul class="tabs">\n                        <li class="tab">                   \n                            <div class="filter-section">\n                                <input placeholder="filter activity" title="filter activity" value="" class="input-filter" id="input-fl-history" type="text"/>\n                                <div class="dropdown dropdown-right">\n                                    <div data-id="activity-menu" title="Menu" class="icon-menu dropdown-trigger"></div>\n                                    <div id="activity-menu" class="dropdown-content">\n                                        <a class="import-curl" href="#" title="Import Curl">Import cURL</a>\n                                        <a class="clear-activity" href="#" title="Clear All Activity">Clear Activity</a>\n                                    </div>\n                                </div>\n                            </div>\n                            <div id="history-wrapper">\n                                <div id="history-content" class="tab-content">\n                                    ${t}\n                                </div>\n                            </div>\n                        </li>\n                         <li class="tab">\n                            <div class="filter-section">\n                                <input placeholder="filter collections" title="filter collections" value="" class="input-filter" id="input-fl-collection" type="text"/>\n                                <div class="dropdown dropdown-right">\n                                    <div data-id="col-menu" title="Menu" class="icon-menu dropdown-trigger"></div>\n                                    <div id="col-menu" class="dropdown-content">\n                                        <a class="new-col" href="#" title="New Collection">New Collection</a>\n                                        <div class="divider"></div>\n                                        <a class="import-col" href="#" title="Import Collection">Import</a>\n                                        <a class="import-col-url" href="#" title="Import Collection From Url">Import from URL</a>\n                                    </div>\n                                </div>                            \n                            </div>\n                            <div id="collection-wrapper">\n                                <div id="collections" class="tab-content" data-csort="${r}">\n                                    ${n}\n                                </div>\n                            </div>\n                         </li>\n                        <li class="tab">  \n                            <div class="filter-section env-filter">\n                                <input placeholder="filter environment" title="filter environment" value="" class="input-filter" id="input-fl-environment" type="text"/>\n                                <div class="dropdown dropdown-right">\n                                    <div data-id="env-menu" title="Menu" class="icon-menu dropdown-trigger"></div>\n                                    <div id="env-menu" class="dropdown-content">\n                                        <a class="new-env" href="#" title="New Environment">New Environment</a>\n                                        <div class="divider"></div>\n                                        <a class="gbl-env" href="#" title="Enable Global Environment">Global Environment</a>\n                                        <a class="local-env" href="#" title="Enable Local Environment">Local Environment</a>\n                                        <div class="divider"></div>\n                                        <a class="import-env" href="#" title="Import Environment">Import</a>\n                                        <a class="import-env-url" href="#" title="Import Environment From Url">Import from URL</a>\n                                    </div>\n                                </div>\n                            </div>\n                           \n                            <div id="environment-content" class="tab-content" data-esort="${a}">\n                                    ${i}\n                            </div>\n                        </li>\n                    </ul>\n\n                    \x3c!-- <div class="line"></div> --\x3e\n            </div>\n        </div>\n            <script nonce="${f}">\n                const vscode = acquireVsCodeApi();\n            <\/script>\n\n            ${(0, v.getScriptTagsHtml)(['dist/jsbundles/sidebar.bundle.js'], this._extensionUri, e, f)}\n        </body>\n        </html>`;
  }
  async postMessageToWebview(e) {
    await this._view?.webview.postMessage(e);
  }
}
exports.default = x;
x.viewType = c.Views.VIEW_ID_SIDEBAR;
