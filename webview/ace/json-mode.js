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
