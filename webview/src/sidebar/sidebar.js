const domUtils = require('./dom-utils.js');
const dragUtils = require('./drag-utils.js');
const constants = require('./constants.js');
const commonUtils = require('./common-utils.js');
const dropdown = require('./dropdown.js');
const utils = require('./utils.js');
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
