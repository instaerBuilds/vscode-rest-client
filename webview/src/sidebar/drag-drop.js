const constants = require('./constants.js');
const dragUtils = require('./drag-utils.js');
const domUtils = require('./dom-utils.js');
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
