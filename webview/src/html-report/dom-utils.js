let r = Element;
let n = document;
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
  return n.querySelector(e);
};
exports.querySelectorAll = function (e) {
  return n.querySelectorAll(e);
};
r.prototype.addClass = function (e) {
  this.classList.add(e);
};
r.prototype.find = function (e) {
  return this.querySelector(e);
};
r.prototype.getAttr = function (e) {
  return this.getAttribute(e);
};
r.prototype.setAttr = function (e, t) {
  return this.setAttribute(e, t);
};
r.prototype.matchesSelector = function (e) {
  return this.matches(e);
};
r.prototype.hide = function () {
  this.style.display = 'none';
};
r.prototype.show = function () {
  this.style.display = '';
};
exports.applyClassMethods = function (e, t = '') {
  e.addClass(t);
  e.removeClass(t);
  e.hasClass(t);
  e.toggleClass(t);
  e.matchesSelector(t);
};
r.prototype.hasClass = function (e) {
  return this.classList.contains(e);
};
r.prototype.toggleClass = function (e) {
  this.classList.toggle(e);
};
r.prototype.removeClass = function (e) {
  this.classList.remove(e);
};
exports.matchesSelector = function (e, t) {
  return e.matches(t);
};
exports.addEventListener = function (e, t, r = n, s) {
  r.addEventListener(e, t, s);
};
