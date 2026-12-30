Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.patternForType =
  exports.patternAttributeProducer =
  exports.patternTypeAttributeKind =
  exports.PatternTypeAttributeKind =
  exports.minMaxLengthForType =
  exports.minMaxValueForType =
  exports.minMaxLengthAttributeProducer =
  exports.minMaxAttributeProducer =
  exports.minMaxLengthTypeAttributeKind =
  exports.minMaxTypeAttributeKind =
  exports.MinMaxConstraintTypeAttributeKind =
    undefined;
const i = require('./TypeAttributes.js');
const r = require('../support/Support.js');
const a = require('../Messages.js');
function s(e) {
  const [t, n] = e;
  if (typeof t == 'number' && typeof n == 'number' && t > n) {
    return (0, a.messageError)('MiscInvalidMinMaxConstraint', {
      min: t,
      max: n
    });
  } else if (t !== undefined || n !== undefined) {
    return e;
  } else {
    return undefined;
  }
}
class o extends i.TypeAttributeKind {
  constructor(e, t, n, i) {
    super(e);
    this._typeKinds = t;
    this._minSchemaProperty = n;
    this._maxSchemaProperty = i;
  }
  get inIdentity() {
    return true;
  }
  combine(e) {
    (0, r.assert)(e.length > 0);
    let [t, n] = e[0];
    for (let i = 1; i < e.length; i++) {
      const [r, a] = e[i];
      t = typeof t == 'number' && typeof r == 'number' ? Math.min(t, r) : undefined;
      n = typeof n == 'number' && typeof a == 'number' ? Math.max(n, a) : undefined;
    }
    return s([t, n]);
  }
  intersect(e) {
    (0, r.assert)(e.length > 0);
    let [t, n] = e[0];
    for (let i = 1; i < e.length; i++) {
      const [r, a] = e[i];
      if (typeof t == 'number' && typeof r == 'number') {
        t = Math.max(t, r);
      } else if (t === undefined) {
        t = r;
      }
      if (typeof n == 'number' && typeof a == 'number') {
        n = Math.min(n, a);
      } else if (n === undefined) {
        n = a;
      }
    }
    return s([t, n]);
  }
  makeInferred(e) {}
  addToSchema(e, t, n) {
    if (this._typeKinds.has(t.kind)) {
      return;
    }
    const [i, r] = n;
    if (i !== undefined) {
      e[this._minSchemaProperty] = i;
    }
    if (r !== undefined) {
      e[this._maxSchemaProperty] = r;
    }
  }
  stringify([e, t]) {
    return `${e}-${t}`;
  }
}
function c(e, t, n) {
  if (typeof e != 'object') {
    return;
  }
  let i;
  let r;
  if (typeof e[t] == 'number') {
    i = e[t];
  }
  if (typeof e[n] == 'number') {
    r = e[n];
  }
  if (i !== undefined || r !== undefined) {
    return [i, r];
  } else {
    return undefined;
  }
}
exports.MinMaxConstraintTypeAttributeKind = o;
exports.minMaxTypeAttributeKind = new o(
  'minMax',
  new Set(['integer', 'double']),
  'minimum',
  'maximum'
);
exports.minMaxLengthTypeAttributeKind = new o(
  'minMaxLength',
  new Set(['string']),
  'minLength',
  'maxLength'
);
exports.minMaxAttributeProducer = function (e, n, i) {
  if (!i.has('number') && !i.has('integer')) {
    return;
  }
  const r = c(e, 'minimum', 'maximum');
  if (r !== undefined) {
    return {
      forNumber: exports.minMaxTypeAttributeKind.makeAttributes(r)
    };
  } else {
    return undefined;
  }
};
exports.minMaxLengthAttributeProducer = function (e, n, i) {
  if (!i.has('string')) {
    return;
  }
  const r = c(e, 'minLength', 'maxLength');
  if (r !== undefined) {
    return {
      forString: exports.minMaxLengthTypeAttributeKind.makeAttributes(r)
    };
  } else {
    return undefined;
  }
};
exports.minMaxValueForType = function (e) {
  return exports.minMaxTypeAttributeKind.tryGetInAttributes(e.getAttributes());
};
exports.minMaxLengthForType = function (e) {
  return exports.minMaxLengthTypeAttributeKind.tryGetInAttributes(e.getAttributes());
};
class u extends i.TypeAttributeKind {
  constructor() {
    super('pattern');
  }
  get inIdentity() {
    return true;
  }
  combine(e) {
    (0, r.assert)(e.length > 0);
    return e.map((e) => `(${e})`).join('|');
  }
  intersect(e) {}
  makeInferred(e) {}
  addToSchema(e, t, n) {
    if (t.kind === 'string') {
      e.pattern = n;
    }
  }
}
exports.PatternTypeAttributeKind = u;
exports.patternTypeAttributeKind = new u();
exports.patternAttributeProducer = function (e, n, i) {
  if (typeof e != 'object') {
    return;
  }
  if (!i.has('string')) {
    return;
  }
  const r = e.pattern;
  if (typeof r == 'string') {
    return {
      forString: exports.patternTypeAttributeKind.makeAttributes(r)
    };
  } else {
    return undefined;
  }
};
exports.patternForType = function (e) {
  return exports.patternTypeAttributeKind.tryGetInAttributes(e.getAttributes());
};
