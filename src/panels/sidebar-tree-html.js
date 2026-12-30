Object.defineProperty(exports, '__esModule', {
  value: true
});
const i = require('./sidebar-commands.js');
const r = require('../core/index.js');
const a = require('../constants.js');
exports.default = class {
  static getEnvironmentItemHtml(e) {
    let t = e.sortNum || 0;
    var n = true;
    let i =
      '<a class="set-default-env" title="Set Active Environment">Set Active</a>\n                                        <a class="rename-env"  title="Rename Environment">Rename</a>\n                                        <a class="dup-env" title="Duplicate Environment">Duplicate</a>\n                                        <div class="divider"></div>                                    \n                                        ';
    if (e.global === true) {
      i = '';
      n = false;
    }
    var a = r.CommonUtil.escapeHtml(e.name);
    return `<div draggable="${n}"  id="env-item-${e._id}" data-id="${e._id}" data-name="${a}" data-sort="${t}" class="env-item sidebar-item ${e.default ? 'selected' : ''}">\n                        <div class="options">\n                                <div class="dropdown dropdown-right">\n                                    <div data-id="env-actions-${e._id}" class="icon-more dropdown-trigger"></div>\n                                    <div id="env-actions-${e._id}" class="dropdown-content">\n                                        ${i}\n                                        <a class="export-env" title="Export Environment">Export</a>\n                                        <a class="delete-env" title="Delete Environment">Delete</a>\n                                    </div>\n                                </div>\n                        </div>\n                        <div class="icon-env" ></div>\n                        <div class="env-name sidebar-name">\n                            ${a}\n                        </div>\n                    </div>`;
  }
  static getRequestItemHtml(e, t = true) {
    let n = t
      ? '<a class="saveto-col" href="#" title="Save to Collection">Save to Collection</a>'
      : '';
    var a = (0, i.getTimeAgoText)(new Date(), new Date(e.modified));
    var s = !t;
    let o = e.sortNum || 0;
    let c = e.method;
    c = c === 'DELETE' ? 'DEL' : c;
    let u = r.CommonUtil.escapeHtml(e.name || '');
    return `<div draggable="${s}" class="req-item sidebar-item" title="${r.CommonUtil.escapeHtml(e.url || '')}" data-name="${u}" data-sort="${o}" data-id="${e._id}" id="req-item-${e._id}">\n                        <div class="first-line">\n                            <div class="method m-${c.toLowerCase()}">${c}</div>\n                            <div class="req-name sidebar-name">${r.CommonUtil.stripUrlProtocol(u)}</div>\n                        </div>\n                        <div class="options">\n                            <div class="dropdown dropdown-right">\n                                <div data-id="item-actions-${e._id}" class="icon-more dropdown-trigger"></div>\n                                <div id="item-actions-${e._id}" class="dropdown-content">\n                                    ${n}\n                                    <a class="open-tab" title="Open New Tab">Open in New Tab</a>\n                                    <div class="divider"></div>\n                                    <a class="rename-request" title="Rename Request">Rename</a>\n                                    <a class="dup-request"  title="Duplicate Request">Duplicate</a>\n                                    <div class="divider"></div>\n                                    <a class="delete-request" title="Delete Request">Delete</a>\n                                </div>\n                            </div>\n                        </div>\n                        <div class="sec-line" data-modified="${e.modified}"> ${a}</div>\n                    </div>`;
  }
  static getCollectionItemHtml(e, t, n, i, r = false, a = 0) {
    let s = 0;
    let o = 0;
    let c = r ? t : '';
    n.folders = n.folders || [];
    if (!r) {
      if (n.folders.length > 0) {
        s = n.folders[n.folders.length - 1].sortNum;
      }
      if (i.length > 0) {
        o = i[i.length - 1].sortNum;
      }
    }
    let u = n.folders.filter((e) => e.containerId == c);
    let l = i.filter((e) => e.containerId == c);
    let p = r ? 'icon-folder' : 'icon-arrow';
    let d = r ? '' : `data-fsort="${s}"`;
    let h = r ? '' : `data-rsort="${o}"`;
    var f = ` <div id="col-item-${t}" class="col-item ${r ? 'folder-item' : 'col-root'}" data-id="${t}" data-name="${e}" data-sort="${r ? a : n.sortNum}" ${h} ${d}>\n                                            <div class="caret" draggable="true">\n                                                <div class="${p}"></div>\n                                                <div class="options">\n                                                    <div class="dropdown dropdown-right">\n                                                        <div data-id="item-actions-${t}" class="icon-more dropdown-trigger"></div>\n                                                        <div id="item-actions-${t}" class="dropdown-content">\n                                                            <a class="run-col" title="Run all requests">Run All</a>\n                                                            <a class="settings-col">Settings</a>\n                                                            <div class="divider"></div>\n                                                            <a class="add-req-col">New Request</a>\n                                                            <a class="add-folder-col">New Folder</a>\n                                                            <div class="divider"></div>\n                                                            <a class="rename-col">Rename</a>\n                                                            <a class="dup-col">Duplicate</a>\n                                                            <a class="export-col" title="Export Collection">Export</a>\n                                                            <div class="divider"></div>\n                                                            <a class="delete-col" >Delete</a>\n                                                        </div>\n                                                    </div>\n                                                </div>\n                                                <div class="col-name sidebar-name">${e}</div>\n                                            </div>\n                                            <div class="nested">`;
    u.forEach((e) => {
      let t = this.getCollectionItemHtml(e.name, e._id, n, i, true, e.sortNum);
      f += t;
    });
    l.forEach((e) => {
      f += this.getRequestItemHtml(e, false);
    });
    f += '</div>';
    return (f += '</div>');
  }
  static getTreeIndentCss() {
    let e = r.AppSettings.sidebarTreeIndentation;
    return `.nested { padding-left: ${e > 0 ? 32 + e : 32}px }`;
  }
  static getCompactLayoutCss() {
    if (r.AppSettings.sidebarLayout !== a.Messages.SIDEBAR_LAYOUT_COMPACT) {
      return '';
    } else {
      return '.sec-line { display: none; }\n                .req-item { position: relative; }\n                .req-item .options { position: absolute; top: 0; right: 10px;}\n                .req-item .icon-more { -webkit-mask-image: none; background-color: transparent; }';
    }
  }
};
