const domUtils = require('./dom-utils.js');
let dragElement;
let doc = document;
let DropAbove = 'dp-2';
let DropBelow = 'dp-3';
let DragRow = 'drag-row';
let Draggable = 'draggable';
let FalseValue = 'false';
let DisableDrag = '.disable-drag';
function isDragAllowed(e) {
  let t = e.target;
  return (
    !!t.matchesSelector(`.${DragRow}`) || !!t.matchesSelector('.disable-drop')
  );
}
(0, domUtils.addEventListener)('drop', (e) => {
  e.preventDefault();
  if (isDragAllowed(e)) {
    var t = e.target.closest(`.${DragRow}`);
    if (dragElement != t && t.getAttr(Draggable) != FalseValue) {
      if (t.hasClass(DropBelow)) {
        t.removeClass(DropBelow);
        t.parentNode.insertBefore(dragElement, t.nextSibling);
      } else {
        t.removeClass(DropAbove);
        t.parentNode.insertBefore(dragElement, t);
      }
    }
  }
});
(0, domUtils.addEventListener)('dragover', (e) => {
  e.preventDefault();
  if (isDragAllowed(e)) {
    var t = e.target.closest(`.${DragRow}`);
    if (dragElement != t && t.getAttr(Draggable) != FalseValue) {
      var n = t.getBoundingClientRect();
      var o = n.y + n.height / 2;
      if (e.clientY - o > 0) {
        t.addClass(DropBelow);
        t.removeClass(DropAbove);
      } else {
        t.removeClass(DropBelow);
        t.addClass(DropAbove);
      }
    }
  }
});
(0, domUtils.addEventListener)('dragleave', function (e) {
  if (isDragAllowed(e)) {
    var t = e.target.closest(`.${DragRow}`);
    t.removeClass(DropAbove);
    t.removeClass(DropBelow);
  }
});
(0, domUtils.addEventListener)('dragstart', (e) => {
  let t = e.target;
  if (e.dataTransfer) {
    e.dataTransfer.effectAllowed = 'move';
  }
  if (t.hasClass(DragRow)) {
    dragElement = t;
  }
});
(0, domUtils.addEventListener)(
  'blur',
  function (e) {
    let t = e.target;
    if ((0, domUtils.matchesSelector)(t, DisableDrag)) {
      t.closest(`.${DragRow}`)?.setAttr(Draggable, 'true');
    }
  },
  doc,
  true,
);
(0, domUtils.addEventListener)(
  'focus',
  function (e) {
    let t = e.target;
    if ((0, domUtils.matchesSelector)(t, DisableDrag)) {
      t.closest(`.${DragRow}`)?.setAttr(Draggable, FalseValue);
    }
  },
  doc,
  true,
);
