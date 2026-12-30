const domUtils = require('./dom-utils.js');
let o;
let a = document;
let r = 'dp-2';
let l = 'dp-3';
let s = 'drag-row';
let c = 'draggable';
let d = 'false';
let u = '.disable-drag';
function p(e) {
  let t = e.target;
  return !!t.matchesSelector(`.${s}`) || !!t.matchesSelector('.disable-drop');
}
(0, domUtils.addEventListener)('drop', (e) => {
  e.preventDefault();
  if (p(e)) {
    var t = e.target.closest(`.${s}`);
    if (o != t && t.getAttr(c) != d) {
      if (t.hasClass(l)) {
        t.removeClass(l);
        t.parentNode.insertBefore(o, t.nextSibling);
      } else {
        t.removeClass(r);
        t.parentNode.insertBefore(o, t);
      }
    }
  }
});
(0, domUtils.addEventListener)('dragover', (e) => {
  e.preventDefault();
  if (p(e)) {
    var t = e.target.closest(`.${s}`);
    if (o != t && t.getAttr(c) != d) {
      var n = t.getBoundingClientRect();
      var i = n.y + n.height / 2;
      if (e.clientY - i > 0) {
        t.addClass(l);
        t.removeClass(r);
      } else {
        t.removeClass(l);
        t.addClass(r);
      }
    }
  }
});
(0, domUtils.addEventListener)('dragleave', function (e) {
  if (p(e)) {
    var t = e.target.closest(`.${s}`);
    t.removeClass(r);
    t.removeClass(l);
  }
});
(0, domUtils.addEventListener)('dragstart', (e) => {
  let t = e.target;
  if (e.dataTransfer) {
    e.dataTransfer.effectAllowed = 'move';
  }
  if (t.hasClass(s)) {
    o = t;
  }
});
(0, domUtils.addEventListener)(
  'blur',
  function (e) {
    let t = e.target;
    if ((0, domUtils.matchesSelector)(t, u)) {
      t.closest(`.${s}`)?.setAttr(c, 'true');
    }
  },
  a,
  true,
);
(0, domUtils.addEventListener)(
  'focus',
  function (e) {
    let t = e.target;
    if ((0, domUtils.matchesSelector)(t, u)) {
      t.closest(`.${s}`)?.setAttr(c, d);
    }
  },
  a,
  true,
);
