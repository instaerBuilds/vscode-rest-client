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
const s = __importStar(require('vscode'));
const o = require('../constants.js');
const c = require('./webview-common.js');
const u = require('../core/index.js');
const l = require('./cookie-manager-commands.js');
class p {
  static createOrShowPanel(e) {
    if (p.currentPanel) {
      this.currentPanel?.refresh();
      p.currentPanel.webviewPanel.reveal();
      return false;
    }
    const t = c.vscodeWindow.createWebviewPanel(o.Views.VIEW_ID_COOKIES, o.Views.TITLE_COOKIE_MANAGER, s.ViewColumn.Active, {
      enableScripts: true,
      retainContextWhenHidden: true,
      localResourceRoots: [e]
    });
    t.iconPath = (0, c.getDefaultIconUri)(e);
    p.currentPanel = new p(t, e);
    return true;
  }
  constructor(e, t) {
    this.disposables = [];
    this.webviewPanel = e;
    this.extensionRootUri = t;
    this.refresh();
    this.webviewPanel.onDidDispose(() => this.dispose(), null, this.disposables);
    this.webviewPanel.webview.onDidReceiveMessage(
      async (e) => {
        switch (e.command) {
          case l.CookieManagerCommands.deleteCookie: {
            let t = o.WebviewMessages.SUCCESS;
            try {
              let t = e.cookieItem;
              await u.CookieStore.deleteCookie(t.domain, t.name);
            } catch (e) {
              t = o.WebviewMessages.FAILED;
            }
            this.webviewPanel.webview.postMessage({
              command: t
            });
            break;
          }
          case l.CookieManagerCommands.deleteAllCookies: {
            let e = o.WebviewMessages.SUCCESS;
            try {
              await u.CookieStore.removeCookies();
            } catch (t) {
              e = o.WebviewMessages.FAILED;
            }
            this.webviewPanel.webview.postMessage({
              command: e
            });
            break;
          }
        }
      },
      null,
      this.disposables
    );
  }
  dispose() {
    for (this.webviewPanel.dispose(); this.disposables.length;) {
      const e = this.disposables.pop();
      if (e) {
        e.dispose();
      }
    }
    p.currentPanel = undefined;
  }
  async refresh() {
    let e = await u.CookieStore.getStoredCookies();
    const t = this.webviewPanel.webview;
    this.webviewPanel.webview.html = this.getWebviewHtml(t, e);
  }
  getWebviewHtml(e, t) {
    const n = (0, c.generateNonce)();
    let i = t || [];
    let r = u.CommonUtil.escapeHtmlText(JSON.stringify(i));
    return `<!DOCTYPE html>\n\t\t\t<html lang="en">\n\t\t\t<head>\n\t\t\t\t<meta charset="UTF-8">\n\n\t\t\t\t\x3c!--\n\t\t\t\t\tUse a content security policy to only allow loading images from https or from our extension directory,\n\t\t\t\t\tand only allow scripts that have a specific nonce.\n\t\t\t\t--\x3e\n\t\t\t\t<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src ${e.cspSource} 'unsafe-inline'; img-src ${e.cspSource} https: 'self' data:; script-src 'nonce-${n}';">\n\n\t\t\t\t<meta name="viewport" content="width=device-width, initial-scale=1.0">\n\n\t\t\t\t<title>Cookie Manager</title>\n                <style>\n                    :root{--container-paddding:2px;--input-padding-vertical:6px;--input-padding-horizontal:4px;--input-margin-vertical:4px;--input-margin-horizontal:0;--tc-border-color:rgba(100, 100, 100, .22);--custom-outline-color:var(--vscode-focusBorder);--custom-input-border-color:var(--tc-border-color);--custom-input-disabled:rgba(100, 100, 100, .2);--sidebar-selection-color:var(--vscode-list-activeSelectionForeground);--sidebar-selection-background:var(--vscode-list-activeSelectionBackground);--sidebar-item-border-color:rgba(100, 100, 100, .1);--sidebar-sec-line-color:var(--vscode-descriptionForeground, var(--vscode-titleBar-inactiveForeground));--tc-sidebar-color:var(--vscode-sideBar-foreground, var(--vscode-foreground, #777));--tc-checkbox-border:var(--custom-input-border-color);--table-row-foreground:#333;--table-row-hover-background:var(--vscode-list-hoverBackground);--table-row-border-color:var(--tc-border-color);--tc-table-light-color:#f5f5f7;--editor-variable-color:#b11f18;--editor-string-color:#2a65ad;--editor-attribute-color:#be7940;--editor-constant-color:#0897fd;--custom-dropdown-color:#444;--custom-dropdown-shadow-color:rgba(0, 0, 0, 0.2);--custom-drapdrop-highlight:#65A2FF;--custom-env-color:#449c57;--success-color:#2fb12f;--error-color:#ea5b5b;--tc-border-radius:2px;--tc-textarea-radius:3px;--icon-dark-filter:invert(93%) sepia(7%) saturate(14%) hue-rotate(321deg) brightness(123%) contrast(83%)}.vscode-dark,.vscode-high-contrast:not(.vscode-high-contrast-light){--vscode-input-background:var(--vscode-editor-background);--tc-border-color:rgba(128, 128, 128, .40);--custom-outline-color:rgba(230, 230, 230, .6);--custom-input-border-color:var(--tc-border-color);--custom-input-disabled:rgba(128, 128, 128, .2);--sidebar-item-border-color:rgba(128, 128, 128, .15);--table-row-foreground:var(--vscode-editor-foreground);--table-row-border-color:var(--tc-border-color);--tc-checkbox-border:rgba(128, 128, 128, .70);--editor-variable-color:#9cdcfe;--editor-string-color:#e4bc81;--editor-attribute-color:#be7940;--editor-constant-color:#58b2ff;--custom-dropdown-color:#ddd;--custom-dropdown-shadow-color:rgba(0, 0, 0, 0.7)}.vscode-high-contrast:not(.vscode-high-contrast-light){--custom-input-border-color:rgba(170, 170, 170, .60);--sidebar-selection-background:var(--vscode-list-hoverBackground)}body[data-vscode-theme-id="Default Light Modern"],body[data-vscode-theme-id="Default Light+"],body[data-vscode-theme-id="Visual Studio Light"],body[data-vscode-theme-id^="Winter is Coming (Light"]{--table-row-hover-background:var(--tc-table-light-color);--sidebar-selection-background:#e2e3e3;--sidebar-selection-color:var(--tc-sidebar-color);--vscode-list-hoverBackground:#e8e8e8;--vscode-input-placeholderForeground:#a9a9a9}body[data-vscode-theme-id="Default Dark+"],body[data-vscode-theme-id="Visual Studio Dark"]{--sidebar-selection-background:#323435}body[data-vscode-theme-id="Monokai Dimmed"],body[data-vscode-theme-id=Monokai]{--sidebar-selection-background:var(--vscode-list-hoverBackground)}body[data-vscode-theme-id="Atom Material Theme"],body[data-vscode-theme-id="Tomorrow Night Blue"]{--sidebar-selection-background:var(--vscode-list-hoverBackground);--sidebar-selection-color:var(--tc-sidebar-color)}body.vscode-dark[data-vscode-theme-id^=Palenight]{--sidebar-selection-background:#533c7b}body[data-vscode-theme-id^="Winter is Coming (Dark"]{--sidebar-selection-background:#0f3755;--vscode-list-hoverBackground:#072035;--table-row-hover-background:#072035}body.vscode-dark[data-vscode-theme-id^="Night Owl"]{--table-row-hover-background:#072035;--vscode-list-hoverBackground:#072035}body[data-vscode-theme-id="Shades of Purple"]{--table-row-hover-background:#25234d}body[data-vscode-theme-id=Cobalt2]{--table-row-hover-background:#102e43}body{padding:0 var(--container-paddding);color:var(--vscode-foreground);font-size:var(--vscode-font-size);font-weight:var(--vscode-font-weight);font-family:var(--vscode-font-family);background-color:var(--vscode-editor-background)}ol,ul{padding-left:var(--container-paddding)}body>*,form>*{margin-block-start:var(--input-margin-vertical);margin-block-end:var(--input-margin-vertical)}:focus:not(type=button){outline-color:var(--vscode-focusBorder)!important}a{text-decoration:none}code{font-size:var(--vscode-editor-font-size);font-family:var(--vscode-editor-font-family)}button{border:none;width:100%;outline:0;color:var(--vscode-button-foreground);background:var(--vscode-button-background);font-family:var(--vscode-font-family);margin:0;font-size:13px;border-radius:var(--tc-border-radius);display:flex;justify-content:center;align-items:center;min-height:28px;padding-bottom:2px}button:hover{cursor:pointer;background:var(--vscode-button-hoverBackground)}button.secondary{color:var(--vscode-button-secondaryForeground);background:var(--vscode-button-secondaryBackground)}button.secondary:hover{background:var(--vscode-button-secondaryHoverBackground)}.input-editable,input:not([type=checkbox]),select,textarea{display:block;width:100%;border:1px solid var(--custom-input-border-color);font-family:var(--vscode-font-family);padding:var(--input-padding-vertical) var(--input-padding-horizontal);color:var(--vscode-input-foreground);outline:0;background-color:transparent}.textarea-round,textarea{border-radius:var(--tc-textarea-radius)}button.disabled,button:disabled{background:var(--vscode-button-hoverBackground);filter:brightness(.8);opacity:.8}.vscode-high-contrast button{border:1px solid var(--vscode-input-border)}.input-editable{overflow-y:hidden;white-space:nowrap}.input-editable::-webkit-scrollbar{height:0;width:0;background:0 0}.input-editable br{display:none}.input-editable *{display:inline;white-space:nowrap}a:focus{outline:1px solid var(--custom-outline-color)}.input-editable:focus,input:focus,select:focus,textarea:focus{border-color:var(--custom-outline-color);outline:0}input::-webkit-input-placeholder,input::placeholder,select::placeholder,textarea::placeholder{color:var(--vscode-input-placeholderForeground)}[contentEditable]:empty:before{content:attr(placeholder);color:var(--vscode-input-placeholderForeground)}select.placeholder:invalid,select:required:invalid{color:var(--vscode-input-placeholderForeground)}select option{color:var(--vscode-input-foreground)}select option[value=""]{color:var(--vscode-input-placeholderForeground)}::-webkit-scrollbar{width:4px;height:4px}[contenteditable=false],input[type=text]:disabled,input[type=text]:read-only{background:var(--custom-input-disabled)!important}.link-button{background-color:transparent;color:var(--vscode-foreground);padding:5px;margin:0;width:fit-content;opacity:.8;border:transparent!important}.link-button:hover{color:var(--vscode-button-background);background-color:transparent;opacity:1}.vscode-dark .link-button:hover{color:#fff}.clear-button{border:1px solid var(--custom-input-border-color)!important;border-radius:3px;padding:5px 8px}.form-row{display:flex;align-items:center;margin-bottom:5px;font-size:14px}.form-row input{font-size:14px}.form-row label{font-weight:500;width:80px;margin-right:20px}select{font-size:var(--vscode-font-size);font-weight:400;background-image:url("data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTYiIGhlaWdodD0iMTYiIHZpZXdCb3g9IjAgMCAxNiAxNiIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiBmaWxsPSIjNTU1Ij4KICAgIDxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIgogICAgICAgIGQ9Ik03Ljk3NiAxMC4wNzJsNC4zNTctNC4zNTcuNjIuNjE4TDguMjg0IDExaC0uNjE4TDMgNi4zMzNsLjYxOS0uNjE4IDQuMzU3IDQuMzU3eiIgLz4KPC9zdmc+");background-repeat:no-repeat;background-position:right .15rem center;background-size:20px 16px;-webkit-appearance:none;-moz-appearance:none;appearance:none;margin:0;border-radius:0;display:block}.vscode-dark select{background-image:url("data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTYiIGhlaWdodD0iMTYiIHZpZXdCb3g9IjAgMCAxNiAxNiIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiBmaWxsPSIjQ0NDIj4KICAgIDxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIgogICAgICAgIGQ9Ik03Ljk3NiAxMC4wNzJsNC4zNTctNC4zNTcuNjIuNjE4TDguMjg0IDExaC0uNjE4TDMgNi4zMzNsLjYxOS0uNjE4IDQuMzU3IDQuMzU3eiIgLz4KPC9zdmc+")}.form-row .input-editable,.form-row input:not([type=checkbox]),.form-row select{flex:1}.input-editable.form-input,input.form-input,select.form-input{border-top:none;border-left:none;border-right:none;border-bottom:1px solid var(--custom-input-border-color);outline:0;color:var(--vscode-input-foreground);background-color:transparent;font-size:var(--vscode-font-size)}.flex{display:flex}.flex-right{margin-left:auto}select option{background-color:var(--vscode-input-background)}.input-editable.form-input:not(:read-only):focus,input.form-input[type=text]:not(:read-only):focus,select.form-input:focus{border-bottom:1px solid var(--custom-outline-color)}.btn-form{width:200px;padding-top:7px;padding-bottom:7px;margin:40px auto 20px auto}.method{background-color:#9ca5af;color:#fafafa}.m-get{background-color:#57acda}.m-post{background-color:#79bb89}.m-del,.m-delete{background-color:#ec7272}.m-put{background-color:#66c7ba}.m-patch{background-color:#59b3a7}.vscode-dark .m-get{background-color:#5692b3}.vscode-dark .m-post{background-color:#679a73}.vscode-dark .m-del,.vscode-dark .m-delete{background-color:#c56767}.vscode-dark .m-patch{background-color:#51988f}body{justify-content:center;display:flex;overflow-y:scroll}.page-container{margin-top:0;padding-bottom:100px;display:flex;flex-direction:column;margin:auto 20px;justify-content:center;flex:1;max-width:90%}@media (min-width:1400px){.page-container{max-width:70%}}@media (max-width:800px){.page-container{max-width:100%}}.page-heading{font-weight:300;margin-top:30px;margin-bottom:0;text-align:center;font-size:22px}.header{display:flex;justify-content:space-between;align-items:center;margin-top:10px}.page-name{font-weight:300;margin-top:10px;margin-bottom:10px;font-size:18px;margin-left:5px;overflow:hidden;white-space:nowrap;word-break:break-all;text-overflow:ellipsis}.mac-os .page-heading,.mac-os .page-name{font-weight:200}#btn-action{width:110px;min-height:24px;margin-left:20px;padding-bottom:2px;height:24px;flex-shrink:0}#btn-action.btn-large{width:200px;padding-top:7px;padding-bottom:7px;margin:40px auto 20px auto;display:flex;align-items:center;justify-content:center;height:inherit}.action-wrapper{align-items:center}#action-result{font-size:15px}#action-result.success{color:var(--success-color)}#action-result.error{color:var(--error-color)}#action-result.result-large{text-align:center;font-size:18px;margin-bottom:30px;min-height:25px}::-webkit-scrollbar{width:10px;height:10px}.page-container{max-width:90%}@media (max-width:1000px){.page-container{max-width:90%}}@media (min-width:1400px){.page-container{max-width:80%}}.header-row{background-color:var(--table-row-hover-background);color:var(--table-row-foreground);text-align:left;font-size:15px;font-weight:500;padding:8px 0;border-bottom:1px solid var(--table-row-border-color)}.header-row>.th{width:100%}#action-result{white-space:nowrap;position:fixed;bottom:100px;display:flex;flex:1;align-self:center;background-color:var(--vscode-editor-background);padding:20px 30px}[contenteditable=false],input[type=text]:disabled,input[type=text]:read-only{background:0 0!important}.header-row,.input-row{display:flex;margin-bottom:8px;align-items:center;position:relative}.input-row{padding-left:32px;margin-left:-32px;padding-right:32px;margin-right:-32px}.icon-move{left:6px;position:absolute;visibility:hidden;width:16px;height:16px;content:"";cursor:pointer;cursor:move;background:var(--tc-sidebar-color);-webkit-mask-image:url("data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iNzAwcHQiIGhlaWdodD0iNzAwcHQiIHZlcnNpb249IjEuMSIgdmlld0JveD0iMCAwIDcwMCA3MDAiIGZpbGw9IiM2NjYiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CiAgICA8ZyBmaWxsLXJ1bGU9ImV2ZW5vZGQiPgogICAgICAgIDxwYXRoCiAgICAgICAgICAgIGQ9Im0xODkuNjQgNDg3Ljcydi00NjguNTJjMC0xMC42MDIgOC40OTYxLTE5LjE5OSAxOS4xNDEtMTkuMTk5IDEwLjU3NCAwIDE5LjE0NSA4Ljc3MzQgMTkuMTQ1IDE5LjE5OXY0NjQuMjZsODAuMzkxLTgwLjM5MWM3LjU1MDgtNy41NTA4IDE5LjY4NC03LjY2OCAyNy4yMTEtMC4xNDA2MiA3LjQ3NjYgNy40NzY2IDcuNDA2MiAxOS42NjQtMC4xNDA2MyAyNy4yMTFsLTEwMS42NiAxMDEuNjYgMC4wODU5MzggMC4wODU5MzctMjcuMDcgMjcuMDctMC4wODU5MzctMC4wODU5MzgtMC4yMjY1NiAwLjIyMjY2LTI3LjA3LTI3LjA3IDAuMjIyNjYtMC4yMjI2Ni0xMDEuOC0xMDEuOGMtNy41NDY5LTcuNTQ2OS03LjYxNzItMTkuNzM0LTAuMTQwNjItMjcuMjExIDcuNTI3My03LjUyNzMgMTkuNjYtNy40MTAyIDI3LjIxMSAwLjE0MDYyeiIgLz4KICAgICAgICA8cGF0aAogICAgICAgICAgICBkPSJtNDY3LjQ3IDc0LjQ0NXY0NjYuMzZjMCAxMC42MDIgOC41IDE5LjE5OSAxOS4xNDUgMTkuMTk5IDEwLjU3IDAgMTkuMTQxLTguNzczNCAxOS4xNDEtMTkuMTk5di00NjYuNDNsODIuNTU1IDgyLjU1NWM3LjU1MDggNy41NTA4IDE5LjY4NCA3LjY2OCAyNy4yMTEgMC4xNDA2MiA3LjQ3NjYtNy40NzY2IDcuNDA2Mi0xOS42NjQtMC4xNDA2My0yNy4yMTFsLTEwMS42Ni0xMDEuNjYgMC4wODU5MzgtMC4wODU5MzctMjcuMDctMjcuMDctMC4wODU5MzcgMC4wODU5MzgtMC4yMjY1Ni0wLjIyMjY2LTI3LjA3IDI3LjA3IDAuMjIyNjYgMC4yMjI2Ni0xMDEuOCAxMDEuOGMtNy41NDY5IDcuNTQ2OS03LjYxNzIgMTkuNzM0LTAuMTQwNjIgMjcuMjExIDcuNTI3MyA3LjUyNzMgMTkuNjYgNy40MTAyIDI3LjIxMS0wLjE0MDYyeiIgLz4KICAgIDwvZz4KPC9zdmc+");-webkit-mask-repeat:no-repeat;-webkit-mask-size:16px}.content-part{display:flex;flex:1;align-items:center;overflow:hidden}.password{-webkit-text-security:disc;-webkit-appearance:textfield;-webkit-user-select:text;cursor:auto}@media (max-width:800px){.input-row{padding-left:20px;margin-left:-20px}.icon-move{left:3px}}.input-row:hover .content-part{background-color:var(--table-row-hover-background)}.input-row:hover .icon-del{visibility:visible}.header-row .th,.input-row input{font-size:14px;padding-left:10px;padding-right:25px}.input-row .input-domain,.input-row .input-name,.th-1,.th-2{width:33%!important;padding-right:3px!important;margin-right:10px}.env-divider{border-right:1px solid var(--custom-input-border-color);align-self:stretch;margin-right:10px;margin-bottom:5px}.icon-del{width:20px;height:20px;right:9px;content:"";visibility:hidden;position:absolute;background:var(--tc-sidebar-color);-webkit-mask-image:url(data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTYiIGhlaWdodD0iMTYiIHZpZXdCb3g9IjAgMCAxNiAxNiINCiAgICB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciI+DQogICAgPHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGZpbGw9IiM2NjYiIGQ9Ik04IDguNzA3bDMuNjQ2IDMuNjQ3LjcwOC0uNzA3TDguNzA3IDhsMy42NDctMy42NDYtLjcwNy0uNzA4TDggNy4yOTMgNC4zNTQgMy42NDZsLS43MDcuNzA4TDcuMjkzIDhsLTMuNjQ2IDMuNjQ2LjcwNy43MDhMOCA4LjcwN3oiLz4NCjwvc3ZnPg0K);-webkit-mask-repeat:no-repeat;-webkit-mask-size:20px}.icon-del:hover,.icon-lock:hover{cursor:pointer}@media (max-width:1000px){.icon-del{right:9px}}.icon-lock{width:15px;height:15px;content:"";cursor:pointer;position:absolute;right:10px;visibility:hidden;background:var(--tc-sidebar-color);-webkit-mask-image:url("data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTYiIGhlaWdodD0iMTYiIHZpZXdCb3g9IjAgMCAxNiAxNiINCiAgICB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM2NjYiPg0KICAgIDxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBkPSJNNSA3VjVhMyAzIDAgMCAxIDUuODMtMWgxLjA0NEE0LjAwMiA0LjAwMiAwIDAgMCA0IDV2MkgzTDIgOHY2bDEgMWgxMGwxLTFWOGwtMS0xSDV6bTYgMWgydjZIM1Y4aDh6Ii8+DQo8L3N2Zz4NCg==");-webkit-mask-repeat:no-repeat;-webkit-mask-size:15px}.hide-pd .icon-lock{-webkit-mask-image:url("data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTYiIGhlaWdodD0iMTYiIHZpZXdCb3g9IjAgMCAxNiAxNiINCiAgICB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM2NjYiPg0KICAgIDxwYXRoIGQ9Ik0xMyA3aC0xVjVhNCA0IDAgMSAwLTggMHYySDNMMiA4djZsMSAxaDEwbDEtMVY4bC0xLTF6TTUgNWEzIDMgMCAxIDEgNiAwdjJINVY1em04IDlIM1Y4aDEwdjZ6Ii8+DQo8L3N2Zz4NCg==")}.link-sec{margin-top:30px;align-items:center;margin-left:5px}input[type=checkbox]{position:relative;box-sizing:content-box;width:6.5px;height:14px;cursor:pointer;-webkit-appearance:none;border-radius:2px;background-color:transparent;border:1px solid var(--tc-checkbox-border);padding:0 4px;margin:0}input[type=checkbox]:before{content:'';display:block;width:4px;height:9px;border-bottom:2px solid transparent;border-right:2px solid transparent;transform:rotate(45deg)}input[type=checkbox]:checked:before{border-bottom-color:var(--vscode-button-background);border-right-color:var(--vscode-button-background)}.vscode-dark input[type=checkbox]:checked:before{filter:brightness(1.5)}.right-name{font-size:14px;margin-left:10px;font-weight:500}.env-var{color:var(--custom-env-color);font-weight:500}\n                </style>\n\t\t\t</head>\n\t\t\t<body class="${u.CommonUtil.macOsBodyClass}">\n            <div class="page-container">\n                     <h2 class="page-heading">Cookie Manager</h2>\n                    <div class="header">\n                        <h3 class="page-name">Manage Cookies</h3>\n                        <div class="flex action-wrapper">\n                            <input id="filter-var" type="text" class="form-input" placeholder="search" />\n                            <button id="btn-action">Delete All</button>\n                        </div>\n                    </div>\n\n                    <div class="header-row">\n                            <div class="th th-1">Domain</div>\n                            <div class="th th-2">Cookie Name</div>\n                            <div class="th th-3">Value</div>\n                    </div>                   \n                    <div class="list-env">\n                    </div>\n                    <div id="action-result" style="display:none"></div>\n\n            </div>\n                <script id="_cookie-data" type="application/json">${r}<\/script>\n                <script id="sys-var-list" type="application/json">${JSON.stringify(u.RandomVariableGenerator.variableList)}<\/script>\n            \n                <script nonce="${n}">\n                    const vscode = acquireVsCodeApi();\n                <\/script>\n\n\t\t\t\t${(0, c.getScriptTagsHtml)(['dist/jsbundles/cookie-manager.bundle.js'], this.extensionRootUri, e, n)}\n\t\t\t</body>\n\t\t\t</html>`;
  }
}
exports.default = p;
