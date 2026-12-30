Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.UnionBuilder = exports.TypeRefUnionAccumulator = exports.UnionAccumulator = undefined;
const i = require('collection-utils');
const r = require('./Type.js');
const a = require('./TypeUtils.js');
const s = require('./attributes/TypeAttributes.js');
const o = require('./support/Support.js');
const c = require('./attributes/StringTypes.js');
function u(e, t, n) {
  e.set(
    t,
    (function (e, t) {
      if (e === undefined) {
        return t;
      } else {
        return (0, s.combineTypeAttributes)('union', e, t);
      }
    })(e.get(t), n)
  );
}
function l(e, t, n) {
  let i = e.get(t);
  if (i === undefined) {
    i = [];
    e.set(t, i);
  }
  i.push(n);
}
function p(e) {
  return (0, i.mapMap)(e, (e) => (0, s.combineTypeAttributes)('union', e));
}
function d(e, t, n) {
  const i = (0, o.defined)(e.get(t));
  e.delete(t);
  u(e, n, i);
}
class h {
  constructor(e) {
    this._conflateNumbers = e;
    this._nonStringTypeAttributes = new Map();
    this._stringTypeAttributes = new Map();
    this.arrayData = [];
    this.objectData = [];
    this._enumCases = new Set();
    this._lostTypeAttributes = false;
  }
  have(e) {
    return this._nonStringTypeAttributes.has(e) || this._stringTypeAttributes.has(e);
  }
  addNone(e) {
    this._lostTypeAttributes = true;
  }
  addAny(e) {
    l(this._nonStringTypeAttributes, 'any', e);
    this._lostTypeAttributes = true;
  }
  addPrimitive(e, t) {
    (0, o.assert)(e !== 'any', 'any must be added with addAny');
    l(this._nonStringTypeAttributes, e, t);
  }
  addFullStringType(e, t) {
    let n;
    if (t === undefined) {
      t = c.stringTypesTypeAttributeKind.tryGetInAttributes(e);
    } else {
      n = c.stringTypesTypeAttributeKind.makeAttributes(t);
    }
    if (t === undefined) {
      t = c.StringTypes.unrestricted;
      n = c.stringTypesTypeAttributeKind.makeAttributes(t);
    }
    const i = this._nonStringTypeAttributes.get('enum');
    if (t.isRestricted) {
      (0, o.assert)(
        i === undefined,
        "We can't add both an enum as well as a restricted string type to a union builder"
      );
    }
    l(this._stringTypeAttributes, 'string', e);
    if (n !== undefined) {
      l(this._stringTypeAttributes, 'string', n);
    }
  }
  addStringType(e, t, n) {
    if (e !== 'string') {
      l(this._stringTypeAttributes, e, t);
      if (n !== undefined) {
        l(this._stringTypeAttributes, e, c.stringTypesTypeAttributeKind.makeAttributes(n));
      }
    } else {
      this.addFullStringType(t, n);
    }
  }
  addArray(e, t) {
    this.arrayData.push(e);
    l(this._nonStringTypeAttributes, 'array', t);
  }
  addObject(e, t) {
    this.objectData.push(e);
    l(this._nonStringTypeAttributes, 'object', t);
  }
  addEnum(e, t) {
    if (this._stringTypeAttributes.get('string') === undefined) {
      l(this._nonStringTypeAttributes, 'enum', t);
      (0, i.setUnionInto)(this._enumCases, e);
    } else {
      l(this._stringTypeAttributes, 'string', t);
    }
  }
  addStringCases(e, t) {
    this.addFullStringType(t, c.StringTypes.fromCases(e));
  }
  addStringCase(e, t, n) {
    this.addFullStringType(n, c.StringTypes.fromCase(e, t));
  }
  get enumCases() {
    return this._enumCases;
  }
  getMemberKinds() {
    (0, o.assert)(
      !this.have('enum') || !this.have('string'),
      "We can't have both strings and enums in the same union"
    );
    let e = (0, i.mapMerge)(p(this._nonStringTypeAttributes), p(this._stringTypeAttributes));
    if (e.size === 0) {
      return new Map([['none', s.emptyTypeAttributes]]);
    }
    if (this._nonStringTypeAttributes.has('any')) {
      (0, o.assert)(this._lostTypeAttributes, "This had to be set when we added 'any'");
      const t = (0, s.combineTypeAttributes)('union', Array.from(e.values()));
      return new Map([['any', t]]);
    }
    if (this._conflateNumbers && this.have('integer') && this.have('double')) {
      d(e, 'integer', 'double');
    }
    if (this.have('map')) {
      d(e, 'map', 'class');
    }
    return e;
  }
  get lostTypeAttributes() {
    return this._lostTypeAttributes;
  }
}
exports.UnionAccumulator = h;
class f {
  getAttributes() {
    return s.emptyTypeAttributes;
  }
}
exports.TypeRefUnionAccumulator = class extends h {
  addType(e, t) {
    (0, a.matchTypeExhaustive)(
      e,
      (e) => this.addNone(t),
      (e) => this.addAny(t),
      (e) => this.addPrimitive('null', t),
      (e) => this.addPrimitive('bool', t),
      (e) => this.addPrimitive('integer', t),
      (e) => this.addPrimitive('double', t),
      (e) => this.addStringType('string', t),
      (e) => this.addArray(e.items.typeRef, t),
      (e) => this.addObject(e.typeRef, t),
      (e) => this.addObject(e.typeRef, t),
      (e) => this.addObject(e.typeRef, t),
      (e) => this.addEnum(e.cases, t),
      (e) => (0, o.panic)('The unions should have been eliminated in attributesForTypesInUnion'),
      (e) => this.addStringType(e.kind, t)
    );
  }
  addTypes(e) {
    const [t, n] = (function (e) {
      const t = new Map();
      const n = new Map();
      const a = new Set();
      let c = new Set();
      function u(e, s, o) {
        if (e instanceof r.UnionType) {
          a.add(e);
          if (o) {
            c = c.add(e);
          }
          o = o && e.members.size === 1;
          s.push(e);
          for (const t of e.members) {
            u(t, s, o);
          }
          s.pop();
        } else {
          (0, i.mapUpdateInto)(t, e, (e) =>
            e === undefined ? new Set(s) : (0, i.setUnionInto)(e, s)
          );
          for (const t of s) {
            (0, i.mapUpdateInto)(n, t, (t) => (t === undefined ? new Set([e]) : t.add(e)));
          }
        }
      }
      const l = [new f()];
      const p = Array.from(e);
      for (const e of p) {
        u(e, l, p.length === 1);
      }
      const d = (0, i.mapMap)(t, (e, t) => {
        const i = Array.from(e).filter((e) => (0, o.defined)(n.get(e)).size === 1);
        (0, o.assert)(
          i.every((e) => (0, o.defined)(n.get(e)).has(t)),
          'We messed up bookkeeping'
        );
        const r = i.map((e) => e.getAttributes());
        return (0, s.combineTypeAttributes)('union', [t.getAttributes()].concat(r));
      });
      const h = Array.from(a).map((e) => {
        const t = n.get(e);
        if (t !== undefined && t.size === 1) {
          return s.emptyTypeAttributes;
        }
        const i = e.getAttributes();
        if (c.has(e)) {
          return i;
        } else {
          return (0, s.makeTypeAttributesInferred)(i);
        }
      });
      return [d, (0, s.combineTypeAttributes)('union', h)];
    })(e);
    for (const [e, n] of t) {
      this.addType(e, n);
    }
    return n;
  }
};
exports.UnionBuilder = class {
  constructor(e) {
    this.typeBuilder = e;
  }
  makeTypeOfKind(e, t, n, i) {
    switch (t) {
      case 'string':
        return this.typeBuilder.getStringType(n, undefined, i);
      case 'enum':
        return this.typeBuilder.getEnumType(n, e.enumCases, i);
      case 'object':
        return this.makeObject(e.objectData, n, i);
      case 'array':
        return this.makeArray(e.arrayData, n, i);
      default:
        if ((0, r.isPrimitiveTypeKind)(t)) {
          return this.typeBuilder.getPrimitiveType(t, n, i);
        } else if (t === 'union' || t === 'class' || t === 'map' || t === 'intersection') {
          return (0, o.panic)(`getMemberKinds() shouldn't return ${t}`);
        } else {
          return (0, o.assertNever)(t);
        }
    }
  }
  buildUnion(e, t, n, i) {
    const r = e.getMemberKinds();
    if (e.lostTypeAttributes) {
      this.typeBuilder.setLostTypeAttributes();
    }
    if (r.size === 1) {
      const [[t, a]] = Array.from(r);
      const o = (0, s.combineTypeAttributes)('union', n, (0, s.increaseTypeAttributesDistance)(a));
      return this.makeTypeOfKind(e, t, o, i);
    }
    const a = t ? this.typeBuilder.getUniqueUnionType(n, undefined, i) : undefined;
    const o = [];
    for (const [t, n] of r) {
      o.push(this.makeTypeOfKind(e, t, n, undefined));
    }
    const c = new Set(o);
    if (a !== undefined) {
      this.typeBuilder.setSetOperationMembers(a, c);
      return a;
    } else {
      return this.typeBuilder.getUnionType(n, c, i);
    }
  }
};
