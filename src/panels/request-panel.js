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
const l = __importStar(require('path'));
const p = require('../core/index.js');
const d = require('../utils/shared-constants.js');
const h = require('./request-panel-html.js');
const f = require('./fullscreen-button-html.js');
const m = require('./docs-tab-html.js');
const v = require('./auth-tab-html.js');
const b = require('./codegen-tab-html.js');
const y = __importDefault(require('../core/user-preferences.js'));
const g = require('./script-tabs-html.js');
const w = require('./webview-common.js');
const k = require('../core/index.js');
const j = require('./webview-panel-commands.js');
const x = __importDefault(require('../core/url-history-store.js'));
const E = require('./headers-tab-html.js');
exports.default = class {
  constructor(e) {
    this.extensionRootUri = e;
  }
  async createPanel(e) {
    this.panelArgs = e;
    const t = w.vscodeWindow.createWebviewPanel(c.Views.VIEW_ID_REQUEST, c.Views.TITLE_NEW_REQUEST, o.ViewColumn.Active, {
      enableScripts: true,
      retainContextWhenHidden: true,
      localResourceRoots: [this.extensionRootUri]
    });
    t.iconPath = (0, w.getDefaultIconUri)(this.extensionRootUri);
    await this.loadPanelContent(t, e);
    t.onDidChangeViewState(async (e) => {
      if (t.visible) {
        await this.postVariablesAndFunctions(t);
        await this.highlightSidebarRequest(t);
        await (0, w.executeVscodeCommand)(c.Commands.UPDATE_ENV_STATUSBAR, this.panelColId);
      }
    }, null);
    this.requestPanel = t;
    return t;
  }
  async highlightSidebarRequest(e) {
    if (e && e.webview) {
      await (0, w.executeVscodeCommand)(c.Commands.HIGHLIGHT_SIDEBAR_REQUEST, this.panelReqId);
    }
  }
  async postVariablesAndFunctions(e) {
    let t;
    if (this.panelColId) {
      let e = p.CollectionStore.getSettings(this.panelColId, undefined);
      t = e?.envId;
    }
    var n = await p.EnvironmentStore.getVariablesForScriptEditor(t);
    let i = await p.ScriptService.loadCollectionScripts(this.panelColId);
    let r = i ? i.funcList : [];
    if (e && e.webview) {
      let t = {
        command: j.WebviewPanelCommands.CMD_UPDATE_ENV_VAR_LIST,
        varList: n,
        funcList: r
      };
      e.webview.postMessage(t);
    }
  }
  async reloadPanel() {
    if (this.panelArgs && this.panelArgs.reqId) {
      if (this.lookupRequest(this.panelArgs)) {
        await this.loadPanelContent(this.requestPanel, this.panelArgs);
      } else {
        this.disposePanel();
      }
    }
  }
  lookupRequest(e) {
    let t;
    if (e?.reqId) {
      t = e?.colId && e?.colId != u.HISTORY_COL_ID ? p.CollectionStore.getRequestById(e?.reqId) : k.ActivityStore.getById(e?.reqId);
      return t;
    }
  }
  async loadPanelContent(e, t) {
    if (e) {
      try {
        let n;
        let i;
        this.panelArgs = t;
        let r = [];
        this.panelColId = t?.colId;
        this.panelReqId = t?.reqId;
        let a;
        let s = t?.autoRun ?? false;
        let o = t?.testsTab ?? false;
        if (this.panelReqId) {
          i = this.lookupRequest(t);
          if (i) {
            let n = t?.iteration && t?.appendNo ? ` (${t.iteration})` : '';
            e.title = this.formatPanelTitle(i.name) + n;
          }
          try {
            n = p.ResponseStore.getById(this.panelReqId, t?.iteration);
          } catch (e) {}
        }
        if (this.panelColId && this.panelColId !== u.HISTORY_COL_ID) {
          let e = p.CollectionStore.getSettings(this.panelColId, undefined);
          a = e?.envId;
        }
        r = await p.EnvironmentStore.getVariablesForScriptEditor(a);
        e.webview.html = this.buildWebviewHtml(e.webview, this.extensionRootUri, i, r, n, s, o);
      } catch (e) {
        p.Logger.logLine('Request Error:');
        p.Logger.logError(e);
        throw e;
      }
    }
  }
  updatePanelTitle(e) {
    if (this.requestPanel) {
      this.requestPanel.title = this.formatPanelTitle(e);
    }
  }
  disposePanel() {
    this.requestPanel?.dispose();
  }
  revealPanel() {
    this.requestPanel?.reveal();
  }
  async updateRequest(e) {
    await this.loadPanelContent(this.requestPanel, e);
    this.requestPanel?.reveal();
  }
  async refreshVariablesAndFunctions() {
    await this.postVariablesAndFunctions(this.requestPanel);
  }
  formatPanelTitle(e) {
    if ((e = k.CommonUtil.stripUrlProtocol(e)).length > k.CommonUtil.maxSidebarNameLength) {
      return e.substring(0, k.CommonUtil.maxSidebarNameLength) + '..';
    } else {
      return e;
    }
  }
  buildWebviewHtml(e, t, n, i, r, a, s) {
    let o = n?.method || k.CommonUtil.defaultMethod;
    let u = k.CommonUtil.escapeHtmlText(n?.url || '');
    if (!n) {
      u = p.AppSettings.defaultURL || '';
    }
    let j = 'default-tab';
    let S = k.CommonUtil.getHeadersWithDefaults(n?.headers);
    let T = n?.params || [];
    let O = n?.docs || '';
    let _ = n?.tests || [];
    var D = n?.body?.type || 'none';
    var C = n?.body?.raw || '';
    var N = n?.body?.graphql?.query || '';
    var A = n?.body?.graphql?.variables || '';
    let R = n?.body?.form || [];
    let F = D == 'formdata' ? JSON.stringify(R) : '[]';
    let I = n?.body?.files || [];
    let P = JSON.stringify(I);
    let M = n?.body?.binary || '';
    let L = M ? l.basename(M) : '';
    let q = D == 'formencoded' ? JSON.stringify(R) : '[]';
    let z = y.default.htmlViewMode;
    let B = j;
    let V = s === true ? j : '';
    let U = r?.response?.testResults.length ?? 0;
    let H = (0, w.getUiKindBodyClass)();
    let $ = r === undefined ? '' : 'display:none';
    let J = process.platform == 'darwin' ? '⌘' : 'Ctrl';
    let G = p.AppSettings.editorFontSize;
    let W = p.AppSettings.indentSize;
    let K = k.CommonUtil.getRequestDomId(n?._id);
    let Z = (0, E.getHeadersTabHtml)();
    let X = (0, v.getAuthTabsHtml)(n?.auth, n?.colId, K);
    let Y = (0, f.getFullScreenButtonHtml)();
    let Q = (0, m.getDocsTabHtml)(O);
    let ee = (0, g.getPreRequestTabHtml)(n?.preReq?.options?.skipRequest);
    let te = (0, g.getTestsTabHtml)();
    let ne = (0, h.getShortcutsHtml)($, J);
    let ie = (0, h.getMethodSelectHtml)(o, p.AppSettings.customMethods);
    let re = y.default.codegenTab == d.CODEGEN_TAB;
    let ae = re ? 'default-tab' : '';
    let se = re ? '' : 'default-tab';
    let oe = (0, b.getCodegenTabsHtml)(ae, se);
    let ce = p.AppSettings.requestLayout == c.Views.SIDEBAR_LAYOUT_TOP_BOTTOM;
    let ue = ce ? 'v-layout' : '';
    let le = ce ? 'top-bottom' : '';
    let pe = ce ? 'height: calc(50% - 0.5px)' : 'width: calc(50% - 0.5px)';
    let de = n?.body;
    let he = de ? j : '';
    if (U == 0) {
      B = j;
      V = '';
    }
    if (V) {
      he = '';
    }
    if (V || he) {
      B = '';
    }
    o = o.toLowerCase();
    const fe = (0, w.generateNonce)();
    let me = (0, w.getModesFolderUri)(t, e);
    let ve = (0, w.getScriptTagsHtml)(['dist/modes/ace.js'], t, e, fe);
    let be = (0, w.getScriptTagsHtml)(['dist/main.bundle.js'], t, e, fe);
    let ye = (0, w.getStylesheetTagsHtml)(['dist/main.css'], t, e);
    return `<!DOCTYPE html>\n        <html lang="en">\n        <head>\n            <meta charset="UTF-8">\n            <title>VSCode REST Client</title>\n            \x3c!--\n\t\t\t\t\tUse a content security policy to only allow loading images from https or from our extension directory,\n\t\t\t\t\tand only allow scripts that have a specific nonce.\n\t\t\t\t--\x3e\n            <meta name="viewport" content="width=device-width, initial-scale=1.0">\n            <meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src ${e.cspSource} http: https: 'unsafe-inline'; img-src ${e.cspSource} https: http: 'self' data:; worker-src ${e.cspSource} blob:; script-src 'nonce-${fe}' ${e.cspSource}; frame-src 'self' * data:;">\n            <style>\n                ::-webkit-scrollbar {\n                    width: 4px;\n                    height: 4px;\n                }\n                #result-body ::-webkit-scrollbar {\n                    width: 7px;\n                    height: 7px;\n                }\n                .tabs .tab,.tabs .tabs-container{\n                    display:none\n                }\n            </style>\n            <style>\n                :root{--container-paddding:2px;--input-padding-vertical:6px;--input-padding-horizontal:4px;--input-margin-vertical:4px;--input-margin-horizontal:0;--tc-border-color:rgba(100, 100, 100, .22);--custom-outline-color:var(--vscode-focusBorder);--custom-input-border-color:var(--tc-border-color);--custom-input-disabled:rgba(100, 100, 100, .2);--sidebar-selection-color:var(--vscode-list-activeSelectionForeground);--sidebar-selection-background:var(--vscode-list-activeSelectionBackground);--sidebar-item-border-color:rgba(100, 100, 100, .1);--sidebar-sec-line-color:var(--vscode-descriptionForeground, var(--vscode-titleBar-inactiveForeground));--tc-sidebar-color:var(--vscode-sideBar-foreground, var(--vscode-foreground, #777));--tc-checkbox-border:var(--custom-input-border-color);--table-row-foreground:#333;--table-row-hover-background:var(--vscode-list-hoverBackground);--table-row-border-color:var(--tc-border-color);--tc-table-light-color:#f5f5f7;--editor-variable-color:#b11f18;--editor-string-color:#2a65ad;--editor-attribute-color:#be7940;--editor-constant-color:#0897fd;--custom-dropdown-color:#444;--custom-dropdown-shadow-color:rgba(0, 0, 0, 0.2);--custom-drapdrop-highlight:#65A2FF;--custom-env-color:#449c57;--success-color:#2fb12f;--error-color:#ea5b5b;--tc-border-radius:2px;--tc-textarea-radius:3px;--icon-dark-filter:invert(93%) sepia(7%) saturate(14%) hue-rotate(321deg) brightness(123%) contrast(83%)}.vscode-dark,.vscode-high-contrast:not(.vscode-high-contrast-light){--vscode-input-background:var(--vscode-editor-background);--tc-border-color:rgba(128, 128, 128, .40);--custom-outline-color:rgba(230, 230, 230, .6);--custom-input-border-color:var(--tc-border-color);--custom-input-disabled:rgba(128, 128, 128, .2);--sidebar-item-border-color:rgba(128, 128, 128, .15);--table-row-foreground:var(--vscode-editor-foreground);--table-row-border-color:var(--tc-border-color);--tc-checkbox-border:rgba(128, 128, 128, .70);--editor-variable-color:#9cdcfe;--editor-string-color:#e4bc81;--editor-attribute-color:#be7940;--editor-constant-color:#58b2ff;--custom-dropdown-color:#ddd;--custom-dropdown-shadow-color:rgba(0, 0, 0, 0.7)}.vscode-high-contrast:not(.vscode-high-contrast-light){--custom-input-border-color:rgba(170, 170, 170, .60);--sidebar-selection-background:var(--vscode-list-hoverBackground)}body[data-vscode-theme-id="Default Light Modern"],body[data-vscode-theme-id="Default Light+"],body[data-vscode-theme-id="Visual Studio Light"],body[data-vscode-theme-id^="Winter is Coming (Light"]{--table-row-hover-background:var(--tc-table-light-color);--sidebar-selection-background:#e2e3e3;--sidebar-selection-color:var(--tc-sidebar-color);--vscode-list-hoverBackground:#e8e8e8;--vscode-input-placeholderForeground:#a9a9a9}body[data-vscode-theme-id="Default Dark+"],body[data-vscode-theme-id="Visual Studio Dark"]{--sidebar-selection-background:#323435}body[data-vscode-theme-id="Monokai Dimmed"],body[data-vscode-theme-id=Monokai]{--sidebar-selection-background:var(--vscode-list-hoverBackground)}body[data-vscode-theme-id="Atom Material Theme"],body[data-vscode-theme-id="Tomorrow Night Blue"]{--sidebar-selection-background:var(--vscode-list-hoverBackground);--sidebar-selection-color:var(--tc-sidebar-color)}body.vscode-dark[data-vscode-theme-id^=Palenight]{--sidebar-selection-background:#533c7b}body[data-vscode-theme-id^="Winter is Coming (Dark"]{--sidebar-selection-background:#0f3755;--vscode-list-hoverBackground:#072035;--table-row-hover-background:#072035}body.vscode-dark[data-vscode-theme-id^="Night Owl"]{--table-row-hover-background:#072035;--vscode-list-hoverBackground:#072035}body[data-vscode-theme-id="Shades of Purple"]{--table-row-hover-background:#25234d}body[data-vscode-theme-id=Cobalt2]{--table-row-hover-background:#102e43}body{padding:0 var(--container-paddding);color:var(--vscode-foreground);font-size:var(--vscode-font-size);font-weight:var(--vscode-font-weight);font-family:var(--vscode-font-family);background-color:var(--vscode-editor-background)}ol,ul{padding-left:var(--container-paddding)}body>*,form>*{margin-block-start:var(--input-margin-vertical);margin-block-end:var(--input-margin-vertical)}:focus:not(type=button){outline-color:var(--vscode-focusBorder)!important}a{text-decoration:none}code{font-size:var(--vscode-editor-font-size);font-family:var(--vscode-editor-font-family)}button{border:none;width:100%;outline:0;color:var(--vscode-button-foreground);background:var(--vscode-button-background);font-family:var(--vscode-font-family);margin:0;font-size:13px;border-radius:var(--tc-border-radius);display:flex;justify-content:center;align-items:center;min-height:28px;padding-bottom:2px}button:hover{cursor:pointer;background:var(--vscode-button-hoverBackground)}button.secondary{color:var(--vscode-button-secondaryForeground);background:var(--vscode-button-secondaryBackground)}button.secondary:hover{background:var(--vscode-button-secondaryHoverBackground)}.input-editable,input:not([type=checkbox]),select,textarea{display:block;width:100%;border:1px solid var(--custom-input-border-color);font-family:var(--vscode-font-family);padding:var(--input-padding-vertical) var(--input-padding-horizontal);color:var(--vscode-input-foreground);outline:0;background-color:transparent}.textarea-round,textarea{border-radius:var(--tc-textarea-radius)}button.disabled,button:disabled{background:var(--vscode-button-hoverBackground);filter:brightness(.8);opacity:.8}.vscode-high-contrast button{border:1px solid var(--vscode-input-border)}.input-editable{overflow-y:hidden;white-space:nowrap}.input-editable::-webkit-scrollbar{height:0;width:0;background:0 0}.input-editable br{display:none}.input-editable *{display:inline;white-space:nowrap}a:focus{outline:1px solid var(--custom-outline-color)}.input-editable:focus,input:focus,select:focus,textarea:focus{border-color:var(--custom-outline-color);outline:0}input::-webkit-input-placeholder,input::placeholder,select::placeholder,textarea::placeholder{color:var(--vscode-input-placeholderForeground)}[contentEditable]:empty:before{content:attr(placeholder);color:var(--vscode-input-placeholderForeground)}select.placeholder:invalid,select:required:invalid{color:var(--vscode-input-placeholderForeground)}select option{color:var(--vscode-input-foreground)}select option[value=""]{color:var(--vscode-input-placeholderForeground)}::-webkit-scrollbar{width:4px;height:4px}[contenteditable=false],input[type=text]:disabled,input[type=text]:read-only{background:var(--custom-input-disabled)!important}.link-button{background-color:transparent;color:var(--vscode-foreground);padding:5px;margin:0;width:fit-content;opacity:.8;border:transparent!important}.link-button:hover{color:var(--vscode-button-background);background-color:transparent;opacity:1}.vscode-dark .link-button:hover{color:#fff}.clear-button{border:1px solid var(--custom-input-border-color)!important;border-radius:3px;padding:5px 8px}.form-row{display:flex;align-items:center;margin-bottom:5px;font-size:14px}.form-row input{font-size:14px}.form-row label{font-weight:500;width:80px;margin-right:20px}select{font-size:var(--vscode-font-size);font-weight:400;background-image:url("data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTYiIGhlaWdodD0iMTYiIHZpZXdCb3g9IjAgMCAxNiAxNiIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiBmaWxsPSIjNTU1Ij4KICAgIDxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIgogICAgICAgIGQ9Ik03Ljk3NiAxMC4wNzJsNC4zNTctNC4zNTcuNjIuNjE4TDguMjg0IDExaC0uNjE4TDMgNi4zMzNsLjYxOS0uNjE4IDQuMzU3IDQuMzU3eiIgLz4KPC9zdmc+");background-repeat:no-repeat;background-position:right .15rem center;background-size:20px 16px;-webkit-appearance:none;-moz-appearance:none;appearance:none;margin:0;border-radius:0;display:block}.vscode-dark select{background-image:url("data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTYiIGhlaWdodD0iMTYiIHZpZXdCb3g9IjAgMCAxNiAxNiIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiBmaWxsPSIjQ0NDIj4KICAgIDxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIgogICAgICAgIGQ9Ik03Ljk3NiAxMC4wNzJsNC4zNTctNC4zNTcuNjIuNjE4TDguMjg0IDExaC0uNjE4TDMgNi4zMzNsLjYxOS0uNjE4IDQuMzU3IDQuMzU3eiIgLz4KPC9zdmc+")}.form-row .input-editable,.form-row input:not([type=checkbox]),.form-row select{flex:1}.input-editable.form-input,input.form-input,select.form-input{border-top:none;border-left:none;border-right:none;border-bottom:1px solid var(--custom-input-border-color);outline:0;color:var(--vscode-input-foreground);background-color:transparent;font-size:var(--vscode-font-size)}.flex{display:flex}.flex-right{margin-left:auto}select option{background-color:var(--vscode-input-background)}.input-editable.form-input:not(:read-only):focus,input.form-input[type=text]:not(:read-only):focus,select.form-input:focus{border-bottom:1px solid var(--custom-outline-color)}.btn-form{width:200px;padding-top:7px;padding-bottom:7px;margin:40px auto 20px auto}.method{background-color:#9ca5af;color:#fafafa}.m-get{background-color:#57acda}.m-post{background-color:#79bb89}.m-del,.m-delete{background-color:#ec7272}.m-put{background-color:#66c7ba}.m-patch{background-color:#59b3a7}.vscode-dark .m-get{background-color:#5692b3}.vscode-dark .m-post{background-color:#679a73}.vscode-dark .m-del,.vscode-dark .m-delete{background-color:#c56767}.vscode-dark .m-patch{background-color:#51988f}.tabs-container{display:flex;flex-direction:column;width:100%}.tabs-header{flex-wrap:wrap}.tabs-header>li{cursor:pointer;flex-grow:1;font-size:16px;display:inline-flex;margin:0 6px;padding:5px 5px;color:var(--vscode-tab-inactiveForeground)}.topheader>li.active{border-bottom:2.5px solid var(--vscode-button-background);transition:.25s background ease}.tabs-header>li.active{color:var(--vscode-tab-activeForeground)}.tabs{display:flex;margin:0;padding:0}.tab{width:100%;flex-direction:column}.line{position:absolute;bottom:0;transition:left .5s ease-in-out,width .5s .1s;height:10px;background-color:#00f;left:0;width:69px;pointer-events:none}.dropdown-trigger{cursor:pointer}.dropdown{position:relative;display:inline-block}.dropdown-content{display:none;position:absolute;background-color:var(--vscode-editor-background);overflow:auto;box-shadow:0 8px 16px 0 var(--custom-dropdown-shadow-color);z-index:1;white-space:nowrap;border-radius:5px;border:.5px solid var(--custom-input-border-color)}.dropdown-right .dropdown-content{right:0}.dropdown-bottom .dropdown-content{bottom:20px}.dropdown-content a{color:var(--custom-dropdown-color);padding:5px 40px 5px 10px;text-decoration:none;display:block;font-size:13.5px!important;margin:4px 5px;border-radius:5px}.dropdown a:hover{background:var(--vscode-list-activeSelectionBackground);color:var(--vscode-list-activeSelectionForeground)}body[data-vscode-theme-id="Default Light+"] .dropdown a:hover,body[data-vscode-theme-id="Visual Studio Light"] .dropdown a:hover{background:var(--vscode-button-background);filter:brightness(1.1)}.dropdown a:focus{outline:0}.divider{border-top:.3pt solid var(--custom-input-border-color);margin:1px 14px 1px 14px;opacity:.6}.dropdown-content.show{display:block}html{box-sizing:border-box;font-size:13px}:after,:before,:not(details > summary){box-sizing:inherit;list-style:none}body,h1,h2,h3,h4,h5,h6,ol,p,ul{margin:0;padding:0;font-weight:400;overflow:hidden}.req-tabs>.tabs-header{padding-left:15px}.req-tabs .tabs{padding:15px 0;min-height:0;flex:1;margin-bottom:30px;overflow-y:auto;overflow-x:hidden}.req-tabs>.tabs>li{overflow-y:auto}#json-error-msg{color:var(--error-color);padding-top:2px;margin-left:auto;position:absolute;right:15px;bottom:22px;padding-right:3px;font-size:12px}.v-layout #json-error-msg{display:none}.req-tabs .tabs>.tab{padding:0 15px}.nested-tabs .tabs-header{padding:0 15px}@media (min-width:1400px){.req-tabs .tabs>.tab{padding:0 30px}.nested-tabs .tabs-header{padding:0 30px}#json-error-msg{right:30px}}.nested-tabs .tabs{padding:15px 5px 15px 5px;overflow-y:auto}.v-layout .nested-tabs .tabs{padding-bottom:5px}.textarea{border:1px solid var(--tc-border-color);line-height:18px;resize:vertical;flex:1}#input-raw-headers{line-height:23px;margin-bottom:50px}.graphql-body{display:flex;flex-direction:column;height:calc(100vh - 200px);flex:1}#graphql-query,#graphql-variables{border:1px solid var(--tc-border-color);line-height:18px}#graphql-query{flex:6;margin-bottom:15px}#graphql-variables{flex:4}.tabs-container{height:100%}.tabs-header{display:flex;flex-wrap:nowrap}.tabs-header li{flex-grow:inherit;white-space:nowrap}.tabs-header>li{font-size:13.5px;position:relative}.req-tabs>.tabs-header>li:first-child{margin-left:0}.topheader li{margin-right:15px}.topheader{border-bottom:1px solid var(--tc-border-color)}.topheader>li.active{text-shadow:0 0 .5px currentColor}.nested-tabs .tabs-header>li.active{text-shadow:0 0 .5px currentColor;border-bottom:1px solid var(--vscode-button-background)}.nested-tabs .tabs-header>li{padding:5px 2px;margin-right:15px}@media (min-width:1400px){.tabs-header>li{margin-right:20px!important}}.request-content{padding:0;height:100%;position:relative}.req-wrapper{display:flex;margin:20px 15px 10px 15px}.req-wrapper .autocomplete{margin-right:0!important;flex:1}#req-method{width:75px;min-width:65px;padding-left:8px;padding-right:20px;border-right:none;border-bottom-left-radius:var(--tc-border-radius);border-top-left-radius:var(--tc-border-radius)}#req-url{padding:7px 6px 6px 6px;border-right:none;height:34px}#req-method:focus+#req-url{border-left-color:var(--custom-outline-color)}#btn-request{width:65px;border-bottom-left-radius:0;border-top-left-radius:0;font-size:14px}@media (min-width:1400px){.req-wrapper{margin-left:20px;margin-right:20px}#btn-request{width:75px}}.mac-os #btn-request{font-size:13.5px}#req-right{overflow:hidden}h1{color:#663399}body,html{height:100%}.split:not(.v-layout){display:flex;flex-direction:row}.split-part{-webkit-box-sizing:border-box;-moz-box-sizing:border-box;box-sizing:border-box;overflow:hidden;margin:0}.gutter{background-color:var(--tc-border-color);background-repeat:no-repeat;background-position:50%}.gutter-horizontal{cursor:ew-resize;margin:0 1.5px 0 1.5px;display:block}.gutter-vertical{margin:1.5px 0 1.5px 0;cursor:ns-resize}.gutter-horizontal:active,.gutter-horizontal:hover,.gutter-wide-h{width:4px!important;margin-right:0;margin-left:0;opacity:.6}.gutter-vertical:active,.gutter-vertical:hover,.gutter-wide-v{height:4px!important;margin-top:0;margin-bottom:0;opacity:.6}.path-row{position:relative}.path-row.input-row:hover .icon-del{visibility:hidden}.path-row .param-name{background-color:transparent!important}.path-row .param-checkbox{visibility:hidden}.path-sign{color:var(--vscode-button-background);font-weight:bolder;padding-left:7px;position:absolute;font-size:14px;padding-top:2px}#full-screen{position:fixed;bottom:10px;right:15px;z-index:11}#full-screen img,#full-screen svg{width:17px;cursor:pointer;display:none}.res-header-wrapper{margin:20px 20px 10px 20px;height:34px;white-space:nowrap;display:flex;align-items:center}.v-layout .res-header-wrapper{margin-top:10px}#res-header{display:flex;max-width:500px;justify-content:flex-start;align-self:stretch;align-items:center;padding-left:4px;padding-right:0;flex:1;font-weight:500;font-size:14px}#res-header b{font-weight:500;color:var(--success-color)}#res-header b.error{color:var(--error-color)}#res-header>div{margin-right:20px}.res-tabs .tabs{overflow:hidden;min-height:0;flex:1;margin-bottom:30px}.res-tabs .tabs-header{padding-left:12px}.res-tabs .tabs-header li{margin-right:15px}.res-tabs .tab{padding:20px;overflow-y:auto}.res-tabs .result-tab{position:relative}.res-tabs .code-tab-content,.res-tabs .result-tab{padding:0;margin-right:2px;margin-top:14px}.res-tabs .result-tab{margin-top:1px}#response-result{padding:0}#result-body{display:flex;flex:1;margin-bottom:35px}#result-body.html{margin-bottom:0}.v-layout #result-body{margin-bottom:29px}.v-layout #result-body.html{margin-bottom:0}#codegen-editor,#types-editor,.code{flex:1;display:flex;margin-bottom:0}#codegen-editor,#types-editor{height:100%}.html #code{margin-bottom:65px}.v-layout .html #code{margin-bottom:60px}.code .res-loading{flex:1;display:flex;flex-direction:column}.res-loading .loading-top{margin:auto;font-size:13px}.res-loading .text{opacity:.7}.btn-cancel{width:200px;font-weight:300;align-self:center;margin-bottom:50px;font-size:13px}.v-layout .btn-cancel{margin-bottom:20px}.code .res-center{flex:1;margin:auto;text-align:center;font-size:15px;padding:0 30px;line-height:28px}.code .res-error{color:#ea5b5b}.file-actions{margin-top:12px;justify-content:center}.file-actions a{cursor:pointer}.file-actions .save-file{margin-right:15px}#btn-copyres{display:none;position:absolute;right:20px;top:7px}.result-tab:hover .copy-response{display:inline!important}.table-row.th{font-weight:500;font-size:14px}.table-row.th>div{padding:6px 10px}div.table-row:last-child{border-bottom:.5px solid var(--table-row-border-color);margin-bottom:50px}.table-row{display:flex;padding:0;color:var(--table-row-foreground);border-top:.5px solid var(--table-row-border-color);align-items:center}.table-row:hover{background-color:var(--table-row-hover-background)}.table-row>div{flex:1;padding:7px 10px;margin:2px;word-break:break-all}.table-row>div:not(:last-child){margin-right:10px;border-right:.5px solid var(--table-row-border-color)}#result-tests .table-row>div:last-child{width:70px;flex:none;text-align:center}@media (min-width:1400px){#result-tests .table-row>div:last-child{width:140px}}.test-Fail,.test-Pass{color:#fff;display:inline-block;padding:3px 10px;font-weight:500;white-space:nowrap;border-radius:3px;width:45px}.test-Pass{background-color:#60bf77}.test-Fail{background-color:#e45c5c}.result-code{display:flex;flex:1;flex-direction:column}.tabs-header>li.tab-codegen{margin-left:auto!important;order:2;margin-right:45px!important}.icon-menu{content:"";margin-right:10px;width:16px;height:16px;margin-top:3.5px;cursor:pointer;background-color:var(--tc-sidebar-color);-webkit-mask-image:url("data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTYiIGhlaWdodD0iMTYiIHZpZXdCb3g9IjAgMCAxNiAxNiINCiAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiBmaWxsPSIjNzc3Ij4NCiAgPHBhdGggZD0iTTEgMTJ2LTFoOXYxSDF6bTAtNWgxNHYxSDFWN3ptMTEtNHYxSDFWM2gxMXoiLz4NCjwvc3ZnPg0K");-webkit-mask-repeat:no-repeat;-webkit-mask-size:16px}.tab-menu{margin-left:0;margin-right:10px;order:2;margin-top:8px;position:absolute;right:0}.mac-os .tab-menu{margin-top:6px}\n            </style> \n            ${ye}\n            <style id="vs-theme">\n            </style>\n            <style>\n                ${(0, h.getTestValueWrapperCss)()}\n            </style>\n        </head>\n        <body class="${k.CommonUtil.macOsBodyClass} ${H} split ${le} ${ue}">\n        <div id="req-left" class="split-part" style="${pe}">\n            <div class="request-content">\n                <div class="req-wrapper">\n                    ${ie}\n                    <div class="autocomplete fixed">\n                        <div contenteditable="plaintext-only" id="req-url" placeholder="Enter Url" title="Enter Request Url" class="input-editable request-url">${u}</div>\n                    </div>\n                    <button data-nonce="${fe}" data-autorun="${a}" data-reqid="${n?._id || ''}" data-colid="${n?.colId || ''}" data-ite="${r?.iteration ?? ''}" id="btn-request">Send</button>\n                </div>\n                <div class="tabs-container req-tabs">\n                    <ul class="tabs-header topheader">\n                        <li class="_tab-params _t-tab ${B}" title="Query Parameters">Query</li>\n                        <li class="_tab-headers _t-tab" title="Http Headers" data-size="${G}" data-indent="${W}">Headers</li>\n                        <li class="_tab-auth _t-tab" title="Authentication">Auth</li>\n                        <li class="_tab-body _t-tab ${he}" title="Request Body">Body</li>\n                        <li class="_tab-test _t-tab ${V}" title="Tests">Tests</li>\n                        <li class="_tab-pre _t-tab" title="Pre Request">Pre Run</li>\n                    </ul>\n                    <ul class="tabs">\n                        <li class="tab">\n                            <div class="tab-heading">Query Parameters</div>\n                            <div class="tab-content" id="param-tab-content">\n                            </div>\n                        </li>\n                                           \n                        ${Z}\n                        ${X}\n                        <li class="tabs-container nested-tabs" id="body-tabs" data-type="${D}" data-highlight="${p.AppSettings.editorVariableHighlight}">\n                            <ul class="tabs-header">\n                                <li data-type="json" class="default-tab _n-tab" title="application/json">JSON</li>\n                                <li data-type="xml" title="application/xml" class="_n-tab">XML</li>\n                                <li data-type="text"  title="text/plain" class="_n-tab">Text</li>\n                                <li data-type="formdata" title="multipart/form-data" class="_n-tab">Form</li>\n                                <li data-type="formencoded" title="application/x-www-form-urlencoded" class="_n-tab">Form-encode</li>\n                                <li data-type="graphql" class="_n-tab">GraphQL</li>\n                                <li data-type="binary" class="_n-tab">Binary</li>\n                            </ul>\n                            <ul class="tabs">                                 \n                                <li class="tab json">\n                                    <div class="_body-heading">\n                                        <div class="flex" style="float:right">\n                                            <button id="format-json" class="link-button" title="Format Text">Format</button>\n                                        </div>  \n                                        <div class="tab-heading remove-spacing">JSON Content </div>\n                                    </div>\n                                    <div class="body-editor textarea textarea-round" id="json-body"></div>\n                                    <span id="json-error-msg" class="error" ></span>\n                                       \n                                </li>\n                                <li class="tab xml">\n                                    <div class="_body-heading">\n                                        <div class="flex" style="float:right">\n                                            <button id="format-xml" class="link-button" title="Format Text">Format</button>\n                                        </div>\n                                        <div class="tab-heading remove-spacing">XML Content  </div>\n                                    </div>\n                                    <div class="body-editor textarea textarea-round" id="xml-body"></div>\n                                    \n                                </li> \n                                <li class="tab">\n                                    <div class="tab-heading remove-spacing _body-heading">Text Content</div>\n                                    <textarea id="text-body" class="textarea textarea-round" placeholder="Enter text">${D == 'text' ? C : ''}</textarea>\n                                </li>\n                                <li class="tab">\n                                    <div class="">\n                                        <div class="right-heading">  \n                                            <input tabindex="-1" type="checkbox" id="cbox-file" class="input-cbox custom-cbox" value="">\n                                            <div class="right-name">Files</div>\n                                             <button id="btn-raw-form" class="link-button" title="Convert query string values to form values">Import</button>\n                                        </div>\n                                        <div class="tab-heading">Form Fields</div>\n                                    </div>                                                                                                \n                                    <div id="formdata-tab" >\n                                    </div>\n                                    <div id="files-section" style="display:none">\n                                           <div class="tab-heading">Files</div>\n                                            <div id="files-tab">                                             \n                                            </div>\n                                    </div>\n                                    \n                                </li>\n                                <li class="tab">\n                                    <div class="">\n                                        <div class="right-heading">  \n                                            <button id="btn-raw-form-encoded" class="link-button" title="Convert query string values to form encoded">Import</button>\n                                        </div>\n                                        <div class="tab-heading">Form Encoded</div>\n                                    </div>\n                                    <div id="formencoded-tab">\n                                    </div>\n                                </li>\n                                <li class="tab">\n                                    <div class="_body-heading">\n                                        <div class="flex" style="float:right">\n                                            <button id="format-gql" class="link-button" title="Format Text">Format</button>\n                                        </div>\n                                        <div class="tab-heading remove-spacing">Query</div>\n                                    </div>\n                                    \n                                    <div class="graphql-body">\n                                        \n\n                                        <div class="graphql textarea-round" id="graphql-query"></div>\n\n                                        <div class="_body-heading">\n                                            <div class="flex" style="float:right">\n                                                <button id="format-gqlvar" class="link-button" title="Format Text">Format</button>\n                                            </div>\n                                            <div class="tab-heading remove-spacing">Variables</div>\n                                        </div>\n                                        \n                                        <div id="graphql-variables" class="textarea-round"></div>\n                                    </div>                                  \n                                </li>\n                                <li class="tab">\n                                    <div class="tab-heading">Binary File</div>\n                                    <div class="input-row file-item binary-row">\n                                        <input type="file" class="binary-file form-input" name="filename" value="">\n                                        <input type="text" class="binary-value form-input" title="${M}" readonly placeholder="Select file" value="${L}" />\n                                    </div>\n                                </li>\n                            </ul>\n                        </li>\n                        ${te}\n                        ${ee}\n                    </ul>\n                </div>\n                <div id="saved-msg" style="display:none">Saved Successfully</div>\n            </div>\n        </div>\n        <div id="req-right" class="split-part" style="${pe}">\n                    <div class="res-header-wrapper">\n                        <div id="res-header">\n                            <div>Status: <b></b></div>\n                            <div>Size: <b></b></div>\n                            <div>Time: <b></b></div>\n                        </div>\n                        <div id="select-tabs-dd-wrapper" style="display:none">\n                            <select name="select-tabs-dd" id="select-tabs-dd" class="form-input">\n                                <option  value="response">Response</option>\n                                <option  value="headers">Headers</option>\n                                <option  value="cookies">Cookies</option>\n                                <option  value="tests">Results</option>\n                                <option  value="docs">Docs</option>\n                                <option  value="code">Snippet</option>\n                            </select>\n                        </div>\n                    </div>\n                    <div class="tabs-container res-tabs">\n                        <div class="dropdown dropdown-right">\n                            <div class="_tab-res-menu tab-menu icon-menu dropdown-trigger" data-id="res-list-menu" data-file="" data-type="" title="Menu"></div>\n                            <div id="res-list-menu" class="dropdown-content">\n                                    <a class="save-file" title="Download File" href="">Save to File</a>\n                                    <a class="open-file" title="Open in VS Code" href="">Open in Code</a>\n                                    <div class="divider"></div>\n                                    <a class="word-wrap" title="Toggle Word Wrap" href="">Word Wrap: ON</a>\n                                    <a class="xml-to-json" style="display:none" title="Convert Xml To Json" href="">Convert To JSON</a>\n                            </div>\n                        </div>\n                        <ul class="tabs-header topheader">\n                            <li data-name="response" class="_tab-res _tab-res-response ${B}">Response</li>\n                            <li data-name="headers" class="_tab-res _tab-res-headers">Headers</li>\n                            <li data-name="cookies" class="_tab-res _tab-res-cookies">Cookies</li>\n                            <li data-name="tests" class="_tab-res _tab-res-tests ${V}">Results</li>\n                            <li data-name="docs" class="_tab-res _tab-res-docs">Docs</li>\n                            <li data-name="code" class="_tab-res _tab-res-code tab-codegen" title="Code Snippet">{ }</li>                       \n                        </ul>\n                        <ul class="tabs">\n                            <li class="tab result-tab">\n                                <div id="result-body" class="">\n                                    <div class="code" id="code" style="display:none">\n                                    </div>\n                                    <div class="code" id="result-text">\n                                        ${ne}\n                                    </div>\n                                </div>\n                                <button id="btn-copyres" class="link-button clear-button" title="Copy Response">Copy</button>\n                                <button id="btn-html-preview" class="link-button" style="display:none" data-view="${z}">\n                                Preview\n                                </button>\n                                ${Y}\n                            </li>\n                            <li class="tab">\n                                <div id="result-headers">\n                                    <div class="tab-heading">No Headers Available</div>\n                                </div>\n                            </li>\n                            <li class="tab">\n                                <div id="result-cookies">\n                                    <div class="result-url-section">\n                                    </div>\n                                    <div class="tab-heading flex">\n                                        <span class="_cookie-name">No Cookies Available</span>\n                                        <div class="flex cookie-buttons">\n                                            <button id="btn-manage-cookie" class="link-button clear-button flex-right" title="Open Cookie Manager">Manage Cookies</button>\n                                        </div>\n                                    </div>\n                                    <div class="cookie-content">\n                                    </div>\n                                </div>\n                            </li>\n                            \n                            <li class="tab">\n                                <div id="result-tests">\n                                    <div class="tab-heading">No Test Results Available</div>\n                                </div>\n                            </li>\n                            <li class="tab">\n                                ${Q}\n                            </li>\n                            ${oe}\n                        </ul>\n                    </div>\n        </div>\n\n            <script nonce="${fe}">\n                var vWidthMax=920;\n                if (window.innerWidth < vWidthMax) {\n                    let vstyle = "height: calc(50% - 0.5px);";document.body.classList.add("v-layout");\n                    document.querySelector("#req-left").setAttribute("style",vstyle);document.querySelector("#req-right").setAttribute("style",vstyle);\n                }\n            <\/script>\n            \n            <script id="_params-script" type="application/json">${JSON.stringify(T)}<\/script>\n            <script id="_headers-script" type="application/json">${JSON.stringify(S)}<\/script>\n            <script id="_json-body-script" type="application/json">${D == 'json' ? C : ''}<\/script>\n            <script id="_xml-body-script" type="application/xml">${D == 'xml' ? C : ''}<\/script>\n            <script id="_form-encoded-script" type="application/json">${q}<\/script>\n            <script id="_form-data-script" type="application/json">${F}<\/script> \n            <script id="_form-files-script" type="application/json">${P}<\/script>\n            <script id="_graph-query-script" type="application/json">${D == 'graphql' ? N : ''}<\/script>\n            <script id="_graph-var-script" type="application/json">${D == 'graphql' ? A : ''}<\/script>\n            <script id="_tests-data-script" type="application/json">${JSON.stringify(_)}<\/script>\n            <script id="env-var-list" type="application/json">${i ? JSON.stringify(i) : ''}<\/script>\n            <script id="sys-var-list" type="application/json">${JSON.stringify(p.RandomVariableGenerator.variableList)}<\/script>\n            <script id="pre-request-data" type="application/json">${n?.preReq ? JSON.stringify(n.preReq) : ''}<\/script>\n            <script id="post-request-data" type="application/json">${n?.postReq ? JSON.stringify(n.postReq) : ''}<\/script>\n            <script id="response-script" type="application/json">${r ? JSON.stringify(r) : ''}<\/script>\n            <script id="url-history" type="application/json">${JSON.stringify(x.default.urlHistory)}<\/script>\n\n            <script nonce="${fe}">\n                const vscode = acquireVsCodeApi();\n                var modePath = "${me}";\n            <\/script>\n            ${(0, w.getScriptTagsHtml)(['dist/jsbundles/request.bundle.js'], t, e, fe)}\n\n            ${ve}\n            ${be}\n            </body>\n        </html>`;
  }
};
