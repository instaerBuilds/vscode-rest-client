Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.flattenUnions = undefined;
const i = require('collection-utils');
const r = require('../TypeGraph.js');
const a = require('../Type.js');
const s = require('../TypeUtils.js');
const o = require('../support/Support.js');
const c = require('../UnifyClasses.js');
const u = require('../Messages.js');
const l = require('../attributes/TypeAttributes.js');
exports.flattenUnions = function (e, t, n, p, d) {
  let h = false;
  const f = (0, i.setFilter)(e.allTypesUnordered(), (e) => e instanceof a.UnionType);
  const m = (0, i.setFilter)(f, (e) => !e.isCanonical);
  let v = false;
  const b = (0, s.makeGroupsToFlatten)(m, (e) => {
    (0, u.messageAssert)(e.size > 0, 'IRNoEmptyUnions', {});
    return !(0, i.iterableSome)(e, (e) => e instanceof a.IntersectionType) || ((v = true), false);
  });
  return [
    (e = e.rewrite('flatten unions', t, false, b, d, function (t, i, a) {
      const s = new c.UnifyUnionBuilder(i, p, true, (t) => {
        (0, o.assert)(t.length > 0, 'Must have at least one type to build union');
        if ((t = t.map((t) => i.reconstituteType((0, r.derefTypeRef)(t, e)))).length === 1) {
          return t[0];
        } else {
          h = true;
          return i.getUnionType(l.emptyTypeAttributes, new Set(t));
        }
      });
      return (0, c.unifyTypes)(t, l.emptyTypeAttributes, i, s, n, a);
    })),
    !h && !v
  ];
};
