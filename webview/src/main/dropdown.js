const domUtils = require('./dom-utils.js');
let o = window;
let a = document;
let r = 'show';
let l = 'options';
let s = 'dropdown-trigger';
let c = 'dropdown-content';
let d = 'dropdown-bottom';
let u = 'data-id';
let p = 'style';
let f = 'dd-contextmenu';
function v(e, t) {
  (0, domUtils.querySelectorAll)(`.${c}`).forEach(function (t) {
    if (t != e) {
      t.removeClass(r);
    }
  });
  (0, domUtils.querySelectorAll)(`.${l}`).forEach(function (e) {
    if (e != t) {
      e.removeClass(r);
    }
  });
}
(0, domUtils.addEventListener)(domUtils.EventName.Click, function (e) {
  let t = e.target;
  if ((0, domUtils.matchesSelector)(t, `.${s}`)) {
    let e = t.parentElement.find(`.${c}`);
    let i = t.closest(`.${l}`);
    v(e, i);
    var n = t.getAttr(u);
    var m = a.getElementById(n);
    m?.toggleClass(r);
    i?.toggleClass(r);
    if (t.hasClass(f)) {
      m?.addClass(r);
      i?.addClass(r);
      t.removeClass(f);
    } else {
      e?.setAttr(p, '');
    }
    if (m.getBoundingClientRect().bottom > o.innerHeight) {
      t.parentElement.addClass(d);
    } else {
      t.parentElement.removeClass(d);
    }
  }
  if (!(0, domUtils.matchesSelector)(t, `.${s}`)) {
    v();
  }
});
