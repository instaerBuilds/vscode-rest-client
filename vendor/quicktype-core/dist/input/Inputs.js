Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.InputData = exports.jsonInputForTargetLanguage = exports.JSONInput = undefined;
const i = require('collection-utils');
const r = require('./CompressedJSON.js');
const a = require('../support/Support.js');
const s = require('../Messages.js');
const o = require('../attributes/TypeNames.js');
const c = require('../attributes/Description.js');
const u = require('./Inference.js');
const l = require('../language/All.js');
function p(e, t, n) {
  return (0, s.messageError)('MiscJSONParseError', {
    description: (0, i.withDefault)(t, 'input'),
    address: e,
    message: (0, a.errorMessage)(n)
  });
}
class d {
  constructor(e) {
    this._compressedJSON = e;
    this.kind = 'json';
    this.needIR = true;
    this.needSchemaProcessing = false;
    this._topLevels = new Map();
  }
  addSample(e, t) {
    let n = this._topLevels.get(e);
    if (n === undefined) {
      n = {
        samples: [],
        description: undefined
      };
      this._topLevels.set(e, n);
    }
    n.samples.push(t);
  }
  setDescription(e, t) {
    let n = this._topLevels.get(e);
    if (n === undefined) {
      return (0, a.panic)("Trying to set description for a top-level that doesn't exist");
    }
    n.description = t;
  }
  addSamples(e, t, n) {
    for (const i of t) {
      this.addSample(e, i);
      if (n !== undefined) {
        this.setDescription(e, n);
      }
    }
  }
  async addSource(e) {
    const { name: t, samples: n, description: r } = e;
    try {
      const e = await (0, i.arrayMapSync)(n, async (e) => await this._compressedJSON.parse(e));
      this.addSamples(t, e, r);
    } catch (e) {
      return p(t, r, e);
    }
  }
  addSourceSync(e) {
    const { name: t, samples: n, description: i } = e;
    try {
      const e = n.map((e) => this._compressedJSON.parseSync(e));
      this.addSamples(t, e, i);
    } catch (e) {
      return p(t, i, e);
    }
  }
  singleStringSchemaSource() {}
  async addTypes(e, t, n, i, r) {
    return this.addTypesSync(e, t, n, i, r);
  }
  addTypesSync(e, t, n, i, r) {
    const a = new u.TypeInference(this._compressedJSON, t, n, i);
    for (const [e, { samples: n, description: i }] of this._topLevels) {
      const s = a.inferTopLevelType((0, o.makeNamesTypeAttributes)(e, false), n, r);
      t.addTopLevel(e, s);
      if (i !== undefined) {
        const e = c.descriptionTypeAttributeKind.makeAttributes(new Set([i]));
        t.addAttributes(s, e);
      }
    }
  }
}
exports.JSONInput = d;
exports.jsonInputForTargetLanguage = function (e, t, n = false) {
  if (typeof e == 'string') {
    e = (0, a.defined)((0, l.languageNamed)(e, t));
  }
  const i = new r.CompressedJSONFromString(e.dateTimeRecognizer, n);
  return new d(i);
};
exports.InputData = class {
  constructor() {
    this._inputs = new Set();
  }
  addInput(e) {
    this._inputs = this._inputs.add(e);
  }
  getOrAddInput(e, t) {
    let n = (0, i.iterableFind)(this._inputs, (t) => t.kind === e);
    if (n === undefined) {
      n = t();
      this.addInput(n);
    }
    return n;
  }
  async addSource(e, t, n) {
    const i = this.getOrAddInput(e, n);
    await i.addSource(t);
  }
  addSourceSync(e, t, n) {
    this.getOrAddInput(e, n).addSourceSync(t);
  }
  async addTypes(e, t, n, i, r) {
    for (const a of this._inputs) {
      await a.addTypes(e, t, n, i, r);
    }
  }
  addTypesSync(e, t, n, i, r) {
    for (const a of this._inputs) {
      a.addTypesSync(e, t, n, i, r);
    }
  }
  get needIR() {
    return (0, i.iterableSome)(this._inputs, (e) => e.needIR);
  }
  get needSchemaProcessing() {
    return (0, i.iterableSome)(this._inputs, (e) => e.needSchemaProcessing);
  }
  singleStringSchemaSource() {
    const e = (0, i.setFilterMap)(this._inputs, (e) => e.singleStringSchemaSource());
    if (e.size > 1) {
      return (0, a.panic)('We have more than one input with a string schema source');
    } else {
      return (0, i.iterableFirst)(e);
    }
  }
};
