const domUtils = require('./dom-utils.js');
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
