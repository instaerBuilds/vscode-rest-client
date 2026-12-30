Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.EnumOption =
  exports.StringOption =
  exports.BooleanOption =
  exports.getOptionValues =
  exports.Option =
    undefined;
const i = require('./support/Support.js');
const r = require('./Messages.js');
const a = require('collection-utils');
class s {
  constructor(e) {
    e.renderer = true;
    this.definition = e;
    (0, i.assert)(e.kind !== undefined, 'Renderer option kind must be defined');
  }
  getValue(e) {
    const t = e[this.definition.name];
    if (t === undefined) {
      return this.definition.defaultValue;
    } else {
      return t;
    }
  }
  get cliDefinitions() {
    return {
      actual: [this.definition],
      display: [this.definition]
    };
  }
}
exports.Option = s;
exports.getOptionValues = function (e, t) {
  const n = {};
  for (const i of Object.getOwnPropertyNames(e)) {
    n[i] = e[i].getValue(t);
  }
  return n;
};
exports.BooleanOption = class extends s {
  constructor(e, t, n, i = 'primary') {
    super({
      name: e,
      kind: i,
      type: Boolean,
      description: t,
      defaultValue: n
    });
  }
  get cliDefinitions() {
    const e = Object.assign({}, this.definition, {
      name: `no-${this.definition.name}`,
      defaultValue: !this.definition.defaultValue
    });
    return {
      display: [
        Object.assign({}, this.definition, {
          name: `[no-]${this.definition.name}`,
          description: `${this.definition.description} (${this.definition.defaultValue ? 'on' : 'off'} by default)`
        })
      ],
      actual: [this.definition, e]
    };
  }
  getValue(e) {
    let t = e[this.definition.name];
    if (t === undefined) {
      t = this.definition.defaultValue;
    }
    let n = e[`no-${this.definition.name}`];
    if (n === undefined) {
      n = !this.definition.defaultValue;
    }
    if (t === 'true') {
      t = true;
    } else if (t === 'false') {
      t = false;
    }
    if (this.definition.defaultValue) {
      return t && !n;
    } else {
      return t || !n;
    }
  }
};
exports.StringOption = class extends s {
  constructor(e, t, n, i, r = 'primary') {
    super({
      name: e,
      kind: r,
      type: String,
      description: t,
      typeLabel: n,
      defaultValue: i
    });
  }
};
exports.EnumOption = class extends s {
  constructor(e, t, n, i = n[0][0], r = 'primary') {
    super({
      name: e,
      kind: r,
      type: String,
      description: t,
      typeLabel: n.map(([e, t]) => e).join('|'),
      legalValues: n.map(([e, t]) => e),
      defaultValue: i
    });
    this._values = {};
    for (const [e, t] of n) {
      this._values[e] = t;
    }
  }
  getValue(e) {
    let t = e[this.definition.name];
    if (t === undefined) {
      t = this.definition.defaultValue;
    }
    if ((0, a.hasOwnProperty)(this._values, t)) {
      return this._values[t];
    } else {
      return (0, r.messageError)('RendererUnknownOptionValue', {
        value: t,
        name: this.definition.name
      });
    }
  }
};
