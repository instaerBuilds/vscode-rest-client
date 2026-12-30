Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.expandStrings = undefined;
const i = require('collection-utils');
const r = require('../TypeUtils.js');
const a = require('../support/Support.js');
const s = require('../attributes/TypeAttributes.js');
const o = require('../attributes/StringTypes.js');
const c = 10;
const u = 3 / 4;
function l({ numValues: e, cases: t }) {
  return e >= c && t.size < Math.sqrt(e);
}
function p(e) {
  return e.length === 1 && e[0] === '';
}
exports.expandStrings = function (e, t, n) {
  const c = e.stringTypeMapping;
  const d = Array.from(t.allTypesUnordered()).filter(
    (e) => e.kind === 'string' && (0, r.stringTypesForType)(e).isRestricted
  );
  function h(e) {
    const t = (0, r.stringTypesForType)(e).applyStringTypeMapping(c);
    if (!t.isRestricted) {
      return;
    }
    const s = (0, a.defined)(t.cases);
    if (s.size === 0) {
      return;
    }
    const o = (0, i.iterableReduce)(s.values(), 0, (e, t) => e + t);
    if (n !== 'all') {
      const e = Array.from(s.keys());
      if (p(e)) {
        return;
      }
      if (!(0, i.iterableSome)(e, (e) => /^(\-|\+)?[0-9]+(\.[0-9]+)?$/.test(e) === false)) {
        return;
      }
    }
    return {
      cases: new Set(s.keys()),
      numValues: o
    };
  }
  const f = new Map();
  const m = [];
  if (n !== 'none') {
    for (const b of d) {
      const y = h(b);
      if (y !== undefined) {
        f.set(b, y);
      }
    }
    function v(e, t) {
      return m.findIndex((n) =>
        (function (e, t, n) {
          const r = n ? e.size : Math.min(e.size, t.size);
          return (0, i.setIntersect)(e, t).size >= r * u;
        })(e, n, t)
      );
    }
    for (const g of Array.from(f.keys())) {
      const w = (0, a.defined)(f.get(g));
      const k = w.cases;
      if (n === 'all') {
        m.push(k);
      } else {
        if (!l(w)) {
          continue;
        }
        const j = v(k, false);
        if (j >= 0) {
          m[j] = (0, i.setUnion)(m[j], k);
        } else {
          m.push(k);
        }
      }
      f.delete(g);
    }
    if (n === 'all') {
      (0, a.assert)(f.size === 0);
    }
    for (const [, x] of f.entries()) {
      if (x.numValues < 5) {
        continue;
      }
      const E = v(x.cases, true);
      if (E >= 0) {
        m[E] = (0, i.setUnion)(m[E], x.cases);
      }
    }
  }
  return t.rewrite(
    'expand strings',
    c,
    false,
    d.map((e) => [e]),
    e.debugPrintReconstitution,
    function (e, t, u) {
      (0, a.assert)(e.size === 1);
      const l = (0, a.defined)((0, i.iterableFirst)(e));
      const d = (0, r.stringTypesForType)(l);
      const h = (0, i.mapFilter)(l.getAttributes(), (e) => e !== d);
      const f = d.applyStringTypeMapping(c);
      if (!f.isRestricted) {
        return t.getStringType(h, o.StringTypes.unrestricted, u);
      }
      const v = n === 'all' ? i.areEqual : i.setIsSuperset;
      const b = [];
      const y = (0, a.defined)(f.cases);
      if (y.size > 0) {
        const e = new Set(y.keys());
        const i = m.find((t) => v(t, e));
        if (n === 'none' || p(Array.from(e)) || i === undefined) {
          return t.getStringType(h, o.StringTypes.unrestricted, u);
        }
        b.push(t.getEnumType(s.emptyTypeAttributes, i));
      }
      const g = f.transformations;
      if (b.length === 0 && g.size === 1) {
        const e = (0, a.defined)((0, i.iterableFirst)(g));
        return t.getPrimitiveType(e, h, u);
      }
      b.push(...Array.from(g).map((e) => t.getPrimitiveType(e)));
      (0, a.assert)(b.length > 0, 'We got an empty string type');
      return t.getUnionType(h, new Set(b), u);
    }
  );
};
