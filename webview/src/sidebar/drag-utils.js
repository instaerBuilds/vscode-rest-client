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
