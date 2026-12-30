Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.CliThemeHelper = undefined;
const i = require('./webview-common.js');
const r = require('../constants.js');
exports.CliThemeHelper = class {
  static getThemeData(e) {
    let t = (0, i.isLightColorTheme)();
    let n = e.colors;
    n[i.ThemeConstants.EditorLineHighlightBackground];
    let a = n[i.ThemeConstants.EditorLineNumberForeground];
    a ||= t ? '#237893' : '#858585ab';
    let s = n[i.ThemeConstants.EditorLineNumberActiveForeground];
    s ||= t ? '#0b216f' : '#c6c6c6ed';
    n[i.ThemeConstants.EditorCursorForeground];
    n[i.ThemeConstants.EditorIndentGuideBackground];
    n[i.ThemeConstants.EditorIndentGuideActiveBackground];
    n[i.ThemeConstants.EditorSelectionBackground];
    let o = (0, i.getTokenColor)(e, r.ThemeColorScopes.Comment);
    let c = (0, i.getTokenColor)(e, r.ThemeColorScopes.JsonKey);
    let u = (0, i.getTokenColor)(e, r.ThemeColorScopes.JsonValue);
    let l = (0, i.getTokenColor)(e, r.ThemeColorScopes.NumericConstant);
    let p = (0, i.getTokenColor)(e, r.ThemeColorScopes.Boolean);
    (0, i.getTokenColor)(e, r.ThemeColorScopes.EscapeChar);
    (0, i.getTokenColor)(e, r.ThemeColorScopes.Bracket);
    let d = (0, i.getTokenColor)(e, r.ThemeColorScopes.TagName);
    let h = (0, i.getTokenColor)(e, r.ThemeColorScopes.XmlDelimiter);
    let f = (0, i.getTokenColor)(e, r.ThemeColorScopes.AttributeName);
    let m = (0, i.getTokenColor)(e, r.ThemeColorScopes.AttributeValue);
    (0, i.getTokenColor)(e, r.ThemeColorScopes.Operator);
    (0, i.getTokenColor)(e, r.ThemeColorScopes.SupportType);
    (0, i.getTokenColor)(e, r.ThemeColorScopes.Keyword);
    let v = (0, i.getTokenColor)(e, r.ThemeColorScopes.String);
    let b = {};
    if (o) {
      b.comment = o;
    }
    if (c) {
      b.attr = c;
    }
    if (v) {
      b.string = v;
    }
    if (u) {
      b.string = u;
    }
    if (l) {
      b.number = l;
    }
    if (p) {
      b.boolean = p;
    }
    if (d) {
      b.xTag = d;
    }
    if (h) {
      b.xBracket = h;
    }
    if (f) {
      b.xAttr = f;
    }
    if (m) {
      b.xString = m;
    }
    return b;
  }
};
