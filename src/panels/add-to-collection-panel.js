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
class l {
  static createOrShowPanel(e, t, n) {
    if (l.currentPanel) {
      this.currentPanel?.refresh(t);
      l.currentPanel.webviewPanel.reveal();
      return false;
    }
    const i = c.vscodeWindow.createWebviewPanel(o.Views.VIEW_ID_ADD_TO_COLLECTION, o.Views.TITLE_ADD_TO_COLLECTION, s.ViewColumn.Active, {
      enableScripts: true,
      retainContextWhenHidden: true,
      localResourceRoots: [e]
    });
    i.iconPath = (0, c.getDefaultIconUri)(e);
    l.currentPanel = new l(i, e, t, n);
    return true;
  }
  constructor(e, t, n, i) {
    this.disposables = [];
    this.webviewPanel = e;
    this._extensionUri = t;
    this.refresh(n);
    this.webviewPanel.onDidDispose(() => this.dispose(), null, this.disposables);
    this.webviewPanel.webview.onDidReceiveMessage(
      async (e) => {
        if (e.command !== o.WebviewCommands.addToCollection);
        else {
          let a;
          let s = e.collectionId;
          if (e.collectionId == u.CommonUtil.createNewCollectionId) {
            let t = u.CollectionStore.getMaxSortNum();
            a = await u.CollectionStore.createCollection(e.collectionName, t + u.CommonUtil.sortNumStep);
            s = a._id;
          } else {
            a = u.CollectionStore.getById(s);
          }
          var t = await u.CollectionStore.addToCollection(e.requestId, e.requestName, s, e.folderId);
          if (t) {
            l.currentPanel?.webviewPanel.webview.postMessage({
              command: o.WebviewMessages.SUCCESS
            });
            var n = e.collectionId === u.CommonUtil.createNewCollectionId;
            i?.showRequestInSidebarCollection(t, a, n);
          } else {
            l.currentPanel?.webviewPanel.webview.postMessage({
              command: o.WebviewMessages.FAILED
            });
            c.vscodeWindow.showErrorMessage(o.GeneralConstants.FAILED_TO_ADD_TO_COLLECTION);
          }
        }
      },
      null,
      this.disposables
    );
  }
  dispose() {
    l.currentPanel = undefined;
    this.webviewPanel.dispose();
    while (this.disposables.length) {
      const e = this.disposables.pop();
      if (e) {
        e.dispose();
      }
    }
  }
  getNestedFoldersFlat(e, t) {
    let n = [];
    e.folders = e.folders || [];
    let i = t || '';
    e.folders
      .filter((e) => e.containerId == i)
      .forEach((t) => {
        n.push(t);
        let i = this.getNestedFoldersFlat(e, t._id);
        n.push(...i);
      });
    return n;
  }
  async refresh(e) {
    var t = u.ActivityStore.getById(e);
    var n = u.CollectionStore.getAll();
    var i = '';
    n.forEach((e) => {
      i += `<option data-name="${e.colName}" value="${e._id}">${e.colName}</option>`;
      if (e.folders && e.folders.length > 0) {
        e.folders = e.folders.sort((e, t) => e.sortNum - t.sortNum);
        this.getNestedFoldersFlat(e, '').forEach((t) => {
          i += `<option data-name="${t.name}" data-colid="${e._id}" value="${t._id}"> &nbsp&nbsp&nbsp&nbsp ${t.name}</option>`;
        });
      }
    });
    const r = this.webviewPanel.webview;
    this.webviewPanel.webview.html = this.getWebviewHtml(r, t, i);
  }
  getWebviewHtml(e, t, n) {
    const i = (0, c.generateNonce)();
    return `<!DOCTYPE html>\n\t\t\t<html lang="en">\n\t\t\t<head>\n\t\t\t\t<meta charset="UTF-8">\n\n\t\t\t\t\x3c!--\n\t\t\t\t\tUse a content security policy to only allow loading images from https or from our extension directory,\n\t\t\t\t\tand only allow scripts that have a specific nonce.\n\t\t\t\t--\x3e\n\t\t\t\t<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src ${e.cspSource} 'unsafe-inline'; img-src ${e.cspSource} https: 'self' data:; script-src 'nonce-${i}';">\n\n\t\t\t\t<meta name="viewport" content="width=device-width, initial-scale=1.0">\n\n                <style>\n                    :root{--container-paddding:2px;--input-padding-vertical:6px;--input-padding-horizontal:4px;--input-margin-vertical:4px;--input-margin-horizontal:0;--tc-border-color:rgba(100, 100, 100, .22);--custom-outline-color:var(--vscode-focusBorder);--custom-input-border-color:var(--tc-border-color);--custom-input-disabled:rgba(100, 100, 100, .2);--sidebar-selection-color:var(--vscode-list-activeSelectionForeground);--sidebar-selection-background:var(--vscode-list-activeSelectionBackground);--sidebar-item-border-color:rgba(100, 100, 100, .1);--sidebar-sec-line-color:var(--vscode-descriptionForeground, var(--vscode-titleBar-inactiveForeground));--tc-sidebar-color:var(--vscode-sideBar-foreground, var(--vscode-foreground, #777));--tc-checkbox-border:var(--custom-input-border-color);--table-row-foreground:#333;--table-row-hover-background:var(--vscode-list-hoverBackground);--table-row-border-color:var(--tc-border-color);--tc-table-light-color:#f5f5f7;--editor-variable-color:#b11f18;--editor-string-color:#2a65ad;--editor-attribute-color:#be7940;--editor-constant-color:#0897fd;--custom-dropdown-color:#444;--custom-dropdown-shadow-color:rgba(0, 0, 0, 0.2);--custom-drapdrop-highlight:#65A2FF;--custom-env-color:#449c57;--success-color:#2fb12f;--error-color:#ea5b5b;--tc-border-radius:2px;--tc-textarea-radius:3px;--icon-dark-filter:invert(93%) sepia(7%) saturate(14%) hue-rotate(321deg) brightness(123%) contrast(83%)}.vscode-dark,.vscode-high-contrast:not(.vscode-high-contrast-light){--vscode-input-background:var(--vscode-editor-background);--tc-border-color:rgba(128, 128, 128, .40);--custom-outline-color:rgba(230, 230, 230, .6);--custom-input-border-color:var(--tc-border-color);--custom-input-disabled:rgba(128, 128, 128, .2);--sidebar-item-border-color:rgba(128, 128, 128, .15);--table-row-foreground:var(--vscode-editor-foreground);--table-row-border-color:var(--tc-border-color);--tc-checkbox-border:rgba(128, 128, 128, .70);--editor-variable-color:#9cdcfe;--editor-string-color:#e4bc81;--editor-attribute-color:#be7940;--editor-constant-color:#58b2ff;--custom-dropdown-color:#ddd;--custom-dropdown-shadow-color:rgba(0, 0, 0, 0.7)}.vscode-high-contrast:not(.vscode-high-contrast-light){--custom-input-border-color:rgba(170, 170, 170, .60);--sidebar-selection-background:var(--vscode-list-hoverBackground)}body[data-vscode-theme-id="Default Light Modern"],body[data-vscode-theme-id="Default Light+"],body[data-vscode-theme-id="Visual Studio Light"],body[data-vscode-theme-id^="Winter is Coming (Light"]{--table-row-hover-background:var(--tc-table-light-color);--sidebar-selection-background:#e2e3e3;--sidebar-selection-color:var(--tc-sidebar-color);--vscode-list-hoverBackground:#e8e8e8;--vscode-input-placeholderForeground:#a9a9a9}body[data-vscode-theme-id="Default Dark+"],body[data-vscode-theme-id="Visual Studio Dark"]{--sidebar-selection-background:#323435}body[data-vscode-theme-id="Monokai Dimmed"],body[data-vscode-theme-id=Monokai]{--sidebar-selection-background:var(--vscode-list-hoverBackground)}body[data-vscode-theme-id="Atom Material Theme"],body[data-vscode-theme-id="Tomorrow Night Blue"]{--sidebar-selection-background:var(--vscode-list-hoverBackground);--sidebar-selection-color:var(--tc-sidebar-color)}body.vscode-dark[data-vscode-theme-id^=Palenight]{--sidebar-selection-background:#533c7b}body[data-vscode-theme-id^="Winter is Coming (Dark"]{--sidebar-selection-background:#0f3755;--vscode-list-hoverBackground:#072035;--table-row-hover-background:#072035}body.vscode-dark[data-vscode-theme-id^="Night Owl"]{--table-row-hover-background:#072035;--vscode-list-hoverBackground:#072035}body[data-vscode-theme-id="Shades of Purple"]{--table-row-hover-background:#25234d}body[data-vscode-theme-id=Cobalt2]{--table-row-hover-background:#102e43}body{padding:0 var(--container-paddding);color:var(--vscode-foreground);font-size:var(--vscode-font-size);font-weight:var(--vscode-font-weight);font-family:var(--vscode-font-family);background-color:var(--vscode-editor-background)}ol,ul{padding-left:var(--container-paddding)}body>*,form>*{margin-block-start:var(--input-margin-vertical);margin-block-end:var(--input-margin-vertical)}:focus:not(type=button){outline-color:var(--vscode-focusBorder)!important}a{text-decoration:none}code{font-size:var(--vscode-editor-font-size);font-family:var(--vscode-editor-font-family)}button{border:none;width:100%;outline:0;color:var(--vscode-button-foreground);background:var(--vscode-button-background);font-family:var(--vscode-font-family);margin:0;font-size:13px;border-radius:var(--tc-border-radius);display:flex;justify-content:center;align-items:center;min-height:28px;padding-bottom:2px}button:hover{cursor:pointer;background:var(--vscode-button-hoverBackground)}button.secondary{color:var(--vscode-button-secondaryForeground);background:var(--vscode-button-secondaryBackground)}button.secondary:hover{background:var(--vscode-button-secondaryHoverBackground)}.input-editable,input:not([type=checkbox]),select,textarea{display:block;width:100%;border:1px solid var(--custom-input-border-color);font-family:var(--vscode-font-family);padding:var(--input-padding-vertical) var(--input-padding-horizontal);color:var(--vscode-input-foreground);outline:0;background-color:transparent}.textarea-round,textarea{border-radius:var(--tc-textarea-radius)}button.disabled,button:disabled{background:var(--vscode-button-hoverBackground);filter:brightness(.8);opacity:.8}.vscode-high-contrast button{border:1px solid var(--vscode-input-border)}.input-editable{overflow-y:hidden;white-space:nowrap}.input-editable::-webkit-scrollbar{height:0;width:0;background:0 0}.input-editable br{display:none}.input-editable *{display:inline;white-space:nowrap}a:focus{outline:1px solid var(--custom-outline-color)}.input-editable:focus,input:focus,select:focus,textarea:focus{border-color:var(--custom-outline-color);outline:0}input::-webkit-input-placeholder,input::placeholder,select::placeholder,textarea::placeholder{color:var(--vscode-input-placeholderForeground)}[contentEditable]:empty:before{content:attr(placeholder);color:var(--vscode-input-placeholderForeground)}select.placeholder:invalid,select:required:invalid{color:var(--vscode-input-placeholderForeground)}select option{color:var(--vscode-input-foreground)}select option[value=""]{color:var(--vscode-input-placeholderForeground)}::-webkit-scrollbar{width:4px;height:4px}[contenteditable=false],input[type=text]:disabled,input[type=text]:read-only{background:var(--custom-input-disabled)!important}.link-button{background-color:transparent;color:var(--vscode-foreground);padding:5px;margin:0;width:fit-content;opacity:.8;border:transparent!important}.link-button:hover{color:var(--vscode-button-background);background-color:transparent;opacity:1}.vscode-dark .link-button:hover{color:#fff}.clear-button{border:1px solid var(--custom-input-border-color)!important;border-radius:3px;padding:5px 8px}.form-row{display:flex;align-items:center;margin-bottom:5px;font-size:14px}.form-row input{font-size:14px}.form-row label{font-weight:500;width:80px;margin-right:20px}select{font-size:var(--vscode-font-size);font-weight:400;background-image:url("data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTYiIGhlaWdodD0iMTYiIHZpZXdCb3g9IjAgMCAxNiAxNiIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiBmaWxsPSIjNTU1Ij4KICAgIDxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIgogICAgICAgIGQ9Ik03Ljk3NiAxMC4wNzJsNC4zNTctNC4zNTcuNjIuNjE4TDguMjg0IDExaC0uNjE4TDMgNi4zMzNsLjYxOS0uNjE4IDQuMzU3IDQuMzU3eiIgLz4KPC9zdmc+");background-repeat:no-repeat;background-position:right .15rem center;background-size:20px 16px;-webkit-appearance:none;-moz-appearance:none;appearance:none;margin:0;border-radius:0;display:block}.vscode-dark select{background-image:url("data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTYiIGhlaWdodD0iMTYiIHZpZXdCb3g9IjAgMCAxNiAxNiIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiBmaWxsPSIjQ0NDIj4KICAgIDxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIgogICAgICAgIGQ9Ik03Ljk3NiAxMC4wNzJsNC4zNTctNC4zNTcuNjIuNjE4TDguMjg0IDExaC0uNjE4TDMgNi4zMzNsLjYxOS0uNjE4IDQuMzU3IDQuMzU3eiIgLz4KPC9zdmc+")}.form-row .input-editable,.form-row input:not([type=checkbox]),.form-row select{flex:1}.input-editable.form-input,input.form-input,select.form-input{border-top:none;border-left:none;border-right:none;border-bottom:1px solid var(--custom-input-border-color);outline:0;color:var(--vscode-input-foreground);background-color:transparent;font-size:var(--vscode-font-size)}.flex{display:flex}.flex-right{margin-left:auto}select option{background-color:var(--vscode-input-background)}.input-editable.form-input:not(:read-only):focus,input.form-input[type=text]:not(:read-only):focus,select.form-input:focus{border-bottom:1px solid var(--custom-outline-color)}.btn-form{width:200px;padding-top:7px;padding-bottom:7px;margin:40px auto 20px auto}.method{background-color:#9ca5af;color:#fafafa}.m-get{background-color:#57acda}.m-post{background-color:#79bb89}.m-del,.m-delete{background-color:#ec7272}.m-put{background-color:#66c7ba}.m-patch{background-color:#59b3a7}.vscode-dark .m-get{background-color:#5692b3}.vscode-dark .m-post{background-color:#679a73}.vscode-dark .m-del,.vscode-dark .m-delete{background-color:#c56767}.vscode-dark .m-patch{background-color:#51988f}body{justify-content:center;display:flex;margin-top:20px}.add-top-collection{margin-top:20px;max-width:500px;display:flex;flex-direction:column;margin:auto 20px;justify-content:center;flex:1}.page-heading{font-weight:300;margin-bottom:30px;text-align:center;font-size:22px}.mac-os .page-heading{font-weight:200}.form-row{margin-bottom:20px}@media (min-width:1400px){.add-top-collection{max-width:700px}.form-row{margin-bottom:30px}}.form-row>input,.form-row>select{font-size:14px;width:auto;border-radius:var(--tc-border-radius)}.form-row label{font-size:15px}.btn-form{margin-top:20px}#form-result{text-align:center;font-size:18px;margin-bottom:30px;min-height:25px}#form-result.success{color:#66ab77}#form-result.error{color:#d65858}#form-group-new.hide{display:none}.form-normal .form-row{flex-direction:column;align-items:stretch}.form-normal label{margin-bottom:5px;width:100%}.form-normal input,.form-normal select{padding-left:9px;padding-right:9px}\n                </style>\n\t\t\t\t<title>Add to Collection</title>\n\t\t\t</head>\n\t\t\t<body class="${u.CommonUtil.macOsBodyClass}">\n            <div class="add-top-collection">\n                <h2 class="page-heading">Add To Collection</h2>\n                <form id="form-add-to-collection" class="form-normal">\n                    <input value="${t?._id}" id="req-id" type="hidden"/>\n                    <div class="form-row">\n                        <label title="Request Name" for="req-name">Request Name:</label>\n                        <input title="Request Name" placeholder="Request Name" required value="${t?.name}" class="" id="req-name" type="text"/>\n                    </div>\n                    <div class="form-row">\n                        <label title="Request Url" for="req-url">Url:</label>\n                        <input title="Request Url" required placeholder="Url" readonly value="${t?.url}" class="" id="req-url" type="text"/>\n                    </div>\n\n                    <div class="form-row">\n                        <label for="req-collection">Collection:</label>\n                        <select class="" required name="req-collection" id="req-collection">\n                            <option value="">Select</option>\n                            ${n}\n                            <option disabled="disabled">------------</option>\n                            <option value="createnew">Create New</option>\n                        </select>    \n                    </div>\n                    <div id="form-group-new" class="form-row hide">\n                        <label for="col-new">New Name:</label>\n                        <input placeholder="collection name" value="" class="" id="col-new" type="text"/>\n                    </div>\n                    <div id="form-result"></div>\n                    <div class="form-row">\n                        <button class="btn-form" id="submit-add">Submit</button>\n                    </div>\n                    \n                </form>\n            </div>\n\t\t\t\t<script nonce="${i}">\n                    const vscode = acquireVsCodeApi();\n                <\/script>\n\n                ${(0, c.getScriptTagsHtml)(['dist/jsbundles/add-to-collection.bundle.js'], this._extensionUri, e, i)}\n\t\t\t</body>\n\t\t\t</html>`;
  }
}
exports.default = l;
