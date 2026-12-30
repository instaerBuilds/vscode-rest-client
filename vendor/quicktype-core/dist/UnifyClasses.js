Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.unifyTypes = exports.unionBuilderForUnification = exports.UnifyUnionBuilder = undefined;
const i = require('collection-utils');
const r = require('./Type.js');
const a = require('./TypeUtils.js');
const s = require('./UnionBuilder.js');
const o = require('./support/Support.js');
const c = require('./attributes/TypeAttributes.js');
const u = require('./TypeGraph.js');
class l extends s.UnionBuilder {
  constructor(e, t, n, i) {
    super(e);
    this._makeObjectTypes = t;
    this._makeClassesFixed = n;
    this._unifyTypes = i;
  }
  makeObject(e, t, n) {
    const r = this.typeBuilder.lookupTypeRefs(e, n);
    if (r !== undefined) {
      (0, o.assert)(n === undefined || r === n, 'The forwarding ref must be consumed');
      this.typeBuilder.addAttributes(r, t);
      return r;
    }
    if (e.length === 1) {
      return this.typeBuilder.reconstituteTypeRef(e[0], t, n);
    }
    const s = e.map((e) => (0, a.assertIsObject)((0, u.derefTypeRef)(e, this.typeBuilder)));
    const {
      hasProperties: c,
      hasAdditionalProperties: l,
      hasNonAnyAdditionalProperties: p
    } = (function (e) {
      let t = false;
      let n = false;
      let i = false;
      for (const r of e) {
        if (r.getProperties().size > 0) {
          t = true;
        }
        const e = r.getAdditionalProperties();
        if (e !== undefined) {
          n = true;
          if (e.kind !== 'any') {
            i = true;
          }
        }
      }
      return {
        hasProperties: t,
        hasAdditionalProperties: n,
        hasNonAnyAdditionalProperties: i
      };
    })(s);
    if (!this._makeObjectTypes && (p || (!c && l))) {
      const e = new Set();
      for (const t of s) {
        (0, i.setUnionInto)(
          e,
          Array.from(t.getProperties().values()).map((e) => e.typeRef)
        );
      }
      const n = new Set(
        s
          .filter((e) => e.getAdditionalProperties() !== undefined)
          .map((e) => (0, o.defined)(e.getAdditionalProperties()).typeRef)
      );
      (0, i.setUnionInto)(e, n);
      return this.typeBuilder.getMapType(t, this._unifyTypes(Array.from(e)));
    }
    {
      const [e, r, a] = (function (e, t, n) {
        let r = new Set();
        for (const t of e) {
          (0, i.setUnionInto)(r, t.getProperties().keys());
        }
        let a;
        let s = Array.from(r).map((e) => [e, new Set(), false]);
        for (const t of e) {
          let e = t.getAdditionalProperties();
          if (e !== undefined) {
            if (a === undefined) {
              a = new Set();
            }
            if (e !== undefined) {
              a.add(e);
            }
          }
          for (let n = 0; n < s.length; n++) {
            let [i, r, a] = s[n];
            const o = t.getProperties().get(i);
            if (o === undefined) {
              a = true;
              if (e !== undefined && e.kind !== 'any') {
                r.add(e);
              }
            } else {
              if (o.isOptional) {
                a = true;
              }
              r.add(o.type);
            }
            s[n][2] = a;
          }
        }
        const o = a === undefined ? undefined : n(a);
        const c = s.map(([e, i, r]) => [e, t.makeClassProperty(n(i), r)]);
        return [new Map(c), o, false];
      })(s, this.typeBuilder, (e) => {
        (0, o.assert)(e.size > 0, 'Property has no type');
        return this._unifyTypes(Array.from(e).map((e) => e.typeRef));
      });
      if (a) {
        this.typeBuilder.setLostTypeAttributes();
      }
      if (this._makeObjectTypes) {
        return this.typeBuilder.getUniqueObjectType(t, e, r, n);
      } else {
        (0, o.assert)(r === undefined, 'We have additional properties but want to make a class');
        return this.typeBuilder.getUniqueClassType(t, this._makeClassesFixed, e, n);
      }
    }
  }
  makeArray(e, t, n) {
    return this.typeBuilder.getArrayType(t, this._unifyTypes(e), n);
  }
}
function p(e, t, n, a, u, l) {
  t = n.reconstituteTypeAttributes(t);
  if (e.size === 0) {
    return (0, o.panic)('Cannot unify empty set of types');
  }
  if (e.size === 1) {
    const a = (0, o.defined)((0, i.iterableFirst)(e));
    if (!(a instanceof r.UnionType)) {
      return n.reconstituteTypeRef(a.typeRef, t, l);
    }
  }
  const p = Array.from(e).map((e) => e.typeRef);
  const d = n.lookupTypeRefs(p, l);
  if (d !== undefined) {
    n.addAttributes(d, t);
    return d;
  }
  const h = new s.TypeRefUnionAccumulator(u);
  const f = n.reconstituteTypeAttributes(h.addTypes(e));
  t = (0, c.combineTypeAttributes)('union', t, f);
  return n.withForwardingRef(l, (e) => {
    n.registerUnion(p, e);
    return a.buildUnion(h, false, t, e);
  });
}
exports.UnifyUnionBuilder = l;
exports.unionBuilderForUnification = function e(t, n, i, r) {
  return new l(t, n, i, (a) =>
    p(new Set(a.map((e) => (0, u.derefTypeRef)(e, t))), c.emptyTypeAttributes, t, e(t, n, i, r), r)
  );
};
exports.unifyTypes = p;
