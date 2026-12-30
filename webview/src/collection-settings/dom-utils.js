let elementClass = Element;
let doc = document;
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
  return doc.querySelector(e);
};
exports.querySelectorAll = function (e) {
  return doc.querySelectorAll(e);
};
elementClass.prototype.addClass = function (e) {
  this.classList.add(e);
};
elementClass.prototype.find = function (e) {
  return this.querySelector(e);
};
elementClass.prototype.getAttr = function (e) {
  return this.getAttribute(e);
};
elementClass.prototype.setAttr = function (e, t) {
  return this.setAttribute(e, t);
};
elementClass.prototype.matchesSelector = function (e) {
  return this.matches(e);
};
elementClass.prototype.hide = function () {
  this.style.display = 'none';
};
elementClass.prototype.show = function () {
  this.style.display = '';
};
exports.applyClassMethods = function (e, t = '') {
  e.addClass(t);
  e.removeClass(t);
  e.hasClass(t);
  e.toggleClass(t);
  e.matchesSelector(t);
};
elementClass.prototype.hasClass = function (e) {
  return this.classList.contains(e);
};
elementClass.prototype.toggleClass = function (e) {
  this.classList.toggle(e);
};
elementClass.prototype.removeClass = function (e) {
  this.classList.remove(e);
};
exports.matchesSelector = function (e, t) {
  return e.matches(t);
};
exports.addEventListener = function (e, t, n = doc, i) {
  n.addEventListener(e, t, i);
};
