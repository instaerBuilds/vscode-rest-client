const domUtils = require('./dom-utils.js');
let dragElement;
let doc = document;
let dragLeave = 'dragleave';
let dragOver = 'dragover';
let drop = 'drop';
let dragStart = 'dragstart';
let DropAbove = 'dp-2';
let DropBelow = 'dp-3';
let DragRow = 'drag-row';
let Draggable = 'draggable';
let FalseValue = 'false';
let TrueValue = 'true';
let DisableDrop = '.disable-drop';
let DisableDrag = '.disable-drag';
let MoveEffect = 'move';
let FocusEvent = 'focus';
let BlurEvent = 'blur';
function isDragAllowed(e) {
  let t = e.target;
  return !!t.matchesSelector(`.${DragRow}`) || !!t.matchesSelector(DisableDrop);
}
(0, domUtils.addEventListener)(drop, (e) => {
  e.preventDefault();
  if (!isDragAllowed(e)) {
    return;
  }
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
});
(0, domUtils.addEventListener)(dragOver, (e) => {
  e.preventDefault();
  if (!isDragAllowed(e)) {
    return;
  }
  var t = e.target.closest(`.${DragRow}`);
  if (dragElement != t && t.getAttr(Draggable) != FalseValue) {
    var n = t.getBoundingClientRect();
    var i = n.y + n.height / 2;
    if (e.clientY - i > 0) {
      t.addClass(DropBelow);
      t.removeClass(DropAbove);
    } else {
      t.removeClass(DropBelow);
      t.addClass(DropAbove);
    }
  }
});
(0, domUtils.addEventListener)(dragLeave, function (e) {
  if (isDragAllowed(e)) {
    var t = e.target.closest(`.${DragRow}`);
    t.removeClass(DropAbove);
    t.removeClass(DropBelow);
  }
});
(0, domUtils.addEventListener)(dragStart, (e) => {
  let t = e.target;
  if (e.dataTransfer) {
    e.dataTransfer.effectAllowed = MoveEffect;
  }
  if (t.hasClass(DragRow)) {
    dragElement = t;
  }
});
(0, domUtils.addEventListener)(
  BlurEvent,
  function (e) {
    let t = e.target;
    if ((0, domUtils.matchesSelector)(t, DisableDrag)) {
      t.closest(`.${DragRow}`)?.setAttr(Draggable, TrueValue);
    }
  },
  doc,
  true,
);
(0, domUtils.addEventListener)(
  FocusEvent,
  function (e) {
    let t = e.target;
    if ((0, domUtils.matchesSelector)(t, DisableDrag)) {
      t.closest(`.${DragRow}`)?.setAttr(Draggable, FalseValue);
    }
  },
  doc,
  true,
);
