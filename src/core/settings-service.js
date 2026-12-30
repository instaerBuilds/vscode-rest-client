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
const o = __importStar(require('path'));
const c = __importStar(require('vscode'));
const u = require('vscode');
const l = __importDefault(require('os'));
const p = require('../constants.js');
const d = require('../panels/webview-common.js');
const h = require('./index.js');
const f = require('./app-constants.js');
const m = require('../panels/theme-data.js');
const v = __importDefault(require('../utils/crypto-util.js'));
exports.default = class {
  static initialize(e) {
    if (e.extensionMode == c.ExtensionMode.Development) {
      h.AppSettings.isDevMode = true;
    }
  }
  static registerConfigWatcher(e) {
    e.subscriptions.push(
      u.workspace.onDidChangeConfiguration(() => {
        this.loadSettings(true);
      })
    );
  }
  static loadSettings(e = false) {
    h.AppSettings.excludeProxyHostList = [];
    h.AppSettings.requestTimeout = undefined;
    let t = false;
    var n = u.workspace.getConfiguration(f.SettingKeys.httpConfigSection);
    var i = u.workspace.getConfiguration(f.SettingKeys.extensionConfigSection);
    h.AppSettings.saveToWorkspace = i.get(f.SettingKeys.saveToWorkspace);
    h.AppSettings.saveToWorkspace ||= i.get(f.SettingKeys.loadFromProject);
    h.AppSettings.followRedirects = i.get(f.SettingKeys.followRedirects);
    h.AppSettings.httpVersionSetting = i.get(f.SettingKeys.httpVersionSetting);
    h.AppSettings.saveRequestOnSend = i.get(f.SettingKeys.saveRequestOnSend);
    h.AppSettings.responseLimit = i.get(f.SettingKeys.responseLimit) ?? 2;
    h.AppSettings.editorFontSize = i.get(f.SettingKeys.editorFontSize) ?? 0;
    h.AppSettings.indentSize = i.get(f.SettingKeys.indentSize) ?? 2;
    h.AppSettings.requestLayout = i.get(f.SettingKeys.requestLayout);
    h.AppSettings.httpLibrary = i.get(f.SettingKeys.httpLibrary);
    h.AppSettings.saveTokenPerEnvironment = i.get(f.SettingKeys.saveTokenPerEnvironment);
    h.DataFileUtil.saveTokenPerEnvironment = h.AppSettings.saveTokenPerEnvironment;
    h.AppSettings.customMethods = i.get(f.SettingKeys.customMethods);
    h.AppSettings.showActivityFromCollection = i.get(f.SettingKeys.showActivityFromCollection);
    h.AppSettings.defaultURL = i.get(f.SettingKeys.defaultURL);
    h.AppSettings.ContentTypeHeader = i.get(f.SettingKeys.ContentTypeHeader);
    h.AppSettings.previewFeatures = i.get(f.SettingKeys.previewFeatures);
    h.AppSettings.autoRunCurl = i.get(f.SettingKeys.autoRunCurl);
    h.AppSettings.defaultTab = i.get(f.SettingKeys.defaultTab);
    h.AppSettings.testValueColumnWidth = i.get(f.SettingKeys.testValueColumnWidth) ?? 30;
    h.AppSettings.multiRootWorkspaceName = i.get(f.SettingKeys.multiRootWorkspaceName);
    h.AppSettings.htmlReportResponseLimit = i.get(f.SettingKeys.htmlReportResponseLimit) ?? 100;
    h.AppSettings.editorVariableHighlight = i.get(f.SettingKeys.editorVariableHighlight) ?? true;
    h.AppSettings.defaultURL ||= i.get(f.SettingKeys.legacyDefaultUrl);
    if (h.AppSettings.showActivityFromCollection === undefined) {
      h.AppSettings.showActivityFromCollection = i.get(f.SettingKeys.legacyShowActivityFromCollection);
    }
    let r = h.AppSettings.sidebarTreeIndentation;
    h.AppSettings.sidebarTreeIndentation = i.get(f.SettingKeys.sidebarTreeIndentation) ?? 0;
    if (r != h.AppSettings.sidebarTreeIndentation && e) {
      (0, d.executeVscodeCommand)(p.Commands.SIDEBAR_STYLE);
    }
    let a = h.AppSettings.sidebarLayout;
    h.AppSettings.sidebarLayout = i.get(f.SettingKeys.sidebarLayout);
    if (a != h.AppSettings.sidebarLayout && e) {
      (0, d.executeVscodeCommand)(p.Commands.SIDEBAR_STYLE);
    }
    let s = i.get(f.SettingKeys.requestTimeout);
    if (s && s !== 0) {
      h.AppSettings.requestTimeout = s;
    }
    let c = i.get(f.SettingKeys.customLocation);
    let m = h.AppSettings.customLocation;
    if (c) {
      if (c.startsWith(f.SettingKeys.homePathPlaceholder)) {
        let e = l.default.homedir();
        let t = c.split(f.SettingKeys.homePathPlaceholder)[1];
        let n = o.join(e + t);
        h.AppSettings.customLocation = n;
      } else {
        h.AppSettings.customLocation = c;
      }
    } else {
      h.AppSettings.customLocation = undefined;
    }
    if (m != h.AppSettings.customLocation) {
      t = true;
    }
    let b = i.get(f.SettingKeys.excludeProxyHostList);
    if (b) {
      h.AppSettings.excludeProxyHostList = b.split(',');
    }
    var y = u.workspace.workspaceFolders;
    h.AppSettings.workspaceRelativePath = i.get(f.SettingKeys.workspaceRelativePath);
    let g = h.AppSettings.workspaceRelativePath;
    let w = h.AppSettings.workspaceDataPath;
    h.AppSettings.workspaceDataPath = undefined;
    h.DataFileUtil.workspaceFolderPath = '';
    h.AppSettings.isMultiRootWorkspace = false;
    if (h.AppSettings.saveToWorkspace && y) {
      if (y.length > 1) {
        h.AppSettings.isMultiRootWorkspace = true;
      }
      if (h.AppSettings.multiRootWorkspaceName && y.length != 1) {
        let e = y.find((e) => e.name == h.AppSettings.multiRootWorkspaceName);
        if (e) {
          h.AppSettings.workspaceDataPath = g ? o.join(e.uri.fsPath, g, f.SettingKeys.workspaceDataDir) : o.join(e.uri.fsPath, f.SettingKeys.workspaceDataDir);
          h.DataFileUtil.workspaceFolderPath = e.uri.fsPath;
        } else {
          h.Logger.logError(p.Messages.MULTI_ROOT_FOLDER_NOT_FOUND.replace(p.Messages.FORMAT_PLACEHOLDER, h.AppSettings.multiRootWorkspaceName));
          h.AppSettings.multiRootWorkspaceName = undefined;
        }
      } else if (y.length > 0) {
        h.AppSettings.workspaceDataPath = g ? o.join(y[0].uri.fsPath, g, f.SettingKeys.workspaceDataDir) : o.join(y[0].uri.fsPath, f.SettingKeys.workspaceDataDir);
        h.DataFileUtil.workspaceFolderPath = y[0].uri.fsPath;
      }
    } else {
      h.AppSettings.workspaceDataPath = undefined;
    }
    if (w != h.AppSettings.workspaceDataPath) {
      t = true;
    }
    if (t && e) {
      v.default.reloadData(true);
    }
    h.AppSettings.proxyStrictSSL = n.get(f.SettingKeys.proxyStrictSSL, false);
    h.AppSettings.proxySetting = n.get(f.SettingKeys.proxySetting);
    try {
      h.AppSettings.certificates = i.get(f.SettingKeys.certificates);
      h.AppSettings.certificates?.forEach((e) => {
        if (y && y.length > 0) {
          e.certPath = this.resolveAbsolutePath(e.certPath, y[0].uri.fsPath);
          e.keyPath = this.resolveAbsolutePath(e.keyPath, y[0].uri.fsPath);
          e.pfxPath = this.resolveAbsolutePath(e.pfxPath, y[0].uri.fsPath);
        }
      });
    } catch (e) {}
  }
  static resolveAbsolutePath(e, t) {
    if (e) {
      if (o.isAbsolute(e)) {
        return e;
      } else {
        return o.join(t, e);
      }
    }
  }
  static async saveCliThemeData(e) {
    try {
      let t;
      if (e) {
        let n = await (0, m.getThemeData)(e, d.ThemeConstants.Cli);
        n.constant = f.MiscConstants.ColorGreen;
        let i = JSON.stringify(n);
        t = h.FilterApplier.applyBtoa(i);
      }
      let n = await h.CacheFileStore.readCacheData();
      n.globalPath = h.AppSettings.globalStoragePath || '';
      n.thData = t || undefined;
      n.tempData = undefined;
      await h.CacheFileStore.saveData(n);
    } catch (e) {}
  }
  static async refreshCliThemeData() {
    try {
      let e = await h.CacheFileStore.readCacheData();
      let t = e.thData;
      let n = t ? JSON.parse(h.FilterApplier.applyAtob(t)) : {};
      n.constant = f.MiscConstants.ColorGreen;
      let i = JSON.stringify(n);
      let r = h.FilterApplier.applyBtoa(i);
      e.thData = r;
      await h.CacheFileStore.saveData(e);
    } catch (e) {}
  }
  static async setMultiRootWorkspaceName(e) {
    if (!e) {
      return;
    }
    h.AppSettings.multiRootWorkspaceName = e.name;
    let t = u.workspace.getConfiguration(f.SettingKeys.extensionConfigSection);
    await t.update(f.SettingKeys.multiRootWorkspaceName, e.name, c.ConfigurationTarget.Workspace);
  }
};
