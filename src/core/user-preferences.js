Object.defineProperty(exports, '__esModule', {
  value: true
});
const i = require('../codegen/language-list.js');
const r = require('../codegen/default-type-languages.js');
const a = require('../utils/shared-constants.js');
const s = 'vrc.codekey';
const o = 'vrc.gentypekey';
const c = 'vrc.autoscroll';
const u = 'vrc.version-key';
const l = 'vrc.codegen-tab';
const p = 'vrc.htmlview';
const d = 'Raw Html';
class h {
  static loadUserPreferences(e) {
    this.extensionContext = e;
    this.codeLanguage = this.extensionContext.globalState.get(s) || i.DEFAULT_CODEGEN_LANGUAGE;
    this.typesLanguage = this.extensionContext.globalState.get(o) || r.DEFAULT_TYPE_LANG;
    this.codegenTab = this.extensionContext.globalState.get(l) || a.CODEGEN_TAB;
    this.autoScrollEnabled = this.extensionContext.globalState.get(c) || true;
    this.lastKnownVersion = this.extensionContext.globalState.get(u);
    this.htmlViewMode = this.extensionContext.globalState.get(p) || d;
  }
  static setCodeLanguage(e) {
    this.codeLanguage = e;
    this.extensionContext.globalState.update(s, e);
  }
  static setTypesLanguage(e) {
    this.typesLanguage = e;
    this.extensionContext.globalState.update(o, e);
  }
  static setCodegenTab(e) {
    this.codegenTab = e || a.CODEGEN_TAB;
    this.extensionContext.globalState.update(l, e);
  }
  static setAutoScrollEnabled(e) {
    this.autoScrollEnabled = e;
    this.extensionContext.globalState.update(c, e);
  }
  static setLastKnownVersion(e) {
    this.lastKnownVersion = e;
    this.extensionContext.globalState.update(u, e);
  }
  static setHtmlViewMode(e) {
    this.htmlViewMode = e || d;
    this.extensionContext.globalState.update(p, e);
  }
}
exports.default = h;
h.autoScrollEnabled = true;
h.codegenTab = a.CODEGEN_TAB;
