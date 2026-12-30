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
