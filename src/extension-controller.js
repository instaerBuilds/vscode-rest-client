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
const o = __importDefault(require('./panels/request-panel.js'));
const c = __importStar(require('vscode'));
const u = require('./models/request-model.js');
const l = __importDefault(require('./panels/sidebar-provider.js'));
const p = __importDefault(require('./panels/add-to-collection-panel.js'));
const d = __importDefault(require('./panels/environment-panel.js'));
const h = require('uuid');
const f = require('./constants.js');
const m = __importDefault(require('./panels/collection-settings-panel.js'));
const v = __importDefault(require('./panels/activity-view-service.js'));
const b = __importDefault(require('./panels/oauth2-flows.js'));
const y = require('./utils/shared-constants.js');
const g = require('./panels/html-util.js');
const w = __importDefault(require('./io/postman-exporter.js'));
const k = __importDefault(require('./io/import-export-service.js'));
const j = __importDefault(require('./panels/markdown-preview-panel.js'));
const x = __importDefault(require('./codegen/code-generator.js'));
const E = require('./codegen/language-list.js');
const S = require('./panels/docs-tab-html.js');
const T = __importDefault(require('./core/user-preferences.js'));
const O = require('./panels/theme-data.js');
const _ = __importDefault(require('./codegen/code-highlighter.js'));
const D = __importDefault(require('chokidar'));
const C = require('./panels/webview-common.js');
const N = require('./core/index.js');
const A = require('./models/response-data-model.js');
const R = __importDefault(require('./core/log-writer.js'));
const I = __importDefault(require('./core/settings-service.js'));
const P = require('./core/app-constants.js');
const M = require('./core/cli-message-types.js');
const L = require('./engine/run-source.js');
const q = require('./panels/webview-panel-commands.js');
const z = require('./engine/request-helper.js');
const V = __importDefault(require('./panels/run-collection-panel.js'));
const H = __importDefault(require('./core/url-history-store.js'));
const $ = __importDefault(require('./utils/crypto-util.js'));
const J = __importDefault(require('./panels/cookie-manager-panel.js'));
class G {
  constructor(e) {
    this.detachedPanels = [];
    this.extensionContext = e;
    this.extensionRootUri = e.extensionUri;
    this.httpClient = new N.HttpClient();
    this.codegen = new x.default();
    this.typeGenerator = new _.default();
  }
  async initialize() {
    N.Logger.initialize(new R.default());
    await this.initExtensionState(this.extensionContext);
    await this.configureDataDirectories(this.extensionContext);
    await this.setupSidebar();
    this.registerPanelCommands();
    this.registerRequestCommands();
    let e = c.Uri.joinPath(this.extensionContext.extensionUri, f.PLUGIN_MANAGER_PATH).fsPath;
    N.ScriptPackageManager.initPackageManager(e);
    N.CookieStore.initialize();
    await this.startDataDirWatcher();
    await N.CacheFileStore.loadCacheData();
    if (N.AppSettings.previewFeatures) {
      N.HttpClient.preferIpv4Dns();
    }
  }
  async initExtensionState(e) {
    I.default.initialize(e);
    I.default.loadSettings();
    T.default.loadUserPreferences(e);
  }
  async onSidebarLoaded() {
    await this.initFileStores(this.extensionContext);
    await H.default.init(this.extensionContext);
    await N.OAuthTokenStore.initTokenStore(new N.TokenStateStorage());
    k.default.registerImportProcessors();
    this.createEnvStatusBarItem();
    await N.ActivityStore.trimHistory();
    this.updateEnvStatusBar();
    await this.openReleaseNotesIfUpdated();
    this.watchCliCacheFile();
    I.default.registerConfigWatcher(this.extensionContext);
  }
  async initFileStores(e) {
    let t = N.AppSettings.globalStoragePath || e.globalStorageUri.fsPath;
    let n = N.CommonUtil.getResponsesFilePath(t);
    await N.FileUtil.removeIfExists(n);
    await N.ResponseStore.initStore(n);
    await N.LocalEnvironmentStore.initStore(N.CommonUtil.getLocalEnvironmentFilePath(t));
    N.CommonUtil.requestFilesDir = N.CommonUtil.getTempFilesDirPath(t);
    N.CommonUtil.responseFilesDir = N.CommonUtil.getResponseFilesDirPath(t);
    await N.FileUtil.emptyDirectory(N.CommonUtil.requestFilesDir);
    await N.FileUtil.emptyDirectory(N.CommonUtil.responseFilesDir);
  }
  async reloadData(e) {
    if (e) {
      I.default.loadSettings();
    }
    await this.configureDataDirectories(this.extensionContext, true);
    if (e) {
      await this.reloadCommonDb();
    }
    await this.sidebarProvider?.reloadData();
    if (e) {
      this.updateEnvStatusBar();
      await this.startDataDirWatcher();
    }
    await this.reloadAllPanels();
  }
  async reloadCommonDb() {
    let e = this.extensionContext.globalStorageUri.fsPath;
    await N.ResponseStore.initStore(N.CommonUtil.getResponsesFilePath(e));
    await N.LocalEnvironmentStore.initStore(N.CommonUtil.getLocalEnvironmentFilePath(e));
  }
  async configureDataDirectories(e, t = false) {
    let n = e.globalStorageUri.fsPath;
    N.AppSettings.globalStoragePath = e.globalStorageUri.fsPath;
    if (N.AppSettings.workspaceDataPath) {
      n = N.AppSettings.workspaceDataPath;
      N.DataFileUtil.filePathsBaseDir = n;
    } else if (N.AppSettings.customLocation) {
      n = N.AppSettings.customLocation;
      N.DataFileUtil.filePathsBaseDir = n;
    }
    N.DataFileUtil.dataDirectoryPath = n;
    N.TokenStateStore.currentWorkspacePath = n;
    let i = N.CommonUtil.getActivityFilePath(n);
    let r = N.CommonUtil.getCollectionFilePath(n);
    let a = N.CommonUtil.getEnvironmentFilePath(n);
    if (N.FileUtil.pathExists(a) || N.FileUtil.pathExists(r)) {
      N.AppSettings.upgradeDb = true;
    }
    await N.ActivityStore.initStore(i);
    N.CollectionStore.setDirectoryPath(n);
    N.EnvironmentStore.setDirectoryPath(n);
    if (t) {
      await this.sidebarProvider?.loadCollectionsAndEnvironments();
    }
    $.default.logSettings();
  }
  async setupSidebar() {
    const e = new l.default(this.extensionContext.extensionUri);
    this.extensionContext.subscriptions.push(
      C.vscodeWindow.registerWebviewViewProvider(l.default.viewType, e, {
        webviewOptions: {
          retainContextWhenHidden: true
        }
      })
    );
    this.sidebarProvider = e;
    this.registerExtensionCommand(f.Commands.reloadSidebar, async (e = true) => {
      await this.reloadData(e);
    });
    this.registerExtensionCommand(f.Commands.HIGHLIGHT_SIDEBAR_REQUEST, async (e) => {
      await this.sidebarProvider?.highlightRequestInSidebar(e);
    });
    this.registerExtensionCommand(f.Commands.HIGHLIGHT_SIDEBAR_ENV, async (e) => {
      await this.sidebarProvider?.highlightEnvironmentInSidebar(e);
    });
    this.registerExtensionCommand(f.Commands.CHANGE_ENV, async () => {
      await this.changeEnvironment();
    });
    this.registerExtensionCommand(f.Commands.UPDATE_ENV_STATUSBAR, (e) => {
      this.updateEnvStatusBar(e);
    });
    this.registerExtensionCommand(f.Commands.OPEN_SETTINGS, async () => {
      await (0, C.executeVscodeCommand)(f.Commands.VSCODE_OPEN_SETTINGS, f.GeneralConstants.EXTENSION_NAME);
    });
    this.registerExtensionCommand(f.Commands.showLogs, () => {
      R.default.showLogs();
    });
    this.registerExtensionCommand(f.Commands.changeMultiWorkspace, async () => {
      await this.sidebarProvider?.changeMultiWorkspace();
    });
    this.registerExtensionCommand(f.Commands.COOKIE_MANAGER, () => {
      J.default.createOrShowPanel(this.extensionRootUri);
    });
    this.registerExtensionCommand(f.Commands.openReleaseNotes, async (e) => {
      if (e?.showAtStartup) {
        await this.openReleaseNotesIfUpdated();
      } else {
        await this.openReleaseNotes();
      }
    });
    this.registerExtensionCommand(f.Commands.CONVERT_TO_POSTMAN, async () => {
      let e = await w.default.exportToPostman();
      if (e.isSuccess) {
        C.vscodeWindow.showInformationMessage(f.GeneralConstants.CONVERTED_SUCCESSFULLY);
      } else if (e.errorMessage) {
        C.vscodeWindow.showErrorMessage('Error: ' + e.errorMessage);
      }
    });
    this.registerExtensionCommand(f.Commands.IMPORT_CURL, async () => {
      await this.sidebarProvider?.importCurl();
    });
    this.registerExtensionCommand(f.Commands.SIDEBAR_STYLE, async () => {
      await this.sidebarProvider?.updateSidebarStyles();
    });
    this.registerExtensionCommand(f.Commands.SIDEBAR_LOADED, async () => {
      await this.onSidebarLoaded();
    });
    this.registerExtensionCommand(f.Commands.RELOAD_COMMON_DB, async () => {
      await this.reloadCommonDb();
    });
  }
  async openReleaseNotesIfUpdated() {
    const e = this.extensionContext.extension.packageJSON.version;
    var n = T.default.lastKnownVersion;
    if ((0, C.isVersionLower)(e, n)) {
      await this.openReleaseNotes();
      T.default.setLastKnownVersion(e);
    }
  }
  async reloadAllPanels() {
    d.default.reloadPanel();
    await this.rootPanel?.panelProvider.reloadPanel();
    for (let e = this.detachedPanels.length - 1; e >= 0; e--) {
      const t = this.detachedPanels[e];
      await t.panelProvider.reloadPanel();
    }
  }
  async openReleaseNotes() {
    var e = c.Uri.joinPath(this.extensionContext.extensionUri, f.GeneralConstants.CHANGELOG_FILE);
    j.default.createOrShowPanel(this.extensionRootUri, e);
  }
  createEnvStatusBarItem() {
    this.envStatusBarItem = C.vscodeWindow.createStatusBarItem(c.StatusBarAlignment.Left, -100);
    this.envStatusBarItem.command = f.Commands.CHANGE_ENV;
    this.envStatusBarItem.tooltip = f.GeneralConstants.ACTIVE_ENVIRONMENT;
  }
  async changeEnvironment() {
    var e = N.EnvironmentStore.getAll();
    let t = (e = e
      .filter((e) => !e.global)
      .sort((e, t) => Number(t.default) - Number(e.default))).map((e) => ({
      label: e.name,
      description: e.default ? '(active)' : ''
    }));
    const n = await C.vscodeWindow.showQuickPick(t, {
      placeHolder: f.GeneralConstants.CHANGE_ACTIVE_ENVIRONMENT
    });
    if (n) {
      var i = e.find((e) => e.name == n.label);
      await this.sidebarProvider?.changeDefaultEnvironment(i?._id);
      await this.refreshVariablesInVisiblePanels();
      this.updateEnvStatusBar();
    }
  }
  updateEnvStatusBar(e) {
    if (!this.envStatusBarItem) {
      return;
    }
    let t;
    this.envStatusBarItem.hide();
    if (N.EnvironmentStore.getAll().length !== 0) {
      e ||= this.getVisiblePanelColId();
      if (e) {
        let n = N.CollectionStore.getSettings(e, undefined);
        if (n?.envId) {
          t = N.EnvironmentStore.getById(n.envId);
          if (t) {
            this.envStatusBarItem.tooltip = f.GeneralConstants.COLLECTION_ENVIRONMENT;
          }
        }
      }
      if (!t) {
        t = N.EnvironmentStore.getDefaultEnvironment();
        this.envStatusBarItem.tooltip = f.GeneralConstants.ACTIVE_ENVIRONMENT;
      }
      if (t) {
        this.envStatusBarItem.text = `${f.GeneralConstants.CURRENT_ENV_STATUSBAR_TEXT} ${t.name}`;
        this.envStatusBarItem.show();
      } else {
        this.envStatusBarItem.hide();
      }
    }
  }
  getVisiblePanelColId() {
    if (this.rootPanel && this.rootPanel.panelProvider.requestPanel?.visible) {
      return this.rootPanel.panelProvider.panelColId;
    }
    for (const e of this.detachedPanels) {
      if (e.panelProvider && e.panelProvider.requestPanel?.visible) {
        return e.panelProvider.panelColId;
      }
    }
    if (V.default.currentPanel?.webviewPanel.visible) {
      return V.default.panelColId;
    } else {
      return undefined;
    }
  }
  registerPanelCommands() {
    this.registerExtensionCommand(f.Commands.addToCollection, (e) => {
      p.default.createOrShowPanel(this.extensionRootUri, e, this.sidebarProvider);
    });
    this.registerExtensionCommand(f.Commands.ENVIRONMENT_PANEL, (e) => {
      d.default.createOrShowPanel(this.extensionRootUri, e);
    });
    this.registerExtensionCommand(f.Commands.CLOSE_ENV_PANEL, (e) => {
      d.default.disposePanel(e);
    });
    this.registerExtensionCommand(f.Commands.RUN_COLLECTION_PANEL, (e) => {
      V.default.createOrShowPanel(this.extensionRootUri, e);
    });
    this.registerExtensionCommand(f.Commands.COLLECTION_SETTINGS_PANEL, (e, t, n) => {
      m.default.createOrShowPanel(this.extensionRootUri, e, t, n);
    });
  }
  registerRequestCommands() {
    this.registerExtensionCommand(f.Commands.NEW_REQUEST, async (e) => {
      await this.openRequestPanel(e);
    });
    this.registerExtensionCommand(f.Commands.RUN_LAST_REQUEST, async () => {
      var e = N.ResponseStore.getLatestRequest();
      if (e) {
        let t = {
          reqId: e._id,
          colId: e.colId,
          autoRun: true
        };
        await this.openRequestPanel(t);
      }
    });
    this.registerExtensionCommand(f.Commands.UPDATE_ENV_DATA, async () => {
      await this.refreshVariablesInVisiblePanels();
    });
    this.registerExtensionCommand(f.Commands.detachRootPanel, () => {
      this.detachRootPanel();
    });
    this.registerExtensionCommand(f.Commands.UPDATE_PANEL_TITLE, async (e, t) => {
      if (this.rootPanel && this.rootPanel.panelReqId === e) {
        this.rootPanel.panelProvider.updatePanelTitle(t);
      }
      let n = this.detachedPanels.find((t) => t.panelReqId == e);
      if (n && n.panelProvider) {
        n.panelProvider.updatePanelTitle(t);
      }
    });
    this.registerExtensionCommand(f.Commands.CLOSE_REQUEST_VIEW, async (e) => {
      if (this.rootPanel && this.rootPanel.panelReqId === e) {
        this.rootPanel.panelProvider.disposePanel();
        this.rootPanel = undefined;
      }
      let t = this.detachedPanels.find((t) => t.panelReqId == e);
      if (t && t.panelProvider) {
        t.panelProvider.disposePanel();
        this.detachedPanels = this.detachedPanels.filter((t) => t.panelReqId != e);
      }
    });
  }
  async refreshVariablesInVisiblePanels() {
    if (this.rootPanel && this.rootPanel.panelProvider.requestPanel?.visible) {
      await this.rootPanel.panelProvider.refreshVariablesAndFunctions();
    }
    for (const e of this.detachedPanels) {
      if (e.panelProvider && e.panelProvider.requestPanel?.visible) {
        await e.panelProvider.refreshVariablesAndFunctions();
      }
    }
  }
  detachRootPanel() {
    if (this.rootPanel) {
      let e = this.rootPanel.panelReqId;
      this.detachedPanels.push({
        panelReqId: e,
        panelProvider: this.rootPanel.panelProvider
      });
      this.rootPanel = undefined;
    }
  }
  async openRequestPanel(e) {
    let t = e?.reqId;
    let n = e?.newTab;
    let i = e?.reload;
    let r = e?.iteration;
    let a = this.detachedPanels.find((e) => e.panelReqId == t && e.panelIteration == r);
    if (a && a.panelProvider && !n) {
      if (i) {
        a.panelProvider.updateRequest(e);
      } else {
        a.panelProvider.revealPanel();
      }
    } else if (this.rootPanel && t && !n) {
      if (this.rootPanel.panelReqId !== t || this.rootPanel.panelIteration != r || i) {
        this.rootPanel.panelReqId = t;
        this.rootPanel.panelIteration = r;
        await this.rootPanel.panelProvider.updateRequest(e);
      } else {
        this.rootPanel.panelProvider.revealPanel();
      }
    } else {
      var s = new o.default(this.extensionRootUri);
      if (t && !n) {
        this.rootPanel = {
          panelReqId: t,
          panelProvider: s,
          panelIteration: r
        };
      } else if (t && n) {
        this.detachedPanels.push({
          panelReqId: t,
          panelProvider: s,
          panelIteration: r
        });
      }
      var c = await s.createPanel(e);
      c.webview.onDidReceiveMessage(async (e) => {
        await this.handleRequestPanelMessage(c, e);
      }, null);
      c.onDidDispose(() => {
        try {
          if (this.rootPanel && this.rootPanel.panelProvider.requestPanel == c) {
            this.rootPanel = undefined;
            return;
          }
          this.detachedPanels.forEach((e, t) => {
            if (e.panelProvider && e.panelProvider.requestPanel == c) {
              this.detachedPanels.splice(t, 1);
            }
          });
        } catch (e) {}
      }, null);
    }
  }
  async handleRequestPanelMessage(e, t) {
    switch (t.command) {
      case q.WebviewPanelCommands.CMD_CONTENT_CHANGED:
        if (this.rootPanel && this.rootPanel.panelProvider.requestPanel == e && t.reqId) {
          if (!this.detachedPanels.find((e) => e.panelReqId == t.reqId)) {
            this.detachedPanels.push({
              panelReqId: t.reqId,
              panelProvider: this.rootPanel.panelProvider
            });
          }
          this.rootPanel = undefined;
        }
        break;
      case q.WebviewPanelCommands.codegen: {
        let n = v.default.toRequestModel(t);
        let i = N.CollectionStore.getById(n.colId);
        let r = i.settings?.envId;
        let a = await N.CollectionStore.resolveRequest(n, i);
        let s = await N.EnvironmentStore.getResolvedVariables(r);
        a = await N.EnvironmentStore.replaceVariablesInRequest(a, s, L.RunSource.Request);
        a.url = await N.CollectionStore.applyBaseUrl(a.url, i, s, L.RunSource.Request);
        a = N.RandomVariableGenerator.resolveRandomVariables(a);
        a = N.PreRequestRunner.prepareRequestForSend(a);
        N.RequestHelper.applyAuthAndContentTypeHeaders(a);
        let o = this.codegen.generateCode(a, t.langKey, t.subLangKey);
        if (o) {
          this.postMessageToPanel(e, {
            command: q.WebviewPanelCommands.codegen,
            codeResult: o
          });
          T.default.setCodeLanguage(o.langSettingKey);
          T.default.setCodegenTab(y.CODEGEN_TAB);
        }
        break;
      }
      case q.WebviewPanelCommands.CMD_GEN_TYPES: {
        if (!t.jsonBody || !t.langKey) {
          return;
        }
        let n = await this.typeGenerator.generateCode(t.jsonBody, t.langKey);
        if (n) {
          this.postMessageToPanel(e, {
            command: q.WebviewPanelCommands.CMD_GEN_TYPES,
            codeResult: n
          });
          T.default.setTypesLanguage(n.langSettingKey);
          T.default.setCodegenTab(y.TYPES_TAB);
        }
        break;
      }
      case q.WebviewPanelCommands.CMD_FORMAT_JSON: {
        let n = t.jsonBody;
        try {
          n = (0, C.quoteTemplateVariables)(n);
          n = (0, C.toValidJsonString)(n);
          let t = N.FormatUtil.formatResponseText(n, f.GeneralConstants.JSON);
          t = (0, C.unquoteTemplateVariables)(t);
          this.postMessageToPanel(e, {
            command: q.WebviewPanelCommands.CMD_FORMAT_JSON,
            jsonBody: t
          });
        } catch (t) {
          this.postMessageToPanel(e, {
            command: q.WebviewPanelCommands.CMD_FORMAT_JSON,
            jsonBody: n
          });
        }
        break;
      }
      case q.WebviewPanelCommands.CMD_FORMAT_GQL: {
        let n = (0, C.formatGraphqlQuery)(t.gqlBody);
        this.postMessageToPanel(e, {
          command: q.WebviewPanelCommands.CMD_FORMAT_GQL,
          gqlBody: n
        });
        break;
      }
      case q.WebviewPanelCommands.CMD_FORMAT_XML: {
        let n = t.xmlBody;
        let i = N.FormatUtil.formatResponseText(n, f.GeneralConstants.XML);
        this.postMessageToPanel(e, {
          command: q.WebviewPanelCommands.CMD_FORMAT_XML,
          xmlBody: i
        });
        break;
      }
      case g.WebviewCommand.ViewLoaded:
        if (t.reqId) {
          let n = N.ResponseStore.getById(t.reqId, t.iteration);
          if (n) {
            let i;
            i = N.RequestHelper.isResponseTooLarge(n?.response?.responseSize)
              ? z.HttpConstants.ResponseTooLargeMessage.replace('##', N.AppSettings.responseLimit.toString())
              : await N.ResponseStore.readResponseTextFile(t.reqId, t.iteration);
            if (i) {
              this.postMessageToPanel(e, {
                command: q.WebviewPanelCommands.CMD_UPDATE_BODY,
                responseText: i
              });
            }
          }
        }
        this.updateEnvStatusBar(t.colId);
        this.postMessageToPanel(e, {
          command: q.WebviewPanelCommands.CMD_INIT_CODEGEN,
          codeList: E.CODEGEN_LANGUAGE_LIST,
          langPreference: T.default.codeLanguage
        });
        await v.default.sendPreReqDropdownData(e.webview);
        let n = await N.ScriptService.loadCollectionScripts(t.colId);
        if (n && n.funcList.length > 0) {
          let t = {
            command: q.WebviewPanelCommands.CMD_INIT_CUSTOM_FUNCTIONS,
            funcList: n.funcList
          };
          this.postMessageToPanel(e, t);
        }
        break;
      case g.WebviewCommand.ThemeData: {
        let n = await v.default.getThemeDataCached(t.themeId);
        if (n) {
          this.postMessageToPanel(e, {
            command: g.WebviewCommand.ThemeData,
            theme: n
          });
        }
        break;
      }
      case q.WebviewPanelCommands.CMD_SAVE_HTML_VIEW:
        T.default.setHtmlViewMode(t.htmlView);
        break;
      case q.WebviewPanelCommands.CMD_DOWNLOAD_FILE:
        await v.default.downloadFile(t);
        break;
      case q.WebviewPanelCommands.CMD_OPEN_CUSTOM_METHODS_SETTINGS:
        await v.default.openCustomMethodsSettings();
        break;
      case q.WebviewPanelCommands.mdToHtml:
        let i = (0, S.mdToHtml)(t.docs);
        if (i) {
          this.postMessageToPanel(e, {
            command: q.WebviewPanelCommands.mdToHtml,
            htmlText: i
          });
        }
        break;
      case q.WebviewPanelCommands.CMD_OPEN_IN_CODE:
        await v.default.CMD_OPEN_IN_CODE(t);
        break;
      case g.WebviewCommand.OpenFile:
        await (0, C.promptOpenFile)(e.webview);
        break;
      case q.WebviewPanelCommands.CMD_XML_TO_JSON:
        {
          let e = t.xmlBody;
          await N.CommonUtil.xmlToJson(e, true);
          R.default.showLogs();
        }
        break;
      case q.WebviewPanelCommands.CMD_AUTH_CODE:
      case q.WebviewPanelCommands.CMD_AUTH_CODE_PKCE:
      case q.WebviewPanelCommands.CMD_AUTH_CREDENTIALS:
      case q.WebviewPanelCommands.CMD_AUTH_PASSWORD:
      case q.WebviewPanelCommands.CMD_AUTH_IMPLICIT:
        await b.default.handleOAuth2Command(e, t, L.RunSource.Request);
        break;
      case q.WebviewPanelCommands.CMD_OAUTH_CUSTOM_TOKEN:
        await N.OAuthTokenStore.saveAccessToken(t.authId, t.customToken);
        break;
      case q.WebviewPanelCommands.CMD_IMPORT_RAW_VALUES: {
        let n = await C.vscodeWindow.showInputBox({
          prompt: f.Messages.ENTER_RAW_VALUES,
          value: t.rawInput
        });
        if (n) {
          this.postMessageToPanel(e, {
            command: q.WebviewPanelCommands.CMD_IMPORT_RAW_VALUES,
            rawInput: n
          });
        }
        break;
      }
      case q.WebviewPanelCommands.sendRequest: {
        let n;
        let i;
        let r = v.default.toRequestModel(t);
        if (!t.saveOnly) {
          await N.ScriptService.clearCollectionScripts(r.colId);
          let t = await N.RequestExecutor.sendRequestWithPreRequests(r, this.httpClient);
          n = t;
          if (N.RequestHelper.isResponseTooLarge(n.response?.responseSize) && n.response) {
            n.response.responseText = z.HttpConstants.ResponseTooLargeMessage.replace('##', N.AppSettings.responseLimit.toString());
          }
          this.postMessageToPanel(e, {
            command: f.WebviewMessages.responseResult,
            result: n.response
          });
          if (t.refreshResult?.isRefreshed) {
            b.default.notifyOAuthTokenRefresh(
              e,
              t.updatedRequest?.auth?.oauth2?.authId,
              t.updatedRequest?.auth?.oauth2?.accessToken
            );
          }
        }
        await H.default.addUrlToHistory(r.url);
        r = N.CommonUtil.normalizeSpacesDeep(r);
        if ((r.colId !== u.HISTORY_COL_ID && N.AppSettings.saveRequestOnSend === true) || (!N.AppSettings.saveRequestOnSend && t.saveOnly)) {
          i = await N.CollectionStore.saveRequest(r);
          this.sidebarProvider?.addRequestToSidebar(i);
        }
        if (r.colId === u.HISTORY_COL_ID || (N.AppSettings.showActivityFromCollection && !t.saveOnly)) {
          let e = N.CommonUtil.deepClone(r);
          if (e.colId !== u.HISTORY_COL_ID) {
            e._id = (0, h.v4)();
            e.colId = u.HISTORY_COL_ID;
            e.name = r.url;
          }
          i = await N.ActivityStore.saveHistoryEntry(e);
          let n = !t.reqId;
          this.sidebarProvider?.addRequestToActivityList(i, n);
        }
        if (n?.response && r) {
          let e = new A.ResponseDataModel(r._id, r.colId, n.response, n?.requestInfo);
          await N.ResponseStore.addItem(e);
        }
        if (t.saveOnly === true) {
          this.postMessageToPanel(e, {
            command: f.WebviewMessages.REQUEST_SAVED
          });
          return;
        }
        break;
      }
      case q.WebviewPanelCommands.CMD_CLEAR_COOKIE:
        await N.CookieStore.removeCookies();
        await C.vscodeWindow.showInformationMessage(f.GeneralConstants.ALL_COOKIES_REMOVED);
        N.Logger.logLine(f.GeneralConstants.ALL_COOKIES_REMOVED);
        break;
      case q.WebviewPanelCommands.CMD_MANAGE_COOKIE:
        (0, C.executeVscodeCommand)(f.Commands.COOKIE_MANAGER);
        break;
      case q.WebviewPanelCommands.CMD_ENABLE_GIT:
        await (0, C.executeVscodeCommand)(f.Commands.VSCODE_OPEN_SETTINGS, f.GeneralConstants.SAVE_TO_WORKSPACE_TITLE);
        break;
      case q.WebviewPanelCommands.cancelRequest:
        this.httpClient.cancelRequest();
    }
  }
  postMessageToPanel(e, t) {
    if (e && e.webview) {
      e.webview.postMessage(t);
    }
  }
  registerExtensionCommand(e, t) {
    this.extensionContext.subscriptions.push(c.commands.registerCommand(e, t));
  }
  async startDataDirWatcher() {
    let e = this.extensionContext.globalStorageUri.fsPath;
    if (N.AppSettings.workspaceDataPath) {
      e = N.AppSettings.workspaceDataPath;
    } else if (N.AppSettings.customLocation) {
      e = N.AppSettings.customLocation;
    }
    if (e) {
      if (this.dataDirWatcher) {
        await this.dataDirWatcher.close();
        this.dataDirWatcher = undefined;
      }
      this.dataDirWatcher = D.default.watch(e, {
        ignored: /(^|[\/\\])\../,
        persistent: true,
        ignoreInitial: true
      });
      this.dataDirWatcher.on(f.GeneralConstants.FS_CHANGE, this.onDataDirFsChange).on(f.GeneralConstants.FS_ADD, this.onDataDirFsChange).on(f.GeneralConstants.FS_UNLINK, this.onDataDirFsChange);
    }
  }
  onDataDirFsChange(e, t) {
    if (N.CommonUtil.isProjectDataFile(e.toString())) {
      if (!N.DataFileUtil.isWritingToDisk) {
        clearTimeout(this.reloadDebounceTimer);
        this.reloadDebounceTimer = undefined;
        this.reloadDebounceTimer = setTimeout(() => {
          $.default.reloadData(false);
        }, 1000);
      }
    }
  }
  watchCliCacheFile() {
    let e = N.CacheFileStore.getCacheFilePath();
    D.default.watch(e).on(f.GeneralConstants.FS_CHANGE, async (e, t) => {
      if (e.includes(P.StorageKeys.CacheFileName)) {
        if (N.CacheFileStore.isWritingToDisk) {
          N.CacheFileStore.isWritingToDisk = false;
          return;
        }
        try {
          let e = await N.CacheFileStore.readCacheData();
          let t = e?.tempData;
          if (!t) {
            return;
          }
          G.clearCacheTempData();
          if (t.msgType == M.CliMessageTypes.listCol) {
            return;
          }
          if (t.msgType == M.CliMessageTypes.listEnv) {
            return;
          }
          if (t.msgType == M.CliMessageTypes.listReq) {
            return;
          }
          if (t.msgType == M.CliMessageTypes.colMulti) {
            return;
          }
          if (t.msgType == M.CliMessageTypes.colAll) {
            return;
          }
          if (t.msgType == M.CliMessageTypes.openInUi) {
            if (t.reqId && t.colId) {
              let e = {
                reqId: t.reqId,
                colId: t.colId,
                autoRun: t.autoRun,
                reload: true
              };
              (0, C.executeVscodeCommand)(f.Commands.NEW_REQUEST, e);
              return;
            }
            if (t.type !== M.CliItemTypes.req && t.colId) {
              let e = {
                foldId: t.folId,
                colId: t.colId,
                colName: t.colName || '',
                autoRun: t.autoRun
              };
              (0, C.executeVscodeCommand)(f.Commands.RUN_COLLECTION_PANEL, e);
            }
            return;
          }
          N.CookieStore.reloadSidebar();
          N.OAuthTokenStore.reloadSidebar();
          if (t.msgType == M.CliMessageTypes.load) {
            (0, C.executeVscodeCommand)(f.Commands.RELOAD_COMMON_DB);
            if (t.curl) {
              return;
            }
          }
        } catch (e) {
          N.Logger.logError(f.GeneralConstants.ERROR_CACHE_LABEL, e.message);
        }
      }
    });
  }
  static async clearCacheTempData() {
    setTimeout(async () => {
      N.CacheFileStore.isWritingToDisk = true;
      await N.CacheFileStore.clearCacheTempData();
    }, 50);
  }
  async applyActivityBarIconColor(e, t) {
    let n = t.iconPath?.toString().includes('dark') ? f.Views.FILE_ICON_LIGHT : f.Views.FILE_ICON_DARK;
    let i = t.iconPath?.toString().includes('dark') ? f.Views.FILE_ICON_DARK : f.Views.FILE_ICON_LIGHT;
    let r = O.ACTIVITY_BAR_ICON_SVG.replace(/currentColor/g, e);
    let a = c.Uri.joinPath(this.extensionRootUri, n);
    await N.FileUtil.writeTextFile(a.fsPath, r);
    t.iconPath = a;
    let s = c.Uri.joinPath(this.extensionRootUri, i);
    await N.FileUtil.writeTextFile(s.fsPath, r);
  }
}
exports.default = G;
