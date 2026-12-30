Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.inferTransformedStringTypeKindForString =
  exports.stringTypesTypeAttributeKind =
  exports.StringTypes =
    undefined;
const i = require('collection-utils');
const r = require('./TypeAttributes.js');
const a = require('../support/Support.js');
const s = require('../TypeBuilder.js');
class o {
  constructor(e, t) {
    this.cases = e;
    this.transformations = t;
    if (e === undefined) {
      (0, a.assert)(
        t.size === 0,
        "We can't have an unrestricted string that also allows transformations"
      );
    }
  }
  static fromCase(e, t) {
    return new o(new Map([[e, t]]), new Set());
  }
  static fromCases(e) {
    const t = {};
    for (const n of e) {
      t[n] = 1;
    }
    return new o(new Map(e.map((e) => [e, 1])), new Set());
  }
  get isRestricted() {
    return this.cases !== undefined;
  }
  union(e, t) {
    if (this.cases === undefined) {
      return this;
    }
    const n = new Map(this.cases);
    const r = new Set(this.transformations);
    for (let a = t; a < e.length; a++) {
      const t = e[a];
      if (t.cases === undefined) {
        return t;
      }
      (0, i.mapMergeWithInto)(n, (e, t) => e + t, t.cases);
      (0, i.setUnionInto)(r, t.transformations);
    }
    return new o(n, r);
  }
  intersect(e, t) {
    let n = this.cases;
    let r = this.transformations;
    for (let s = t; s < e.length; s++) {
      const t = e[s];
      if (n === undefined) {
        n = (0, i.definedMap)(t.cases, (e) => new Map(e));
      } else if (t.cases !== undefined) {
        const e = n;
        const r = t.cases;
        n = (0, i.mapMap)((0, i.setIntersect)(e.keys(), new Set(r.keys())).entries(), (t) =>
          Math.min((0, a.defined)(e.get(t)), (0, a.defined)(r.get(t)))
        );
      }
      r = (0, i.setIntersect)(r, t.transformations);
    }
    return new o(n, r);
  }
  applyStringTypeMapping(e) {
    if (!this.isRestricted) {
      return this;
    }
    const t = new Set();
    for (const n of this.transformations) {
      const i = (0, s.stringTypeMappingGet)(e, n);
      if (i === 'string') {
        return o.unrestricted;
      }
      t.add(i);
    }
    return new o(this.cases, new Set(t));
  }
  equals(e) {
    return (
      e instanceof o &&
      (0, i.areEqual)(this.cases, e.cases) &&
      (0, i.areEqual)(this.transformations, e.transformations)
    );
  }
  hashCode() {
    let e = (0, i.hashCodeOf)(this.cases);
    e = (0, i.addHashCode)(e, (0, i.hashCodeOf)(this.transformations));
    return e;
  }
  toString() {
    const e = [];
    const t = this.cases;
    if (t === undefined) {
      e.push('unrestricted');
    } else {
      const n = (0, i.iterableFirst)(t.keys());
      if (n === undefined) {
        e.push('enum with no cases');
      } else {
        e.push(`${t.size.toString()} enums: ${n} (${t.get(n)}), ...`);
      }
    }
    return e.concat(Array.from(this.transformations)).join(',');
  }
}
exports.StringTypes = o;
o.unrestricted = new o(undefined, new Set());
class c extends r.TypeAttributeKind {
  constructor() {
    super('stringTypes');
  }
  get inIdentity() {
    return true;
  }
  requiresUniqueIdentity(e) {
    return e.cases !== undefined && e.cases.size > 0;
  }
  combine(e) {
    (0, a.assert)(e.length > 0);
    return e[0].union(e, 1);
  }
  intersect(e) {
    (0, a.assert)(e.length > 0);
    return e[0].intersect(e, 1);
  }
  makeInferred(e) {}
  stringify(e) {
    return e.toString();
  }
}
exports.stringTypesTypeAttributeKind = new c();
const u = /^(0|-?[1-9]\d*)$/;
const l = -2147483648;
const p = -(l + 1);
const d = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const h = /^(https?|ftp):\/\/[^{}]+$/;
exports.inferTransformedStringTypeKindForString = function (e, t) {
  if (e.length !== 0 && !('0123456789-abcdefth'.indexOf(e[0]) < 0)) {
    if (t.isDate(e)) {
      return 'date';
    } else if (t.isTime(e)) {
      return 'time';
    } else if (t.isDateTime(e)) {
      return 'date-time';
    } else if (
      (function (e) {
        if (e.match(u) === null) {
          return false;
        }
        const t = parseInt(e, 10);
        return t >= l && t <= p;
      })(e)
    ) {
      return 'integer-string';
    } else if (e === 'false' || e === 'true') {
      return 'bool-string';
    } else if (
      (function (e) {
        return e.match(d) !== null;
      })(e)
    ) {
      return 'uuid';
    } else if (
      (function (e) {
        return e.match(h) !== null;
      })(e)
    ) {
      return 'uri';
    } else {
      return undefined;
    }
  }
};
