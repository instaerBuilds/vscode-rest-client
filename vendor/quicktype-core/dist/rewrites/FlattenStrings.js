Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.flattenStrings = undefined;
const i = require('collection-utils');
const r = require('../TypeUtils.js');
const a = require('../support/Support.js');
const s = require('../attributes/TypeAttributes.js');
function o(e) {
  const t = e.stringTypeMembers;
  if (t.size <= 1) {
    return;
  }
  const n = e.findMember('string');
  if (n !== undefined) {
    (0, a.assert)(
      !(0, r.stringTypesForType)(n).isRestricted,
      'We must only flatten strings if we have no restriced strings'
    );
    return t;
  } else {
    return undefined;
  }
}
function c(e, t, n) {
  (0, a.assert)(e.size === 1);
  const c = (0, a.defined)((0, i.iterableFirst)(e));
  const u = (0, a.defined)(o(c));
  const l = (0, r.combineTypeAttributesOfTypes)('union', u);
  const p = [];
  for (const e of c.members) {
    if (!u.has(e)) {
      p.push(t.reconstituteType(e));
    }
  }
  if (p.length === 0) {
    return t.getStringType(
      (0, s.combineTypeAttributes)('union', l, c.getAttributes()),
      undefined,
      n
    );
  } else {
    p.push(t.getStringType(l, undefined));
    return t.getUnionType(c.getAttributes(), new Set(p), n);
  }
}
exports.flattenStrings = function (e, t, n) {
  const i = e.allNamedTypesSeparated().unions;
  const r = Array.from(i)
    .filter(o)
    .map((e) => [e]);
  return e.rewrite('flatten strings', t, false, r, n, c);
};
