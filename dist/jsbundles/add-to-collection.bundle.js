/* eslint-disable */
// GENERATED from webview/src by webview/build.cjs - do not edit.
var modules = [
/* 0: add-to-collection/index.js */
function (module, exports, require) {
(() => {
  const domUtils = require(1);
  var n = (0, domUtils.querySelector)('#form-add-to-collection');
  var i = (0, domUtils.querySelector)('#form-result');
  var o = (0, domUtils.querySelector)('#req-id');
  var r = (0, domUtils.querySelector)('#req-name');
  var c = (0, domUtils.querySelector)('#req-collection');
  var u = (0, domUtils.querySelector)('#col-new');
  var s = (0, domUtils.querySelector)('#form-group-new');
  let a = window;
  let d = 'addToCollection';
  let l = 'success';
  let f = 'failed';
  let _ = 'hide';
  let m = 'error';
  let h = 'success';
  let v = 'data-name';
  let y = 'data-colid';
  let p = 'You already submitted the form, Please close it.';
  let w = 'Failed, Please fill required fields';
  let k = 'Saved successfully, You can close window now';
  let b = 'Request Failed, Unkown Error';
  let q = 'createnew';
  let g = 'submit';
  (0, domUtils.addEventListener)(
    g,
    function (n) {
      n.preventDefault();
      i.removeClass(m);
      if (i.hasClass(h)) {
        i.innerText = p;
        i.addClass(m);
        return;
      }
      if (!o.value || !c.value || !r.value || (c.value === q && !u.value)) {
        i.className = '';
        i.innerText = w;
        i.addClass(m);
        return;
      }
      var t = c.options[c.selectedIndex].getAttr(v);
      let s = c.value;
      let a = '';
      if (c.value === q) {
        t = u.value;
      } else {
        var l = c.options[c.selectedIndex].getAttr(y);
        if (l) {
          s = l;
          a = c.value;
        }
      }
      (0, domUtils.postMessage)({
        command: d,
        requestId: o.value,
        requestName: r.value,
        collectionId: s,
        folderId: a,
        collectionName: t,
      });
    },
    n,
  );
  (0, domUtils.addEventListener)(
    domUtils.EventName.Change,
    function (e) {
      if (e.target.value == q) {
        s.removeClass(_);
        u.required = true;
      } else {
        s.addClass(_);
        u.required = false;
      }
    },
    c,
  );
  (0, domUtils.addEventListener)(
    domUtils.EventName.Message,
    function (e) {
      switch (e.data.command) {
        case l:
          i.className = '';
          i.innerText = k;
          i.addClass(h);
          break;
        case f:
          i.className = '';
          i.innerText = b;
          i.addClass(m);
      }
    },
    a,
  );
})();
},
/* 1: add-to-collection/dom-utils.js */
function (module, exports, require) {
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
elementClass.prototype.setAttr = function (e, n) {
  return this.setAttribute(e, n);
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
exports.applyClassMethods = function (e, n = '') {
  e.addClass(n);
  e.removeClass(n);
  e.hasClass(n);
  e.toggleClass(n);
  e.matchesSelector(n);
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
exports.matchesSelector = function (e, n) {
  return e.matches(n);
};
exports.addEventListener = function (e, n, t = doc, o) {
  t.addEventListener(e, n, o);
};
}
];
var cache = {};
function loadModule(id) {
  var cached = cache[id];
  if (cached !== undefined) {
    return cached.exports;
  }
  var module = (cache[id] = { exports: {} });
  modules[id].call(module.exports, module, module.exports, loadModule);
  return module.exports;
}
loadModule(0);
