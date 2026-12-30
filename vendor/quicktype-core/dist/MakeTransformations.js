Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.makeTransformations = undefined;
const i = require('collection-utils');
require('./TypeGraph.js');
const r = require('./Type.js');
const a = require('./support/Support.js');
const s = require('./Transformers.js');
const o = require('./attributes/TypeAttributes.js');
const c = require('./attributes/StringTypes.js');
const u = require('./attributes/Constraints.js');
function l(e, t, n, i) {
  const r = new s.Transformation(e, t, n);
  if (i) {
    r.debugPrint();
    r.reverse.debugPrint();
  }
  return s.transformationTypeAttributeKind.makeAttributes(r);
}
function p(e, t, n, i) {
  const r = Array.from(t.cases)
    .sort()
    .map((t) => new s.StringMatchTransformer(e, n, new s.StringProducerTransformer(e, n, i, t), t));
  return new s.ChoiceTransformer(e, n, r);
}
exports.makeTransformations = function (e, t, n) {
  const d = (0, i.setFilter)(t.allTypesUnordered(), (e) => {
    if (n.needsTransformerForType(e)) {
      return true;
    }
    if (!(e instanceof r.UnionType)) {
      return false;
    }
    const t = e.stringTypeMembers;
    return !(t.size <= 1) && (0, i.iterableSome)(t, (e) => n.needsTransformerForType(e));
  });
  const h = Array.from(d).map((e) => [e]);
  return t.rewrite(
    'make-transformations',
    e.stringTypeMapping,
    false,
    h,
    e.debugPrintReconstitution,
    function (t, n, h) {
      const f = (0, a.defined)((0, i.iterableFirst)(t));
      if (f instanceof r.UnionType) {
        return (function (e, t, n, d, h) {
          const f = t.typeGraph;
          (0, a.assert)(e.members.size > 0, "We can't have empty unions");
          let m = o.emptyTypeAttributes;
          function v(n) {
            if ((0, r.isPrimitiveStringTypeKind)(n.kind)) {
              const i = (0, r.targetTypeKindForTransformedStringTypeKind)(n.kind);
              if (i !== undefined) {
                const r = e.findMember(i);
                m = (0, o.combineTypeAttributes)('union', m, n.getAttributes());
                if (r !== undefined) {
                  return t.reconstituteType(r);
                } else {
                  return t.getPrimitiveType(i);
                }
              }
            }
            return t.reconstituteType(n);
          }
          const b = (0, i.mapMapEntries)(e.members.entries(), (e) => [e.kind, v(e)]);
          const y = new Set(b.values());
          const g = y.size > 1;
          if (!g) {
            t.setLostTypeAttributes();
          }
          const w = g
            ? t.getUnionType(e.getAttributes(), y)
            : (0, a.defined)((0, i.iterableFirst)(y));
          function k(e) {
            return (0, a.defined)(b.get(e));
          }
          function j(e) {
            if (g) {
              return new s.UnionInstantiationTransformer(f, e);
            }
          }
          function x(t) {
            if (e.findMember(t) === undefined) {
              return;
            }
            const n = k(t);
            return new s.DecodingTransformer(f, n, j(n));
          }
          let E;
          function S() {
            if (E === undefined) {
              E = t.getStringType(o.emptyTypeAttributes, c.StringTypes.unrestricted);
            }
            return E;
          }
          function T(e) {
            const t = k(e.kind);
            if (e.kind === 'string') {
              const n = (0, u.minMaxLengthForType)(e);
              if (n === undefined) {
                return j(t);
              }
              const [i, r] = n;
              return new s.MinMaxLengthCheckTransformer(f, S(), j(t), i, r);
            }
            if (e instanceof r.EnumType && d.has(e)) {
              return p(f, e, S(), j(t));
            } else {
              return new s.ParseStringTransformer(f, S(), j(t));
            }
          }
          const O = (0, i.arraySortByInto)(Array.from(e.stringTypeMembers), (e) => e.kind);
          let _;
          if (O.length === 0) {
            _ = undefined;
          } else if (O.length === 1) {
            const e = O[0];
            _ = new s.DecodingTransformer(f, S(), T(e));
          } else {
            _ = new s.DecodingTransformer(
              f,
              S(),
              new s.ChoiceTransformer(
                f,
                S(),
                O.map((e) => (0, a.defined)(T(e)))
              )
            );
          }
          const D = x('class');
          const C = x('map');
          (0, a.assert)(
            D === undefined || C === undefined,
            "Can't have both class and map in a transformed union"
          );
          const N = D !== undefined ? D : C;
          const A = new s.DecodingChoiceTransformer(
            f,
            t.getPrimitiveType('any'),
            x('null'),
            x('integer'),
            x('double'),
            x('bool'),
            _,
            x('array'),
            N
          );
          const R = l(f, w, A, h);
          return t.getPrimitiveType('any', (0, o.combineTypeAttributes)('union', R, m), n);
        })(f, n, h, d, e.debugPrintTransformations);
      } else if (f instanceof r.ArrayType) {
        return (function (e, t, n, i) {
          const r = t.getPrimitiveType('any');
          const a = t.getArrayType(o.emptyTypeAttributes, r);
          const c = t.reconstituteType(e.items);
          const u = new s.ArrayDecodingTransformer(
            t.typeGraph,
            a,
            undefined,
            c,
            new s.DecodingTransformer(t.typeGraph, r, undefined)
          );
          const p = t.getArrayType(t.reconstituteTypeAttributes(e.getAttributes()), c);
          const d = l(t.typeGraph, p, u, i);
          return t.getArrayType(d, r, n);
        })(f, n, h, e.debugPrintTransformations);
      } else if (f instanceof r.EnumType) {
        return (function (e, t, n, i) {
          const r = t.getStringType(o.emptyTypeAttributes, c.StringTypes.unrestricted);
          const a = new s.DecodingTransformer(t.typeGraph, r, p(t.typeGraph, e, r));
          const u = t.getEnumType(e.getAttributes(), e.cases);
          const d = l(t.typeGraph, u, a, i);
          return t.getStringType(d, c.StringTypes.unrestricted, n);
        })(f, n, h, e.debugPrintTransformations);
      } else if (f.kind === 'string') {
        return (function (e, t, n, i) {
          const [r, p] = (0, a.defined)((0, u.minMaxLengthForType)(e));
          const d = t.reconstituteTypeAttributes(e.getAttributes());
          const h = t.getStringType(o.emptyTypeAttributes, c.StringTypes.unrestricted);
          const f = new s.DecodingTransformer(
            t.typeGraph,
            h,
            new s.MinMaxLengthCheckTransformer(t.typeGraph, h, undefined, r, p)
          );
          const m = l(t.typeGraph, t.getStringType(d, undefined), f, i);
          return t.getStringType(m, c.StringTypes.unrestricted, n);
        })(f, n, h, e.debugPrintTransformations);
      } else if ((0, r.isNumberTypeKind)(f.kind)) {
        return (function (e, t, n, i) {
          const r = t.getStringType(o.emptyTypeAttributes, c.StringTypes.unrestricted);
          const [p, d] = (0, a.defined)((0, u.minMaxValueForType)(e));
          const h = new s.DecodingTransformer(
            t.typeGraph,
            r,
            new s.MinMaxValueTransformer(t.typeGraph, r, undefined, p, d)
          );
          const f = t.reconstituteTypeAttributes(e.getAttributes());
          const m = l(t.typeGraph, t.getPrimitiveType('double', f, undefined), h, i);
          return t.getPrimitiveType('double', m, n);
        })(f, n, h, e.debugPrintTransformations);
      } else if ((0, r.isPrimitiveStringTypeKind)(f.kind)) {
        return (function (e, t, n, a, u) {
          const p = n.reconstituteTypeAttributes(e.getAttributes());
          const d = (0, i.withDefault)((0, r.targetTypeKindForTransformedStringTypeKind)(t), t);
          const h = n.getStringType(o.emptyTypeAttributes, c.StringTypes.unrestricted);
          const f = new s.DecodingTransformer(
            n.typeGraph,
            h,
            new s.ParseStringTransformer(n.typeGraph, h, undefined)
          );
          const m = l(n.typeGraph, n.getPrimitiveType(d, p), f, u);
          return n.getStringType(m, c.StringTypes.unrestricted, a);
        })(f, f.kind, n, h, e.debugPrintTransformations);
      } else {
        return (0, a.panic)(`Cannot make transformation for type ${f.kind}`);
      }
    }
  );
};
