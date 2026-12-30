/* eslint-disable */
// GENERATED from webview/src by webview/build.cjs - do not edit.
var modules = [
/* 0: sidebar/index.js */
function (module, exports, require) {
require(1);
require(2);
require(4);
require(7);
},
/* 1: sidebar/tabs.js */
function (module, exports, require) {
(function () {
  var e = document;
  let t = 'active';
  let n = 'default-tab';
  let o = '.tabs-header';
  let a = '.tabs';
  let r = '.tabs-container';
  let _ = 'none';
  let i = 'flex';
  e.querySelectorAll(r).forEach((e) =>
    (function (e) {
      const r = e.querySelector(o);
      const l = e.querySelector(a);
      const c = [...r.children];
      const d = [...l.children];
      d.forEach((e) => (e.style.display = _));
      let s = -1;
      function u(e) {
        if (s > -1) {
          d[s].style.display = _;
          c[s].classList.remove(t);
        }
        d[e].style.display = i;
        c[e].classList.add(t);
        s = e;
      }
      let $ = c.findIndex((e) => e.classList.contains(n));
      $ = $ === -1 ? 0 : $;
      u($);
      c.forEach((e, t) => (e.onclick = (e) => u(t)));
    })(e),
  );
})();
},
/* 2: sidebar/dropdown.js */
function (module, exports, require) {
const domUtils = require(3);
let a = window;
let r = document;
let _ = {
  Show: 'show',
  Options: 'options',
  Trigger: 'dropdown-trigger',
  Content: 'dropdown-content',
  Bottom: 'dropdown-bottom',
  IdAttribute: 'data-id',
  Style: 'style',
  DropdownContextMenu: 'dd-contextmenu',
};
function i(e, t) {
  (0, domUtils.querySelectorAll)(`.${_.Content}`).forEach(function (t) {
    if (t != e) {
      t.removeClass(_.Show);
    }
  });
  (0, domUtils.querySelectorAll)(`.${_.Options}`).forEach(function (e) {
    if (e != t) {
      e.removeClass(_.Show);
    }
  });
}
exports.closeOtherDropdowns = i;
(0, domUtils.addEventListener)(domUtils.EventName.Click, function (e) {
  let t = e.target;
  if ((0, domUtils.matchesSelector)(t, `.${_.Trigger}`)) {
    let e = t.parentElement.find(`.${_.Content}`);
    let o = t.closest(`.${_.Options}`);
    i(e, o);
    var n = t.getAttr(_.IdAttribute);
    var l = r.getElementById(n);
    l?.toggleClass(_.Show);
    o?.toggleClass(_.Show);
    if (t.hasClass(_.DropdownContextMenu)) {
      l?.addClass(_.Show);
      o?.addClass(_.Show);
      t.removeClass(_.DropdownContextMenu);
    } else {
      e?.setAttr(_.Style, '');
    }
    if (l.getBoundingClientRect().bottom > a.innerHeight) {
      t.parentElement.addClass(_.Bottom);
    } else {
      t.parentElement.removeClass(_.Bottom);
    }
  }
  if (!(0, domUtils.matchesSelector)(t, `.${_.Trigger}`)) {
    i();
  }
});
},
/* 3: sidebar/dom-utils.js */
function (module, exports, require) {
let n = Element;
let o = document;
exports.EventName = {
  KeyUp: 'keyup',
  KeyDown: 'keydown',
  Message: 'message',
  Click: 'click',
  Input: 'input',
  Change: 'change',
  Resize: 'resize',
  DomContentLoaded: 'DOMContentLoaded',
};
exports.EditorConstants = {
  InputEditable: '.input-editable',
  Paste: 'paste',
  KeyZ: 'KeyZ',
  KeyY: 'KeyY',
};
exports.postMessage = function (e) {
  vscode.postMessage(e);
};
exports.parseJson = function (e) {
  return JSON.parse(e);
};
exports.EmptyJson = {
  EmptyArray: '[]',
  EmptyObject: '{}',
};
exports.querySelector = function (e) {
  return o.querySelector(e);
};
exports.querySelectorAll = function (e) {
  return o.querySelectorAll(e);
};
n.prototype.addClass = function (e) {
  this.classList.add(e);
};
n.prototype.find = function (e) {
  return this.querySelector(e);
};
n.prototype.getAttr = function (e) {
  return this.getAttribute(e);
};
n.prototype.setAttr = function (e, t) {
  return this.setAttribute(e, t);
};
n.prototype.matchesSelector = function (e) {
  return this.matches(e);
};
n.prototype.hide = function () {
  this.style.display = 'none';
};
n.prototype.show = function () {
  this.style.display = '';
};
exports.applyClassMethods = function (e, t = '') {
  e.addClass(t);
  e.removeClass(t);
  e.hasClass(t);
  e.toggleClass(t);
  e.matchesSelector(t);
};
n.prototype.hasClass = function (e) {
  return this.classList.contains(e);
};
n.prototype.toggleClass = function (e) {
  this.classList.toggle(e);
};
n.prototype.removeClass = function (e) {
  this.classList.remove(e);
};
exports.matchesSelector = function (e, t) {
  return e.matches(t);
};
exports.addEventListener = function (e, t, n = o, a) {
  n.addEventListener(e, t, a);
};
},
/* 4: sidebar/drag-drop.js */
function (module, exports, require) {
const constants = require(5);
const dragUtils = require(6);
const domUtils = require(3);
let _;
let i;
let l = false;
let c = false;
var d = document;
let s = {
  RequestItem: 'req-item',
  RequestName: 'req-name',
  SecLine: 'sec-line',
  Method: 'method',
  EnvItem: 'env-item',
  EnvName: 'env-name',
  IconEnv: 'icon-env',
  CollectionItem: 'col-item',
  CollectionRoot: 'col-root',
  Caret: 'caret',
  CollectionName: 'col-name',
  IconArrow: 'icon-arrow',
  IconFolder: 'icon-folder',
  FolderItem: 'folder-item',
  Nested: 'nested',
  SortAttribute: 'data-sort',
  IdAttribute: 'data-id',
  Move: 'move',
};
function u(e) {
  let t = e.target;
  return (
    !!(0, domUtils.matchesSelector)(t, `.${s.RequestName}`) ||
    !!(0, domUtils.matchesSelector)(t, `.${s.SecLine}`) ||
    !!(0, domUtils.matchesSelector)(t, `.${s.Method}`) ||
    !!(0, domUtils.matchesSelector)(t, `.${s.RequestItem}`)
  );
}
function $(e) {
  let t = e.target;
  return (
    !!(0, domUtils.matchesSelector)(t, `.${s.Caret}`) ||
    !!(0, domUtils.matchesSelector)(t, `.${s.CollectionName}`) ||
    !!(0, domUtils.matchesSelector)(t, `.${s.IconArrow}`) ||
    !!(0, domUtils.matchesSelector)(t, `.${s.IconFolder}`)
  );
}
function f(e) {
  let t = e.target;
  if (
    (0, domUtils.matchesSelector)(t, `.${s.EnvItem}`) ||
    (0, domUtils.matchesSelector)(t, `.${s.EnvName}`) ||
    (0, domUtils.matchesSelector)(t, `.${s.IconEnv}`)
  ) {
    return t.closest(`.${s.EnvItem}`).draggable !== false;
  }
  return false;
}
function m(e, t) {
  e.command = t;
  (0, domUtils.postMessage)(e);
}
function v(e) {
  let t = e.target;
  let n = t.closest(`.${s.CollectionRoot}`).getAttr(s.IdAttribute);
  let o = t
    .closest(`.${s.CollectionItem}`)
    .parentElement.closest(`.${s.CollectionItem}`);
  let a = o ? o.getAttr(s.IdAttribute) : n;
  return {
    colId: n,
    folderId: a == n ? '' : a,
  };
}
function p(e, t) {
  e?.classList.remove(t);
}
function b(e) {
  let t = e.target;
  let n = t.closest(`.${s.CollectionRoot}`).getAttr(s.IdAttribute);
  let o = t.closest(`.${s.CollectionItem}`).getAttr(s.IdAttribute);
  return {
    colId: n,
    folderId: o == n ? '' : o,
  };
}
(0, domUtils.addEventListener)(dragUtils.DragDrop.DragLeave, function (e) {
  let t;
  let n = e.target;
  if (u(e)) {
    t = n.closest(`.${s.RequestItem}`);
  }
  if (f(e)) {
    t = n.closest(`.${s.EnvItem}`);
  }
  if ($(e)) {
    t = n.closest(`.${s.CollectionItem}`);
  }
  if (t) {
    p(t, dragUtils.DragDrop.DropInside);
    p(t, dragUtils.DragDrop.DropAbove);
    p(t, dragUtils.DragDrop.DropBelow);
  }
});
(0, domUtils.addEventListener)(dragUtils.DragDrop.DragStart, function (e) {
  l = false;
  _ = false;
  c = false;
  let t = e.target;
  if (e.dataTransfer) {
    e.dataTransfer.effectAllowed = s.Move;
  }
  if (t.hasClass(s.RequestItem)) {
    l = true;
    i = t;
  } else if (t.hasClass(s.EnvItem)) {
    _ = true;
    i = t;
  } else {
    l = false;
    i = t.closest(`.${s.CollectionItem}`);
    if (i.hasClass(s.CollectionRoot)) {
      c = true;
    }
  }
});
(0, domUtils.addEventListener)(dragUtils.DragDrop.DragOver, function (e) {
  e.preventDefault();
  if (l) {
    if (u(e)) {
      let o = e.target.closest(`.${s.RequestItem}`);
      if (i == o) {
        return;
      }
      var t = e.target.getBoundingClientRect();
      var n = t.y + t.height / 2;
      if (e.clientY - n > 0) {
        o?.addClass(dragUtils.DragDrop.DropBelow);
        p(o, dragUtils.DragDrop.DropAbove);
      } else {
        p(o, dragUtils.DragDrop.DropBelow);
        o?.addClass(dragUtils.DragDrop.DropAbove);
      }
    }
    if ($(e)) {
      var o = e.target.closest(`.${s.CollectionItem}`);
      o?.addClass(dragUtils.DragDrop.DropInside);
    }
  } else if (_) {
    if (!f(e)) {
      return;
    }
    let t = e.target.closest(`.${s.EnvItem}`);
    if (i == t) {
      return;
    }
    let n = t.getBoundingClientRect();
    let o = n.y + n.height / 2;
    if (e.clientY - o > 0) {
      t.addClass(dragUtils.DragDrop.DropBelow);
      p(t, dragUtils.DragDrop.DropAbove);
    } else {
      p(t, dragUtils.DragDrop.DropBelow);
      t.addClass(dragUtils.DragDrop.DropAbove);
    }
  } else {
    if (!$(e)) {
      return;
    }
    let t = e.target.closest(`.${s.CollectionItem}`);
    if (i == t) {
      return;
    }
    if (c) {
      if (!t.hasClass(s.CollectionRoot)) {
        return;
      }
      let n = t.getBoundingClientRect();
      let o = n.y + n.height / 2;
      if (e.clientY - o > 0) {
        t.addClass(dragUtils.DragDrop.DropBelow);
        p(t, dragUtils.DragDrop.DropAbove);
      } else {
        p(t, dragUtils.DragDrop.DropBelow);
        t.addClass(dragUtils.DragDrop.DropAbove);
      }
    } else {
      let n = t.getBoundingClientRect().y + 18.5;
      let o = e.clientY - n;
      if (o > 10 && !t.hasClass(s.CollectionRoot)) {
        t.addClass(dragUtils.DragDrop.DropBelow);
        p(t, dragUtils.DragDrop.DropAbove);
        p(t, dragUtils.DragDrop.DropInside);
      } else if (o >= -10 && o <= 10) {
        t.addClass(dragUtils.DragDrop.DropInside);
        p(t, dragUtils.DragDrop.DropAbove);
        p(t, dragUtils.DragDrop.DropBelow);
      } else if (!t.hasClass(s.CollectionRoot)) {
        t.addClass(dragUtils.DragDrop.DropAbove);
        p(t, dragUtils.DragDrop.DropBelow);
        p(t, dragUtils.DragDrop.DropInside);
      }
    }
  }
});
(0, domUtils.addEventListener)(dragUtils.DragDrop.Drop, function (e) {
  e.preventDefault();
  if (l) {
    let t;
    let n = 0;
    if (u(e)) {
      let o = e.target.closest(`.${s.RequestItem}`);
      if (i == o) {
        return;
      }
      t = b(e);
      let r = (0, dragUtils.getSort)(o);
      let _ = 0;
      if (o.hasClass(dragUtils.DragDrop.DropBelow)) {
        p(o, dragUtils.DragDrop.DropBelow);
        let e = o.nextSibling;
        _ = e ? (0, dragUtils.getSort)(e) : r + bsn * 2;
        o.parentNode.insertBefore(i, e);
      } else {
        p(o, dragUtils.DragDrop.DropAbove);
        let e = o.previousElementSibling;
        if (e) {
          _ = e.hasClass(s.FolderItem) ? 0 : (0, dragUtils.getSort)(e);
        }
        o.parentNode.insertBefore(i, o);
      }
      n = +((r + _) / 2).toFixed(1);
    }
    if ($(e)) {
      t = b(e);
      let o = e.target.closest(`.${s.CollectionItem}`);
      let r = d.querySelectorAll(`#${o.id} > .${s.Nested} > .${s.RequestItem}`);
      if (r.length > 0) {
        let e = r[r.length - 1];
        n = (0, dragUtils.getSort)(e) + bsn;
      } else {
        n = bsn;
      }
      o.find(`.${s.Nested}`).append(i);
      p(o, dragUtils.DragDrop.DropInside);
    }
    if (t) {
      let e = i.getAttr(s.IdAttribute);
      i.setAttr(s.SortAttribute, n.toString());
      m(
        {
          dfId: t.folderId,
          dcId: t.colId,
          id: e,
          sort: n,
        },
        constants.Commands.MoveRequest,
      );
    }
  } else if (_) {
    if (!f(e)) {
      return;
    }
    let t = e.target.closest(`.${s.EnvItem}`);
    let n = i.getAttr(s.IdAttribute);
    let r = (0, dragUtils.getSort)(t);
    let _ = 0;
    let l = 0;
    if (t.hasClass(dragUtils.DragDrop.DropBelow)) {
      let e = t.nextElementSibling;
      p(t, dragUtils.DragDrop.DropBelow);
      _ = e ? (0, dragUtils.getSort)(e) : r + bsn * 2;
      t.parentNode.insertBefore(i, t.nextSibling);
    } else {
      p(t, dragUtils.DragDrop.DropAbove);
      let e = t.previousElementSibling;
      if (e) {
        _ = (0, dragUtils.getSort)(e);
      }
      t.parentNode.insertBefore(i, t);
    }
    l = +((r + _) / 2).toFixed(1);
    i.setAttr(s.SortAttribute, l.toString());
    m(
      {
        id: n,
        sort: l,
      },
      constants.Commands.SortEnv,
    );
  } else {
    if (!$(e)) {
      return;
    }
    let r;
    let _ = e.target.closest(`.${s.CollectionItem}`);
    let l = i.closest(`.${s.CollectionRoot}`).getAttr(s.IdAttribute);
    let u = 0;
    if (i == _) {
      return;
    }
    let f = _.id;
    let h = (0, dragUtils.getSort)(_);
    let g = 0;
    if (c) {
      if (!_.hasClass(s.CollectionRoot)) {
        return;
      }
      if (_.hasClass(dragUtils.DragDrop.DropBelow)) {
        let e = _.nextElementSibling;
        p(_, dragUtils.DragDrop.DropBelow);
        g = e ? (0, dragUtils.getSort)(e) : h + bsn * 2;
        _.parentNode.insertBefore(i, _.nextSibling);
      } else {
        p(_, dragUtils.DragDrop.DropAbove);
        let e = _.previousElementSibling;
        if (e) {
          g = (0, dragUtils.getSort)(e);
        }
        _.parentNode.insertBefore(i, _);
      }
      u = +((h + g) / 2).toFixed(1);
      i.setAttr(s.SortAttribute, u.toString());
      m(
        {
          id: l,
          sort: u,
        },
        constants.Commands.SortCollection,
      );
    } else {
      var t = _.getBoundingClientRect().y + 18.5;
      let c = e.clientY - t;
      if (c > 10 && !_.hasClass(s.CollectionRoot)) {
        r = v(e);
        let t = _.nextElementSibling;
        g =
          t && t.hasClass(s.CollectionItem)
            ? (0, dragUtils.getSort)(t)
            : h + bsn * 2;
        u = +((h + g) / 2).toFixed(1);
        _.parentNode.insertBefore(i, _.nextSibling);
      } else if (c >= -10 && c <= 10) {
        r = b(e);
        let t = d.querySelector(`#${f} > .${s.Nested}`);
        var n = d.querySelectorAll(`#${f} > .${s.Nested} > .${s.FolderItem}`);
        if (n.length > 0) {
          let e = n[n.length - 1];
          u = (0, dragUtils.getSort)(e) + bsn;
          t.insertBefore(i, e.nextSibling);
        } else {
          u = bsn;
          t.prepend(i);
        }
      } else {
        if (_.hasClass(s.CollectionRoot)) {
          return;
        }
        {
          r = v(e);
          let t = _.previousElementSibling;
          if (t) {
            g = (0, dragUtils.getSort)(t);
          }
          u = +((h + g) / 2).toFixed(1);
          _.parentNode.insertBefore(i, _);
        }
      }
      p(_, dragUtils.DragDrop.DropInside);
      p(_, dragUtils.DragDrop.DropAbove);
      p(_, dragUtils.DragDrop.DropBelow);
      let $ = i.getAttr(s.IdAttribute);
      i.setAttr(s.SortAttribute, u.toString());
      m(
        {
          dfId: r.folderId,
          dcId: r.colId,
          sfId: $,
          scId: l,
          sort: u,
        },
        constants.Commands.MoveFolder,
      );
    }
  }
});
},
/* 5: sidebar/constants.js */
function (module, exports, require) {
exports.Commands = {
  DeleteRequest: 'delete-request',
  SaveToCollection: 'saveto-col',
  NewRequest: 'newrequest',
  RenameRequest: 'rename-request',
  DuplicateRequest: 'dup-request',
  ImportCurl: 'import-curl',
  ClearActivity: 'clear-activity',
  DeleteEnv: 'delete-env',
  SetDefaultEnv: 'set-default-env',
  ExportEnv: 'export-env',
  UpdateEnv: 'update-env',
  ImportEnv: 'import-env',
  ImportEnvUrl: 'import-env-url',
  NewEnv: 'new-env',
  RenameEnv: 'rename-env',
  GlobalEnv: 'gbl-env',
  LocalEnv: 'local-env',
  DuplicateEnv: 'dup-env',
  SortCollection: 'dd-1',
  MoveRequest: 'dd-2',
  MoveFolder: 'dd-3',
  SortEnv: 'dd-4',
  NewCollection: 'new-col',
  CollectionSettings: 'settings-col',
  AddFolder: 'add-folder-col',
  AddRequestToCollection: 'add-req-col',
  ImportCollection: 'import-col',
  ImportCollectionUrl: 'import-col-url',
  DuplicateCollection: 'dup-col',
  DeleteCollection: 'delete-col',
  RenameCollection: 'rename-col',
  RunCollection: 'run-col',
  ExportCollection: 'export-col',
};
exports.ReceivedCommands = {
  NewEnv: 'em-1',
  SetDefaultEnv: 'em-2',
  DeleteEnv: 'em-3',
  RenameEnv: 'em-4',
  HighlightEnvironment: 'em-5',
  NewCollection: 'cm-4',
  RenameCollection: 'cm-6',
  DeleteCollection: 'cm-5',
  RequestSortUpdated: 'cm-3',
  RequestAdded: 'cm-2',
  FolderAdded: 'cm-1',
  DuplicateRequest: 'cm-8',
  CollectionDuplicated: 'cm-9',
  HighlightRequest: 'cm-10',
  RequestRenamed: 'cm-7',
  ClearActivity: 'hm-3',
  AddRequestToActivityList: 'hm-2',
  RefreshTimes: 'hm-1',
  InitData: 'sd-1',
  SetCustomStyles: 'sd-2',
};
let n = 'ago';
let o = 'just now';
let a = 'min';
let r = 'hour';
let _ = 'day';
let i = 'month';
let l = 'year';
function c(e) {
  return Math.round(e);
}
exports.timeAgo = function (e, t) {
  var d = 60000;
  var s = 3600000;
  var u = 86400000;
  var $ = 2592000000;
  var f = 31536000000;
  var m = e.getTime() - t.getTime();
  if (m < d) {
    return o;
  }
  if (m < s) {
    var v = c(m / d);
    if (v > 1) {
      return `${v} ${a}s ${n}`;
    } else {
      return `${v} ${a} ${n}`;
    }
  }
  if (m < u) {
    var p = c(m / s);
    if (p > 1) {
      return `${p} ${r}s ${n}`;
    } else {
      return `${p} ${r} ${n}`;
    }
  }
  if (m < $) {
    var b = c(m / u);
    if (b > 1) {
      return `${b} ${_}s ${n}`;
    } else {
      return `${b} ${_} ${n}`;
    }
  }
  if (m < f) {
    let e = c(m / $);
    if (e > 1) {
      return `${e} ${i}s ${n}`;
    } else {
      return `${e} ${i} ${n}`;
    }
  }
  {
    let e = c(m / f);
    return `${e} ${e > 1 ? l + 's' : l} ${n}`;
  }
};
},
/* 6: sidebar/drag-utils.js */
function (module, exports, require) {
exports.DragDrop = {
  DropInside: 'dp-1',
  DropAbove: 'dp-2',
  DropBelow: 'dp-3',
  DragLeave: 'dragleave',
  DragOver: 'dragover',
  Drop: 'drop',
  DragStart: 'dragstart',
  SortAttribute: 'data-sort',
};
exports.getSort = function (e, n = exports.DragDrop.SortAttribute) {
  return parseFloat(e.getAttr(n));
};
},
/* 7: sidebar/sidebar.js */
function (module, exports, require) {
const domUtils = require(3);
const dragUtils = require(6);
const constants = require(5);
const commonUtils = require(8);
const dropdown = require(2);
const utils = require(9);
var c = document;
var d = window;
var s = '';
let u = {
  Collections: '#collections',
  Environment: '#environment-content',
  History: '#history-content',
  ActivityTab: '#tab-activity',
  CollectionsTab: '#tab-collections',
  SidebarItem: 'sidebar-item',
  EnvItem: 'env-item',
  RequestItem: 'req-item',
  CollectionItem: 'col-item',
  CollectionRoot: 'col-root',
  RequestName: 'req-name',
  CollectionName: 'col-name',
  FolderItem: 'folder-item',
  EnvName: 'env-name',
  IconEnv: 'icon-env',
  NameAttribute: 'data-name',
  IdAttribute: 'data-id',
  SortAttribute: 'data-sort',
  CollectionSortAttribute: 'data-csort',
  FolderSortAttribute: 'data-fsort',
  RequestSortAttribute: 'data-rsort',
  EnvSortAttribute: 'data-esort',
  Caret: 'caret',
  CaretDown: 'caret-down',
  IconArrow: 'icon-arrow',
  IconFolder: 'icon-folder',
  Options: 'options',
  Nested: 'nested',
  Active: 'active',
  show: 'show',
  SecLine: 'sec-line',
  Method: 'method',
  NoContent: 'no-content',
  Selected: 'selected',
  ModifiedAttribute: 'data-modified',
  Block: 'block',
  None: 'none',
  ContextMenu: 'contextmenu',
  DropdownContextMenu: 'dd-contextmenu',
  DropdownTrigger: '.dropdown-trigger',
  DropdownContent: '.dropdown-content',
  Blur: 'blur',
  Http: 'http://',
  Https: 'https://',
  Www: 'www.',
  OpenTab: 'open-tab',
  EnvUpdatedText: 'Env Updated..',
  HistoryInput: '#input-fl-history',
  CollectionsInput: '#input-fl-collection',
  EnvironmentInput: '#input-fl-environment',
  NewRequestButton: '#new-request',
  NoEnvSelector: '[data-name*="Env)"]',
  Body: 'body',
  KeyU: 'KeyU',
  KeyE: 'KeyE',
  TreeStyle: '#_cus-tree-style',
  DateStyle: '#_cus-date-style',
};
let $ = 'beforeend';
let f = 'afterend';
let m = 'afterbegin';
var v = (0, domUtils.querySelector)(u.HistoryInput);
var p = (0, domUtils.querySelector)(u.CollectionsInput);
var b = (0, domUtils.querySelector)(u.EnvironmentInput);
var h = (0, domUtils.querySelector)(u.NewRequestButton);
var g = (0, domUtils.querySelector)(u.History);
var C = (0, domUtils.querySelector)(u.Collections);
var w = (0, domUtils.querySelector)(u.Environment);
(0, domUtils.addEventListener)(
  domUtils.EventName.KeyUp,
  function () {
    var e = v.value.toLowerCase();
    (0, domUtils.querySelectorAll)(`${u.History} .${u.RequestItem}`).forEach(
      (t) => {
        if (
          t.innerText.toLowerCase().includes(e) ||
          t.title?.toLowerCase().includes(e)
        ) {
          t.style.display = '';
        } else {
          t.hide();
        }
      },
    );
  },
  v,
);
var I = (function (e, t) {
  let n;
  return function (...o) {
    clearTimeout(n);
    n = setTimeout(function () {
      clearTimeout(n);
      e(...o);
    }, t);
  };
})(function () {
  var e = p.value.toLowerCase();
  var t = (0, domUtils.querySelectorAll)(`${u.Collections} .${u.RequestItem}`);
  var n = (0, domUtils.querySelectorAll)(
    `${u.Collections} .${u.CollectionItem}`,
  );
  if (e) {
    n.forEach((e) => {
      e.style.display = u.Block;
      e.find(`.${u.Caret}`).addClass(u.CaretDown);
      e.find(`.${u.Nested}`).addClass(u.show);
      if (!e.find(`.${u.RequestItem}:not([style*='display: none'])`)) {
        e.hide();
      }
    });
  } else {
    n.forEach((e) => {
      e.style.display = u.Block;
      e.find(`.${u.Caret}`).removeClass(u.CaretDown);
      e.find(`.${u.Nested}`).removeClass(u.show);
    });
  }
  t.forEach((t) => {
    if (
      t.innerText.toLowerCase().indexOf(e) <= -1 &&
      t.title?.toLowerCase().indexOf(e) <= -1
    ) {
      t.hide();
    } else {
      t.style.display = '';
    }
  });
}, 300);
function k(e, t, n) {
  e.insertAdjacentHTML(t, n);
}
function y(e, t) {
  var n = e.getBoundingClientRect();
  var o = t.getBoundingClientRect();
  var a = t.offsetTop + o.height;
  if (n.top + 2 < t.offsetTop || n.bottom + 54 > a) {
    e.scrollIntoView(false);
  }
}
function E() {
  var e = (0, domUtils.querySelector)(`.${u.SidebarItem}.${u.Active}`);
  if (e) {
    e.removeClass(u.Active);
  }
}
function x(e) {
  E();
  let t = e.target.closest(`.${u.SidebarItem}`);
  if (t) {
    t.addClass(u.Active);
  }
}
function q(e) {
  let t = e.target;
  let n = t.closest(`.${u.CollectionRoot}`);
  let o = n.getAttr(u.IdAttribute);
  let a = parseInt(n.getAttr(u.FolderSortAttribute));
  let r = parseInt(n.getAttr(u.RequestSortAttribute));
  let _ = t.closest(`.${u.CollectionItem}`);
  let i = _.getAttr(u.IdAttribute);
  return {
    colId: o,
    name: _.getAttr(u.NameAttribute),
    folderId: i == o ? '' : i,
    folderSort: a,
    reqSort: r,
  };
}
function A(e) {
  let t = e.target;
  let n = t.closest(`.${u.RequestItem}`);
  let o = n.getAttr(u.NameAttribute);
  let a = n.getAttr(u.IdAttribute);
  let r = t.closest(`.${u.CollectionRoot}`);
  return {
    id: a,
    name: o,
    colId: r ? r.getAttr(u.IdAttribute) : '',
    element: n,
  };
}
function M(e) {
  let t = e.target.closest(`.${u.EnvItem}`);
  return {
    id: t.getAttr(u.IdAttribute),
    name: t.getAttr(u.NameAttribute),
    element: t,
  };
}
function R(e, t, n, a) {
  let r = {
    command: e,
  };
  if (t) {
    let e = A(t);
    r.reqId = e.id;
    r.reqName = e.name;
    r.colId = e.colId;
  }
  if (n) {
    r.sort = n;
  }
  if (a) {
    r.newTab = true;
  }
  (0, domUtils.postMessage)(r);
}
function S(e) {
  let t = e.nextElementSibling;
  let n = (0, dragUtils.getSort)(e);
  let o = 0;
  o = t ? (0, dragUtils.getSort)(t) : n + bsn * 2;
  return +((n + o) / 2).toFixed(1);
}
function T(e, t, n, a, r) {
  let _ = {
    command: e,
  };
  if (t) {
    let e = M(t);
    _.envId = e.id;
    _.envName = e.name;
  }
  if (n) {
    _.sort = n;
  }
  if (a) {
    _.gbl = true;
  }
  if (r) {
    _.local = true;
  }
  (0, domUtils.postMessage)(_);
}
function j(e, t, n) {
  let a = {
    command: e,
  };
  if (t) {
    let e = q(t);
    a.colId = e.colId;
    a.folderId = e.folderId;
    a.colName = e.name;
  }
  if (n) {
    a.sort = n;
  }
  (0, domUtils.postMessage)(a);
}
(0, domUtils.addEventListener)(domUtils.EventName.KeyUp, I, p);
(0, domUtils.addEventListener)(
  domUtils.EventName.KeyUp,
  function () {
    var e = b.value.toLowerCase();
    (0, domUtils.querySelectorAll)(`${u.Environment} .${u.EnvItem}`).forEach(
      (t) => {
        if (t.innerText.toLowerCase().includes(e)) {
          t.style.display = '';
        } else {
          t.hide();
        }
      },
    );
  },
  b,
);
(0, domUtils.addEventListener)(
  domUtils.EventName.Click,
  function () {
    (0, domUtils.postMessage)({
      command: constants.Commands.NewRequest,
    });
  },
  h,
);
(0, domUtils.addEventListener)(
  domUtils.EventName.Message,
  function (e) {
    const t = e.data;
    switch (t.command) {
      case constants.ReceivedCommands.RefreshTimes:
        setTimeout(function () {
          var e = (0, domUtils.querySelectorAll)(
            `.${u.RequestItem} .${u.SecLine}`,
          );
          for (let o = 0; o < e.length; o++) {
            const a = e[o];
            var t = a.getAttr(u.ModifiedAttribute);
            var n = (0, constants.timeAgo)(new Date(), new Date(t));
            a.innerHTML = n;
          }
        }, 1);
        break;
      case constants.ReceivedCommands.SetCustomStyles:
        (0, domUtils.querySelector)(u.TreeStyle).innerHTML = t.treeStyle || '';
        (0, domUtils.querySelector)(u.DateStyle).innerHTML = t.dateStyle || '';
        break;
      case constants.ReceivedCommands.AddRequestToActivityList:
        var n = (0, domUtils.querySelector)(`#${u.RequestItem}-${t.reqId}`);
        var a = t.html.replace(u.SidebarItem, `${u.SidebarItem} ${u.Active}`);
        E();
        if (n) {
          if (!t.moveReq) {
            n.outerHTML = a;
            return;
          }
          n.remove();
        }
        if ((l = g.find(`.${u.NoContent}`))) {
          l.remove();
        }
        k(g, m, a);
        break;
      case constants.ReceivedCommands.ClearActivity:
        g.innerHTML = '';
        break;
      case constants.ReceivedCommands.InitData: {
        let e = (function () {
          var e = [];
          (0, domUtils.querySelectorAll)(
            `${u.Collections} .${u.CollectionItem} .${u.CaretDown}`,
          ).forEach((t) => {
            e.push(t.parentElement?.id ?? '');
          });
          let t = (0, domUtils.querySelector)(`.${u.SidebarItem}.${u.Active}`);
          return {
            folOpen: e,
            activeId: t?.id ?? '',
          };
        })();
        let n = t.initData;
        if (n.historyHtml) {
          g.innerHTML = n.historyHtml;
        }
        C.innerHTML = n.collectionHtml;
        w.innerHTML = n.envHtml;
        w.setAttr(u.EnvSortAttribute, n.maxEnvSort.toString());
        C.setAttr(u.CollectionSortAttribute, n.maxColSort.toString());
        (h = e).folOpen.forEach((e) => {
          (0, domUtils.querySelector)(`#${e} > .${u.Caret}`)?.addClass(
            u.CaretDown,
          );
          (0, domUtils.querySelector)(`#${e} > .${u.Nested}`)?.addClass(u.show);
        });
        if (h.activeId) {
          (0, domUtils.querySelector)(`#${h.activeId}`).addClass(u.Active);
        }
        break;
      }
      case constants.ReceivedCommands.FolderAdded:
        var _ = (0, domUtils.querySelector)(
          `#${u.CollectionItem}-${t.colId} > .${u.Nested}`,
        );
        var i = (0, domUtils.querySelectorAll)(
          `#${u.CollectionItem}-${t.colId} > .${u.Nested} > .${u.FolderItem}`,
        );
        if (i.length > 0) {
          k(i[i.length - 1], f, t.html);
        } else {
          k(_, m, t.html);
        }
        if (!_.hasClass(u.show)) {
          (0, domUtils.querySelector)(
            `#${u.CollectionItem}-${t.colId} > .${u.Caret}`,
          ).click();
        }
        break;
      case constants.ReceivedCommands.RequestAdded:
        if ((n = (0, domUtils.querySelector)(`#${u.RequestItem}-${t.reqId}`))) {
          n.outerHTML = t.html.replace(
            u.SidebarItem,
            `${u.SidebarItem} ${u.Active}`,
          );
          return;
        }
        k(
          (_ = (0, domUtils.querySelector)(
            `#${u.CollectionItem}-${t.colId} .${u.Nested}`,
          )),
          $,
          t.html,
        );
        if (!_.hasClass(u.show)) {
          (0, domUtils.querySelector)(
            `#${u.CollectionItem}-${t.colId} > .${u.Caret}`,
          ).click();
        }
        break;
      case constants.ReceivedCommands.RequestSortUpdated:
        (b = (0, domUtils.querySelector)(
          `#${u.CollectionItem}-${t.colId}`,
        )).setAttr(u.RequestSortAttribute, t.sort);
        break;
      case constants.ReceivedCommands.NewCollection:
        var l;
        if ((l = C.find(`.${u.NoContent}`))) {
          l.remove();
        }
        k(C, $, t.html);
        C.setAttr(u.CollectionSortAttribute, t.sort);
        break;
      case constants.ReceivedCommands.CollectionDuplicated:
        k(
          (0, domUtils.querySelector)(`#${u.CollectionItem}-${t.srcId}`),
          f,
          t.html,
        );
        break;
      case constants.ReceivedCommands.DeleteCollection:
        (b = (0, domUtils.querySelector)(
          `#${u.CollectionItem}-${t.colId}`,
        )).remove();
        break;
      case constants.ReceivedCommands.RenameCollection:
        t.oldName;
        var c = t.newName;
        var d = (0, domUtils.querySelector)(`#${u.CollectionItem}-${t.colId}`);
        d.find(`.${u.CollectionName}`).innerText = c;
        d.setAttr(u.NameAttribute, c);
        break;
      case constants.ReceivedCommands.RequestRenamed:
        t.oldName;
        c = t.newName;
        var s = (0, domUtils.querySelector)(`#${u.RequestItem}-${t.reqId}`);
        s.setAttr(u.NameAttribute, c);
        var v = c.replace(u.Http, '').replace(u.Https, '').replace(u.Www, '');
        s.find(`.${u.RequestName}`).innerText = v;
        break;
      case constants.ReceivedCommands.HighlightRequest:
        {
          let e = t.reqId;
          E();
          let n = (0, domUtils.querySelector)(`#${u.RequestItem}-${e}`);
          let a = n.closest(`.${u.CollectionRoot}`);
          if (a) {
            (function (e) {
              while (
                e.parentNode &&
                e.parentNode.nodeName.toLowerCase() != u.Body
              ) {
                if ((e = e.parentNode).hasClass(u.CollectionItem)) {
                  var t = (0, domUtils.querySelector)(`#${e.id} > .${u.Caret}`);
                  if (t && !t.hasClass(u.CaretDown)) {
                    t.click();
                  }
                }
                if (e.hasClass(u.CollectionRoot)) {
                  break;
                }
              }
            })(n);
          }
          n.addClass(u.Active);
          y(n, a ? C : g);
        }
        break;
      case constants.ReceivedCommands.DuplicateRequest:
        var p = t.srcReqId;
        k((0, domUtils.querySelector)(`#${u.RequestItem}-${p}`), f, t.html);
        break;
      case constants.ReceivedCommands.RenameEnv:
        t.oldName;
        c = t.newName;
        (b = (0, domUtils.querySelector)(`#${u.EnvItem}-${t.envId}`)).setAttr(
          u.NameAttribute,
          c,
        );
        b.find(`.${u.EnvName}`).innerText = c;
        break;
      case constants.ReceivedCommands.DeleteEnv:
        var b;
        (b = (0, domUtils.querySelector)(`#${u.EnvItem}-${t.envId}`)).remove();
        break;
      case constants.ReceivedCommands.SetDefaultEnv:
        (0, domUtils.querySelectorAll)(`.${u.EnvItem}`).forEach((e) => {
          if (e.getAttr(u.IdAttribute) == t.envId) {
            e.addClass(u.Selected);
          } else {
            e.removeClass(u.Selected);
          }
        });
        break;
      case constants.ReceivedCommands.NewEnv:
        {
          let e;
          let n = t.sort;
          let a = w.find(`.${u.NoContent}`);
          if (a) {
            a.remove();
          }
          let r = w.find(`#${u.EnvItem}-${t.envId}`);
          if (r) {
            e = r.find(`.${u.EnvName}`).innerText;
            r.remove();
          }
          if (t.srcEnvId) {
            k(
              (0, domUtils.querySelector)(`#${u.EnvItem}-${t.srcEnvId}`),
              f,
              t.html,
            );
            return;
          }
          if (n < 0) {
            let e = (0, domUtils.querySelector)(
              `.${u.EnvItem}${u.NoEnvSelector}`,
            );
            if (n == -1 && e) {
              k(e, f, t.html);
            } else {
              k(w, m, t.html);
            }
          } else {
            k(w, $, t.html);
            w.setAttr(u.EnvSortAttribute, t.sort);
          }
          if (e) {
            let n = w.find(`#${u.EnvItem}-${t.envId} .${u.EnvName}`);
            if (n) {
              n.innerText = u.EnvUpdatedText;
              setTimeout(() => {
                n.innerText = e;
              }, 1200);
            }
          }
        }
        break;
      case constants.ReceivedCommands.HighlightEnvironment:
        E();
        (0, domUtils.querySelector)(`#${u.EnvItem}-${t.envId}`).addClass(
          u.Active,
        );
    }
    var h;
  },
  d,
);
(0, domUtils.addEventListener)(
  u.Blur,
  () => {
    (0, dropdown.closeOtherDropdowns)();
  },
  d,
);
(0, domUtils.addEventListener)(u.ContextMenu, function (e) {
  e.preventDefault();
  let t = e.target;
  let n = t.closest(`.${u.SidebarItem}`);
  n ||= t.closest(`.${u.Caret}`);
  if (n) {
    let t = 20;
    let a = n.find(u.DropdownContent);
    var o = n.getBoundingClientRect();
    a.addClass(u.show);
    let r = o.right - e.clientX - a.offsetWidth / 2;
    if (r + a.offsetWidth + t > o.right) {
      r = r - (r + a.offsetWidth - o.right) - t;
    }
    if (r < 0) {
      r = 0;
    }
    let _ = n.find(u.DropdownTrigger);
    a.style.right = `${r}px`;
    _.addClass(u.DropdownContextMenu);
    _.click();
  }
});
(0, domUtils.addEventListener)(domUtils.EventName.KeyDown, function (e) {
  if ((!!e.ctrlKey || !!e.metaKey) && e.code == u.KeyU && !e.shiftKey) {
    e.preventDefault();
    (0, domUtils.postMessage)({
      command: constants.Commands.ImportCurl,
    });
    e.stopPropagation();
  }
  if ((!!e.ctrlKey || !!e.metaKey) && e.code == u.KeyE && !e.shiftKey) {
    e.preventDefault();
    (0, domUtils.postMessage)({
      command: commonUtils.ViewCommands.EnvQuickPick,
    });
    e.stopPropagation();
  }
});
(0, domUtils.addEventListener)(domUtils.EventName.Click, function (e) {
  let t = e.target;
  if (
    (0, domUtils.matchesSelector)(t, `.${u.RequestName}`) ||
    (0, domUtils.matchesSelector)(t, `.${u.SecLine}`) ||
    (0, domUtils.matchesSelector)(t, `.${u.Method}`) ||
    (0, domUtils.matchesSelector)(t, `.${u.RequestItem}`) ||
    (0, domUtils.matchesSelector)(t, `.${u.OpenTab}`)
  ) {
    let n =
      (0, domUtils.matchesSelector)(t, `.${u.OpenTab}`) ||
      e.metaKey ||
      e.ctrlKey;
    R(constants.Commands.NewRequest, e, undefined, n);
    x(e);
  }
  if (
    (0, domUtils.matchesSelector)(t, `.${constants.Commands.SaveToCollection}`)
  ) {
    R(constants.Commands.SaveToCollection, e);
  }
  if (
    (0, domUtils.matchesSelector)(t, `.${constants.Commands.DeleteRequest}`)
  ) {
    let t = A(e);
    R(constants.Commands.DeleteRequest, e);
    c.getElementById(t.element.id).remove();
  }
  if (
    (0, domUtils.matchesSelector)(t, `.${constants.Commands.RenameRequest}`)
  ) {
    R(constants.Commands.RenameRequest, e);
  }
  if (
    (0, domUtils.matchesSelector)(t, `.${constants.Commands.DuplicateRequest}`)
  ) {
    let t = S(A(e).element);
    R(constants.Commands.DuplicateRequest, e, t);
  }
  if ((0, domUtils.matchesSelector)(t, `.${constants.Commands.ImportCurl}`)) {
    R(constants.Commands.ImportCurl);
  }
  if (
    (0, domUtils.matchesSelector)(t, `.${constants.Commands.ClearActivity}`)
  ) {
    R(constants.Commands.ClearActivity);
  }
  if (
    (0, domUtils.matchesSelector)(t, `.${constants.Commands.NewCollection}`)
  ) {
    let e = (0, dragUtils.getSort)(C, u.CollectionSortAttribute) + bsn;
    j(constants.Commands.NewCollection, undefined, e);
  }
  if (
    (0, domUtils.matchesSelector)(
      t,
      `.${constants.Commands.CollectionSettings}`,
    )
  ) {
    j(constants.Commands.CollectionSettings, e);
  }
  if ((0, domUtils.matchesSelector)(t, `.${constants.Commands.AddFolder}`)) {
    let t = (function (e) {
      let t = e.folderSort + bsn;
      (0, domUtils.querySelector)(`#${u.CollectionItem}-${e.colId}`).setAttr(
        u.FolderSortAttribute,
        t.toString(),
      );
      return t;
    })(q(e));
    j(constants.Commands.AddFolder, e, t);
  }
  if (
    (0, domUtils.matchesSelector)(
      t,
      `.${constants.Commands.AddRequestToCollection}`,
    )
  ) {
    let t = (function (e) {
      let t = e.reqSort + bsn;
      (0, domUtils.querySelector)(`#${u.CollectionItem}-${e.colId}`).setAttr(
        u.RequestSortAttribute,
        t.toString(),
      );
      return t;
    })(q(e));
    j(constants.Commands.AddRequestToCollection, e, t);
  }
  if (
    (0, domUtils.matchesSelector)(
      t,
      `.${constants.Commands.DuplicateCollection}`,
    )
  ) {
    let n = S(t.closest(`.${u.CollectionItem}`));
    j(constants.Commands.DuplicateCollection, e, n);
  }
  if (
    (0, domUtils.matchesSelector)(t, `.${constants.Commands.DeleteCollection}`)
  ) {
    j(constants.Commands.DeleteCollection, e);
  }
  if (
    (0, domUtils.matchesSelector)(t, `.${constants.Commands.RenameCollection}`)
  ) {
    j(constants.Commands.RenameCollection, e);
  }
  if (
    (0, domUtils.matchesSelector)(t, `.${constants.Commands.RunCollection}`)
  ) {
    j(constants.Commands.RunCollection, e);
  }
  if (
    (0, domUtils.matchesSelector)(t, `.${constants.Commands.ExportCollection}`)
  ) {
    j(constants.Commands.ExportCollection, e);
  }
  if (
    (0, domUtils.matchesSelector)(t, `.${constants.Commands.ImportCollection}`)
  ) {
    j(constants.Commands.ImportCollection);
  }
  if (
    (0, domUtils.matchesSelector)(
      t,
      `.${constants.Commands.ImportCollectionUrl}`,
    )
  ) {
    j(constants.Commands.ImportCollectionUrl);
  }
  if (
    (0, domUtils.matchesSelector)(t, `.${u.Caret}`) ||
    (0, domUtils.matchesSelector)(t, `.${u.CollectionName}`) ||
    (0, domUtils.matchesSelector)(t, `.${u.IconArrow}`) ||
    (0, domUtils.matchesSelector)(t, `.${u.IconFolder}`)
  ) {
    if (e.metaKey || e.ctrlKey) {
      j(constants.Commands.CollectionSettings, e);
    } else {
      let e = t.closest(`.${u.Caret}`);
      e.toggleClass(u.CaretDown);
      e.parentElement.find(`.${u.Nested}`).toggleClass(u.show);
    }
  }
  if (
    (0, domUtils.matchesSelector)(t, `.${u.EnvName}`) ||
    (0, domUtils.matchesSelector)(t, `.${u.IconEnv}`) ||
    (0, domUtils.matchesSelector)(t, `.${u.EnvItem}`)
  ) {
    T(constants.Commands.UpdateEnv, e);
    x(e);
  }
  if ((0, domUtils.matchesSelector)(t, `.${constants.Commands.RenameEnv}`)) {
    T(constants.Commands.RenameEnv, e);
  }
  if ((0, domUtils.matchesSelector)(t, `.${constants.Commands.DuplicateEnv}`)) {
    let t = S(M(e).element);
    T(constants.Commands.DuplicateEnv, e, t);
  }
  if ((0, domUtils.matchesSelector)(t, `.${constants.Commands.DeleteEnv}`)) {
    T(constants.Commands.DeleteEnv, e);
  }
  if (
    (0, domUtils.matchesSelector)(t, `.${constants.Commands.SetDefaultEnv}`)
  ) {
    T(constants.Commands.SetDefaultEnv, e);
  }
  if ((0, domUtils.matchesSelector)(t, `.${constants.Commands.NewEnv}`)) {
    let e = (0, dragUtils.getSort)(w, u.EnvSortAttribute) + bsn;
    T(constants.Commands.NewEnv, undefined, e);
  }
  if ((0, domUtils.matchesSelector)(t, `.${constants.Commands.GlobalEnv}`)) {
    T(constants.Commands.GlobalEnv, undefined, 0, true);
  }
  if ((0, domUtils.matchesSelector)(t, `.${constants.Commands.LocalEnv}`)) {
    T(constants.Commands.LocalEnv, undefined, 0, undefined, true);
  }
  if ((0, domUtils.matchesSelector)(t, `.${constants.Commands.ExportEnv}`)) {
    T(constants.Commands.ExportEnv, e);
  }
  if ((0, domUtils.matchesSelector)(t, `.${constants.Commands.ImportEnv}`)) {
    T(constants.Commands.ImportEnv);
  }
  if ((0, domUtils.matchesSelector)(t, `.${constants.Commands.ImportEnvUrl}`)) {
    T(constants.Commands.ImportEnvUrl);
  }
  if (false) {
  }
});
(0, domUtils.postMessage)({
  command: commonUtils.ViewCommands.ViewLoaded,
});
(0, commonUtils.addMacBodyClass)();
(function () {
  s = c.body.getAttr(utils.ThemeSelectors.ThemeIdAttribute);
  let e = {
    command: commonUtils.ViewCommands.ThemeData,
    themeId: s,
  };
  var t;
  var n;
  (0, domUtils.postMessage)(e);
  t = c.body;
  n = new MutationObserver(function (e) {
    let t = c.body.getAttr(utils.ThemeSelectors.ThemeIdAttribute);
    if (t != s) {
      let e = {
        command: commonUtils.ViewCommands.ThemeData,
        themeId: t,
      };
      (0, domUtils.postMessage)(e);
      s = t;
    }
  });
  n.observe(t, {
    attributes: true,
    attributeFilter: ['class'],
    childList: false,
    characterData: false,
  });
})();
},
/* 8: sidebar/common-utils.js */
function (module, exports, require) {
exports.ViewCommands = {
  ViewLoaded: 'view-loaded',
  OpenFileDialog: 'open-fd',
  EnvQuickPick: 'env-qpick',
  ThemeData: 'th-data',
};
var n = {
  MacClass: 'mac-os',
  Mac: 'mac',
  Ipad: 'ipad',
};
function o() {
  try {
    let e = navigator.userAgent.toLowerCase();
    if (navigator.platform) {
      let e = navigator.platform.toLowerCase();
      if (e.includes(n.Mac) || e.includes(n.Ipad)) {
        return true;
      }
    } else if (e.includes(n.Mac) || e.includes(n.Ipad)) {
      return true;
    }
  } catch (e) {}
  return false;
}
exports.escapeQuotes = function (e) {
  if (e) {
    return e.replace(/"/g, '&quot;');
  } else {
    return e;
  }
};
exports.isMac = o;
exports.addMacBodyClass = function () {
  if (o()) {
    document.body.classList.add(n.MacClass);
  }
};
exports.escapeAmpersand = function (e) {
  if (e) {
    return e.replace(/&(?!(lt;|gt;|#))/g, '&amp;');
  } else {
    return '';
  }
};
},
/* 9: sidebar/utils.js */
function (module, exports, require) {
const commonUtils = require(8);
var a = '.tab-count';
var r = 'count-red';
var _ = 'beforeend';
var i = 'data-text';
var l = '._tab-headers';
var c = 'data-size';
var d = 'data-indent';
exports.editorFontFamily = 'var(--vscode-editor-font-family)';
exports.defaultFontSize = '14px';
exports.defaultIndentSize = 2;
exports.editorOptions = {
  showGutter: true,
  wrap: true,
  showPrintMargin: false,
  fontFamily: exports.editorFontFamily,
  fontSize: exports.defaultFontSize,
};
exports.CustomEvent = {
  RowDeleted: 'row-deleted',
  ReqUrlChanged: 'requrl-changed',
  AceChanged: 'ace-changed',
  ParamsChanged: 'params-changed',
  PanelResized: 'panel-resized',
  EnvUpdated: 'env-updated',
};
exports.typeValueList = [
  'application/json',
  'application/xml',
  'application/pdf',
  'text/html',
  'text/plain',
  'text/csv',
  'image/png',
  'image/jpeg',
  'image/svg+xml',
  'image/webp',
  'image/gif',
  'image/bmp',
  'string',
  'boolean',
  'number',
  'object',
  'array',
  'true',
  'false',
  'null',
  'undefined',
];
exports.headerNameList = [
  'Accept',
  'Accept-Charset',
  'Accept-Encoding',
  'Accept-Language',
  'Authorization',
  'Content-Type',
  'Connection',
  'Content-Encoding',
  'Content-Length',
  'Access-Control-Allow-Origin',
  'Access-Control-Allow-Credentials',
  'Access-Control-Allow-Headers',
  'Access-Control-Allow-Methods',
  'Access-Control-Expose-Headers',
  'Access-Control-Max-Age',
  'Access-Control-Request-Headers',
  'Access-Control-Request-Method',
  'Cache-Control',
  'Cookie',
  'Date',
  'DNT',
  'Expect',
  'Forwarded',
  'Host',
  'If-Match',
  'If-None-Match',
  'If-Modified-Since',
  'If-Unmodified-Since',
  'Location',
  'Max-Forwards',
  'Origin',
  'Pragma',
  'Proxy-Authorization',
  'Range',
  'Referer',
  'Set-Cookie',
  'Strict-Transport-Security',
  'User-Agent',
  'Upgrade-Insecure-Requests',
  'X-Authorization',
];
exports.contentTypeList = [
  'application/json',
  'application/xml',
  'application/ld+json',
  'application/hal+json',
  'application/javascript',
  'application/octet-stream',
  'application/x-www-form-urlencoded',
  'multipart/form-data',
  'text/html',
  'text/csv',
  'text/plain',
  'text/xml',
];
exports.AutocompleteClass = {
  List: 'autocomplete-list',
  Items: 'autocomplete-items',
  Active: 'autocomplete-active',
};
exports.ThemeSelectors = {
  ThemeIdAttribute: 'data-vscode-theme-id',
  ThemeElementSelector: '#vs-theme',
};
exports.applyEditorConfig = function (e, n = false) {
  e.setOptions(exports.editorOptions);
  e.renderer.setScrollMargin(0, 80, 0, 0);
  e.setDisplayIndentGuides(true);
  let a = (0, commonUtils.isMac)();
  let r = a ? 12 : 14;
  var _ = document.querySelector(l)?.getAttribute(c);
  let i = _ ? parseInt(_) : 0;
  let s = i == 0 ? r : i;
  let u = a ? 1.5 : 1.35;
  let $ = Math.round(u * s);
  if ($ < 8) {
    $ = 8;
  }
  if (s) {
    e.setFontSize(s);
  }
  if (n) {
    var f = document.querySelector(l)?.getAttribute(d);
    if (f) {
      e.setOption('tabSize', parseInt(f));
    }
  }
  let m = `${$}px`;
  e.container.style.lineHeight = m;
  e.renderer.updateFontSize();
  let v = e.commands.byName.jumptomatching;
  let p = e.commands.byName.selecttomatching;
  e.commands.removeCommand(v);
  e.commands.removeCommand(p);
};
exports.setTabCount = function (e, t, n = false) {
  if (!e) {
    return;
  }
  var o = e.querySelector(a);
  let l = e.getAttr(i);
  let c = `${t}`;
  if ((t && !(t <= 0)) || l) {
    if (t === 0 && l) {
      c = l;
    }
    if (o) {
      o.innerText = c;
    } else {
      let t = n ? r : '';
      e.insertAdjacentHTML(_, `<span class="tab-count ${t}">${c}</span>`);
    }
  } else if (o) {
    o.remove();
  }
};
exports.getVariableRegex = function (e) {
  return new RegExp(`{{${e}(?:, ?(?:global|local|active|collection))*}}`);
};
}
];
var cache = {};
function loadModule(id) {
  var cached = cache[id];
  if (cached !== undefined) {
    return cached.exports;
  }
  var module = (cache[id] = { exports: {} });
  modules[id].call(module.exports, module, module.exports, loadModule);
  return module.exports;
}
loadModule(0);
