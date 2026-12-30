Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.replaceObjectType = undefined;
const i = require('collection-utils');
const r = require('../support/Support.js');
const a = require('../attributes/TypeAttributes.js');
exports.replaceObjectType = function (e, t, n, s, o) {
  const c = (0, i.setFilter)(e.allTypesUnordered(), (e) => e.kind === 'object');
  const u = s
    ? (0, i.setFilter)(
        c,
        (e) => e.getProperties().size === 0 || e.getAdditionalProperties() === undefined
      )
    : c;
  const l = Array.from(u).map((e) => [e]);
  return e.rewrite('replace object type', t, false, l, o, function (e, t, n) {
    const s = (0, r.defined)((0, i.iterableFirst)(e));
    const o = s.getAttributes();
    const c = s.getProperties();
    const u = s.getAdditionalProperties();
    function l() {
      return t.getUniqueClassType(
        o,
        true,
        (0, i.mapMap)(c, (e) =>
          t.makeClassProperty(t.reconstituteTypeRef(e.typeRef), e.isOptional)
        ),
        n
      );
    }
    if (u === undefined) {
      return l();
    }
    if (c.size === 0) {
      return t.getMapType(o, t.reconstituteType((0, r.defined)(u)), n);
    }
    if (u.kind === 'any') {
      t.setLostTypeAttributes();
      return l();
    }
    const p = (0, i.setMap)(c.values(), (e) => e.type).add(u);
    let d = t.lookupTypeRefs(Array.from(p).map((e) => e.typeRef));
    if (d === undefined) {
      const e = (0, i.setMap)(p, (e) => t.reconstituteType(e));
      d = t.getUniqueUnionType(a.emptyTypeAttributes, new Set(e));
    }
    return t.getMapType(o, d, n);
  });
};
