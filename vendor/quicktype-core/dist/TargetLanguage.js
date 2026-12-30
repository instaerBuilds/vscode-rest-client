Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.TargetLanguage = undefined;
const i = require('collection-utils');
const r = require('./Source.js');
const a = require('./support/Support.js');
const s = require('./DateTime.js');
exports.TargetLanguage = class {
  constructor(e, t, n) {
    this.displayName = e;
    this.names = t;
    this.extension = n;
  }
  get optionDefinitions() {
    return this.getOptions().map((e) => e.definition);
  }
  get cliOptionDefinitions() {
    let e = [];
    let t = [];
    for (const { cliDefinitions: n } of this.getOptions()) {
      e = e.concat(n.actual);
      t = t.concat(n.display);
    }
    return {
      actual: e,
      display: t
    };
  }
  get name() {
    return (0, a.defined)(this.names[0]);
  }
  renderGraphAndSerialize(e, t, n, s, o, c = this.defaultIndentation) {
    const u = {
      typeGraph: e,
      leadingComments: s
    };
    const l = this.makeRenderer(u, o);
    if (l.setAlphabetizeProperties !== undefined) {
      l.setAlphabetizeProperties(n);
    }
    const p = l.render(t);
    return (0, i.mapMap)(p.sources, (e) =>
      (0, r.serializeRenderResult)(e, p.names, (0, a.defined)(c))
    );
  }
  get defaultIndentation() {
    return '    ';
  }
  get stringTypeMapping() {
    return new Map();
  }
  get supportsOptionalClassProperties() {
    return false;
  }
  get supportsUnionsWithBothNumberTypes() {
    return false;
  }
  get supportsFullObjectType() {
    return false;
  }
  needsTransformerForType(e) {
    return false;
  }
  get dateTimeRecognizer() {
    return new s.DefaultDateTimeRecognizer();
  }
};
