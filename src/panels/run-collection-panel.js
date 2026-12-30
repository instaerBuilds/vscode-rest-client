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
const u = require('../core/index.js');
const l = require('../models/response-data-model.js');
const p = require('./run-collection-commands.js');
const d = require('./html-util.js');
const h = require('./run-options-html.js');
const f = __importDefault(require('../core/user-preferences.js'));
const m = require('./webview-common.js');
const v = require('../core/index.js');
const b = require('../engine/run-source.js');
const y = require('../core/app-constants.js');
const w = require('@supercharge/promise-pool');
const k = {
  Files: ['json', 'csv']
};
const j = 'iterations';
class x {
  static createOrShowPanel(e, t) {
    let n = t.colId;
    let i = t.colName;
    let r = t.foldId || '';
    let a = t.autoRun || false;
    this.panelColId = n;
    this.iterationResults = [];
    this.iterationCount = 0;
    if (x.currentPanel) {
      this.currentPanel?.refresh(n, r, i, a);
      x.currentPanel.webviewPanel.reveal();
      return false;
    }
    const s = m.vscodeWindow.createWebviewPanel(c.Views.VIEW_ID_RUN_COLLECTION, c.Views.TITLE_RUN_COLLECTION, o.ViewColumn.Active, {
      enableScripts: true,
      retainContextWhenHidden: true,
      localResourceRoots: [e]
    });
    s.iconPath = (0, m.getDefaultIconUri)(e);
    x.currentPanel = new x(s, e, n, r, i, a);
    return true;
  }
  constructor(e, t, n, i, r, a) {
    this.disposables = [];
    this.webviewPanel = e;
    this._extensionUri = t;
    this.httpClient = new u.HttpClient();
    this.refresh(n, i, r, a);
    this.webviewPanel.onDidDispose(() => this.dispose(), null, this.disposables);
    this.webviewPanel.webview.onDidReceiveMessage(
      async (e) => {
        switch (e.command) {
          case d.WebviewCommand.ViewLoaded:
            await (0, m.executeVscodeCommand)(c.Commands.UPDATE_ENV_STATUSBAR, x.panelColId);
            await (0, m.executeVscodeCommand)(c.Commands.detachRootPanel);
            break;
          case d.WebviewCommand.OpenFile:
            await (0, m.promptOpenFile)(this.webviewPanel.webview, k);
            break;
          case p.RUN_COLLECTION.SET_AUTO_SCROLL: {
            let t = e.autoScroll;
            if (t !== undefined) {
              f.default.setAutoScrollEnabled(t);
            }
            break;
          }
          case p.RUN_COLLECTION.TOGGLE_SKIP_REQUEST: {
            let t = e.reqId;
            if (t) {
              await u.CollectionStore.toggleSkipRequest(t, e.colId);
            }
            break;
          }
          case p.RUN_COLLECTION.OPEN_REQUEST: {
            let t = e;
            if (x.iterationCount > 1) {
              t.appendNo = true;
            }
            await (0, m.executeVscodeCommand)(c.Commands.NEW_REQUEST, t);
            break;
          }
          case p.RUN_COLLECTION.STOP_RUN:
            x.stopRequested = true;
            break;
          case p.RUN_COLLECTION.EXPORT_REPORT:
            try {
              if (e.format) {
                let t = u.RunReportBuilder.buildCollectionReport(e.colId, e.folderId, x.iterationResults);
                let n = u.RunReportBuilder.generateReport(t, e.format);
                if (await (0, m.promptSaveFile)(n.result, n.exportFileName)) {
                }
              }
            } catch (e) {
              u.Logger.logError(c.GeneralConstants.FAILED_TO_EXPORT, e.message);
              await m.vscodeWindow.showErrorMessage(c.GeneralConstants.FAILED_TO_EXPORT);
            }
            break;
          case p.RUN_COLLECTION.SAVE_RUN_OPTIONS:
            {
              let t = p.RUN_COLLECTION.SUCCESS;
              let n = c.CollectionRunMessages.SAVED_SUCCESSFULLY;
              try {
                await this.saveRunOptions(e);
              } catch (e) {
                t = p.RUN_COLLECTION.SHOW_ERROR_MESSAGE;
                n = c.CollectionRunMessages.UPDATE_FAILED;
              }
              this.webviewPanel?.webview?.postMessage({
                command: t,
                displayMsg: n
              });
            }
            break;
          case p.RUN_COLLECTION.RUN_COLLECTION: {
            let n = u.CollectionStore.getNestedFolderRequests(e.colId, e.folderId);
            let i = u.CollectionStore.getById(e.colId);
            let r = i.settings?.envId;
            u.Logger.logLine('');
            u.Logger.logLine(c.Views.TITLE_RUNNING_COLLECTION);
            u.EnvironmentStore.logEnvironmentUsed(r);
            x.stopRequested = false;
            x.iterationCount = e.its ?? 1;
            let a = e.dly ?? 0;
            let s = e.dpath;
            let o = await u.RunResultHelper.parseRunDataFile(s);
            if (o.hasError) {
              this.postMessageToWebview({
                command: p.RUN_COLLECTION.SHOW_ERROR_MESSAGE,
                displayMsg: o.errorMessage
              });
              return;
            }
            let l = x.iterationCount;
            if (e.reqId) {
              n = n.filter((t) => t._id == e.reqId);
              l = 1;
            }
            await this.saveRunOptions(e);
            let d = 1;
            let h = false;
            if (e.runType == y.ReportConstants.RunTypeParallel) {
              d = e.concurrent ?? 5;
              h = true;
            }
            if (!e.reqId) {
              x.iterationResults = [];
              u.ScriptService.skippedRequestIds = [];
              await u.ResponseStore.removeCollectionResponses(e.colId);
            }
            await u.ScriptService.clearCollectionScripts(e.colId);
            for (let t = 0; t < l; t++) {
              if (x.stopRequested) {
                return;
              }
              let i = {
                runResults: [],
                skippedRequests: []
              };
              if (!e.reqId) {
                this.postMessageToWebview({
                  command: p.RUN_COLLECTION.ITERATION_STARTED,
                  iteration: t + 1,
                  totalIts: x.iterationCount
                });
              }
              let r = u.RunResultHelper.getDataRowForIteration(o.data, t);
              let s = new Date();
              await w.PromisePool.withConcurrency(d)
                .for(n)
                .process(async (n, s, o) => {
                  if (n.preReq?.options?.skipRequest || u.ScriptService.skippedRequestIds.includes(n._id)) {
                    i.skippedRequests.push(n._id);
                    i.runResults.push({
                      totalTests: 0,
                      passed: 0,
                      reqId: n._id,
                      skipped: true
                    });
                    return;
                  }
                  let c = e.reqId ? e.currentIte || 1 : t + 1;
                  let l = !!e.reqId;
                  i.iteration = c;
                  let d = await this.runTests(n, a, c, h, r, l);
                  i.runResults.push(d);
                  if (x.stopRequested || (e.stopOnFail && u.RunResultHelper.hasRunResultErrors(d))) {
                    let e = u.RunResultHelper.getIterationsRunSummary(x.iterationResults);
                    this.postMessageToWebview({
                      command: p.RUN_COLLECTION.RUN_STOPPED,
                      summary: e
                    });
                    x.stopRequested = true;
                    return o.stop();
                  }
                });
              let c = new Date();
              i.duration = v.CommonUtil.getDateDiffInMs(s, c);
              i.avgResponseTime = u.RunResultHelper.getAverageResponseTime(i);
              i.summary = u.RunResultHelper.getRunSummary(i);
              if (e.reqId) {
                this.mergeRequestRunResult(i);
              } else {
                x.iterationResults.push(i);
                this.postMessageToWebview({
                  command: p.RUN_COLLECTION.ITERATION_COMPLETED,
                  summary: i.summary
                });
              }
            }
            let f;
            let m = u.RunResultHelper.getIterationsRunSummary(x.iterationResults);
            if (e.reqId && e.currentIte) {
              let t = x.iterationResults[e.currentIte - 1];
              f = u.RunResultHelper.getRunSummary(t);
            }
            let b = !!e.reqId;
            this.postMessageToWebview({
              command: p.RUN_COLLECTION.RUN_COMPLETED,
              summary: m,
              single: b,
              singleSummary: f
            });
            break;
          }
          case p.RUN_COLLECTION.SELECT_ITERATION:
            {
              let t = e.currentIte;
              if (t && t > 0) {
                let n = x.iterationResults[t - 1];
                let i = {
                  command: p.RUN_COLLECTION.SELECT_ITERATION,
                  runResults: n?.runResults,
                  summary: n?.summary,
                  iteration: t,
                  totalIts: x.iterationCount
                };
                this.postMessageToWebview(i);
                if (e.failedClick) {
                }
              }
            }
            break;
          case p.RUN_COLLECTION.SET_TOTAL_ITERATIONS: {
            let t = await u.RunResultHelper.parseRunDataFile(e.dpath);
            let n = {
              command: p.RUN_COLLECTION.SET_TOTAL_ITERATIONS,
              totalIts: t.data?.length
            };
            this.postMessageToWebview(n);
          }
        }
      },
      null,
      this.disposables
    );
    this.webviewPanel.onDidChangeViewState(async (e) => {
      if (this.webviewPanel.visible) {
        await (0, m.executeVscodeCommand)(c.Commands.UPDATE_ENV_STATUSBAR, x.panelColId);
      }
    }, null);
  }
  postMessageToWebview(e) {
    if (x.currentPanel) {
      try {
        this.webviewPanel?.webview?.postMessage(e);
      } catch (e) {}
    }
  }
  mergeRequestRunResult(e) {
    if (e.runResults.length > 0) {
      let t = e.runResults[0];
      let n = x.iterationResults.find((t) => t.iteration == e.iteration);
      if (n) {
        let e = n.runResults.findIndex((e) => e.reqId == t.reqId);
        if (e > -1) {
          n.runResults[e] = t;
          n.summary = u.RunResultHelper.getRunSummary(n);
        }
      }
    }
  }
  hasCustomRunOptions(e) {
    let t = false;
    if (e.dly && e.dly > 0) {
      t = true;
    }
    if (e.runType) {
      t = true;
    }
    if (e.its && e.its > 1) {
      t = true;
    }
    if (e.dpath) {
      t = true;
    }
    if (e.stopOnFail === true) {
      t = true;
    }
    return t;
  }
  async saveRunOptions(e) {
    let t = {};
    if (this.hasCustomRunOptions(e)) {
      t.delay = e.dly ? e.dly : 0;
      t.iterations = e.its ? e.its : 1;
      t.stopOnFail = e.stopOnFail ? e.stopOnFail : undefined;
      t.runType = e.runType ? e.runType : undefined;
      t.concurrent = e.concurrent ? e.concurrent : undefined;
      let n = e.dpath;
      n &&= v.CommonUtil.getProjectRelativePath(n);
      t.dataFilePath = n;
    } else {
      t = undefined;
    }
    await u.CollectionStore.setRunOptions(e.colId, e.folderId, t);
  }
  dispose() {
    x.currentPanel = undefined;
    x.iterationResults = [];
    x.iterationCount = 0;
    x.stopRequested = true;
    this.webviewPanel.dispose();
    while (this.disposables.length) {
      const e = this.disposables.pop();
      if (e) {
        e.dispose();
      }
    }
  }
  async runTests(e, t, n, i, r, a = false) {
    let s = {
      totalTests: 0,
      passed: 0,
      reqId: e._id,
      skipped: false
    };
    try {
      this.postMessageToWebview({
        command: p.RUN_COLLECTION.REQUEST_STARTED,
        reqId: e._id,
        single: a
      });
      if (!i) {
        await v.CommonUtil.delayMs(t);
      }
      s.totalTests = e.tests?.length ?? 0;
      let o = await u.RequestExecutor.sendRequestWithPreRequests(e, this.httpClient, r, b.RunSource.RunCollection);
      let c = new l.ResponseDataModel(e._id, e.colId, o.response, o.requestInfo, `${n}`);
      await u.ResponseStore.addItem(c);
      s = u.RunResultHelper.applyResponseToRunResult(s, o.response, n);
      this.postMessageToWebview({
        command: p.RUN_COLLECTION.REQUEST_COMPLETED,
        result: s
      });
    } catch (e) {
      s.error = e.message;
      this.postMessageToWebview({
        command: p.RUN_COLLECTION.REQUEST_FAILED,
        result: s
      });
    }
    return s;
  }
  async refresh(e, t, n, i) {
    var r = u.CollectionStore.getById(e);
    var a = r.requests;
    let s = u.CollectionStore.getSettings(e, t);
    var o = u.RunResultHelper.buildRunReportHtml('', t, r, a);
    const c = this.webviewPanel.webview;
    this.webviewPanel.webview.html = this.getWebviewHtml(c, e, t, n, o, s?.runOptions, i);
  }
  getWebviewHtml(e, t, n, i, r, a, s = false) {
    let o = (0, h.getRunOptionsHtml)(a);
    const c = (0, m.generateNonce)();
    let u = n ? y.ReportConstants.FolderLabel : y.ReportConstants.CollectionLabel;
    return `<!DOCTYPE html>\n\t\t\t<html lang="en">\n\t\t\t<head>\n\t\t\t\t<meta charset="UTF-8">\n\n\t\t\t\t\x3c!--\n\t\t\t\t\tUse a content security policy to only allow loading images from https or from our extension directory,\n\t\t\t\t\tand only allow scripts that have a specific nonce.\n\t\t\t\t--\x3e\n\t\t\t\t<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src ${e.cspSource} 'unsafe-inline'; img-src ${e.cspSource} https: 'self' data:; script-src 'nonce-${c}';">\n\n\t\t\t\t<meta name="viewport" content="width=device-width, initial-scale=1.0">\n\t\t\t\t<title>Run Collection</title>\n                <style>\n                    :root{--container-paddding:2px;--input-padding-vertical:6px;--input-padding-horizontal:4px;--input-margin-vertical:4px;--input-margin-horizontal:0;--tc-border-color:rgba(100, 100, 100, .22);--custom-outline-color:var(--vscode-focusBorder);--custom-input-border-color:var(--tc-border-color);--custom-input-disabled:rgba(100, 100, 100, .2);--sidebar-selection-color:var(--vscode-list-activeSelectionForeground);--sidebar-selection-background:var(--vscode-list-activeSelectionBackground);--sidebar-item-border-color:rgba(100, 100, 100, .1);--sidebar-sec-line-color:var(--vscode-descriptionForeground, var(--vscode-titleBar-inactiveForeground));--tc-sidebar-color:var(--vscode-sideBar-foreground, var(--vscode-foreground, #777));--tc-checkbox-border:var(--custom-input-border-color);--table-row-foreground:#333;--table-row-hover-background:var(--vscode-list-hoverBackground);--table-row-border-color:var(--tc-border-color);--tc-table-light-color:#f5f5f7;--editor-variable-color:#b11f18;--editor-string-color:#2a65ad;--editor-attribute-color:#be7940;--editor-constant-color:#0897fd;--custom-dropdown-color:#444;--custom-dropdown-shadow-color:rgba(0, 0, 0, 0.2);--custom-drapdrop-highlight:#65A2FF;--custom-env-color:#449c57;--success-color:#2fb12f;--error-color:#ea5b5b;--tc-border-radius:2px;--tc-textarea-radius:3px;--icon-dark-filter:invert(93%) sepia(7%) saturate(14%) hue-rotate(321deg) brightness(123%) contrast(83%)}.vscode-dark,.vscode-high-contrast:not(.vscode-high-contrast-light){--vscode-input-background:var(--vscode-editor-background);--tc-border-color:rgba(128, 128, 128, .40);--custom-outline-color:rgba(230, 230, 230, .6);--custom-input-border-color:var(--tc-border-color);--custom-input-disabled:rgba(128, 128, 128, .2);--sidebar-item-border-color:rgba(128, 128, 128, .15);--table-row-foreground:var(--vscode-editor-foreground);--table-row-border-color:var(--tc-border-color);--tc-checkbox-border:rgba(128, 128, 128, .70);--editor-variable-color:#9cdcfe;--editor-string-color:#e4bc81;--editor-attribute-color:#be7940;--editor-constant-color:#58b2ff;--custom-dropdown-color:#ddd;--custom-dropdown-shadow-color:rgba(0, 0, 0, 0.7)}.vscode-high-contrast:not(.vscode-high-contrast-light){--custom-input-border-color:rgba(170, 170, 170, .60);--sidebar-selection-background:var(--vscode-list-hoverBackground)}body[data-vscode-theme-id="Default Light Modern"],body[data-vscode-theme-id="Default Light+"],body[data-vscode-theme-id="Visual Studio Light"],body[data-vscode-theme-id^="Winter is Coming (Light"]{--table-row-hover-background:var(--tc-table-light-color);--sidebar-selection-background:#e2e3e3;--sidebar-selection-color:var(--tc-sidebar-color);--vscode-list-hoverBackground:#e8e8e8;--vscode-input-placeholderForeground:#a9a9a9}body[data-vscode-theme-id="Default Dark+"],body[data-vscode-theme-id="Visual Studio Dark"]{--sidebar-selection-background:#323435}body[data-vscode-theme-id="Monokai Dimmed"],body[data-vscode-theme-id=Monokai]{--sidebar-selection-background:var(--vscode-list-hoverBackground)}body[data-vscode-theme-id="Atom Material Theme"],body[data-vscode-theme-id="Tomorrow Night Blue"]{--sidebar-selection-background:var(--vscode-list-hoverBackground);--sidebar-selection-color:var(--tc-sidebar-color)}body.vscode-dark[data-vscode-theme-id^=Palenight]{--sidebar-selection-background:#533c7b}body[data-vscode-theme-id^="Winter is Coming (Dark"]{--sidebar-selection-background:#0f3755;--vscode-list-hoverBackground:#072035;--table-row-hover-background:#072035}body.vscode-dark[data-vscode-theme-id^="Night Owl"]{--table-row-hover-background:#072035;--vscode-list-hoverBackground:#072035}body[data-vscode-theme-id="Shades of Purple"]{--table-row-hover-background:#25234d}body[data-vscode-theme-id=Cobalt2]{--table-row-hover-background:#102e43}body{padding:0 var(--container-paddding);color:var(--vscode-foreground);font-size:var(--vscode-font-size);font-weight:var(--vscode-font-weight);font-family:var(--vscode-font-family);background-color:var(--vscode-editor-background)}ol,ul{padding-left:var(--container-paddding)}body>*,form>*{margin-block-start:var(--input-margin-vertical);margin-block-end:var(--input-margin-vertical)}:focus:not(type=button){outline-color:var(--vscode-focusBorder)!important}a{text-decoration:none}code{font-size:var(--vscode-editor-font-size);font-family:var(--vscode-editor-font-family)}button{border:none;width:100%;outline:0;color:var(--vscode-button-foreground);background:var(--vscode-button-background);font-family:var(--vscode-font-family);margin:0;font-size:13px;border-radius:var(--tc-border-radius);display:flex;justify-content:center;align-items:center;min-height:28px;padding-bottom:2px}button:hover{cursor:pointer;background:var(--vscode-button-hoverBackground)}button.secondary{color:var(--vscode-button-secondaryForeground);background:var(--vscode-button-secondaryBackground)}button.secondary:hover{background:var(--vscode-button-secondaryHoverBackground)}.input-editable,input:not([type=checkbox]),select,textarea{display:block;width:100%;border:1px solid var(--custom-input-border-color);font-family:var(--vscode-font-family);padding:var(--input-padding-vertical) var(--input-padding-horizontal);color:var(--vscode-input-foreground);outline:0;background-color:transparent}.textarea-round,textarea{border-radius:var(--tc-textarea-radius)}button.disabled,button:disabled{background:var(--vscode-button-hoverBackground);filter:brightness(.8);opacity:.8}.vscode-high-contrast button{border:1px solid var(--vscode-input-border)}.input-editable{overflow-y:hidden;white-space:nowrap}.input-editable::-webkit-scrollbar{height:0;width:0;background:0 0}.input-editable br{display:none}.input-editable *{display:inline;white-space:nowrap}a:focus{outline:1px solid var(--custom-outline-color)}.input-editable:focus,input:focus,select:focus,textarea:focus{border-color:var(--custom-outline-color);outline:0}input::-webkit-input-placeholder,input::placeholder,select::placeholder,textarea::placeholder{color:var(--vscode-input-placeholderForeground)}[contentEditable]:empty:before{content:attr(placeholder);color:var(--vscode-input-placeholderForeground)}select.placeholder:invalid,select:required:invalid{color:var(--vscode-input-placeholderForeground)}select option{color:var(--vscode-input-foreground)}select option[value=""]{color:var(--vscode-input-placeholderForeground)}::-webkit-scrollbar{width:4px;height:4px}[contenteditable=false],input[type=text]:disabled,input[type=text]:read-only{background:var(--custom-input-disabled)!important}.link-button{background-color:transparent;color:var(--vscode-foreground);padding:5px;margin:0;width:fit-content;opacity:.8;border:transparent!important}.link-button:hover{color:var(--vscode-button-background);background-color:transparent;opacity:1}.vscode-dark .link-button:hover{color:#fff}.clear-button{border:1px solid var(--custom-input-border-color)!important;border-radius:3px;padding:5px 8px}.form-row{display:flex;align-items:center;margin-bottom:5px;font-size:14px}.form-row input{font-size:14px}.form-row label{font-weight:500;width:80px;margin-right:20px}select{font-size:var(--vscode-font-size);font-weight:400;background-image:url("data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTYiIGhlaWdodD0iMTYiIHZpZXdCb3g9IjAgMCAxNiAxNiIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiBmaWxsPSIjNTU1Ij4KICAgIDxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIgogICAgICAgIGQ9Ik03Ljk3NiAxMC4wNzJsNC4zNTctNC4zNTcuNjIuNjE4TDguMjg0IDExaC0uNjE4TDMgNi4zMzNsLjYxOS0uNjE4IDQuMzU3IDQuMzU3eiIgLz4KPC9zdmc+");background-repeat:no-repeat;background-position:right .15rem center;background-size:20px 16px;-webkit-appearance:none;-moz-appearance:none;appearance:none;margin:0;border-radius:0;display:block}.vscode-dark select{background-image:url("data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTYiIGhlaWdodD0iMTYiIHZpZXdCb3g9IjAgMCAxNiAxNiIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiBmaWxsPSIjQ0NDIj4KICAgIDxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIgogICAgICAgIGQ9Ik03Ljk3NiAxMC4wNzJsNC4zNTctNC4zNTcuNjIuNjE4TDguMjg0IDExaC0uNjE4TDMgNi4zMzNsLjYxOS0uNjE4IDQuMzU3IDQuMzU3eiIgLz4KPC9zdmc+")}.form-row .input-editable,.form-row input:not([type=checkbox]),.form-row select{flex:1}.input-editable.form-input,input.form-input,select.form-input{border-top:none;border-left:none;border-right:none;border-bottom:1px solid var(--custom-input-border-color);outline:0;color:var(--vscode-input-foreground);background-color:transparent;font-size:var(--vscode-font-size)}.flex{display:flex}.flex-right{margin-left:auto}select option{background-color:var(--vscode-input-background)}.input-editable.form-input:not(:read-only):focus,input.form-input[type=text]:not(:read-only):focus,select.form-input:focus{border-bottom:1px solid var(--custom-outline-color)}.btn-form{width:200px;padding-top:7px;padding-bottom:7px;margin:40px auto 20px auto}.method{background-color:#9ca5af;color:#fafafa}.m-get{background-color:#57acda}.m-post{background-color:#79bb89}.m-del,.m-delete{background-color:#ec7272}.m-put{background-color:#66c7ba}.m-patch{background-color:#59b3a7}.vscode-dark .m-get{background-color:#5692b3}.vscode-dark .m-post{background-color:#679a73}.vscode-dark .m-del,.vscode-dark .m-delete{background-color:#c56767}.vscode-dark .m-patch{background-color:#51988f}.dropdown-trigger{cursor:pointer}.dropdown{position:relative;display:inline-block}.dropdown-content{display:none;position:absolute;background-color:var(--vscode-editor-background);overflow:auto;box-shadow:0 8px 16px 0 var(--custom-dropdown-shadow-color);z-index:1;white-space:nowrap;border-radius:5px;border:.5px solid var(--custom-input-border-color)}.dropdown-right .dropdown-content{right:0}.dropdown-bottom .dropdown-content{bottom:20px}.dropdown-content a{color:var(--custom-dropdown-color);padding:5px 40px 5px 10px;text-decoration:none;display:block;font-size:13.5px!important;margin:4px 5px;border-radius:5px}.dropdown a:hover{background:var(--vscode-list-activeSelectionBackground);color:var(--vscode-list-activeSelectionForeground)}body[data-vscode-theme-id="Default Light+"] .dropdown a:hover,body[data-vscode-theme-id="Visual Studio Light"] .dropdown a:hover{background:var(--vscode-button-background);filter:brightness(1.1)}.dropdown a:focus{outline:0}.divider{border-top:.3pt solid var(--custom-input-border-color);margin:1px 14px 1px 14px;opacity:.6}.dropdown-content.show{display:block}body{justify-content:center;display:flex;overflow-y:scroll}.page-container{margin-top:0;padding-bottom:100px;display:flex;flex-direction:column;margin:auto 20px;justify-content:center;flex:1;max-width:90%}@media (min-width:1400px){.page-container{max-width:70%}}@media (max-width:800px){.page-container{max-width:100%}}.page-heading{font-weight:300;margin-top:30px;margin-bottom:0;text-align:center;font-size:22px}.header{display:flex;justify-content:space-between;align-items:center;margin-top:10px}.page-name{font-weight:300;margin-top:10px;margin-bottom:10px;font-size:18px;margin-left:5px;overflow:hidden;white-space:nowrap;word-break:break-all;text-overflow:ellipsis}.mac-os .page-heading,.mac-os .page-name{font-weight:200}#btn-action{width:110px;min-height:24px;margin-left:20px;padding-bottom:2px;height:24px;flex-shrink:0}#btn-action.btn-large{width:200px;padding-top:7px;padding-bottom:7px;margin:40px auto 20px auto;display:flex;align-items:center;justify-content:center;height:inherit}.action-wrapper{align-items:center}#action-result{font-size:15px}#action-result.success{color:var(--success-color)}#action-result.error{color:var(--error-color)}#action-result.result-large{text-align:center;font-size:18px;margin-bottom:30px;min-height:25px}:root{--tc-slider-bg-color:rgba(200, 203, 206, 0.5);--tc-file-bg-color:rgba(200, 203, 206, 0.3)}.vscode-dark{--tc-slider-bg-color:rgba(100, 103, 106, 0.3);--tc-file-bg-color:rgba(100, 103, 106, 0.3)}::-webkit-scrollbar{width:10px;height:10px}.page-container{overflow-x:hidden}.content-list{margin-bottom:50px;position:relative;overflow:hidden}.nested{padding-left:35px}.col-root>.nested{padding-left:0}.show{display:block!important}.hide{display:none!important}.input-row{display:flex;margin-bottom:10px;align-items:center}input.input-file{width:0;display:none}input[type=checkbox]{position:relative;box-sizing:content-box;width:12px;height:12px;cursor:pointer;-webkit-appearance:none;border-radius:2px;background-color:transparent;border:1px solid var(--tc-checkbox-border);padding:0 4px}input[type=checkbox]:before{content:'';display:block;width:4px;height:9px;border-bottom:2px solid transparent;border-right:2px solid transparent;transform:rotate(45deg)}input[type=checkbox]:checked:before{border-bottom-color:var(--vscode-button-background);border-right-color:var(--vscode-button-background);margin-left:3.5px}.vscode-dark input[type=checkbox]:checked:before{border-bottom-color:var(--vscode-input-foreground);border-right-color:var(--vscode-input-foreground)}.adv-section{padding:20px;margin:0 0 15px;background-color:var(--table-row-hover-background);overflow:hidden}.adv-section label{white-space:nowrap;margin-right:10px;font-weight:300;font-size:15px;color:var(--table-row-foreground)}.btn-adv{position:relative;margin-right:15px}.tab-count{font-size:11px;color:var(--vscode-button-background);width:0;font-weight:600;position:absolute;right:4px;top:0}#btn-action{margin-left:25px}.vscode-dark .tab-count{filter:brightness(1.4)}.input-editable.form-input,input.form-input,select.form-input{border:1px solid var(--custom-input-border-color);border-radius:3px;padding:var(--input-padding-horizontal)}input.input-file-value{cursor:pointer}input.input-file{border-right:0px;border-top-right-radius:0;border-bottom-right-radius:0;padding-left:4px;background:var(--tc-file-bg-color)}input.input-file::file-selector-button{color:var(--vscode-foreground);background:0 0;border:none;font-size:14px;font-weight:300}input#input-datafile{border-left:1px solid var(--custom-input-border-color);padding-left:6px}.slider-wrapper{justify-content:space-between}.slider-title{color:var(--table-row-foreground)}.summary-group{justify-content:center;position:relative}.request-summary,.result-summary,.slider-title{font-size:16px;font-weight:200;margin-top:20px;margin-bottom:20px}.iteration-name,.slider-title{font-variant-numeric:tabular-nums}.result-summary{margin-bottom:0;text-align:center;flex:1}.error-list{margin-top:20px;margin-left:70px;margin-right:70px;line-height:30px;margin-bottom:-5px}@media (min-width:1200px){.error-list{margin-left:100px;margin-right:100px}}.error-list.hide{display:none}.result-summary .more{display:none}.result-summary.show .more{display:inline}.link-more{cursor:pointer}.result-summary.show .link-more{display:none}.error-iteration{cursor:pointer;padding:2px}.error-iteration:hover,.link-more:hover{border-bottom:1px solid var(--vscode-foreground)}.request-summary,.result-summary{font-weight:400;font-size:15px}.mac-os .request-summary,.mac-os .result-summary{font-weight:300}.final-summary{position:absolute;left:50%;transform:translateX(-50%)}.final-duration{margin-right:auto;font-weight:200;font-size:95%}.avg-res-time{display:none}.result-summary .error,.result-summary .success{font-weight:400}input.slider{padding:0;appearance:none;-webkit-appearance:none;height:2px;border:none;border-radius:5px;background:var(--tc-slider-bg-color)}input[type=range]::-webkit-slider-thumb{background:var(--vscode-button-background);appearance:none;width:18px;height:18px;border-radius:50%}[contenteditable=false],input[type=text]:disabled,input[type=text]:read-only{background:0 0!important}.label-stop{margin-right:5px!important;font-size:14px!important}#input-concurrent,#input-delay,#input-iterations,#select-runtype{width:60px;margin-right:50px;font-size:13.5px}#select-runtype{width:100px}.input-stop-group{position:absolute;right:0;display:flex;justify-content:center;align-items:center;top:14px}#input-stop{margin-right:5px}@media (max-width:1200px){#input-concurrent,#input-delay,#input-iterations,#select-runtype{margin-right:25px}}@media (max-width:900px){#input-concurrent,#input-delay,#input-iterations{width:50px}}.loader{scroll-margin-bottom:100px}.icon-del{background:url(data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTYiIGhlaWdodD0iMTYiIHZpZXdCb3g9IjAgMCAxNiAxNiINCiAgICB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciI+DQogICAgPHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGZpbGw9IiM2NjYiIGQ9Ik04IDguNzA3bDMuNjQ2IDMuNjQ3LjcwOC0uNzA3TDguNzA3IDhsMy42NDctMy42NDYtLjcwNy0uNzA4TDggNy4yOTMgNC4zNTQgMy42NDZsLS43MDcuNzA4TDcuMjkzIDhsLTMuNjQ2IDMuNjQ2LjcwNy43MDhMOCA4LjcwN3oiLz4NCjwvc3ZnPg0K);width:20px;background-size:20px 20px;content:"";background-repeat:no-repeat;background-position:center;margin-left:5px;margin-right:-5px;visibility:hidden}.icon-del:hover{cursor:pointer}.vscode-dark .icon-del{filter:var(--icon-dark-filter)}.file-wrapper:hover .icon-del{visibility:visible}.table-row.th{font-weight:500;font-size:14px;background-color:var(--table-row-hover-background);border-top:none}.table-row.th>div{padding:6px 10px}.table-row{display:flex;padding:0;color:var(--table-row-foreground);border-top:.5px solid var(--table-row-border-color);align-items:stretch;margin-left:-100%;padding-left:100%}.table-row:hover{background-color:var(--table-row-hover-background)}.table-row>div{display:flex;align-items:center;flex:1;padding:6px 10px;margin:4px;word-break:break-all}.table-row>div:not(:last-child):not(:first-child){border-right:.5px solid var(--table-row-border-color)}.table-row .column-code,.table-row .column-method,.table-row .column-run,.table-row .column-tests,.table-row .column-time{width:75px;flex:none;text-align:center;justify-content:center}.table-row .column-method{width:70px}.table-row .column-run{width:80px;color:var(--vscode-tab-inactiveForeground);display:flex}.skip-text{padding:1px 6px;background-color:rgba(100,103,106,.2);border-radius:9px;margin-left:5px;display:none;font-weight:200}.table-row.skipped .skip-text{display:block}.column-run .skip-req{margin-right:20px}.column-run .run-single,.column-run .skip-req{display:none;white-space:nowrap}.table-row:hover .column-run .run-single,.table-row:hover .column-run .skip-req{display:block}@media (max-width:850px){.table-row .column-code,.table-row .column-method,.table-row .column-tests,.table-row .column-time{width:60px}}@media (max-width:600px){.column-time{display:none!important}}@media (max-width:550px){.btn-adv{display:none}.table-row .column-run{display:none}.table-row>div:not(:last-child){border-right:1px solid var(--table-row-border-color)}}.table-row.request{cursor:pointer}.column-req{overflow:hidden;white-space:nowrap}.req-name{overflow:hidden;text-overflow:ellipsis}.test-result{color:#fff;display:inline-block;padding:2px 8px;font-weight:500;white-space:nowrap;border-radius:3px;min-width:32px;font-size:14px;background-color:rgba(100,103,106,.3)}.test-Pass{background-color:#60bf77!important}.test-Fail{background-color:#e45c5c!important}.column-code b,.request .column-time{font-weight:500;color:var(--success-color);font-size:14px}.success{color:var(--success-color)}.error{color:var(--error-color)!important}.method{padding:1px 7px;border-radius:5px;font-size:11px;font-weight:500;display:inline-block;margin-right:10px}.loader,.loader:after{border-radius:50%;width:5.5em;height:5.5em}.loader{margin:auto;font-size:3px;position:relative;text-indent:-9999em;border-top:.9em solid rgba(150,150,150,.2);border-right:.9em solid rgba(150,150,150,.2);border-bottom:.9em solid rgba(150,150,150,.2);border-left:.9em solid var(--vscode-button-background);-webkit-transform:translateZ(0);-ms-transform:translateZ(0);transform:translateZ(0);-webkit-animation:load8 1.1s infinite linear;animation:load8 1.1s infinite linear}.mac-os .loader{font-size:2.75px}@-webkit-keyframes load8{0%{-webkit-transform:rotate(0);transform:rotate(0)}100%{-webkit-transform:rotate(360deg);transform:rotate(360deg)}}@keyframes load8{0%{-webkit-transform:rotate(0);transform:rotate(0)}100%{-webkit-transform:rotate(360deg);transform:rotate(360deg)}}\n                </style>\n\t\t\t</head>\n\t\t\t<body class="${v.CommonUtil.macOsBodyClass}">\n            <div class="page-container">\n                    <h2 class="page-heading">Run Collection</h2>\n                    <div class="header">\n                        <h3 class="page-name">${u} <span>${i}</span> <span id="req-count" title="Requests Count"></span></h3>\n                        <div class="file-error error"></div>\n                        <div class="flex">\n                            <div class="dropdown dropdown-right">\n                                <button style="margin-left:15px" data-id="dd-export" class="link-button dropdown-trigger">Export</button>\n                                <div id="dd-export" class="dropdown-content">\n                                    <a class="export-data" data-format="html" href="">Export to HTML</a>\n                                    <a class="export-data" data-format="json" href="">Export to JSON</a>\n                                    <a class="export-data" data-format="csv" href="">Export to CSV</a>                                \n                                </div>\n                            </div>\n\n                            <button data-autorun="${s}" data-col-id="${t}" data-folder-id="${n}" id="btn-action"> Run </button>\n                        </div>                    \n                    </div>\n                    ${o}\n                    <div class="content-list">\n                        <div class="table-row th">\n                            <div class="iteration-name" data-ite="1">Requests</div>\n                            <div class="column-run"></div>\n                            <div class="column-code">Status</div>\n                            <div class="column-time">Time</div>\n                            <div class='column-tests'>Tests</div>\n                        </div>\n                        ${r}\n                    </div>\n                    \n            </div>\n                <script nonce="${c}">\n                    const vscode = acquireVsCodeApi();\n                <\/script>\n                \n                ${(0, m.getScriptTagsHtml)(['dist/jsbundles/run-collection.bundle.js'], this._extensionUri, e, c)}\n\n\t\t\t</body>\n\t\t\t</html>`;
  }
}
exports.default = x;
x.stopRequested = false;
x.iterationResults = [];
x.iterationCount = 0;
