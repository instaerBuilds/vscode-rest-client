/* eslint-disable */
// GENERATED from webview/src by webview/build.cjs - do not edit.
// Ace JSON mode registration, prepended verbatim to dist/main.bundle.js by webview/build.cjs.
// The ace build in dist/modes has no mode-json.js: the mode lives here and is registered under
// the id "ace/mode/json". modePath/workerPath are defined by the panel's HTML (inline script).
// This file is loaded as a plain <script>: it is not a CommonJS module.

ace.define("ace/mode/json_highlight_rules", ["require", "exports", "module", "ace/lib/oop", "ace/mode/text_highlight_rules"], function (e, t, n) {
  "use strict";

  var i = e("../lib/oop");
  var o = e("./text_highlight_rules").TextHighlightRules;
  function a() {
    this.$rules = {
      start: [{
        token: "variable",
        regex: "[\"](?:(?:\\\\.)|(?:[^\"\\\\]))*?[\"]\\s*(?=:)"
      }, {
        token: "string",
        regex: "\"",
        next: "string"
      }, {
        token: "constant.numeric",
        regex: "0[xX][0-9a-fA-F]+\\b"
      }, {
        token: "constant.numeric",
        regex: "[+-]?\\d+(?:(?:\\.\\d*)?(?:[eE][+-]?\\d+)?)?\\b"
      }, {
        token: "constant.language.boolean",
        regex: "(?:true|false)\\b"
      }, {
        token: "text",
        regex: "['](?:(?:\\\\.)|(?:[^'\\\\]))*?[']"
      }, {
        token: "comment",
        regex: "\\/\\/.*$"
      }, {
        token: "comment.start",
        regex: "\\/\\*",
        next: "comment"
      }, {
        token: "paren.lparen",
        regex: "[[({]"
      }, {
        token: "paren.rparen",
        regex: "[\\])}]"
      }, {
        token: "punctuation.operator",
        regex: /[,]/
      }, {
        token: "text",
        regex: "\\s+"
      }],
      string: [{
        token: "constant.language.escape",
        regex: /\\(?:x[0-9a-fA-F]{2}|u[0-9a-fA-F]{4}|["\\\/bfnrt])/
      }, {
        token: "string",
        regex: "\"|$",
        next: "start"
      }, {
        defaultToken: "string"
      }],
      comment: [{
        token: "comment.end",
        regex: "\\*\\/",
        next: "start"
      }, {
        defaultToken: "comment"
      }]
    };
  }
  i.inherits(a, o);
  t.JsonHighlightRules = a;
});
ace.define("ace/mode/matching_brace_outdent", ["require", "exports", "module", "ace/range"], function (e, t, n) {
  "use strict";

  var i = e("../range").Range;
  function o() {}
  (function () {
    this.checkOutdent = function (e, t) {
      return !!/^\s+$/.test(e) && /^\s*\}/.test(t);
    };
    this.autoOutdent = function (e, t) {
      var n = e.getLine(t).match(/^(\s*\})/);
      if (!n) {
        return 0;
      }
      var o = n[1].length;
      var a = e.findMatchingBracket({
        row: t,
        column: o
      });
      if (!a || a.row == t) {
        return 0;
      }
      var r = this.$getIndent(e.getLine(a.row));
      e.replace(new i(t, 0, t, o - 1), r);
    };
    this.$getIndent = function (e) {
      return e.match(/^\s*/)[0];
    };
  }).call(o.prototype);
  t.MatchingBraceOutdent = o;
});
ace.define("ace/mode/folding/cstyle", ["require", "exports", "module", "ace/lib/oop", "ace/range", "ace/mode/folding/fold_mode"], function (e, t, n) {
  "use strict";

  var i = e("../../lib/oop");
  var o = e("../../range").Range;
  var a = e("./fold_mode").FoldMode;
  var r = t.FoldMode = function (e) {
    if (e) {
      this.foldingStartMarker = new RegExp(this.foldingStartMarker.source.replace(/\|[^|]*?$/, "|" + e.start));
      this.foldingStopMarker = new RegExp(this.foldingStopMarker.source.replace(/\|[^|]*?$/, "|" + e.end));
    }
  };
  i.inherits(r, a);
  (function () {
    this.foldingStartMarker = /([\{\[\(])[^\}\]\)]*$|^\s*(\/\*)/;
    this.foldingStopMarker = /^[^\[\{\(]*([\}\]\)])|^[\s\*]*(\*\/)/;
    this.singleLineBlockCommentRe = /^\s*(\/\*).*\*\/\s*$/;
    this.tripleStarBlockCommentRe = /^\s*(\/\*\*\*).*\*\/\s*$/;
    this.startRegionRe = /^\s*(\/\*|\/\/)#?region\b/;
    this._getFoldWidgetBase = this.getFoldWidget;
    this.getFoldWidget = function (e, t, n) {
      var i = e.getLine(n);
      if (this.singleLineBlockCommentRe.test(i) && !this.startRegionRe.test(i) && !this.tripleStarBlockCommentRe.test(i)) {
        return "";
      }
      var o = this._getFoldWidgetBase(e, t, n);
      if (!o && this.startRegionRe.test(i)) {
        return "start";
      } else {
        return o;
      }
    };
    this.getFoldWidgetRange = function (e, t, n, i) {
      var o;
      var a = e.getLine(n);
      if (this.startRegionRe.test(a)) {
        return this.getCommentRegionBlock(e, a, n);
      }
      if (o = a.match(this.foldingStartMarker)) {
        var r = o.index;
        if (o[1]) {
          return this.openingBracketBlock(e, o[1], n, r);
        }
        var l = e.getCommentFoldRange(n, r + o[0].length, 1);
        if (l && !l.isMultiLine()) {
          if (i) {
            l = this.getSectionRange(e, n);
          } else if (t != "all") {
            l = null;
          }
        }
        return l;
      }
      if (t !== "markbegin" && (o = a.match(this.foldingStopMarker))) {
        r = o.index + o[0].length;
        if (o[1]) {
          return this.closingBracketBlock(e, o[1], n, r);
        } else {
          return e.getCommentFoldRange(n, r, -1);
        }
      }
    };
    this.getSectionRange = function (e, t) {
      var n = e.getLine(t);
      var i = n.search(/\S/);
      var a = t;
      var r = n.length;
      var l = t += 1;
      for (var s = e.getLength(); ++t < s;) {
        var c = (n = e.getLine(t)).search(/\S/);
        if (c !== -1) {
          if (i > c) {
            break;
          }
          var d = this.getFoldWidgetRange(e, "all", t);
          if (d) {
            if (d.start.row <= a) {
              break;
            }
            if (d.isMultiLine()) {
              t = d.end.row;
            } else if (i == c) {
              break;
            }
          }
          l = t;
        }
      }
      return new o(a, r, l, e.getLine(l).length);
    };
    this.getCommentRegionBlock = function (e, t, n) {
      var i = t.search(/\s*$/);
      for (var a = e.getLength(), r = n, l = /^\s*(?:\/\*|\/\/|--)#?(end)?region\b/, s = 1; ++n < a;) {
        t = e.getLine(n);
        var c = l.exec(t);
        if (c && (c[1] ? s-- : s++, !s)) {
          break;
        }
      }
      if (n > r) {
        return new o(r, i, n, t.length);
      }
    };
  }).call(r.prototype);
});
ace.define("ace/mode/json", ["require", "exports", "module", "ace/lib/oop", "ace/mode/text", "ace/mode/json_highlight_rules", "ace/mode/matching_brace_outdent", "ace/mode/folding/cstyle", "ace/worker/worker_client"], function (e, t, n) {
  "use strict";

  var i = e("../lib/oop");
  var o = e("./text").Mode;
  var a = e("./json_highlight_rules").JsonHighlightRules;
  var r = e("./matching_brace_outdent").MatchingBraceOutdent;
  var l = e("./folding/cstyle").FoldMode;
  var s = e("../worker/worker_client").WorkerClient;
  function c() {
    this.HighlightRules = a;
    this.$outdent = new r();
    this.$behaviour = this.$defaultBehaviour;
    this.foldingRules = new l();
  }
  i.inherits(c, o);
  (function () {
    this.lineCommentStart = "//";
    this.blockComment = {
      start: "/*",
      end: "*/"
    };
    this.getNextLineIndent = function (e, t, n) {
      var i = this.$getIndent(t);
      if (e == "start") {
        if (t.match(/^.*[\{\(\[]\s*$/)) {
          i += n;
        }
      }
      return i;
    };
    this.checkOutdent = function (e, t, n) {
      return this.$outdent.checkOutdent(t, n);
    };
    this.autoOutdent = function (e, t, n) {
      this.$outdent.autoOutdent(t, n);
    };
    this.createWorker = function (e) {
      var t = new s(["ace"], "ace/mode/json_worker", "JsonWorker");
      t.attachToDocument(e.getDocument());
      t.on("annotate", function (t) {
        e.setAnnotations(t.data);
      });
      t.on("terminate", function () {
        e.clearAnnotations();
      });
      return t;
    };
    this.$id = "ace/mode/json";
  }).call(c.prototype);
  t.Mode = c;
});
ace.require(["ace/mode/json"], function (e) {
  if (typeof module == "object" && typeof exports == "object" && module) {
    module.exports = e;
  }
});
ace.require("ace/config").setDefaultValue("session", "useWorker", false);
ace.config.set("modePath", modePath);
ace.config.set("workerPath", modePath);
var modules = [
/* 0: main/index.js */
function (module, exports, require) {
require(1);
require(4);
require(5);
require(6);
require(7);
require(9);
require(12);
require(13);
require(14);
require(15);
require(16);
require(18);
require(21);
require(22);
},
/* 1: main/theme-sync.js */
function (module, exports, require) {
const commonUtils = require(2);
const domUtils = require(3);
const constants = require(4);
var r = document;
var l = '';
exports.handleMessage = function (e) {
  const t = e.data;
  switch (t.command) {
    case commonUtils.ViewCommands.ThemeData: {
      let e = t.theme;
      if (e) {
        n = e;
        (0, domUtils.querySelector)(
          constants.ThemeSelectors.themeElementSelector,
        ).innerText = n;
      }
      break;
    }
  }
  var n;
};
(function () {
  l = r.body.getAttr(constants.ThemeSelectors.themeIdAttribute);
  let e = {
    command: commonUtils.ViewCommands.ThemeData,
    themeId: l,
  };
  var t;
  (0, domUtils.postMessage)(e);
  t = r.body;
  new MutationObserver(function (e) {
    let t = r.body.getAttr(constants.ThemeSelectors.themeIdAttribute);
    if (t != l) {
      let e = {
        command: commonUtils.ViewCommands.ThemeData,
        themeId: t,
      };
      (0, domUtils.postMessage)(e);
      l = t;
    }
  }).observe(t, {
    attributes: true,
    attributeFilter: ['class'],
    childList: false,
    characterData: false,
  });
})();
},
/* 2: main/common-utils.js */
function (module, exports, require) {
exports.ViewCommands = {
  ViewLoaded: 'view-loaded',
  OpenFileDialog: 'open-fd',
  EnvQuickPick: 'env-qpick',
  ThemeData: 'th-data',
};
var n = 'mac-os';
var i = 'mac';
var o = 'ipad';
function a() {
  try {
    let e = navigator.userAgent.toLowerCase();
    if (navigator.platform) {
      let e = navigator.platform.toLowerCase();
      if (e.includes(i) || e.includes(o)) {
        return true;
      }
    } else if (e.includes(i) || e.includes(o)) {
      return true;
    }
  } catch (e) {}
  return false;
}
exports.escapeQuotes = function (e) {
  if (e) {
    return e.replace(/"/g, '&quot;');
  } else {
    return e;
  }
};
exports.isMac = a;
exports.addMacBodyClass = function () {
  if (a()) {
    document.body.classList.add(n);
  }
};
exports.escapeAmpersand = function (e) {
  if (e) {
    return e.replace(/&(?!(lt;|gt;|#))/g, '&amp;');
  } else {
    return '';
  }
};
},
/* 3: main/dom-utils.js */
function (module, exports, require) {
let n = Element;
let i = document;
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
  onPaste: 'paste',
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
  Array: '[]',
  Object: '{}',
};
exports.querySelector = function (e) {
  return i.querySelector(e);
};
exports.querySelectorAll = function (e) {
  return i.querySelectorAll(e);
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
exports.addEventListener = function (e, t, n = i, o) {
  n.addEventListener(e, t, o);
};
},
/* 4: main/constants.js */
function (module, exports, require) {
const commonUtils = require(2);
var o = '._tab-headers';
exports.editorFontFamily = 'var(--vscode-editor-font-family)';
exports.defaultFontSize = '14px';
exports.defaultIndentSize = 2;
exports.editorOptions = {
  showGutter: true,
  wrap: true,
  showPrintMargin: false,
  fontFamily: exports.editorFontFamily,
  fontSize: exports.defaultFontSize,
};
exports.CustomEvent = {
  RowDeleted: 'row-deleted',
  ReqUrlChanged: 'requrl-changed',
  AceChanged: 'ace-changed',
  ParamsChanged: 'params-changed',
  PanelResized: 'panel-resized',
  EnvUpdated: 'env-updated',
};
exports.typeValueList = [
  'application/json',
  'application/xml',
  'application/pdf',
  'text/html',
  'text/plain',
  'text/csv',
  'image/png',
  'image/jpeg',
  'image/svg+xml',
  'image/webp',
  'image/gif',
  'image/bmp',
  'string',
  'boolean',
  'number',
  'object',
  'array',
  'true',
  'false',
  'null',
  'undefined',
];
exports.headerNameList = [
  'Accept',
  'Accept-Charset',
  'Accept-Encoding',
  'Accept-Language',
  'Authorization',
  'Content-Type',
  'Connection',
  'Content-Encoding',
  'Content-Length',
  'Access-Control-Allow-Origin',
  'Access-Control-Allow-Credentials',
  'Access-Control-Allow-Headers',
  'Access-Control-Allow-Methods',
  'Access-Control-Expose-Headers',
  'Access-Control-Max-Age',
  'Access-Control-Request-Headers',
  'Access-Control-Request-Method',
  'Cache-Control',
  'Cookie',
  'Date',
  'DNT',
  'Expect',
  'Forwarded',
  'Host',
  'If-Match',
  'If-None-Match',
  'If-Modified-Since',
  'If-Unmodified-Since',
  'Location',
  'Max-Forwards',
  'Origin',
  'Pragma',
  'Proxy-Authorization',
  'Range',
  'Referer',
  'Set-Cookie',
  'Strict-Transport-Security',
  'User-Agent',
  'Upgrade-Insecure-Requests',
  'X-Authorization',
];
exports.contentTypeList = [
  'application/json',
  'application/xml',
  'application/ld+json',
  'application/hal+json',
  'application/javascript',
  'application/octet-stream',
  'application/x-www-form-urlencoded',
  'multipart/form-data',
  'text/html',
  'text/csv',
  'text/plain',
  'text/xml',
];
exports.AutocompleteClass = {
  List: 'autocomplete-list',
  Items: 'autocomplete-items',
  Active: 'autocomplete-active',
};
exports.ThemeSelectors = {
  themeIdAttribute: 'data-vscode-theme-id',
  themeElementSelector: '#vs-theme',
};
exports.applyEditorConfig = function (e, n = false) {
  e.setOptions(exports.editorOptions);
  e.renderer.setScrollMargin(0, 80, 0, 0);
  e.setDisplayIndentGuides(true);
  let a = (0, commonUtils.isMac)();
  let r = a ? 12 : 14;
  var l = document.querySelector(o)?.getAttribute('data-size');
  let s = l ? parseInt(l) : 0;
  let c = s == 0 ? r : s;
  let d = a ? 1.5 : 1.35;
  let u = Math.round(d * c);
  if (u < 8) {
    u = 8;
  }
  if (c) {
    e.setFontSize(c);
  }
  if (n) {
    var p = document.querySelector(o)?.getAttribute('data-indent');
    if (p) {
      e.setOption('tabSize', parseInt(p));
    }
  }
  let f = `${u}px`;
  e.container.style.lineHeight = f;
  e.renderer.updateFontSize();
  let v = e.commands.byName.jumptomatching;
  let m = e.commands.byName.selecttomatching;
  e.commands.removeCommand(v);
  e.commands.removeCommand(m);
};
exports.setTabCount = function (e, t, n = false) {
  if (!e) {
    return;
  }
  var i = e.querySelector('.tab-count');
  let o = e.getAttr('data-text');
  let a = `${t}`;
  if ((t && !(t <= 0)) || o) {
    if (t === 0 && o) {
      a = o;
    }
    if (i) {
      i.innerText = a;
    } else {
      let t = n ? 'count-red' : '';
      e.insertAdjacentHTML(
        'beforeend',
        `<span class="tab-count ${t}">${a}</span>`,
      );
    }
  } else if (i) {
    i.remove();
  }
};
exports.getVariableRegex = function (e) {
  return new RegExp(`{{${e}(?:, ?(?:global|local|active|collection))*}}`);
};
},
/* 5: main/autocomplete.js */
function (module, exports, require) {
const constants = require(4);
const domUtils = require(3);
let a = 'div';
let r = document;
exports.setupAutocomplete = function (e, t) {
  const n = new Event(domUtils.EventName.Input, {
    bubbles: true,
  });
  var l;
  function s(e) {
    if (e) {
      (function (e) {
        for (var t = 0; t < e.length; t++) {
          e[t].removeClass(constants.AutocompleteClass.Active);
        }
      })(e);
      if (l >= e.length) {
        l = 0;
      }
      if (l < 0) {
        l = e.length - 1;
      }
      e[l].addClass(constants.AutocompleteClass.Active);
    }
  }
  function c(e) {
    for (
      var t = r.getElementsByClassName(constants.AutocompleteClass.Items),
        n = 0;
      n < t.length;
      n++
    ) {
      if (e != t[n]) {
        t[n].parentNode?.removeChild(t[n]);
      }
    }
  }
  (0, domUtils.addEventListener)(domUtils.EventName.Input, function (s) {
    var d = s.target;
    if (d.matchesSelector(e)) {
      var u;
      var p;
      var f;
      var v = d.isContentEditable ? d.innerText : d.value;
      c(d);
      if (v) {
        l = -1;
        (u = r.createElement(a)).setAttr(
          'id',
          constants.AutocompleteClass.List,
        );
        u.setAttr('class', constants.AutocompleteClass.Items);
        if (d.parentNode.hasClass('fixed')) {
          u.setAttr('style', `width: ${d.offsetWidth}px`);
        }
        d.parentNode?.appendChild(u);
        var m = 0;
        for (f = 0; f < t.length; f++) {
          var h = t[f].toLowerCase().indexOf(v.toLowerCase());
          if (h > -1) {
            if (m >= 6) {
              return;
            }
            p = r.createElement(a);
            var b = t[f].substring(h, h + v.length);
            p.innerHTML = t[f].replace(b, `<strong>${b}</strong>`);
            p.innerHTML += "<input type='hidden' value='" + t[f] + "'>";
            p.addEventListener(domUtils.EventName.Click, function (e) {
              let t = this.getElementsByTagName('input')[0].value;
              if (d.isContentEditable) {
                d.innerText = t;
              } else {
                d.value = t;
              }
              d.dispatchEvent(n);
              c();
            });
            u.appendChild(p);
            m++;
          }
        }
      }
    }
  });
  (0, domUtils.addEventListener)(domUtils.EventName.KeyDown, function (t) {
    if (t.target.matchesSelector(e)) {
      var n = r.getElementById(constants.AutocompleteClass.List);
      n &&= n.getElementsByTagName(a);
      if (t.key == 'ArrowDown') {
        l++;
        s(n);
      } else if (t.key == 'ArrowUp') {
        l--;
        s(n);
      } else if (t.key == 'Enter') {
        t.preventDefault();
        if (l > -1 && n) {
          n[l].click();
          t.stopImmediatePropagation();
        }
      }
    }
  });
  (0, domUtils.addEventListener)(domUtils.EventName.Click, function (e) {
    c(e.target);
  });
};
},
/* 6: main/dropdown.js */
function (module, exports, require) {
const domUtils = require(3);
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
},
/* 7: main/query-params.js */
function (module, exports, require) {
const constants = require(4);
const domUtils = require(3);
const utils = require(8);
var r = document;
var l = [];
let s = {
  ReqUrl: '#req-url',
  DragEnd: 'dragend',
  ParamTabContent: '#param-tab-content',
  PathRow: 'path-row',
  DeleteParamIcon: '.icon-del-param',
  QueryItem: '.query-item',
  EncodeParam: '.encode-param',
  DecodeParam: '.decode-param',
  ParamName: '.param-name',
  ParamValue: '.param-value',
  ParamCheckbox: '.param-checkbox',
  ParamsScript: '#_params-script',
  InsertPosition: 'beforeend',
  DisabledQueryPrefix: 'ds__',
};
const c = new Event(constants.CustomEvent.ReqUrlChanged);
const d = new Event(constants.CustomEvent.ParamsChanged);
var u = (0, domUtils.querySelector)(s.ParamTabContent);
var p = (0, domUtils.querySelector)(s.ReqUrl);
function f(e = '', t = '', n = false, i = false) {
  let o = n ? '' : 'checked="true"';
  let a = i ? s.PathRow : '';
  let r = i
    ? '<div class="path-sign disable-drop" title="path parameter">P</div>'
    : '';
  let l = !i;
  1;
  100000;
  var c = Math.floor(Math.random() * 100000 + 1);
  return `<div class="input-row query-item drag-row ${a}" draggable="true">                                
                                ${r}
                                <input tabindex="-1" type="checkbox" ${o} class="input-cbox param-checkbox disable-drop">
                                <div contenteditable="${l}" class="input-editable form-input input-name param-name disable-drag disable-drop" placeholder="parameter" title="parameter name" type="text">${e}</div>
                                <div contenteditable="plaintext-only" class="input-editable form-input input-value param-value disable-drop" placeholder="value" type="text">${t}</div>                                                          
                                <div class="dropdown dropdown-right disable-drop">
                                    <div data-id="dd-param-${c}" title="encode / decode" class="icon-down dropdown-trigger"></div>
                                    <div id="dd-param-${c}" class="dropdown-content">
                                        <a class="encode-param" href="">Encode</a>
                                        <a class="decode-param" href="">Decode</a>
                                    </div>
                                </div>                                                             
                                <div title="delete" class="icon-del icon-del-param disable-drop" ></div>
                            </div>`;
}
function v(e = true) {
  let t = [];
  r.querySelectorAll(`${s.ParamTabContent} .query-item`).forEach((n) => {
    let i = n.hasClass(s.PathRow);
    if (!e && i) {
      return;
    }
    let o = n.find(s.ParamCheckbox).checked;
    let a = n.find(s.ParamName).innerText;
    let r = n.find(s.ParamValue).innerText;
    if (a) {
      let e = !o || undefined;
      t.push({
        name: a,
        value: r.replace(/\&/g, '%26'),
        isDisabled: e,
        isPath: i,
      });
    }
  });
  l = t;
  return t;
}
function m() {
  let e;
  let t = p.innerText;
  if (t) {
    e = t.split('?')[0];
  }
  let n = v(false);
  let i = [];
  n.forEach((e) => {
    if (e.isDisabled !== true) {
      let t = e.value ? `${e.name}=${e.value}` : e.name;
      i.push(t);
    }
  });
  if (e) {
    let t = i.length > 0 ? e + '?' + i.join('&') : e;
    p.innerText = t;
    p.dispatchEvent(c);
  }
}
function h() {
  let e;
  let t;
  let n = p.innerText;
  if (n) {
    let i = n.split('?');
    if (i.length > 1) {
      e = i[1];
    }
    t = i[0];
  }
  let i = '';
  try {
    let e = new RegExp('(?<!{){[^ {}]+}(?!})', 'g');
    if (t) {
      let n = v();
      let o = t.match(e);
      o?.forEach((e) => {
        let t = e.replace('{', '').replace('}', '');
        let o = n.find((e) => e.name == t && e.isPath);
        i += f(t, o?.value ?? '', false, true);
      });
    }
  } catch (e) {}
  let o = e?.split('&') ?? [];
  l.forEach((e, t) => {
    if (e.isDisabled) {
      let n = e.value
        ? `${s.DisabledQueryPrefix}${e.name}=${e.value}`
        : `${s.DisabledQueryPrefix}${e.name}`;
      o.splice(t, 0, n);
    }
  });
  o.forEach((e) => {
    let t = false;
    if (e.startsWith(s.DisabledQueryPrefix)) {
      e = e.substring(s.DisabledQueryPrefix.length);
      t = true;
    }
    let n = e.indexOf('=');
    let o = n > -1 ? e.substring(0, n) : e;
    let r = n > -1 ? e.substring(n + 1) : '';
    if (o) {
      i += f(o, (0, utils.escapeHtml)(r), t);
    }
  });
  i += f();
  u.innerHTML = i;
  r.dispatchEvent(d);
}
exports.getQueryParams = v;
(0, domUtils.addEventListener)(s.DragEnd, (e) => {
  m();
});
(0, domUtils.addEventListener)(domUtils.EventName.Input, function (e) {
  let t = e.target;
  if (
    (0, domUtils.matchesSelector)(t, s.ParamName) ||
    (0, domUtils.matchesSelector)(t, s.ParamValue)
  ) {
    var n = t.closest(s.QueryItem);
    if (n?.hasClass(s.PathRow)) {
      return;
    }
    var i = n.parentNode;
    if (n === i.lastElementChild) {
      i.insertAdjacentHTML(s.InsertPosition, f());
    }
    m();
  }
  if ((0, domUtils.matchesSelector)(t, s.ReqUrl)) {
    h();
  }
});
(0, domUtils.addEventListener)(domUtils.EventName.Click, function (e) {
  let t = e.target;
  if ((0, domUtils.matchesSelector)(t, s.DeleteParamIcon)) {
    var n = t.closest(s.QueryItem);
    n?.remove();
    m();
    r.dispatchEvent(new CustomEvent(constants.CustomEvent.RowDeleted));
  }
  if (
    (0, domUtils.matchesSelector)(t, s.EncodeParam) &&
    (n = t.closest(s.QueryItem))
  ) {
    let t = n.find(s.ParamValue);
    let i = t.innerText;
    t.innerHTML = encodeURIComponent(i);
    m();
    e.preventDefault();
    e.stopPropagation();
  }
  if (
    (0, domUtils.matchesSelector)(t, s.DecodeParam) &&
    (n = t.closest(s.QueryItem))
  ) {
    let t = n.find(s.ParamValue);
    let i = t.innerText;
    t.innerHTML = decodeURIComponent(i);
    m();
    e.preventDefault();
    e.stopPropagation();
  }
});
(0, domUtils.addEventListener)(domUtils.EventName.Change, function (e) {
  let t = e.target;
  if ((0, domUtils.matchesSelector)(t, s.ParamCheckbox)) {
    m();
  }
});
(function () {
  let e = (0, domUtils.querySelector)(s.ParamsScript);
  var t = e.innerHTML;
  t = t || domUtils.EmptyJson.Array;
  let n = (0, domUtils.parseJson)(t);
  e.remove();
  if (!n || n.length == 0) {
    h();
    return;
  }
  let i = '';
  if (n) {
    n.forEach((e) => {
      i += f(e.name, (0, utils.escapeHtml)(e.value), e.isDisabled, e.isPath);
    });
    l = n;
  }
  i += f();
  u.innerHTML = i;
})();
},
/* 8: main/utils.js */
function (module, exports, require) {
exports.BEARER_PREFIX = 'Bearer';
exports.NO_PREFIX = 'NONE';
exports.DEFAULT_TOKEN_NAME = 'access_token';
exports.CODEGEN_TAB = 'codegen-tab';
exports.TYPES_TAB = 'types-tab';
exports.HelperNames = {
  Replace: 'replace',
  Split: 'split',
  First: 'first',
  Last: 'last',
  Map: 'map',
  Join: 'join',
  Btoa: 'btoa',
  Atob: 'atob',
  Length: 'length',
  Substring: 'substring',
  Upper: 'upper',
  Lower: 'lower',
  RemoveQuotes: 'removeQuotes',
  RemoveSpaces: 'removeSpaces',
  Abs: 'abs',
  Slice: 'slice',
  Hash: 'hash',
  Exec: 'exec',
  Stringify: 'stringify',
  At: 'hmac',
  Multiply: 'multiply',
  Add: 'add',
  Subtract: 'subtract',
  Hmac: 'at',
  Format: 'format',
  Filter: 'filter',
  IsEmail: 'isEmail',
  IsUrl: 'isUrl',
  SetIfValue: 'setIfValue',
  SetNull: 'setNull',
  Prop: 'prop',
  UrlEncode: 'urlEncode',
  Unique: 'unique',
  UrlDecode: 'urlDecode',
  ReadFile: 'readFile',
  ParseJson: 'parseJSON',
};
exports.VariableTypes = {
  Number: 'number',
  RandomNumber: 'randomNumber',
  Date: 'date',
  DateIso: 'dateISO',
  Enum: 'enum',
  EnvVar: 'env-var',
};
exports.createVariableRegex = function (
  e,
  n = false,
  i = false,
  o = false,
  a = [],
) {
  let r = o ? '<filter>' : ':';
  let l = o ? '<scope>' : ':';
  let s = o ? '<var>' : ':';
  let c = e ? `(?:${e})` : '(?:[^#,{{}}\\|])+';
  let d = (function () {
    let e = [];
    for (const n in exports.HelperNames) {
      e.push(exports.HelperNames[n]);
    }
    return e;
  })().join('|');
  let u = '';
  if (a && a.length > 0) {
    u = '|';
    u += a.join('|');
  }
  return new RegExp(
    `{{(?${s}${c})${i ? '' : `(?${r}(?: ?\\| ?(?:${d}${u})(\\((?:[^()])+\\))?)*)`}${i ? `(?:, ?(?${l}(?:global|local|active|collection)))?` : ''}}}`,
    n ? 'g' : '',
  );
};
exports.escapeHtml = function (e) {
  if (e) {
    return e.replace(/\</g, '&lt;').replace(/\>/g, '&gt;');
  } else {
    return '';
  }
};
(function (e) {
  e.AuthorizationCode = 'authorization_code';
  e.AuthorizationCodeWithPkce = 'authorization_code_with_pkce';
  e.ClientCredentials = 'client_credentials';
  e.Password = 'password';
  e.Implicit = 'implicit';
})((exports.grantTypeEnum ||= {}));
exports.getDynamicVariableRegex = function (e, n = false) {
  if (
    e == exports.VariableTypes.RandomNumber ||
    e == exports.VariableTypes.Number
  ) {
    return new RegExp(`({{#${e}(?:, ?(?:[0-9])+ ?)*}})`, 'g');
  }
  if (e == exports.VariableTypes.Enum) {
    return new RegExp(`({{#${e}(?:, ?(?:[^}}])+ ?)*}})`, 'g');
  }
  if (e == exports.VariableTypes.Date || e == exports.VariableTypes.DateIso) {
    let i = n ? '<format>' : ':';
    let o = n ? '<modify>' : ':';
    let a = n ? '' : 'g';
    let r =
      e == exports.VariableTypes.DateIso
        ? ''
        : `(?${i}, ?'(?:[^a-zA-Z0-9]|X|Y|M|D|h|m|s|f)+' ?)?`;
    return new RegExp(
      `({{#${e}${r}(?${o}, ?{ ?(?:(?:[^a-zA-Z0-9]|year|mon|day|hour|min|sec) ?: ?-?[0-9]+,? ?)+} ?)?}})`,
      a,
    );
  }
  return new RegExp(`({{#${e}}})`, 'g');
};
exports.bytesToMb = function (e) {
  return e / 1048576;
};
exports.getMethodWidth = function (e) {
  return 1.5 + e.length * 1 + 'rem';
};
exports.normalizeJson = function (e) {
  let t = false;
  try {
    JSON.parse(e);
    t = true;
  } catch (e) {}
  if (t) {
    return e;
  } else {
    return e
      .replace(/([\$\w]+)\s*:/g, function (e, t) {
        return '"' + t + '":';
      })
      .replace(/'([^']+)'/g, function (e, t) {
        return '"' + t + '"';
      });
  }
};
exports.escapeRegExp = function (e) {
  return e.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
};
},
/* 9: main/request-body.js */
function (module, exports, require) {
const constants = require(4);
const domUtils = require(3);
const utils = require(8);
const fileName = require(10);
const commands = require(11);
const commonUtils = require(2);
var fileInputTrigger;
var lastImportType;
var u = document;
let p = {
  FormatJsonButton: '#format-json',
  FormatXmlButton: '#format-xml',
  FormatGqlButton: '#format-gql',
  FormatGqlVariablesButton: '#format-gqlvar',
  ReqRight: '#req-right',
  DataHighlight: 'data-highlight',
  KeyF: 'KeyF',
  DataSize: 'data-size',
  DataIndent: 'data-indent',
  BinaryFile: '.binary-file',
  InputFile: '.input-file',
  InputRow: '.input-row',
  Title: 'title',
  ReadonlyInput: 'input[readonly]',
  GraphqlVariables: 'graphql-variables',
  GraphqlQuery: 'graphql-query',
  XmlBody: 'xml-body',
  JsonBody: 'json-body',
  InsertPosition: 'beforeend',
  BadString: 'Bad string',
  Change: 'change',
  JsonBodyScript: '#_json-body-script',
  XmlBodyScript: '#_xml-body-script',
  FormEncodedScript: '#_form-encoded-script',
  FormDataScript: '#_form-data-script',
  FormFilesScript: '#_form-files-script',
  GraphQueryScript: '#_graph-query-script',
  GraphVarScript: '#_graph-var-script',
  RawFormEncodedButton: '#btn-raw-form-encoded',
  RawFormButton: '#btn-raw-form',
  FormEncodedTab: '#formencoded-tab',
  JsonErrorMessage: 'Error Invalid Json - Line:',
  FormData: 'formdata',
  FormEncoded: 'formencoded',
  DisabledPrefix: '~',
  BodyTabs: '#body-tabs',
  False: 'false',
  True: 'true',
};
var jsonEditor;
var xmlEditor;
var gqlEditor;
var gqlVarEditor;
var b = (0, domUtils.querySelector)('._tab-body');
var g = (0, domUtils.querySelector)(p.FormatJsonButton);
var $ = (0, domUtils.querySelector)(p.FormatXmlButton);
var w = (0, domUtils.querySelector)(p.FormatGqlButton);
var y = (0, domUtils.querySelector)(p.FormatGqlVariablesButton);
var x = (0, domUtils.querySelector)('#json-error-msg');
var k = (0, domUtils.querySelector)('#cbox-file');
var q = (0, domUtils.querySelector)('#formdata-tab');
var j = (0, domUtils.querySelector)('#files-tab');
var _ = (0, domUtils.querySelector)('#files-section');
var C = false;
var E = [];
var O = [];
function R(e = '', t = '', n = false) {
  return `<div class="input-row form-item drag-row" draggable="true">
                                <input tabindex="-1" type="checkbox" ${n ? '' : 'checked="true"'} class="input-cbox form-checkbox disable-drop">
                                <div contenteditable="plaintext-only" class="input-editable form-input input-name form-name disable-drag disable-drop" placeholder="field name" title="field name" type="text">${e}</div>
                                <div contenteditable="plaintext-only" class="input-editable form-input input-value form-value disable-drop" placeholder="value" title="value" type="text">${t}</div>
                                <div title="delete" class="icon-del icon-del-form disable-drop" ></div>
                            </div>`;
}
function A(e = '', t = '', n = false) {
  return `<div class="input-row form-e-item drag-row" draggable="true">
                                <input tabindex="-1" type="checkbox" ${n ? '' : 'checked="true"'} class="input-cbox form-e-checkbox disable-drop">
                                <div contenteditable="plaintext-only" class="input-editable form-input input-name form-e-name disable-drag disable-drop" placeholder="name" title="field name" type="text">${e}</div>
                                <div contenteditable="plaintext-only" class="input-editable form-input input-value form-e-value disable-drop" placeholder="value" title="value" type="text">${t}</div>
                                <div title="delete" class="icon-del icon-del-form-e disable-drop" ></div>
                            </div>`;
}
function S(e = '', t = '', n = false) {
  return `<div class="input-row file-item file-row drag-row" draggable="true">
                            <input tabindex="-1" type="checkbox" ${n ? '' : 'checked="true"'} class="input-cbox form-file-checkbox disable-drop">
                            <input type="text" class="form-input input-file-name disable-drag disable-drop" placeholder="field name" value="${e}" />
                            <input type="file" class="input-file form-input disable-drop" name="filename" value="">
                            <input type="text" class="input-file-value form-input disable-drop" title="${t}" readonly placeholder="Select file" value="${(0, fileName.getFileName)(t)}" />
                            <div title="delete" class="icon-del icon-del-file disable-drop" ></div>
                        </div>`;
}
function I() {
  let e = [];
  (0, domUtils.querySelectorAll)(`${p.FormEncodedTab} .form-e-item`).forEach(
    (t) => {
      let n = t.find('.input-cbox').checked;
      let i = t.find('.input-name').innerText;
      let o = t.find('.input-value').innerText;
      if (i) {
        let t = !n || undefined;
        e.push({
          name: i,
          value: o,
          isDisabled: t,
        });
      }
    },
  );
  return e;
}
function T() {
  let e = [];
  (0, domUtils.querySelectorAll)('#formdata-tab .form-item').forEach((t) => {
    let n = t.find('.input-cbox').checked;
    let i = t.find('.input-name').innerText;
    let o = t.find('.input-value').innerText;
    if (i) {
      let t = !n || undefined;
      e.push({
        name: i,
        value: o,
        isDisabled: t,
      });
    }
  });
  return e;
}
function M(e) {
  var t = (0, domUtils.querySelector)(p.FormEncodedTab);
  var n = '';
  if (e) {
    e.forEach((e) => {
      n += A(e.name, (0, utils.escapeHtml)(e.value), e.isDisabled);
    });
  }
  n += A();
  t.innerHTML = n;
}
function N(e) {
  var t = '';
  if (e) {
    e.forEach((e) => {
      t += R(e.name, (0, utils.escapeHtml)(e.value), e.isDisabled);
    });
  }
  t += R();
  q.innerHTML = t;
}
function P(e = 0) {
  setTimeout(() => {
    let e = jsonEditor.getSession().getAnnotations();
    if (e && e.length > 0) {
      let t = e[0].row || 1;
      x.innerText = `${p.JsonErrorMessage} ${t}`;
    } else {
      x.innerText = '';
    }
  }, e);
}
function z(e) {
  e.getSession().on(p.Change, function () {
    u.dispatchEvent(new Event(constants.CustomEvent.AceChanged));
  });
}
function D(e, t, n) {
  var i = (function (e, t) {
    let n = e.join('|');
    return (0, utils.createVariableRegex)(n, false, false, false, t).source;
  })(e, n);
  var o = (function (e, t = false) {
    return `{{${t ? '#' : ''}(?:${e.join('|')})+}}`;
  })(t, true);
  F(jsonEditor, i, o);
  F(xmlEditor, i, o);
  F(gqlVarEditor, i, o);
  F(gqlEditor, i, o);
}
function F(e, t, n) {
  try {
    var i = e.getSession();
    i.getMode().$id;
    var o = i.$mode.$highlightRules.getRules();
    let s = (0, utils.getDynamicVariableRegex)(utils.VariableTypes.Number);
    let c = (0, utils.getDynamicVariableRegex)(utils.VariableTypes.Date);
    let d = (0, utils.getDynamicVariableRegex)(utils.VariableTypes.DateIso);
    let u = utils.VariableTypes.EnvVar;
    for (var r in o) {
      if (Object.prototype.hasOwnProperty.call(o, r)) {
        var l = o[r].find((e) => e.token === u);
        if (l) {
          l.token = u;
          l.regex = `${t}|${n}|${s.source}|${c.source}|${d.source}`;
        } else {
          o[r].unshift({
            token: u,
            regex: `${t}|${n}|${s.source}|${c.source}|${d.source}`,
          });
        }
      }
    }
    i.$mode.$tokenizer = null;
    i.bgTokenizer.setTokenizer(i.getMode().getTokenizer());
    i.bgTokenizer.start(0);
  } catch (e) {}
}
function U(e) {
  jsonEditor.resize();
  xmlEditor.resize();
}
function L(e, t) {
  e.sort();
  t.sort();
  const n = Array.from(new Set(e));
  const i = Array.from(new Set(t));
  if (n.length !== i.length) {
    return false;
  }
  for (let e = 0; e < n.length; e++) {
    if (n[e] !== i[e]) {
      return false;
    }
  }
  return true;
}
exports.getBody = function () {
  var e = '';
  let t;
  var n;
  var a;
  var r = [];
  var l = (0, domUtils.querySelector)('#body-tabs li.active').getAttr(
    'data-type',
  );
  if (l === 'json') {
    e = jsonEditor.getValue();
  } else if (l == 'xml') {
    e = xmlEditor.getValue();
  } else if (l == 'binary') {
    let e = (0, domUtils.querySelector)('.binary-value').getAttr('title');
    if (e) {
      t = e;
    }
  } else if (l === 'graphql') {
    let e = gqlEditor.getValue();
    let t = gqlVarEditor.getValue();
    if (e) {
      a = t
        ? {
            query: e,
            variables: t,
          }
        : {
            query: e,
          };
    }
  } else if (l === 'text') {
    e = (0, domUtils.querySelector)('#text-body').value;
  } else if (l == 'formdata') {
    r = T();
    if (k.checked) {
      let e = [];
      (0, domUtils.querySelectorAll)('#files-tab .file-row').forEach((t) => {
        let n = t.find('.input-cbox').checked;
        let i = t.find('.input-file-name').value;
        let o = t.find('.input-file-value').getAttr('title');
        if (o) {
          let t = !n || undefined;
          e.push({
            name: i,
            value: o,
            isDisabled: t,
          });
        }
      });
      n = e;
    }
  } else if (l == 'formencoded') {
    r = I();
  }
  if (t || e || a || (r && r.length != 0) || (n && n.length != 0)) {
    (0, constants.setTabCount)(b, 1);
    return {
      type: l,
      raw: e,
      form: r,
      files: n,
      graphql: a,
      binary: t,
    };
  }
  (0, constants.setTabCount)(b, 0);
};
exports.handleMessage = function (e) {
  const t = e.data;
  switch (t.command) {
    case commands.Commands.FormatJson:
      if (C) {
        if (t.jsonBody) {
          gqlVarEditor.setValue(t.jsonBody);
          gqlVarEditor.clearSelection();
        }
        C = false;
      } else if (t.jsonBody) {
        jsonEditor.setValue(t.jsonBody);
        jsonEditor.clearSelection();
      }
      break;
    case commands.Commands.FormatXml:
      if (t.xmlBody) {
        xmlEditor.setValue(t.xmlBody);
        xmlEditor.clearSelection();
      }
      break;
    case commands.Commands.FormatGql:
      if (t.gqlBody) {
        gqlEditor.setValue(t.gqlBody);
        gqlEditor.clearSelection();
      }
      break;
    case commands.Commands.ImportRawValues:
      if (t.rawInput) {
        let e = t.rawInput;
        let n = [];
        if (e) {
          e.split('&').forEach((e) => {
            let t = e.split('=');
            let i = t.length > 1 ? t[1] : '';
            let o = t[0];
            let a = {};
            if (o.startsWith(p.DisabledPrefix)) {
              o = o.substring(1);
              a.isDisabled = true;
            }
            a.name = o;
            a.value = i;
            n.push(a);
          });
          if (lastImportType === p.FormData) {
            N(n);
          } else {
            M(n);
          }
        }
      }
      break;
    case commonUtils.ViewCommands.OpenFileDialog: {
      let e = t.path;
      if (e && fileInputTrigger) {
        var n = fileInputTrigger.closest(p.InputRow);
        let t = n.find(p.ReadonlyInput);
        let o = e;
        let a = (0, fileName.getFileName)(o);
        t.value = a;
        t.setAttr(p.Title, o);
        let l = n.parentNode;
        if (n === l.lastElementChild) {
          l.insertAdjacentHTML(p.InsertPosition, S());
        }
        u.dispatchEvent(new CustomEvent(constants.CustomEvent.RowDeleted));
      }
      break;
    }
  }
};
(0, domUtils.addEventListener)(constants.CustomEvent.EnvUpdated, function (e) {
  var t = e.detail;
  if (
    (0, domUtils.querySelector)(p.BodyTabs).getAttr(p.DataHighlight) === p.True
  ) {
    if (E.length == 0) {
      E = t.eList;
      O = t.fList;
    } else {
      if (L(E, t.eList) && L(O, t.fList)) {
        return;
      }
      E = t.eList;
      O = t.fList;
    }
    if (t.loadEvent) {
      setTimeout(() => {
        D(t.eList, t.sList, t.fList);
      }, 100);
    } else {
      D(t.eList, t.sList, t.fList);
    }
  }
});
(0, domUtils.addEventListener)(
  domUtils.EventName.Change,
  function (e) {
    if (e.target.checked) {
      _.show();
    } else {
      _.hide();
    }
  },
  k,
);
(0, domUtils.addEventListener)(domUtils.EventName.KeyDown, function (e) {
  let t = e.target;
  if (
    e.altKey &&
    e.shiftKey &&
    e.code == p.KeyF &&
    (0, domUtils.matchesSelector)(t, '.ace_text-input')
  ) {
    e.preventDefault();
    e.stopPropagation();
    let n = t.parentElement?.id;
    if (n == p.JsonBody) {
      g.click();
      return;
    }
    if (n == p.XmlBody) {
      $.click();
      return;
    }
    if (n == p.GraphqlQuery) {
      w.click();
    }
    if (n == p.GraphqlVariables) {
      y.click();
    }
  }
});
(0, domUtils.addEventListener)(constants.CustomEvent.PanelResized, U);
(0, domUtils.addEventListener)(domUtils.EventName.Resize, U);
(0, domUtils.addEventListener)(domUtils.EventName.Input, function (e) {
  let t = e.target;
  if (
    (0, domUtils.matchesSelector)(t, '.form-name') ||
    (0, domUtils.matchesSelector)(t, '.form-value')
  ) {
    let e = t.closest('.form-item');
    let n = e.parentNode;
    if (e === n.lastElementChild) {
      n.insertAdjacentHTML(p.InsertPosition, R());
    }
  }
  if (
    (0, domUtils.matchesSelector)(t, '.form-e-name') ||
    (0, domUtils.matchesSelector)(t, '.form-e-value')
  ) {
    let e = t.closest('.form-e-item');
    let n = e.parentNode;
    if (e === n.lastElementChild) {
      n.insertAdjacentHTML(p.InsertPosition, A());
    }
  }
  if (
    (0, domUtils.matchesSelector)(t, '.input-file') ||
    (0, domUtils.matchesSelector)(t, '.input-file-name')
  ) {
    let e = t.closest('.file-row');
    let n = e.parentNode;
    if (e === n.lastElementChild) {
      n.insertAdjacentHTML(p.InsertPosition, S());
    }
  }
});
(0, domUtils.addEventListener)(domUtils.EventName.Click, function (e) {
  let t = e.target;
  if ((0, domUtils.matchesSelector)(t, '.icon-del-form')) {
    t.closest('.form-item').remove();
    u.dispatchEvent(new CustomEvent(constants.CustomEvent.RowDeleted));
  }
  if ((0, domUtils.matchesSelector)(t, '.icon-del-form-e')) {
    t.closest('.form-e-item').remove();
    u.dispatchEvent(new CustomEvent(constants.CustomEvent.RowDeleted));
  }
  if ((0, domUtils.matchesSelector)(t, '.icon-del-file')) {
    t.closest('.file-row').remove();
    u.dispatchEvent(new CustomEvent(constants.CustomEvent.RowDeleted));
  }
  if (
    (0, domUtils.matchesSelector)(t, p.InputFile) ||
    (0, domUtils.matchesSelector)(t, p.BinaryFile)
  ) {
    e.preventDefault();
    fileInputTrigger = t;
    (0, domUtils.postMessage)({
      command: commonUtils.ViewCommands.OpenFileDialog,
    });
  }
  if ((0, domUtils.matchesSelector)(t, p.FormatJsonButton)) {
    (function () {
      try {
        x.innerText = '';
        let e = jsonEditor.getValue();
        if (!e) {
          return;
        }
        let t = {
          command: commands.Commands.FormatJson,
          jsonBody: e,
        };
        (0, domUtils.postMessage)(t);
      } catch (e) {
        P();
      }
    })();
  }
  if ((0, domUtils.matchesSelector)(t, p.FormatXmlButton)) {
    let e = xmlEditor.getValue();
    if (e) {
      (0, domUtils.postMessage)({
        command: commands.Commands.FormatXml,
        xmlBody: e,
      });
    }
  }
  if ((0, domUtils.matchesSelector)(t, p.FormatGqlButton)) {
    let e = gqlEditor.getValue();
    if (e) {
      let t = {
        command: commands.Commands.FormatGql,
        gqlBody: e,
      };
      (0, domUtils.postMessage)(t);
    }
  }
  if ((0, domUtils.matchesSelector)(t, p.FormatGqlVariablesButton)) {
    try {
      C = true;
      let e = {
        command: commands.Commands.FormatJson,
        jsonBody: gqlVarEditor.getValue(),
      };
      (0, domUtils.postMessage)(e);
    } catch (e) {}
  }
  if ((0, domUtils.matchesSelector)(t, p.RawFormEncodedButton)) {
    let e = I()
      .map((e) => `${e.isDisabled ? p.DisabledPrefix : ''}${e.name}=${e.value}`)
      .join('&');
    (0, domUtils.postMessage)({
      command: commands.Commands.ImportRawValues,
      rawInput: e,
    });
    lastImportType = p.FormEncoded;
  }
  if ((0, domUtils.matchesSelector)(t, p.RawFormButton)) {
    let e = T()
      .map((e) => `${e.isDisabled ? p.DisabledPrefix : ''}${e.name}=${e.value}`)
      .join('&');
    (0, domUtils.postMessage)({
      command: commands.Commands.ImportRawValues,
      rawInput: e,
    });
    lastImportType = p.FormData;
  }
});
(function () {
  jsonEditor = ace.edit('json-body');
  (0, constants.applyEditorConfig)(jsonEditor, true);
  jsonEditor.getSession().setMode('ace/mode/json');
  jsonEditor.getSession().setUseWorker(true);
  let e = (0, domUtils.querySelector)(p.JsonBodyScript);
  jsonEditor.setValue(e.innerHTML);
  jsonEditor.clearSelection();
  e.remove();
  jsonEditor.getSession().on('change', () => {
    P(300);
  });
  P(1000);
  xmlEditor = ace.edit('xml-body');
  (0, constants.applyEditorConfig)(xmlEditor);
  xmlEditor.getSession().setMode('ace/mode/xml');
  let t = (0, domUtils.querySelector)(p.XmlBodyScript);
  xmlEditor.setValue(t.innerHTML);
  xmlEditor.clearSelection();
  t.remove();
  gqlEditor = ace.edit('graphql-query');
  (0, constants.applyEditorConfig)(gqlEditor);
  gqlEditor.getSession().setMode('ace/mode/graphqlschema');
  gqlVarEditor = ace.edit('graphql-variables');
  (0, constants.applyEditorConfig)(gqlVarEditor, true);
  gqlVarEditor.getSession().setMode('ace/mode/json');
  let n = (0, domUtils.querySelector)(p.GraphQueryScript);
  gqlEditor.setValue(n.innerHTML);
  gqlEditor.clearSelection();
  n.remove();
  let a = (0, domUtils.querySelector)(p.GraphVarScript);
  gqlVarEditor.getSession().setUseWorker(true);
  gqlVarEditor.setValue(a.innerHTML);
  gqlVarEditor.clearSelection();
  a.remove();
  z(jsonEditor);
  z(xmlEditor);
  z(gqlEditor);
  z(gqlVarEditor);
})();
(function () {
  var e = (0, domUtils.querySelector)('#body-tabs');
  var t = e.getAttr('data-type');
  var n = e.find(`li[data-type=${t}]`);
  if (n) {
    n.click();
    if (t && t !== 'none') {
      (0, constants.setTabCount)(b, 1);
    }
  }
  (function () {
    var e = (0, domUtils.querySelector)(p.FormDataScript);
    let t = (0, domUtils.querySelector)(p.FormFilesScript);
    var n = '';
    try {
      let i = (0, domUtils.parseJson)(e.innerHTML);
      let r = (0, domUtils.parseJson)(t.innerHTML);
      e.remove();
      t.remove();
      N(i);
      if (r && r.length > 0) {
        k.checked = true;
        _.show();
        r.forEach((e) => {
          n += S(e.name, (0, utils.escapeHtml)(e.value), e.isDisabled);
        });
      }
    } catch (e) {}
    n += S();
    j.innerHTML = n;
  })();
  (function () {
    let e = (0, domUtils.querySelector)(p.FormEncodedScript);
    var t = e.innerHTML;
    e.remove();
    try {
      M((0, domUtils.parseJson)(t));
    } catch (e) {}
  })();
})();
},
/* 10: main/file-name.js */
function (module, exports, require) {
exports.getFileName = function (e) {
  if (e) {
    return (e.includes('/') ? e.split('/').pop() : e.split('\\').pop()) ?? '';
  } else {
    return '';
  }
};
},
/* 11: main/commands.js */
function (module, exports, require) {
exports.Commands = {
  ContentChanged: 'content-changed',
  UpdateEnvVarList: 'update-env-var-list',
  PreReqDropdown: 'pre-req-downdown',
  Codegen: 'codegen',
  GenerateTypes: 'gen-types',
  InitCodegen: 'init-codegen',
  InitCustomFunctions: 'init-cus-funs',
  Response: 'response',
  RequestSaved: 'req-saved',
  Save: 'save',
  SendRequest: 'send-request',
  CancelRequest: 'cancel-request',
  ClearCookie: 'clear-cookie',
  ManageCookie: 'manage-cookie',
  ImportCurl: 'import-curl',
  TrackFullscreen: 'track-fullscreen',
  TrackLinkClick: 'track-link-clk',
  DownloadFile: 'download-file',
  MarkdownToHtml: 'md-html',
  OpenInCode: 'open-in-code',
  XmlToJson: 'xml-to-json',
  FormatJson: 'format-json',
  FormatGql: 'format-gql',
  FormatXml: 'format-xml',
  ImportRawValues: 'import-raw-values',
  UpdateBody: 'update-body',
  SaveHtmlView: 'save-html-view',
  EscapeKey: 'escape-key',
  OpenSetMarkdown: 'open-set-md',
  EnableGit: 'enable-git',
  AuthImplicit: 'auth-implicit',
  AuthPassword: 'auth-password',
  AuthCode: 'auth-code',
  AuthCodePkce: 'auth-code-pkce',
  AuthCredentials: 'auth-credentials',
  Oauth2Complete: 'oauth2-complete',
  OauthTokenRefresh: 'oauth-tk-refresh',
  OauthCustomToken: 'oauth-custom-token',
};
},
/* 12: main/auth.js */
function (module, exports, require) {
const constants = require(4);
const domUtils = require(3);
const utils = require(8);
const commands = require(11);
let l = {
  AuthTabs: '#auth-tabs',
  ShowPassword: 'show-pd',
  FormRow: '.form-row',
  DisplayNone: 'none',
  Basic: 'basic',
  Inherit: 'inherit',
  Bearer: 'bearer',
  Aws: 'aws',
  Oauth2: 'oauth2',
  Ntlm: 'ntlm',
  NoAuth: 'none',
  DataColId: 'data-colid',
  DataAuthId: 'data-auth-id',
  DataType: 'data-type',
  DataDefault: 'data-default',
  OauthButton: '#button-oauth',
  OauthTokenUrl: '#input-oauth-token-url',
  OauthClientId: '#input-oauth-client-id',
  OauthClientSecret: '#input-oauth-client-secret',
  OauthAuthentication: '#input-oauth-authentication',
  OauthAccessToken: '#input-oauth-access-token',
  IconLock: '.icon-lock',
  InputPassword: '.input-password',
  Div: 'div',
  Input: 'input',
  NoAuthSelected: 'No Authentication Selected',
  InheritAuthMessage: 'Inherit Authentication values from Parent',
  NtlmUsername: '#input-ntlm-username',
  NtlmPassword: '#input-ntlm-password',
  NtlmWorkstation: '#input-ntlm-workstation',
  NtlmDomain: '#input-ntlm-domain',
  AwsAccessKey: '#input-aws-accesskey',
  AwsSecretKey: '#input-aws-secret',
  AwsRegion: '#input-aws-region',
  AwsService: '#input-aws-service',
  AwsSessionToken: '#input-aws-session',
};
var s = (0, domUtils.querySelector)(l.OauthAccessToken);
var grantTypeInput = (0, domUtils.querySelector)('#input-oauth-grant-type');
var authUrlInput = (0, domUtils.querySelector)('#input-oauth-auth-url');
var callbackUrlInput = (0, domUtils.querySelector)('#input-oauth-callback-url');
var p = (0, domUtils.querySelector)('#input-oauth-scope');
var f = (0, domUtils.querySelector)('#input-oauth-state');
var v = (0, domUtils.querySelector)('#input-oauth-prefix');
var m = (0, domUtils.querySelector)('#input-oauth-audience');
var h = (0, domUtils.querySelector)('#input-oauth-resource');
var b = (0, domUtils.querySelector)('#input-oauth-origin');
var g = (0, domUtils.querySelector)('#input-oauth-token-name');
let $ = (0, domUtils.querySelector)(l.OauthClientId);
let w = (0, domUtils.querySelector)(l.OauthClientSecret);
let y = (0, domUtils.querySelector)(l.OauthTokenUrl);
let x = (0, domUtils.querySelector)(l.OauthAuthentication);
var k = (0, domUtils.querySelector)('#input-oauth-verifier');
var q = (0, domUtils.querySelector)('#input-oauth-challenge-method');
var j = (0, domUtils.querySelector)('._tab-auth');
var _ = (0, domUtils.querySelector)('#input-oauth-username');
var C = (0, domUtils.querySelector)('#input-oauth-password');
var E = (0, domUtils.querySelector)('#input-bearer-token');
var O = (0, domUtils.querySelector)('#input-bearer-prefix');
var R = (0, domUtils.querySelector)('#inherit-msg');
var A = (0, domUtils.querySelector)('#cbox-inherit');
var S = (0, domUtils.querySelector)('#input-basic-username');
var I = (0, domUtils.querySelector)('#input-basic-password');
let T = (0, domUtils.querySelector)(l.AuthTabs);
var M = (0, domUtils.querySelector)(l.NtlmUsername);
var N = (0, domUtils.querySelector)(l.NtlmPassword);
var P = (0, domUtils.querySelector)(l.NtlmWorkstation);
var z = (0, domUtils.querySelector)(l.NtlmDomain);
let D = (0, domUtils.querySelector)(l.AwsAccessKey);
let F = (0, domUtils.querySelector)(l.AwsSecretKey);
let U = (0, domUtils.querySelector)(l.AwsRegion);
let L = (0, domUtils.querySelector)(l.AwsService);
let V = (0, domUtils.querySelector)(l.AwsSessionToken);
function getOauth2Auth() {
  let e;
  let t = s.value || undefined;
  let n = grantTypeInput.value;
  let i = authUrlInput.innerText || undefined;
  let o = y.innerText;
  let r = callbackUrlInput.innerText || undefined;
  let l;
  let j;
  let E;
  let O;
  let R = $.innerText;
  let A = w.innerText;
  let S = p.innerText || undefined;
  let I = f.innerText || undefined;
  let T = x.value;
  let M = _.innerText || undefined;
  let N = C.innerText || undefined;
  if (v.innerText && v.innerText !== utils.BEARER_PREFIX) {
    l = v.innerText;
  }
  if (g.textContent && g.textContent !== utils.DEFAULT_TOKEN_NAME) {
    j = g.textContent;
  }
  if (n === utils.grantTypeEnum.AuthorizationCodeWithPkce) {
    E = k.innerText || undefined;
    O = q.value;
  }
  e = {
    grantType: n,
    callbackUrl: r,
    authUrl: i,
    tokenUrl: o,
    clientId: R,
    clientSecret: A,
    clientAuth: T,
    scope: S,
    state: I,
    username: M,
    password: N,
    tokenPrefix: l,
    audience: m.textContent || undefined,
    resource: h.textContent || undefined,
    origin: b.textContent || undefined,
    tokenName: j,
    codeVerifier: E,
    challengeMethod: O,
  };
  if (!i && !o && !t) {
    e = undefined;
  }
  return e;
}
function setFormRowDisplay(e, t = '') {
  e.closest(l.FormRow).style.display = t;
}
function updateGrantTypeVisibility() {
  var e = grantTypeInput.value;
  if (e === utils.grantTypeEnum.ClientCredentials) {
    setFormRowDisplay(authUrlInput, l.DisplayNone);
    setFormRowDisplay(f, l.DisplayNone);
    setFormRowDisplay(callbackUrlInput, l.DisplayNone);
    setFormRowDisplay(b, l.DisplayNone);
    setFormRowDisplay(_, l.DisplayNone);
    setFormRowDisplay(C, l.DisplayNone);
    setFormRowDisplay(k, l.DisplayNone);
    setFormRowDisplay(q, l.DisplayNone);
    setFormRowDisplay(h);
    setFormRowDisplay(w);
  } else if (e === utils.grantTypeEnum.Password) {
    setFormRowDisplay(authUrlInput, l.DisplayNone);
    setFormRowDisplay(f, l.DisplayNone);
    setFormRowDisplay(callbackUrlInput, l.DisplayNone);
    setFormRowDisplay(h, l.DisplayNone);
    setFormRowDisplay(b, l.DisplayNone);
    setFormRowDisplay(k, l.DisplayNone);
    setFormRowDisplay(q, l.DisplayNone);
    setFormRowDisplay(_);
    setFormRowDisplay(C);
    setFormRowDisplay(w);
  } else if (e === utils.grantTypeEnum.Implicit) {
    setFormRowDisplay(w, l.DisplayNone);
    setFormRowDisplay(y, l.DisplayNone);
    setFormRowDisplay(h, l.DisplayNone);
    setFormRowDisplay(b, l.DisplayNone);
    setFormRowDisplay(k, l.DisplayNone);
    setFormRowDisplay(q, l.DisplayNone);
    setFormRowDisplay(x, l.DisplayNone);
    setFormRowDisplay(authUrlInput);
    setFormRowDisplay(callbackUrlInput);
    setFormRowDisplay(f);
    setFormRowDisplay(p);
    setFormRowDisplay(m);
  } else {
    setFormRowDisplay(_, l.DisplayNone);
    setFormRowDisplay(C, l.DisplayNone);
    setFormRowDisplay(authUrlInput);
    setFormRowDisplay(y);
    setFormRowDisplay(callbackUrlInput);
    setFormRowDisplay($);
    setFormRowDisplay(w);
    setFormRowDisplay(f);
    setFormRowDisplay(h);
    setFormRowDisplay(b);
    setFormRowDisplay(x);
    if (e === utils.grantTypeEnum.AuthorizationCodeWithPkce) {
      setFormRowDisplay(k);
      setFormRowDisplay(q);
    } else {
      setFormRowDisplay(k, l.DisplayNone);
      setFormRowDisplay(q, l.DisplayNone);
    }
  }
}
function updateInheritMessage() {
  if (A) {
    if (A.checked) {
      R.innerText = l.NoAuthSelected;
    } else {
      R.innerText = l.InheritAuthMessage;
    }
  }
}
var H;
var X;
exports.getAuth = function () {
  var e;
  var t;
  var n;
  var r;
  var s;
  let c;
  var d = (0, domUtils.querySelector)(`${l.AuthTabs} li.active`).getAttr(
    l.DataType,
  );
  let u = T.getAttr(l.DataDefault);
  var p;
  if (A && A.checked) {
    p = A.checked;
  }
  if (d === l.Basic) {
    let t = S.innerText;
    let n = I.value;
    if (t) {
      e = {
        username: t,
        password: n,
      };
    }
  } else if (d === l.Bearer) {
    let e = E.innerText;
    if (e) {
      t = e;
      if (O.value && O.value !== utils.BEARER_PREFIX) {
        c = O.value;
      }
    }
  } else if (d === l.Oauth2) {
    n = getOauth2Auth();
  } else if (d === l.Aws) {
    s = (function () {
      let e = D.innerText;
      let t = F.innerText;
      let n = U.innerText;
      let i = L.innerText;
      let o = V.innerText;
      if (e && t) {
        return {
          accessKeyId: e,
          secretKey: t,
          region: n,
          service: i,
          sessionToken: o,
        };
      }
    })();
  } else if (d === l.Ntlm) {
    let e = M.innerText;
    let t = N.value;
    let n = P.innerText;
    let i = z.innerText;
    if (e) {
      r = {
        username: e,
        password: t,
        workstation: n,
        domain: i,
      };
    }
  }
  if (e || t || n || r || s || p) {
    if (p || u != d) {
      if (d !== l.NoAuth && d !== l.Inherit) {
        (0, constants.setTabCount)(j, 1);
      }
      return {
        type: d,
        basic: e,
        bearer: t,
        bearerPrefix: c,
        oauth2: n,
        ntlm: r,
        aws: s,
      };
    }
  } else {
    (0, constants.setTabCount)(j, 0);
  }
};
exports.handleMessage = function (e) {
  const t = e.data;
  switch (t.command) {
    case commands.Commands.Oauth2Complete:
      s.value = t.result || '';
      break;
    case commands.Commands.OauthTokenRefresh: {
      let e = T.getAttr(l.DataAuthId);
      if (t.authId == e) {
        s.value = t.result || '';
      }
    }
  }
};
(0, domUtils.addEventListener)(domUtils.EventName.Click, function (e) {
  let t = e.target;
  if ((0, domUtils.matchesSelector)(t, l.IconLock)) {
    let e = t.closest(l.FormRow);
    e?.toggleClass(l.ShowPassword);
  }
  if ((0, domUtils.matchesSelector)(t, l.OauthButton)) {
    (function (e) {
      e.preventDefault();
      var t = getOauth2Auth();
      let n = {
        command: '',
        auth: {
          oauth2: t,
        },
        colId: T.getAttr(l.DataColId),
        authId: T.getAttr(l.DataAuthId),
      };
      if (t?.grantType === utils.grantTypeEnum.AuthorizationCode) {
        n.command = commands.Commands.AuthCode;
        (0, domUtils.postMessage)(n);
      } else if (
        t?.grantType === utils.grantTypeEnum.AuthorizationCodeWithPkce
      ) {
        n.command = commands.Commands.AuthCodePkce;
        (0, domUtils.postMessage)(n);
      } else if (t?.grantType === utils.grantTypeEnum.ClientCredentials) {
        n.command = commands.Commands.AuthCredentials;
        (0, domUtils.postMessage)(n);
      } else if (t?.grantType === utils.grantTypeEnum.Password) {
        n.command = commands.Commands.AuthPassword;
        (0, domUtils.postMessage)(n);
      } else if (t?.grantType === utils.grantTypeEnum.Implicit) {
        n.command = commands.Commands.AuthImplicit;
        (0, domUtils.postMessage)(n);
      }
    })(e);
  }
});
(0, domUtils.addEventListener)(domUtils.EventName.KeyUp, function (e) {
  let t = e.target;
  if ((0, domUtils.matchesSelector)(t, l.InputPassword)) {
    let e = t.closest(l.FormRow);
    if (t.tagName === l.Div.toUpperCase()) {
      let n = e?.find(`${l.Input}${l.InputPassword}`);
      if (n) {
        n.value = t.innerText;
      }
    } else if (t.tagName === l.Input.toUpperCase()) {
      let n = e?.find(`${l.Div}${l.InputPassword}`);
      if (n) {
        n.innerHTML = t.value;
      }
    }
  }
});
(0, domUtils.addEventListener)(domUtils.EventName.Input, function (e) {
  let t = e.target;
  if ((0, domUtils.matchesSelector)(t, l.OauthAccessToken)) {
    let e = T.getAttr(l.DataAuthId);
    let n = {
      command: commands.Commands.OauthCustomToken,
      customToken: t.value,
      authId: e,
    };
    (0, domUtils.postMessage)(n);
  }
});
if (grantTypeInput) {
  (0, domUtils.addEventListener)(
    domUtils.EventName.Change,
    updateGrantTypeVisibility,
    grantTypeInput,
  );
}
if (A) {
  (0, domUtils.addEventListener)(
    domUtils.EventName.Change,
    updateInheritMessage,
    A,
  );
}
(0, domUtils.addEventListener)(domUtils.EventName.DomContentLoaded, () => {
  if (A) {
    updateInheritMessage();
  }
});
H = T.getAttr(l.DataType);
if ((X = T.find(`li[${l.DataType}=${H}]`))) {
  X.click();
  if (H !== l.NoAuth && H !== l.Inherit) {
    (0, constants.setTabCount)(j, 1);
  }
}
if (grantTypeInput) {
  updateGrantTypeVisibility();
}
},
/* 13: main/docs.js */
function (module, exports, require) {
const constants = require(4);
const domUtils = require(3);
const commands = require(11);
exports.Docs = {
  DocsPreview: '#docs-preview',
  EditDocsButton: '#btn-edit-docs',
  DoneDocsButton: '#btn-done-docs',
  DocsTextarea: '#textarea-docs',
  ResDocsTab: '._tab-res-docs',
  NoDocsMessage: 'No documentation available',
  New: 'New',
};
var r = (0, domUtils.querySelector)(exports.Docs.EditDocsButton);
var l = (0, domUtils.querySelector)(exports.Docs.DoneDocsButton);
var s = (0, domUtils.querySelector)(exports.Docs.ResDocsTab);
var c = (0, domUtils.querySelector)(exports.Docs.DocsPreview);
var d = (0, domUtils.querySelector)(exports.Docs.DocsTextarea);
exports.getDocs = function () {
  if (d.value) {
    (0, constants.setTabCount)(s, 1);
  } else {
    (0, constants.setTabCount)(s, 0);
  }
  return d.value || undefined;
};
exports.handleMessage = function (e) {
  const t = e.data;
  if (t.command === commands.Commands.MarkdownToHtml) {
    c.innerHTML = t.htmlText;
    d.hide();
    c.show();
  }
};
(0, domUtils.addEventListener)(domUtils.EventName.Click, function (e) {
  let n = e.target;
  if ((0, domUtils.matchesSelector)(n, exports.Docs.EditDocsButton)) {
    d.show();
    c.hide();
    r.hide();
    l.show();
  }
  if ((0, domUtils.matchesSelector)(n, exports.Docs.DoneDocsButton)) {
    if (d.value) {
      (0, domUtils.postMessage)({
        command: commands.Commands.MarkdownToHtml,
        docs: d.value,
      });
    } else {
      c.innerHTML = '';
      c.innerHTML = exports.Docs.NoDocsMessage;
      d.hide();
      c.show();
    }
    r.show();
    l.hide();
  }
});
if (d.value) {
  (0, domUtils.postMessage)({
    command: commands.Commands.MarkdownToHtml,
    docs: d.value,
  });
  (0, constants.setTabCount)(s, 1);
} else {
  c.innerHTML = exports.Docs.NoDocsMessage;
  (0, constants.setTabCount)(s, 0);
}
},
/* 14: main/headers.js */
function (module, exports, require) {
const autocomplete = require(5);
const constants = require(4);
const domUtils = require(3);
const utils = require(8);
const commands = require(11);
const commonUtils = require(2);
let c = {
  HeaderName: '.hd-name',
  HeaderValue: '.hd-value',
  HeaderCheckbox: '.hd-checkbox',
  HeadersScript: '#_headers-script',
  None: 'none',
  HeaderItem: '.header-item',
  DeleteIcon: '.icon-del-hd',
  InsertPosition: 'beforeend',
  HeaderTabContent: '#header-tab-content',
  RawHeadersCheckbox: '#cbox-raw-hd',
  HeadersTab: '._tab-headers',
  RawHeadersInput: '#input-raw-headers',
  RequestMessageClick: '._req-msg-clk',
  DataMessage: 'data-msg',
  DisabledPrefix: '~',
};
var d = (0, domUtils.querySelector)(c.HeaderTabContent);
var u = (0, domUtils.querySelector)(c.RawHeadersCheckbox);
var p = (0, domUtils.querySelector)(c.HeadersTab);
var f = (0, domUtils.querySelector)(c.RawHeadersInput);
function v(e = '', t = '', n = false) {
  return `<div class="input-row header-item drag-row" draggable="true">
                                <input tabindex="-1" type="checkbox" ${n ? '' : 'checked="true"'} class="input-cbox hd-checkbox disable-drop">
                                <div class="autocomplete fixed">
                                    <div contenteditable="plaintext-only" class="input-editable form-input input-name hd-name disable-drop disable-drag" placeholder="header" title="header name" type="text">${e}</div>
                                </div>
                                <div class="autocomplete fixed">
                                    <div contenteditable="plaintext-only" class="input-editable form-input input-value hd-value disable-drop" placeholder="value" title="value" type="text">${(0, commonUtils.escapeAmpersand)(t)}</div>
                                </div>
                                <div title="delete" class="icon-del icon-del-hd disable-drop" ></div>
                            </div>`;
}
function m() {
  let e = [];
  (0, domUtils.querySelectorAll)(
    `${c.HeaderTabContent} ${c.HeaderItem}`,
  ).forEach((t) => {
    let n = t.find(c.HeaderCheckbox).checked;
    let i = t.find(c.HeaderName).innerText;
    let o = t.find(c.HeaderValue).innerText;
    if (i) {
      let t = !n || undefined;
      e.push({
        name: i,
        value: o,
        isDisabled: t,
      });
    }
  });
  return e;
}
function h(e) {
  let t = '';
  if (e && e.length > 0) {
    e.forEach((e) => {
      t += v(e.name, (0, utils.escapeHtml)(e.value), e.isDisabled);
    });
  }
  t += v();
  d.innerHTML = t;
  g();
}
function b() {
  var e = f.value;
  if (!e) {
    return;
  }
  let t = [];
  e.split('\n').forEach((e) => {
    if (e) {
      let n = e.indexOf(':');
      let i = n > -1 ? e.substring(0, n) : e;
      let o = n > -1 ? e.substring(n + 1) : '';
      let a = {};
      if (i.startsWith(c.DisabledPrefix)) {
        i = i.substring(1);
        a.isDisabled = true;
      }
      a.name = i.trim();
      a.value = o.trim();
      t.push(a);
    }
  });
  h(t);
}
function g() {
  let e = 0;
  (0, domUtils.querySelectorAll)(
    `${c.HeaderTabContent} ${c.HeaderItem}`,
  ).forEach((t) => {
    let n = t.find(c.HeaderCheckbox).checked;
    if (t.find(c.HeaderName).innerText && n) {
      e++;
    }
  });
  (0, constants.setTabCount)(p, e);
}
exports.getHeaders = function () {
  if (u?.checked) {
    b();
  }
  let e = m();
  g();
  return e;
};
if (u) {
  (0, domUtils.addEventListener)(
    domUtils.EventName.Change,
    function (e) {
      if (e.target.checked) {
        f.show();
        d.hide();
        (function () {
          var e = m();
          let t = '';
          e.forEach((e) => {
            let n = e.isDisabled ? c.DisabledPrefix : '';
            t += `${n}${e.name}: ${e.value}
`;
          });
          f.value = t;
        })();
      } else {
        f.hide();
        d.show();
        b();
      }
    },
    u,
  );
}
(0, domUtils.addEventListener)(domUtils.EventName.Input, function (e) {
  let t = e.target;
  if (t.matchesSelector(c.HeaderName) || t.matchesSelector(c.HeaderValue)) {
    var n = t.closest(c.HeaderItem);
    var i = n?.parentNode;
    if (n === i.lastElementChild) {
      i.insertAdjacentHTML(c.InsertPosition, v());
    }
    g();
  }
});
(0, domUtils.addEventListener)(domUtils.EventName.Click, function (e) {
  let t = e.target;
  if ((0, domUtils.matchesSelector)(t, c.DeleteIcon)) {
    var n = t.closest(c.HeaderItem);
    n?.remove();
    g();
    document.dispatchEvent(new CustomEvent(constants.CustomEvent.RowDeleted));
  }
  if ((0, domUtils.matchesSelector)(t, c.HeaderCheckbox)) {
    g();
  }
  if ((0, domUtils.matchesSelector)(t, c.RequestMessageClick)) {
    let e = t.getAttr(c.DataMessage);
    (0, domUtils.postMessage)({
      command: commands.Commands.TrackLinkClick,
      linkMsg: e,
    });
  }
});
(0, autocomplete.setupAutocomplete)(c.HeaderName, constants.headerNameList);
(0, autocomplete.setupAutocomplete)(c.HeaderValue, constants.contentTypeList);
(function () {
  let e = (0, domUtils.querySelector)(c.HeadersScript);
  var t = e.innerHTML;
  t = t || domUtils.EmptyJson.Array;
  let n = (0, domUtils.parseJson)(t);
  e.remove();
  h(n);
})();
},
/* 15: main/tests.js */
function (module, exports, require) {
const autocomplete = require(5);
const constants = require(4);
const domUtils = require(3);
const commonUtils = require(2);
const utils = require(8);
const preRequest = require(16);
let c = {
  TestValue: '.test-value',
  TestType: '.test-type',
  TestRow: '.test-row',
  TestAction: '.test-action',
  TestHeader: '.test-header',
  JsonQuery: 'json-query',
  TestJsonQuery: '.test-json-query',
  DeleteIcon: '.icon-del-test',
  Escape: 'Escape',
  WrapperSuffix: '-wrapper',
  SetToOption: '.setto',
  SetTo: 'setto',
  False: 'false',
  True: 'true',
  None: 'none',
  Block: 'block',
  Hidden: 'hidden',
  DataDraggable: 'data-draggable',
  Draggable: 'draggable',
  InsertPosition: 'beforeend',
  EnvInput: 'env-input',
  EnvValue: 'env-value',
  EnvScope: '_env-scope',
  JsonPrefix: 'json.',
  VariablePlaceholder: '{{variable}}',
  CustomHeader: 'custom-header',
  SetEnvVar: 'set-env-var',
  TestTabContent: '#test-tab-content',
  TestsDataScript: '#_tests-data-script',
  PostRequestData: '#post-request-data',
  FilterSelect: '#select-post-filter',
  TestTab: '._tab-test',
  PostScriptTab: '._tab-post-script',
  DisplayNone: 'display:none',
};
var d;
var u;
var p = (0, domUtils.querySelector)(c.TestTabContent);
var f = (0, domUtils.querySelector)(c.TestTab);
var v = (0, domUtils.querySelector)(c.PostScriptTab);
var m = (0, domUtils.querySelector)(c.FilterSelect);
function h(e = '', t = '', n = '', i = '', o = false) {
  let a =
    e == c.CustomHeader || e == c.JsonQuery || e == c.SetEnvVar
      ? c.DisplayNone
      : '';
  let l = e == c.CustomHeader ? '' : c.DisplayNone;
  let s = e == c.JsonQuery || e == c.SetEnvVar ? '' : c.DisplayNone;
  let d = e == c.SetEnvVar ? c.EnvInput : '';
  let u = e == c.SetEnvVar ? `${c.EnvValue} ${c.EnvScope}` : '';
  let p = e == c.CustomHeader ? (0, commonUtils.escapeQuotes)(t) : '';
  let f =
    e == c.JsonQuery || e == c.SetEnvVar
      ? (0, commonUtils.escapeQuotes)(t)
      : c.JsonPrefix;
  let v = e == c.SetEnvVar ? '' : c.Hidden;
  return `<div class="input-row test-row drag-row" draggable="${o}">
                                    <select style="${a}" required class="form-input test-type disable-drop" name="test-type">
                                        <option value="">select</option>
                                        <option ${e === 'res-code' ? 'selected' : ''} value="res-code">ResponseCode</option>
                                        <option ${e === 'res-body' ? 'selected' : ''} value="res-body">ResponseBody</option>
                                        <option ${e === 'res-time' ? 'selected' : ''} value="res-time">ResponseTime</option>
                                        <option ${e === 'Content-Type' ? 'selected' : ''} value="Content-Type">Content-Type</option>
                                        <option ${e === 'Content-Length' ? 'selected' : ''} value="Content-Length">Content-Length</option>
                                        <option ${e === 'Content-Encoding' ? 'selected' : ''} value="Content-Encoding">Content-Encoding</option>
                                        <option ${e === c.CustomHeader ? 'selected' : ''} value="custom-header">Header</option>
                                        <option ${e === c.JsonQuery ? 'selected' : ''} value="json-query">Json Query</option>
                                        <option ${e === c.SetEnvVar ? 'selected' : ''} value="set-env-var">Set Env Variable</option>
                                    </select>
                                    <div class="autocomplete test-header-wrapper" style="${l}">
                                        <input type="text" class="form-input test-header disable-drop" placeholder="header name" value="${p}" />
                                    </div>
                                    <div class="autocomplete test-json-query-wrapper" style="${s}">
                                        <input type="text" class="form-input test-json-query disable-drop disable-drag ${d}" placeholder="json query" value="${f}" />
                                    </div>
                                    <select required class="form-input test-action disable-drop" name="test-action">
                                        <option value="">action</option>
                                        <option ${n === 'equal' ? 'selected' : ''} value="equal">equal</option>
                                        <option ${n === 'notequal' ? 'selected' : ''} value="notequal">notEqual</option>
                                        <option ${n === 'contains' ? 'selected' : ''} value="contains">contains</option>
                                        <option ${n === 'notcontains' ? 'selected' : ''} value="notcontains">notContains</option>
                                        <option ${n === 'count' ? 'selected' : ''} value="count">count</option>
                                        <option ${n === 'istype' ? 'selected' : ''} value="istype">isType</option>
                                        <option ${n === 'isjson' ? 'selected' : ''} value="isjson">isJSON</option>
                                        <option ${n === 'regex' ? 'selected' : ''} value="regex">regex</option>
                                        <option ${n === 'schema' ? 'selected' : ''} value="schema">schema</option>
                                        <option class="setto" ${v} ${n === 'setto' ? 'selected' : ''} value="setto">setTo</option>
                                        <option ${n === '<' ? 'selected' : ''} value="<"><</option>
                                        <option ${n === '<=' ? 'selected' : ''} value="<="><=</option>
                                        <option ${n === '>' ? 'selected' : ''} value=">">></option>
                                        <option ${n === '>=' ? 'selected' : ''} value=">=">>=</option>                                       
                                    </select>
                                    <div class="autocomplete fixed test-value-wrapper">
                                        <div contenteditable="plaintext-only" class="input-editable form-input disable-drop test-value ${u}" placeholder="value" title="value" type="text">${i}</div>
                                    </div>
                                    <div title="delete" class="icon-del icon-del-test disable-drop"></div>
                                </div>`;
}
function b() {
  let e = 0;
  document.querySelectorAll(`${c.TestTabContent} ${c.TestRow}`).forEach((t) => {
    if (t.find(c.TestType).value) {
      e++;
    }
  });
  let t = m.value ? 1 : 0;
  let n = d.getValue() ?? '';
  if (e == 0) {
    e = t;
    e = e > 0 ? e : n ? 1 : 0;
  }
  (0, constants.setTabCount)(f, e);
  (0, constants.setTabCount)(v, n ? 1 : 0);
}
function g(e) {
  var t = e.target;
  if (t.matchesSelector(c.TestType)) {
    let e = t.closest(c.TestRow);
    var n = t.value;
    if (n == c.CustomHeader) {
      t.style.display = c.None;
      e.find(`${c.TestHeader}${c.WrapperSuffix}`).style.display = c.Block;
      e.find(c.TestHeader).focus();
      e.find(c.TestHeader).setSelectionRange(100, 100);
    } else if (n == c.JsonQuery) {
      t.style.display = c.None;
      e.find(`${c.TestJsonQuery}${c.WrapperSuffix}`).style.display = c.Block;
      e.find(c.TestJsonQuery).focus();
      e.find(c.TestJsonQuery).setSelectionRange(100, 100);
    } else if (n == c.SetEnvVar) {
      t.style.display = c.None;
      e.find(`${c.TestJsonQuery}${c.WrapperSuffix}`).style.display = c.Block;
      e.find(c.TestJsonQuery).focus();
      e.find(c.TestJsonQuery).addClass(c.EnvInput);
      e.find(c.TestJsonQuery).setSelectionRange(100, 100);
      e.find(c.SetToOption).removeAttribute(c.Hidden);
      e.find(c.TestAction).value = c.SetTo;
      e.find(c.TestValue).innerText = c.VariablePlaceholder;
      e.find(c.TestValue).addClass(c.EnvValue);
      e.find(c.TestValue).addClass(c.EnvScope);
    }
  }
  if (t.matchesSelector(c.TestType) || t.matchesSelector(c.TestValue)) {
    var i = t.closest(c.TestRow);
    var o = i.parentNode;
    if (i === o.lastElementChild) {
      let e = p.getAttr(c.DataDraggable) || c.False;
      i.setAttr(c.Draggable, e);
      o.insertAdjacentHTML(c.InsertPosition, h());
      b();
    }
  }
  if (t.matchesSelector(c.FilterSelect)) {
    u = m.value;
    b();
  }
}
exports.getTests = function () {
  let e = [];
  (0, domUtils.querySelectorAll)(`${c.TestTabContent} ${c.TestRow}`).forEach(
    (t) => {
      let n = t.find(c.TestType).value;
      let i = t.find(c.TestAction).value;
      let o = t.find(c.TestValue).innerText;
      if (n && i) {
        let a = '';
        if (n == c.CustomHeader) {
          a = t.find(c.TestHeader).value;
        }
        if (n == c.JsonQuery || n == c.SetEnvVar) {
          a = t.find(c.TestJsonQuery).value;
        }
        e.push({
          type: n,
          custom: a,
          action: i,
          value: o,
        });
      }
    },
  );
  return e;
};
exports.getPostRequest = function () {
  let e = m.value;
  let t = d.getValue() || undefined;
  let n = {};
  b();
  if (e || t) {
    n.runFilters = e ? [e] : undefined;
    n.inlineScripts = t
      ? [
          {
            script: t.split('\n'),
          },
        ]
      : undefined;
    return n;
  }
};
(0, domUtils.addEventListener)(domUtils.EventName.KeyDown, function (e) {
  var t = e.target;
  if (
    e.key == c.Escape &&
    (t.matchesSelector(c.TestHeader) || t.matchesSelector(c.TestJsonQuery))
  ) {
    var n = t.closest(c.TestRow);
    n.find(c.TestType).style.display = c.Block;
    n.find(c.TestType).value = '';
    n.find(c.TestAction).value = '';
    n.find(c.TestValue).innerText = '';
    if (t.matchesSelector(c.TestHeader)) {
      n.find(`${c.TestHeader}${c.WrapperSuffix}`).style.display = c.None;
      n.find(c.TestHeader).value = '';
    }
    if (t.matchesSelector(c.TestJsonQuery)) {
      n.find(`${c.TestJsonQuery}${c.WrapperSuffix}`).style.display = c.None;
      n.find(c.TestJsonQuery).value = c.JsonPrefix;
      n.find(c.SetToOption).setAttr(c.Hidden, c.True);
      n.find(c.TestValue).removeClass(c.EnvValue);
      n.find(c.TestValue).removeClass(c.EnvScope);
      n.find(c.TestJsonQuery).removeClass(c.EnvInput);
    }
  }
});
(0, domUtils.addEventListener)(domUtils.EventName.Change, g);
(0, domUtils.addEventListener)(domUtils.EventName.Input, g);
(0, domUtils.addEventListener)(domUtils.EventName.Click, function (e) {
  var t = e.target;
  if (t.matchesSelector(c.DeleteIcon)) {
    t.closest(c.TestRow).remove();
    b();
    document.dispatchEvent(new CustomEvent(constants.CustomEvent.RowDeleted));
  }
});
(0, autocomplete.setupAutocomplete)(c.TestValue, constants.typeValueList);
(0, autocomplete.setupAutocomplete)(c.TestHeader, constants.headerNameList);
(0, domUtils.addEventListener)(constants.CustomEvent.EnvUpdated, function (e) {
  let t = e.detail.fList;
  let n = m.value;
  n ||= u;
  (0, preRequest.fillFilterDropdown)(m, t, n);
});
(function () {
  let e = (0, domUtils.querySelector)(c.TestsDataScript);
  let t = e.innerHTML || domUtils.EmptyJson.Array;
  let n = (0, domUtils.parseJson)(t);
  e.remove();
  let i = p.getAttr(c.DataDraggable) === c.True;
  let r = '';
  if (n) {
    n.forEach((e) => {
      r += h(e.type, e.custom, e.action, (0, utils.escapeHtml)(e.value), i);
    });
  }
  r += h();
  p.innerHTML = r;
  let f = (0, domUtils.querySelector)(c.PostRequestData);
  t = f.innerHTML || domUtils.EmptyJson.Object;
  let v = (0, domUtils.parseJson)(t);
  f.remove();
  if ((u = v.runFilters ? v.runFilters[0] : '')) {
    (0, preRequest.fillFilterDropdown)(m, [u], u);
  }
  let g = v.inlineScripts ? v.inlineScripts[0]?.script.join('\n') : '';
  d = ace.edit('post-script-editor');
  (0, constants.applyEditorConfig)(d, true);
  d.getSession().setUseWorker(true);
  d.setValue(g);
  d.clearSelection();
  d.session.on('changeMode', function (e, t) {
    if (t.getMode().$id === 'ace/mode/javascript' && t.$worker) {
      t.$worker.send('changeOptions', [
        {
          asi: true,
        },
      ]);
    }
  });
  d.getSession().setMode('ace/mode/javascript');
  b();
})();
},
/* 16: main/pre-request.js */
function (module, exports, require) {
const domUtils = require(3);
const constants = require(4);
const preRequestCondition = require(17);
const commands = require(11);
let l = document;
let s = {
  DragEnd: 'dragend',
  TriggerDropdown: '.pre-trigger-dropdown',
  TriggerInput: '.pre-trigger-input',
  RequestDropdown: '.pre-req-dropdown',
  CollectionDropdown: '.pre-col-dropdown',
  PreRequestContent: '#pre-request-content',
  PreRequestTab: '._tab-pre',
  PreRequestRow: '.pre-req-row',
  AddButton: '#btn-pre-add',
  PreRequestData: '#pre-request-data',
  InsertPosition: 'beforeend',
  DeleteIcon: '.icon-del-pre',
  Legend: 'legend',
  RequestLabel: 'Request:',
  DataRequestId: 'data-reqid',
  RequestButton: '#btn-request',
  VariableText: '{{variable}}',
  VariableGreaterThanText: '{{variable}}>5',
  FilterSelect: '#select-pre-filter',
  ClearCookiesCheckbox: '#cbox-clear-cookies',
  SkipRequest: '#skip-request',
  Five: '5',
  None: 'none',
  PreScriptTab: '._tab-pre-script',
};
var c;
var d;
var u;
var p;
var f = (0, domUtils.querySelector)(s.PreRequestContent);
var v = (0, domUtils.querySelector)(s.PreRequestTab);
var m = (0, domUtils.querySelector)(s.PreScriptTab);
var h = (0, domUtils.querySelector)(s.FilterSelect);
var b = (0, domUtils.querySelector)(s.ClearCookiesCheckbox);
function g(e, t) {
  let n =
    (0, domUtils.querySelector)(s.RequestButton)?.getAttr(s.DataRequestId) ||
    '';
  let o = u.filter((t) => t.colId == e);
  let a = '<option value="">Select Request</option>';
  o.forEach((e) => {
    if (n && e.reqId == n) {
      return;
    }
    let i = t == e.reqId ? 'selected' : '';
    a += `<option ${i} value="${e.reqId}">${e.name} </option>`;
  });
  return `<select data-col-id="" required class="form-input placeholder pre-req-dropdown disable-drop">
                        ${a} 
                    </select>`;
}
function $(
  e = '',
  t = '',
  n = preRequestCondition.PreReqCondition.RunAlways,
  i = '',
  o,
) {
  let r =
    n == preRequestCondition.PreReqCondition.RunWhenVarEmpty ||
    n == preRequestCondition.PreReqCondition.RunWhenVarHasValue ||
    n == preRequestCondition.PreReqCondition.RunEveryMinutes
      ? ''
      : 'display:none';
  return `<fieldset class="pre-req-row drag-row" draggable="true">
                        <div class="drop-highlight"></div>
                        <legend>Request${o ? `: ${o}` : ''}</legend>                       
                        <div class="form-row">
                            <label>Collection</label>
                            ${(function (e) {
                              let t =
                                '<option value="">Select Collection</option>';
                              d.forEach((n) => {
                                let i = e == n.colId ? 'selected' : '';
                                t += `<option ${i} value="${n.colId}">${n.name} </option>`;
                              });
                              return `<select data-col-id="" required class="form-input placeholder pre-col-dropdown disable-drop">
                        ${t} 
                    </select>`;
                            })(e)}                                   
                        </div>
                        <div class="form-row">
                            <label>Request</label>
                            ${g(e, t)}                          
                        </div>                   
                        <div class="form-row">
                            <label>Condition</label>
                            <select name="trigger-condition" required class="form-input placeholder pre-trigger-dropdown disable-drop">
                                <option ${n === preRequestCondition.PreReqCondition.RunAlways ? 'selected' : ''} value="run-always">Run Always</option>
                                <option ${n === preRequestCondition.PreReqCondition.RunOnce ? 'selected' : ''} value="run-once">Run Only Once</option>
                                <option ${n === preRequestCondition.PreReqCondition.RunEveryMinutes ? 'selected' : ''} value="run-mins">Run Every X Mins</option>
                                <option ${n === preRequestCondition.PreReqCondition.RunWhenVarEmpty ? 'selected' : ''} value="run-var-empty">When Variable Is Empty</option>
                                <option ${n === preRequestCondition.PreReqCondition.RunWhenVarHasValue ? 'selected' : ''} value="run-var-value">When Variable Value</option>
                            </select>
                            <div style="${r}" contenteditable="plaintext-only" class="input-editable form-input pre-trigger-input disable-drop" placeholder="value" title="value" type="text">${i}</div>
                        </div>
                        <div title="delete" class="icon-del icon-del-pre disable-drop"></div>
                    </fieldset>`;
}
function w() {
  let e = 0;
  (0, domUtils.querySelectorAll)(
    `${s.PreRequestContent} ${s.PreRequestRow}`,
  ).forEach((t) => {
    let n = t.find(s.RequestDropdown)?.value;
    let i = t.find(s.CollectionDropdown)?.value;
    if (n && i) {
      e++;
    }
  });
  let t = h.value || b.checked ? 1 : 0;
  let n = c.getValue() ?? '';
  if (e == 0) {
    e = t;
    e = e > 0 ? e : n ? 1 : 0;
  }
  (0, constants.setTabCount)(v, e);
  (0, constants.setTabCount)(m, n ? 1 : 0);
}
function y() {
  (0, domUtils.querySelectorAll)(
    `${s.PreRequestContent} ${s.PreRequestRow}`,
  ).forEach((e, t) => {
    e.find(s.Legend).innerHTML = `${s.RequestLabel}  ${t + 1}`;
  });
}
function x(e, t, n) {
  let i = (function (e, t) {
    let n = '<option value="">Select Filter</option>';
    e.forEach((e) => {
      n += `<option ${e == t ? 'selected' : ''} value="${e}">${e}</option>`;
    });
    return n;
  })(t, n);
  e.innerHTML = i;
}
exports.getPreRequest = function () {
  let e = [];
  (0, domUtils.querySelectorAll)(
    `${s.PreRequestContent} ${s.PreRequestRow}`,
  ).forEach((t) => {
    let n = t.find(s.RequestDropdown).value;
    let i = t.find(s.CollectionDropdown).value;
    let o = t.find(s.TriggerDropdown).value;
    let a = t.find(s.TriggerInput).innerText;
    if (n && i) {
      e.push({
        reqId: n,
        colId: i,
        triggerCondition: o,
        triggerValue: a,
      });
    }
  });
  let t = h.value;
  let n = !!b.checked || undefined;
  let o = !!(0, domUtils.querySelector)(s.SkipRequest) || undefined;
  let a = c.getValue() || undefined;
  w();
  if (e.length > 0 || t || n || a || o) {
    let i = {
      runFilters: t ? [t] : undefined,
      runRequests: e.length > 0 ? e : undefined,
      options:
        n || o
          ? {
              clearCookies: n,
              skipRequest: o,
            }
          : undefined,
    };
    i.inlineScripts = a
      ? [
          {
            script: a.split('\n'),
          },
        ]
      : undefined;
    return i;
  }
};
exports.handleMessage = function (e) {
  const t = e.data;
  if (t.command === commands.Commands.PreReqDropdown) {
    let e = t.data;
    d = e.colList;
    u = e.reqList;
    (function () {
      let e = (0, domUtils.querySelector)(s.PreRequestData);
      let t = e.innerHTML || domUtils.EmptyJson.Object;
      let n = (0, domUtils.parseJson)(t);
      e.remove();
      let a = n.runRequests?.length || 0;
      let r = '';
      if (n.runRequests) {
        n.runRequests.forEach((e, t) => {
          r += $(e.colId, e.reqId, e.triggerCondition, e.triggerValue, t + 1);
        });
      }
      if (a == 0) {
        r += $();
      }
      if ((p = n.runFilters ? n.runFilters[0] : '')) {
        x(h, [p], p);
      }
      f.innerHTML = r;
      b.checked = n.options?.clearCookies || false;
      let l = n.inlineScripts ? n.inlineScripts[0]?.script.join('\n') : '';
      c = ace.edit('pre-script-editor');
      (0, constants.applyEditorConfig)(c, true);
      c.getSession().setUseWorker(true);
      c.setValue(l);
      c.clearSelection();
      c.session.on('changeMode', function (e, t) {
        if (t.getMode().$id === 'ace/mode/javascript' && t.$worker) {
          t.$worker.send('changeOptions', [
            {
              asi: true,
            },
          ]);
        }
      });
      c.getSession().setMode('ace/mode/javascript');
      w();
    })();
  }
};
exports.fillFilterDropdown = x;
(0, domUtils.addEventListener)(s.DragEnd, (e) => {
  y();
});
(0, domUtils.addEventListener)(domUtils.EventName.Input, function (e) {
  let t = e.target;
  if (t.matchesSelector(s.CollectionDropdown)) {
    let e = t.closest(s.PreRequestRow).find(s.RequestDropdown);
    if (e) {
      let n = t.value;
      if (n) {
        let t = g(n, undefined);
        e.outerHTML = t;
      }
    }
  }
  w();
});
(0, domUtils.addEventListener)(domUtils.EventName.Click, function (e) {
  var t = e.target;
  if (t.matchesSelector(s.DeleteIcon)) {
    t.closest(s.PreRequestRow).remove();
    w();
    y();
    l.dispatchEvent(new CustomEvent(constants.CustomEvent.RowDeleted));
  }
  if (t.matchesSelector(s.AddButton)) {
    f.insertAdjacentHTML(s.InsertPosition, $());
    y();
    w();
  }
});
(0, domUtils.addEventListener)(domUtils.EventName.Change, function (e) {
  var t = e.target;
  if (t.matchesSelector(s.TriggerDropdown)) {
    var n = t.value;
    let e = t.closest(s.PreRequestRow).find(s.TriggerInput);
    if (n == preRequestCondition.PreReqCondition.RunWhenVarEmpty) {
      e.style.display = '';
      e.innerText = s.VariableText;
    } else if (n == preRequestCondition.PreReqCondition.RunWhenVarHasValue) {
      e.style.display = '';
      e.innerText = s.VariableGreaterThanText;
    } else if (n == preRequestCondition.PreReqCondition.RunEveryMinutes) {
      e.style.display = '';
      e.innerText = s.Five;
    } else {
      e.style.display = s.None;
      e.innerText = '';
    }
  }
  if (t.matchesSelector(s.FilterSelect)) {
    p = h.value;
    w();
  }
});
(0, domUtils.addEventListener)(constants.CustomEvent.EnvUpdated, function (e) {
  let t = e.detail.fList;
  let n = h.value;
  n ||= p;
  x(h, t, n);
});
},
/* 17: main/pre-request-condition.js */
function (module, exports, require) {
(function (e) {
  e.RunOnce = 'run-once';
  e.RunAlways = 'run-always';
  e.RunEveryMinutes = 'run-mins';
  e.RunWhenVarEmpty = 'run-var-empty';
  e.RunWhenVarHasValue = 'run-var-value';
})((exports.PreReqCondition ||= {}));
},
/* 18: main/env-vars.js */
function (module, exports, require) {
const constants = require(4);
const domUtils = require(3);
const utils = require(8);
const commands = require(11);
const envVarHelpers = require(19);
const commonUtils = require(2);
const editableHistory = require(20);
var u = document;
var p = [];
var f = [];
var v = [];
let m = {
  ParamName: '.param-name',
  ParamValue: '.param-value',
  InputEditable: '.input-editable',
  EnvScopeAttr: '_env-scope',
  VariableStart: '{{',
  VariableEnd: '}}',
  ReqUrl: '#req-url',
  EnvVarList: '#env-var-list',
  SysVarList: '#sys-var-list',
  ContentEditable: 'contenteditable',
};
new Event(domUtils.EventName.Input, {
  bubbles: true,
});
var h = (0, domUtils.querySelector)(m.ReqUrl);
var b = (0, domUtils.querySelector)(m.EnvVarList);
var g = (0, domUtils.querySelector)(m.SysVarList);
function $(e, t, n) {
  let i = e.textContent ?? '';
  i = i.replace(/\n/g, ' ');
  var o = (0, utils.escapeHtml)(i);
  t.forEach((t) => {
    var n = (0, utils.createVariableRegex)(t.name, true, false, false, v);
    if (e.hasClass(m.EnvScopeAttr)) {
      n = (0, utils.createVariableRegex)(t.name, true, true, false, v);
    }
    let a = i.match(n);
    if (a) {
      let e = [...new Set(a)];
      for (const n of e) {
        let e = n.replace(m.VariableStart, '').replace(m.VariableEnd, '');
        let i = new RegExp((0, utils.escapeRegExp)(n), 'g');
        o = o.replace(i, (0, envVarHelpers.getVariableSpan)(e, t));
      }
    }
  });
  n.forEach((e) => {
    let t = (0, utils.getDynamicVariableRegex)(e);
    if (i && i.match(t)) {
      let n = (0, envVarHelpers.getVariableSpan)(e, undefined, true);
      o = o.replace(t, n);
    }
  });
  return (0, commonUtils.escapeAmpersand)(o);
}
function w(e) {
  let t = e || (0, domUtils.querySelectorAll)(m.InputEditable);
  if (t.length > 0) {
    t.forEach((e) => {
      e.innerHTML = $(e, p, f);
    });
  }
}
function y(e) {
  let t = e.target;
  if (t.matchesSelector(m.InputEditable)) {
    let e = (0, envVarHelpers.getCaretOffset)(t);
    t.innerHTML = $(t, p, f);
    if (e >= 0) {
      (0, envVarHelpers.restoreCaret)(e, t);
    }
  }
}
function x(e = false) {
  let t = p.map((e) => e.name);
  u.dispatchEvent(
    new CustomEvent(constants.CustomEvent.EnvUpdated, {
      detail: {
        sList: f,
        eList: t,
        fList: v,
        loadEvent: e,
      },
    }),
  );
}
exports.handleMessage = function (e) {
  const t = e.data;
  switch (t.command) {
    case commands.Commands.UpdateEnvVarList:
      p = t.varList || [];
      v = t.funcList || [];
      w();
      x();
      break;
    case commands.Commands.InitCustomFunctions:
      if ((v = t.funcList || []).length > 0) {
        w();
        x();
      }
  }
};
if (h) {
  (0, domUtils.addEventListener)(constants.CustomEvent.ReqUrlChanged, y, h);
  (0, domUtils.addEventListener)(
    constants.CustomEvent.ParamsChanged,
    function () {
      var e = (0, domUtils.querySelectorAll)(m.ParamName);
      var t = (0, domUtils.querySelectorAll)(m.ParamValue);
      w(e);
      w(t);
    },
  );
}
(0, domUtils.addEventListener)(domUtils.EventName.Input, y);
editableHistory.default.register((e) => {
  e.innerHTML = $(e, p, f);
});
(function () {
  try {
    let e = b.innerHTML ?? domUtils.EmptyJson.Array;
    let t = g.innerHTML ?? domUtils.EmptyJson.Array;
    b.remove();
    g.remove();
    p = (0, domUtils.parseJson)(e);
    f = (0, domUtils.parseJson)(t);
    w();
    x(true);
  } catch (e) {}
})();
},
/* 19: main/env-var-helpers.js */
function (module, exports, require) {
const utils = require(8);
var o = window;
exports.getVariableSpan = function (e, t, n = false) {
  if (n) {
    return "<span class='env-var'>$1</span>";
  } else {
    return `<span class='env-var' title='${((o = t?.value), o ? o.replace(/\</g, '&lt;').replace(/\>/g, '&gt;').replace(/'/g, '&#39;').replace(/\$/g, '&#36;') : '')} &#013;(Env: ${t?.envName || ''})'>{{${(0, utils.escapeHtml)(e)}}}</span>`;
  }
  var o;
};
exports.getCaretOffset = function (e) {
  try {
    const t = o.getSelection().getRangeAt(0);
    const n = t.cloneRange();
    n.selectNodeContents(e);
    n.setEnd(t.endContainer, t.endOffset);
    return n.toString().length;
  } catch (e) {
    return -1;
  }
};
exports.restoreCaret = function e(t, n) {
  let i = n.childNodes;
  for (const n of i) {
    if (n.nodeType == Node.TEXT_NODE) {
      if (n.length >= t) {
        const e = document.createRange();
        const i = window.getSelection();
        e.setStart(n, t);
        e.collapse(true);
        i.removeAllRanges();
        i.addRange(e);
        return -1;
      }
      t -= n.length;
    } else if ((t = e(t, n)) < 0) {
      return t;
    }
  }
  return t;
};
},
/* 20: main/editable-history.js */
function (module, exports, require) {
const envVarHelpers = require(19);
const domUtils = require(3);
const a = new Event(domUtils.EventName.Input, {
  bubbles: true,
});
class EditableHistory {
  static insertText(e) {
    if (!e) {
      return;
    }
    const t = document.getSelection()?.getRangeAt(0);
    t?.deleteContents();
    const n = document.createTextNode(e);
    t?.insertNode(n);
    t?.selectNodeContents(n);
    t?.collapse(false);
    const i = window.getSelection();
    i?.removeAllRanges();
    if (t) {
      i?.addRange(t);
    }
  }
  static getClipboardText(e) {
    return (e.originalEvent || e).clipboardData
      .getData('text/plain')
      .replace(/\r/g, '')
      .replace(/\n/g, ' ')
      .replace(/\s\s+/g, ' ')
      .trim();
  }
  static onPaste(e, t) {
    let n = e.target;
    if (
      (0, domUtils.matchesSelector)(n, domUtils.EditorConstants.InputEditable)
    ) {
      e.preventDefault();
      let l = this.getClipboardText(e);
      if (!l) {
        return;
      }
      EditableHistory.saveState(n, n.innerHTML);
      this.insertText(l);
      let s = (0, envVarHelpers.getCaretOffset)(n);
      t(n);
      if (s >= 0) {
        (0, envVarHelpers.restoreCaret)(s, n);
      }
      if (
        (0, domUtils.matchesSelector)(n, domUtils.EditorConstants.InputEditable)
      ) {
        n.dispatchEvent(a);
      }
    }
  }
  static onKeyDown(e) {
    let t = e.target;
    if (
      (!e.ctrlKey && !e.metaKey) ||
      (e.code !== domUtils.EditorConstants.KeyZ &&
        e.code !== domUtils.EditorConstants.KeyY) ||
      e.shiftKey
    ) {
      if (
        (!e.ctrlKey && !e.metaKey) ||
        (e.code !== domUtils.EditorConstants.KeyZ &&
          e.code !== domUtils.EditorConstants.KeyY) ||
        !e.shiftKey
      ) {
        if (!e.ctrlKey && !e.metaKey) {
          if (t.matchesSelector(domUtils.EditorConstants.InputEditable)) {
            EditableHistory.saveState(t, t.innerHTML);
          }
        }
      } else {
        e.preventDefault();
        e.stopPropagation();
        n = EditableHistory.redo(t);
        if (
          (0, domUtils.matchesSelector)(
            t,
            domUtils.EditorConstants.InputEditable,
          ) &&
          n
        ) {
          t.dispatchEvent(a);
        }
      }
    } else {
      e.preventDefault();
      e.stopPropagation();
      var n = EditableHistory.undo(t);
      if (
        (0, domUtils.matchesSelector)(
          t,
          domUtils.EditorConstants.InputEditable,
        ) &&
        n
      ) {
        t.dispatchEvent(a);
      }
    }
  }
  static register(e) {
    (0, domUtils.addEventListener)(domUtils.EventName.KeyDown, this.onKeyDown);
    (0, domUtils.addEventListener)(
      domUtils.EditorConstants.onPaste,
      (t) => {
        this.onPaste(t, e);
      },
      window,
    );
  }
  static saveState(e, t) {
    let n = this.entries.find((t) => t.element === e);
    if (n) {
      n.state.undoStack.push(t);
    } else {
      let n = {
        element: e,
        state: {
          undoStack: [t],
          redoStack: [],
        },
      };
      this.entries.push(n);
    }
  }
  static undo(e) {
    let t = this.entries.find((t) => t.element === e);
    if (t) {
      let n = t.state;
      if (n.undoStack.length > 0) {
        n.redoStack.push(e.innerHTML);
        let t = n.undoStack.pop();
        e.innerHTML = t ?? '';
        this.moveCursorToEnd(e);
        e.focus();
        return true;
      }
    }
    return false;
  }
  static redo(e) {
    let t = this.entries.find((t) => t.element === e);
    if (t) {
      let n = t.state;
      if (n.redoStack.length > 0) {
        n.undoStack.push(e.innerHTML);
        let t = n.redoStack.pop();
        e.innerHTML = t ?? '';
        this.moveCursorToEnd(e);
        e.focus();
        return true;
      }
    }
    return false;
  }
  static moveCursorToEnd(e) {
    const t = document.createRange();
    const n = window.getSelection();
    t.setStart(e, e.childNodes.length);
    t.collapse(true);
    n?.removeAllRanges();
    n?.addRange(t);
  }
}
exports.default = EditableHistory;
EditableHistory.entries = [];
},
/* 21: main/drag-drop.js */
function (module, exports, require) {
const domUtils = require(3);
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
},
/* 22: main/request-panel.js */
function (module, exports, require) {
const constants = require(4);
const queryParams = require(7);
const auth = require(12);
const requestBody = require(9);
const headers = require(14);
const tests = require(15);
const domUtils = require(3);
const utils = require(8);
const commonUtils = require(2);
const docs = require(13);
const preRequest = require(16);
const themeSync = require(1);
const envVars = require(18);
const responseModel = require(23);
const commands = require(11);
const autocomplete = require(5);
var $ = document;
var w = window;
let y = {
  FullScreen: 'fullScreen',
  CancelButton: '.btn-cancel',
  ManageCookieButton: '#btn-manage-cookie',
  HtmlPreviewButton: '#btn-html-preview',
  CopyCodeButton: '#btn-copycode',
  CopyTypesButton: '#btn-copytypes',
  CopyResponseButton: '#btn-copyres',
  FullScreenContainer: '#full-screen',
  FullScreenImage: '.img-full-screen',
  SendButton: '#btn-request',
  SaveFileLink: '.save-file',
  OpenFileLink: '.open-file',
  WordWrap: '.word-wrap',
  XmlToJsonClass: '.xml-to-json',
  ResponseTab: '._tab-res',
  NestedTab: '._n-tab',
  TypesTab: '._t-tab',
  ReqUrl: '#req-url',
  ResponseScript: '#response-script',
  HtmlType: 'html',
  DataAutorun: 'data-autorun',
  DataLang: 'data-lang',
  InputEditable: '.input-editable',
  RequestMethod: '#req-method',
  AceTextInput: '.ace_text-input',
  SelectCodegen: '#select-codegen',
  SelectCodeList: '#select-codelist',
  SelectTypes: '#select-types',
  SelectTabsDropdown: '#select-tabs-dd',
  TabCodegen: '.tab-codegen',
  NestedTabCodegen: '.nested-tab-codegen',
  NestedTabTypes: '.nested-tab-types',
  ResListMenu: '#res-list-menu',
  MouseMove: 'mousemove',
  DataColId: 'data-colid',
  DataRequestId: 'data-reqid',
  DataIteration: 'data-ite',
  GutterHorizontal: 'gutter-horizontal',
  GutterWideH: 'gutter-wide-h',
  GutterWideV: 'gutter-wide-v',
  DataFile: 'data-file',
  DataType: 'data-type',
  DataMode: 'data-mode',
  DataNonce: 'data-nonce',
  ActiveClass: 'active',
  Lang: 'lang',
  RequestUrl: '.request-url',
  UrlHistory: '#url-history',
  DisplayNotSupported: 'display not supported',
  CodegenEditor: 'codegen-editor',
  TypesEditor: 'types-editor',
  Code: 'code',
  EnableGitClass: '.enable-git',
  Wrap: 'wrap',
  NoWrap: 'no-wrap',
  WordWrapOn: 'Word Wrap: ON',
  WordWrapOff: 'Word Wrap: OFF',
  Copy: 'Copy',
  Copied: 'Copied',
  Preview: 'Preview',
  RawHtml: 'Raw Html',
  CopyResponse: 'copy-response',
  DataView: 'data-view',
  KeyU: 'KeyU',
  KeyE: 'KeyE',
  KeyZ: 'KeyZ',
  KeyS: 'KeyS',
  Enter: 'Enter',
  Escape: 'Escape',
  TestError: '.test-error',
  ToggleTestError: '.toggle-test-error',
  TableRow: '.table-row',
  Show: 'show',
  Hide: 'hide',
  Blur: 'blur',
  ResultText: '#result-text',
  CodeContainer: '#code',
};
var codeLangList;
var k = (0, domUtils.querySelector)('#req-left');
var q = (0, domUtils.querySelector)(y.SelectTabsDropdown);
var j = (0, domUtils.querySelector)('#res-header');
var _ = (0, domUtils.querySelector)('#result-body');
var C = (0, domUtils.querySelector)(y.CodeContainer);
var E = (0, domUtils.querySelector)(y.ResultText);
var O = (0, domUtils.querySelector)('#result-headers');
var R = (0, domUtils.querySelector)('#result-cookies ._cookie-name');
let A = (0, domUtils.querySelector)('.result-url-section');
var S = (0, domUtils.querySelector)('#result-cookies .cookie-content');
var I = (0, domUtils.querySelector)('#result-tests');
var T = (0, domUtils.querySelector)(y.SendButton);
// Sending or generating code needs the pre-request editor and dropdown data,
// which arrive asynchronously in response to ViewLoaded.
let preRequestReady = false;
T.disabled = true;
var M = (0, domUtils.querySelector)(y.FullScreenContainer);
var N = (0, domUtils.querySelector)(y.ReqUrl);
var P = (0, domUtils.querySelector)('._tab-res-headers');
var z = (0, domUtils.querySelector)('._tab-res-cookies');
var D = (0, domUtils.querySelector)('._tab-res-tests');
var F = (0, domUtils.querySelector)(y.HtmlPreviewButton);
var U = (0, domUtils.querySelector)(y.SelectCodegen);
var lastSelectedEnv = (0, domUtils.querySelector)(y.SelectCodeList);
var V = (0, domUtils.querySelector)(y.SelectTypes);
var W = (0, domUtils.querySelector)(y.TabCodegen);
var J = (0, domUtils.querySelector)(y.NestedTabCodegen);
var K = (0, domUtils.querySelector)(y.NestedTabTypes);
var B = (0, domUtils.querySelector)('#saved-msg');
var H = (0, domUtils.querySelector)(y.CopyResponseButton);
var X = (0, domUtils.querySelector)(y.ResListMenu);
var Y = (0, domUtils.querySelector)(y.WordWrap);
var Z = (0, domUtils.querySelector)(y.RequestMethod);
var responseEditor;
var codegenEditor;
var typesEditor;
var contentType = '';
var responseType = responseModel.ResType.Text;
var htmlText = '';
var lastMethod = '';
function ae(e = 'Header', t = 'Value') {
  return `<div class="table-row th"> <div>${e}</div> <div>${t}</div> </div>`;
}
function re() {
  const e = N.innerText;
  const t = T.getAttr(y.DataRequestId) || '';
  const n = T.getAttr(y.DataColId) || '';
  const i = (0, domUtils.querySelector)(y.RequestMethod).value;
  const d = (0, headers.getHeaders)();
  const u = (0, requestBody.getBody)();
  const v = (0, auth.getAuth)();
  const m = (0, tests.getTests)();
  return {
    url: e,
    method: i,
    params: (0, queryParams.getQueryParams)(),
    headers: d,
    reqId: t,
    colId: n,
    body: u,
    auth: v,
    tests: m,
    command: '',
    saveOnly: undefined,
    docs: (0, docs.getDocs)(),
    preReq: (0, preRequest.getPreRequest)(),
    postReq: (0, tests.getPostRequest)(),
  };
}
function le(e) {
  if (!preRequestReady) return;
  if (!e) {
    j.innerHTML = '<span>Processing, Please Wait...</span>';
    (0, constants.setTabCount)(P, 0);
    (0, constants.setTabCount)(z, 0);
    (0, constants.setTabCount)(D, 0);
    we();
    E.innerHTML =
      '<div class="code" id="code">\n                                    <div class="res-loading">\n                                        <div class="loading-top">\n                                                <div class="loader"></div>    \n                                                <div class="text">Processing...</div>\n                                        </div>\n                                        <button class="link-button btn-cancel" title="Cancel Request">\n                                            Cancel Request\n                                        </button>\n                                    </div >\n                                </div >';
    T.disabled = true;
    M.removeClass('expand');
    F.hide();
    H.removeClass(y.CopyResponse);
  }
  let t = re();
  t.command = commands.Commands.SendRequest;
  t.saveOnly = e;
  (0, domUtils.postMessage)(t);
}
function se() {
  M.toggleClass(y.FullScreen);
  (0, domUtils.querySelector)('#code').toggleClass(y.FullScreen);
  (0, domUtils.querySelector)('body').toggleClass(y.FullScreen);
  if (responseEditor) {
    responseEditor.resize();
  }
  if (M.hasClass(y.FullScreen)) {
    (0, domUtils.postMessage)({
      command: commands.Commands.TrackFullscreen,
    });
  }
}
function ce(e, t = true) {
  we();
  var n = e.headers || {};
  var o = e.cookies || {};
  var a = Object.keys(n).length;
  var r = Object.keys(o).length;
  var l = e.testResults || [];
  var s = e.status >= 300 ? 'error' : '';
  if (e.errorMessage) {
    j.innerHTML =
      '<div>Status: <b class="error">ERROR</b></div>\n                                          <div>Size: <b class="error">0 B</b></div>\n                                          <div>Time: <b class="error">0 ms</b></div>';
  } else {
    j.innerHTML = `<div>Status: <b class="${s}">${e.status} ${e.statusText}</b></div>
                                          <div>Size: <b>${e.contentLength}</b></div>
                                          <div>Time: <b>${e.responseTimeText}</b></div>`;
  }
  let c = '<div class="tab-heading">Response Headers</div>';
  if (a > 0) {
    c += ae();
    for (const e of n) {
      c += `<div class="table-row">
                                        <div>${e.name}</div>
                                        <div>${(0, utils.escapeHtml)((0, commonUtils.escapeAmpersand)(e.value))}</div>
                                    </div>`;
    }
  }
  O.innerHTML = c;
  let p = `<div class="tab-heading">Request Url</div>
                                <div class="res-show-url">${e.url}</div>`;
  A.innerHTML = p;
  if (r > 0) {
    var f = '';
    R.innerText = 'Response Cookies';
    f += ae('Name');
    for (const e of o) {
      f += `<div class="table-row">
                                            <div>${e.name}</div>
                                            <div>${(0, utils.escapeHtml)((0, commonUtils.escapeAmpersand)(e.value))}</div>
                                        </div>`;
    }
    S.innerHTML = f;
  } else {
    R.innerText = 'No Cookies Available';
    S.innerHTML = '';
  }
  let v = false;
  if (l.length > 0) {
    var m = l.filter((e) => e.result == 'Pass').length;
    var h = `<div class="tab-heading">Test Results (${m}/${l.length})</div>`;
    h += ae('Test', 'Result');
    l.forEach((e) => {
      let t = e.error ? '' : y.Hide;
      h += `<div class="table-row">
                                            <div>
                                                <div>${(0, utils.escapeHtml)(e.message)} <a class="toggle-test-error ${t}">View errors</a></div>
                                                <pre class="test-error">${e.error}</pre>
                                            </div>
                                            <div><div class="test-${e.result}">${e.result}</div></div>
                                        </div>`;
    });
    I.innerHTML = h;
    v = m != l.length;
  } else {
    I.innerHTML = '<div class="tab-heading">No Test Results Available</div>';
  }
  (0, constants.setTabCount)(P, Object.keys(n).length);
  (0, constants.setTabCount)(z, r);
  (0, constants.setTabCount)(D, l.length, v);
  X.setAttr(y.DataFile, e.filePath ?? '');
  X.setAttr(y.DataType, e.contentType ?? '');
  X.setAttr(y.DataMode, e.type ?? '');
  if (e.errorMessage) {
    E.innerHTML = `<div class="res-center res-error">
                                            ${e.errorMessage}
                                        </div>`;
  } else {
    M.addClass('expand');
    contentType = e.contentType;
    responseType = e.type;
    if (e.responseSize && (0, utils.bytesToMb)(e.responseSize) > 2) {
      E.innerHTML =
        '<div class="res-center">\n                                                <div>loading response...</div>\n                                            </div>';
    }
    if (t) {
      de(e.responseText);
    }
  }
}
function de(e) {
  let t = responseType;
  if (e?.includes(y.DisplayNotSupported)) {
    ue(e);
  } else if (t === responseModel.ResType.Html) {
    htmlText = e;
    F.show();
    let n = F.getAttr(y.DataView);
    F.innerText = n.includes(y.Preview) ? y.RawHtml : y.Preview;
    me(t, e);
    if (n.includes(y.Preview)) {
      we();
      pe(htmlText);
    } else {
      ye();
    }
  } else if (t === responseModel.ResType.Image) {
    (function (e, t) {
      E.innerHTML = `<div class="res-image">
                                        <img src="data:${e};base64,${t}">
                                    </div>`;
    })(contentType, e);
  } else if (t === responseModel.ResType.File) {
    ue(e);
  } else {
    me(t, e);
    H.addClass(y.CopyResponse);
  }
  _.className = '';
  _.addClass(t.toString());
}
function ue(e = 'The response is binary file, display not supported') {
  E.innerHTML = `<div class="res-center">
                                                <div>${e}</div>
                                                <div class="flex file-actions">
                                                    <a class="save-file">Save File</a>
                                                    <a class="open-file" title="Open in VS Code Tab">Open in Code</a>
                                                </div>                                              
                                            </div>`;
}
function pe(e) {
  let t = `document.addEventListener('keydown', e => {                          
                            if (e.code === 'Escape') {
                                parent.postMessage({command:'${commands.Commands.EscapeKey}'}, "*");
                            }
                        })`;
  let n = T.getAttr(y.DataNonce);
  let i = `<head><base href='${N.innerText}'>`;
  let o = e ?? '';
  let a = o.includes('<base') ? o : o?.replace(/<head>/, i);
  a = a.replace(/<script/g, `<script nonce='${n}'`);
  a = a.replace(/<\/head>/, `<script nonce='${n}'>${t}<\/script></head>`);
  a = a.replace(/\&/g, '&amp;').replace(/"/g, '&quot;');
  E.innerHTML = `<iframe sandbox="allow-forms allow-scripts allow-same-origin" srcdoc="${a}">
                                     </iframe>`;
}
function fe(e) {
  if (!codegenEditor) {
    codegenEditor = ace.edit(y.CodegenEditor);
    (0, constants.applyEditorConfig)(codegenEditor);
    codegenEditor.setReadOnly(true);
    codegenEditor.getSession().setUseWrapMode(true);
  }
  if (e) {
    var t = `ace/mode/${e.codeHightlightLang}`;
    codegenEditor.getSession().setMode(t);
    codegenEditor.setValue(e.codeResult.code);
    codegenEditor.clearSelection();
    J.setAttr(y.DataMode, e.codeResult.lang);
  }
}
function ve(e) {
  if (!typesEditor) {
    typesEditor = ace.edit(y.TypesEditor);
    (0, constants.applyEditorConfig)(typesEditor);
    typesEditor.setReadOnly(true);
    typesEditor.getSession().setUseWrapMode(true);
  }
  if (e) {
    var t = `ace/mode/${e.codeHightlightLang}`;
    typesEditor.getSession().setMode(t);
    typesEditor.setValue(e.codeResult.code);
    typesEditor.clearSelection();
    K.setAttr(y.DataMode, e.codeResult.lang);
  }
}
function me(e, t) {
  ye();
  if (!responseEditor) {
    responseEditor = ace.edit(y.Code);
    (0, constants.applyEditorConfig)(responseEditor);
    responseEditor.setReadOnly(true);
  }
  var n = `ace/mode/${e}`;
  if (e !== responseModel.ResType.Text) {
    responseEditor.session.setMode(n);
  }
  responseEditor.session.setValue(t);
  responseEditor.clearSelection();
  let o = Y.hasClass(y.NoWrap);
  responseEditor.getSession().setUseWrapMode(!o);
}
function he(e = true, t = false) {
  if (e) {
    be(t);
  }
  const n = T.getAttr(y.DataRequestId) || '';
  (0, domUtils.postMessage)({
    command: commands.Commands.ContentChanged,
    reqId: n,
  });
}
function be(e = false) {
  if (!preRequestReady) return;
  if (!J.hasClass(y.ActiveClass) || !W.hasClass(y.ActiveClass)) {
    return;
  }
  var t = U.value;
  var n = lastSelectedEnv.value;
  let i = re();
  i.command = commands.Commands.Codegen;
  i.langKey = t;
  i.subLangKey = n;
  i.tkcode = e;
  (0, domUtils.postMessage)(i);
}
function ge(e = false) {
  let t = responseEditor?.getValue();
  if (!t) {
    typesEditor.setValue('Please execute the request to generate types');
    typesEditor.clearSelection();
    return;
  }
  let n = _.className;
  if (!n?.includes('json')) {
    typesEditor.setValue('Types can be generated only for json response type');
    typesEditor.clearSelection();
    return;
  }
  var i = V.value;
  let o = {
    command: commands.Commands.GenerateTypes,
    langKey: i,
    tkcode: e,
    jsonBody: t,
  };
  (0, domUtils.postMessage)(o);
}
function $e(e) {
  if (responseEditor) {
    responseEditor.resize();
  }
  if (codegenEditor) {
    codegenEditor.resize();
  }
  if (typesEditor) {
    typesEditor.resize();
  }
}
function we() {
  C.hide();
  E.show();
}
function ye() {
  C.show();
  E.hide();
}
function xe() {
  let e = U.value;
  if (codeLangList) {
    let t = codeLangList.find((t) => t.key == e);
    let n = '';
    t?.clients.forEach((e) => {
      n += `<option value="${e.key}">${e.title}</option>`;
    });
    lastSelectedEnv.innerHTML = '';
    lastSelectedEnv.insertAdjacentHTML('beforeend', n);
    lastSelectedEnv.value = t.default;
    lastSelectedEnv.show();
  }
}
(function () {
  let e = (0, domUtils.querySelector)(y.UrlHistory);
  var t = e.innerHTML || domUtils.EmptyJson.Array;
  let n = (0, domUtils.parseJson)(t);
  (0, autocomplete.setupAutocomplete)(y.RequestUrl, n);
  e.remove();
})();
(0, domUtils.addEventListener)(y.MouseMove, function (e) {
  var t = (0, domUtils.querySelector)('.gutter');
  if (t) {
    var n = k.getBoundingClientRect();
    if (t.hasClass(y.GutterHorizontal)) {
      if (e.clientX > n.right - 4 && e.clientX < n.right + 4) {
        t.addClass(y.GutterWideH);
      } else {
        t.removeClass(y.GutterWideH);
      }
    } else if (e.clientY > n.bottom - 4 && e.clientY < n.bottom + 4) {
      t.addClass(y.GutterWideV);
    } else {
      t.removeClass(y.GutterWideV);
    }
  }
});
(0, domUtils.addEventListener)(domUtils.EventName.KeyDown, function (e) {
  if (e.code === y.Escape && M.hasClass(y.FullScreen)) {
    e.preventDefault();
    se();
  }
  if ((e.ctrlKey || e.metaKey) && e.key == y.Enter) {
    e.preventDefault();
    T.click();
    return;
  }
  let t = e.target;
  if ((0, domUtils.matchesSelector)(t, y.ReqUrl) && e.key == y.Enter) {
    e.preventDefault();
    T.click();
    return;
  }
  if ((!!e.ctrlKey || !!e.metaKey) && e.code == y.KeyS && !e.shiftKey) {
    e.preventDefault();
    le(true);
  }
  if (e.altKey && e.code == y.KeyZ && !e.shiftKey) {
    e.preventDefault();
    Y.click();
  }
});
$.addEventListener(
  y.Blur,
  function (e) {
    let t = e.target;
    if ((0, domUtils.matchesSelector)(t, y.InputEditable)) {
      t.scrollLeft = 0;
    }
  },
  true,
);
(0, domUtils.addEventListener)(
  domUtils.EventName.Message,
  function (e) {
    const t = e.data;
    try {
      switch (t.command) {
        case commands.Commands.Response:
          T.disabled = false;
          ce(t.result);
          break;
        case commands.Commands.UpdateBody: {
          let e = t.responseText;
          if (!e) {
            break;
          }
          de(e);
          break;
        }
        case commands.Commands.RequestSaved:
          B.show();
          setTimeout(() => {
            B.hide();
          }, 2000);
          break;
        case commands.Commands.EscapeKey:
          if (M.hasClass(y.FullScreen)) {
            se();
          }
          break;
        case commands.Commands.Codegen:
          fe(t.codeResult);
          break;
        case commands.Commands.GenerateTypes:
          ve(t.codeResult);
          break;
        case commands.Commands.InitCodegen:
          let e = t.codeList;
          if (e) {
            (function (e, t) {
              codeLangList = e;
              let n;
              let i = '';
              e.forEach((e) => {
                i += `<option value="${e.key}">${e.title}</option>`;
              });
              U.insertAdjacentHTML('beforeend', i);
              if (t) {
                let e = t.split('==')[0];
                n = t.split('==')[1];
                U.value = e;
              }
              xe();
              if (n) {
                lastSelectedEnv.value = n;
              }
            })(e, t.langPreference);
          }
          break;
        case commands.Commands.Save:
          le(true);
      }
    } catch (e) {}
    (0, envVars.handleMessage)(e);
    (0, themeSync.handleMessage)(e);
    (0, preRequest.handleMessage)(e);
    (0, docs.handleMessage)(e);
    (0, requestBody.handleMessage)(e);
    (0, auth.handleMessage)(e);
    if (t.command === commands.Commands.PreReqDropdown && !preRequestReady) {
      preRequestReady = true;
      T.disabled = false;
      if (T.getAttr(y.DataAutorun) === 'true') {
        T.setAttr(y.DataAutorun, 'false');
        T.click();
      }
    }
  },
  w,
);
(0, domUtils.addEventListener)(
  constants.CustomEvent.ReqUrlChanged,
  () => he(),
  N,
);
(0, domUtils.addEventListener)(constants.CustomEvent.AceChanged, () => he());
(0, domUtils.addEventListener)(constants.CustomEvent.RowDeleted, () => {
  he();
});
(0, domUtils.addEventListener)(domUtils.EventName.Click, function (e) {
  let t = e.target;
  if ((0, domUtils.matchesSelector)(t, y.SendButton)) {
    le(false);
    he(false);
  }
  if ((0, domUtils.matchesSelector)(t, y.FullScreenImage)) {
    se();
  }
  if ((0, domUtils.matchesSelector)(t, y.CancelButton)) {
    (0, domUtils.postMessage)({
      command: commands.Commands.CancelRequest,
    });
  }
  if ((0, domUtils.matchesSelector)(t, y.ManageCookieButton)) {
    (0, domUtils.postMessage)({
      command: commands.Commands.ManageCookie,
    });
  }
  if ((0, domUtils.matchesSelector)(t, y.EnableGitClass)) {
    (0, domUtils.postMessage)({
      command: commands.Commands.EnableGit,
    });
  }
  if ((0, domUtils.matchesSelector)(t, y.HtmlPreviewButton)) {
    if (F.innerText.includes(y.Preview)) {
      we();
      F.innerText = y.RawHtml;
      pe(htmlText);
      H.removeClass(y.CopyResponse);
      F.setAttr(y.DataView, y.Preview);
      (0, domUtils.postMessage)({
        command: commands.Commands.SaveHtmlView,
        htmlView: y.Preview,
      });
    } else {
      ye();
      F.innerText = y.Preview;
      me(responseType, htmlText);
      H.addClass(y.CopyResponse);
      F.setAttr(y.DataView, y.RawHtml);
      (0, domUtils.postMessage)({
        command: commands.Commands.SaveHtmlView,
        htmlView: y.RawHtml,
      });
    }
  }
  if ((0, domUtils.matchesSelector)(t, y.NestedTab) && e.clientX > 0) {
    he();
  }
  if ((0, domUtils.matchesSelector)(t, y.TabCodegen)) {
    if (J.hasClass(y.ActiveClass)) {
      be(true);
    } else {
      ge(true);
    }
  }
  if ((0, domUtils.matchesSelector)(t, y.NestedTabCodegen)) {
    be(true);
  }
  if ((0, domUtils.matchesSelector)(t, y.NestedTabTypes)) {
    ge(true);
  }
  if (
    (0, domUtils.matchesSelector)(t, y.CopyCodeButton) ||
    (0, domUtils.matchesSelector)(t, y.CopyTypesButton) ||
    (0, domUtils.matchesSelector)(t, y.CopyResponseButton)
  ) {
    let e = '';
    if ((0, domUtils.matchesSelector)(t, y.CopyCodeButton)) {
      e = codegenEditor.getValue();
    } else if ((0, domUtils.matchesSelector)(t, y.CopyResponseButton)) {
      e = responseEditor?.getValue();
    } else if ((0, domUtils.matchesSelector)(t, y.CopyTypesButton)) {
      e = typesEditor.getValue();
    }
    if (!e) {
      return;
    }
    navigator.clipboard
      .writeText(e)
      .then(function () {
        t.innerText = y.Copied;
        setTimeout(() => {
          t.innerText = y.Copy;
        }, 2000);
      })
      .catch(function () {});
  }
  if (
    (0, domUtils.matchesSelector)(t, y.SaveFileLink) ||
    (0, domUtils.matchesSelector)(t, y.OpenFileLink)
  ) {
    let e = W.hasClass(y.ActiveClass);
    let n = J.hasClass(y.ActiveClass);
    let i = K.hasClass(y.ActiveClass);
    let o = (0, domUtils.matchesSelector)(t, y.OpenFileLink)
      ? commands.Commands.OpenInCode
      : commands.Commands.DownloadFile;
    if (n && e) {
      let e = J.getAttr(y.DataMode);
      let t = `${y.Lang}/${e}`;
      (0, domUtils.postMessage)({
        command: o,
        textData: codegenEditor?.getValue(),
        type: t,
        mode: e,
      });
    } else if (i && e) {
      let e = K.getAttr(y.DataMode);
      let t = `${y.Lang}/${e}`;
      (0, domUtils.postMessage)({
        command: o,
        textData: typesEditor?.getValue(),
        type: t,
        mode: e,
      });
    } else {
      let e = X.getAttr(y.DataFile);
      let t = X.getAttr(y.DataType);
      let n = X.getAttr(y.DataMode);
      if (e) {
        (0, domUtils.postMessage)({
          command: o,
          filePath: e,
        });
      } else {
        (0, domUtils.postMessage)({
          command: o,
          textData: responseEditor?.getValue(),
          type: t,
          mode: n,
        });
      }
    }
  }
  if ((0, domUtils.matchesSelector)(t, y.XmlToJsonClass)) {
    let e = responseEditor?.getValue();
    (0, domUtils.postMessage)({
      command: commands.Commands.XmlToJson,
      xmlBody: e,
    });
  }
  if ((0, domUtils.matchesSelector)(t, y.WordWrap)) {
    if (Y.hasClass(y.NoWrap)) {
      responseEditor?.setOption(y.Wrap, true);
      Y.innerText = y.WordWrapOn;
    } else {
      responseEditor?.setOption(y.Wrap, false);
      Y.innerText = y.WordWrapOff;
    }
    Y.toggleClass(y.NoWrap);
  }
  if ((0, domUtils.matchesSelector)(t, docs.Docs.DoneDocsButton)) {
    le(true);
  }
  if ((0, domUtils.matchesSelector)(t, y.ResponseTab)) {
    let e = t.getAttr('data-name') ?? '';
    q.value = e;
  }
  if ((0, domUtils.matchesSelector)(t, y.ToggleTestError)) {
    var n = t.closest(y.TableRow);
    n?.querySelector(y.TestError)?.toggleClass(y.Show);
  }
});
(0, domUtils.addEventListener)(constants.CustomEvent.PanelResized, $e);
(0, domUtils.addEventListener)(domUtils.EventName.Resize, $e, w);
(0, domUtils.addEventListener)(domUtils.EventName.Input, function (e) {
  let t = e.target;
  if (!(0, domUtils.matchesSelector)(t, y.AceTextInput)) {
    if ((0, domUtils.matchesSelector)(t, y.SelectCodegen)) {
      xe();
    }
    he(true, (0, domUtils.matchesSelector)(t, y.SelectCodegen));
  }
});
(0, domUtils.addEventListener)(domUtils.EventName.Change, function (e) {
  let t = e.target;
  if ((0, domUtils.matchesSelector)(t, y.SelectTypes)) {
    ge(true);
  }
  if ((0, domUtils.matchesSelector)(t, y.SelectTabsDropdown)) {
    let e = `._tab-res-${t.value}`;
    let n = (0, domUtils.querySelector)(e);
    if (n) {
      n.click();
    }
  }
  if ((0, domUtils.matchesSelector)(t, y.RequestMethod)) {
    let e = t.value;
    if (e == 'custom') {
      t.value = lastMethod;
      (0, domUtils.postMessage)({
        command: commands.Commands.OpenSetMarkdown,
      });
      return;
    }
    lastMethod = e;
    let n = (0, utils.getMethodWidth)(e);
    t.style.width = n;
    t.blur();
  }
});
(function () {
  lastMethod = Z.value;
  try {
    let t = (0, domUtils.querySelector)(y.ResponseScript);
    let n = t.innerHTML;
    t.remove();
    if (n) {
      var e = (0, domUtils.parseJson)(n);
      if (e.response?.type === y.HtmlType) {
        e.response.responseText = e.response.responseText.replace(/\\\//g, '/');
      }
      if (e.response) {
        ce(e.response, false);
      }
    }
  } catch (e) {}
  const t = T.getAttr(y.DataColId) || '';
  const n = T.getAttr(y.DataRequestId) || '';
  const i = T.getAttr(y.DataIteration) || '';
  (0, domUtils.postMessage)({
    command: commonUtils.ViewCommands.ViewLoaded,
    colId: t,
    reqId: n,
    iteration: i,
  });
  fe();
  ve();
  (0, commonUtils.addMacBodyClass)();
})();
},
/* 23: main/response-model.js */
function (module, exports, require) {
var n;
(function (e) {
  e.Pass = 'Pass';
  e.Fail = 'Fail';
})((exports.TestResult ||= {}));
(function (e) {
  e.Text = 'text';
  e.Json = 'json';
  e.Javascript = 'javascript';
  e.Html = 'html';
  e.Xml = 'xml';
  e.Image = 'image';
  e.File = 'file';
  e.LargeBody = 'largebody';
  e.SSE = 'sse';
})((n = exports.ResType ||= {}));
exports.ResponseModel = class {
  constructor() {
    this.responseText = '';
    this.filePath = '';
    this.type = n.Text;
    this.headers = [];
    this.cookies = [];
    this.testResults = [];
    this.url = '';
    this.status = 0;
    this.statusText = '';
    this.contentType = '';
    this.contentLength = '';
    this.responseTimeText = '0 ms';
    this.responseTime = 0;
    this.responseSize = 0;
  }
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
