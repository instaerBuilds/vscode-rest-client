Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.inferMaps = undefined;
const i = require('collection-utils');
const r = require('../Type.js');
const a = require('../TypeUtils.js');
const s = require('../support/Support.js');
const o = require('../UnifyClasses.js');
const c = require('../MarkovChain.js');
const u = 20;
const l = 50;
let p;
function d(e) {
  if (p === undefined) {
    p = (0, c.load)();
  }
  return (0, c.evaluate)(p, e);
}
function h(e) {
  const t = e.size;
  if (t < 2) {
    return;
  }
  if ((0, i.iterableEvery)(e.keys(), (e) => /^[0-9]+$/.test(e))) {
    return (0, i.setMap)(e.values(), (e) => e.type);
  }
  if (
    t < l &&
    (0, i.iterableEvery)(
      e.values(),
      (e) => (0, r.isPrimitiveStringTypeKind)(e.type.kind) || e.type.kind === 'null'
    )
  ) {
    return;
  }
  if (t < u) {
    const n = Array.from(e.keys())
      .map(d)
      .reduce((e, t) => e * t, 1);
    const i = Math.pow(n, 1 / t);
    const r = 5;
    const a = Math.pow(22, r);
    if (i > Math.pow(t + 2, r) / a + (0.0025 - Math.pow(3, r) / a)) {
      return;
    }
  }
  let n;
  const s = new Set();
  let o = true;
  for (const [, t] of e) {
    const e = (0, a.removeNullFromType)(t.type)[1];
    if (e.size > 0) {
      if (n !== undefined) {
        if (
          !(0, r.setOperationCasesEqual)(e, n, true, (e, t) => e.structurallyCompatible(t, true))
        ) {
          o = false;
          break;
        }
      } else {
        n = e;
      }
    }
    s.add(t.type);
  }
  if (o) {
    return s;
  } else {
    return undefined;
  }
}
exports.inferMaps = function (e, t, n, a) {
  const c = Array.from(e.allNamedTypesSeparated().objects).filter(
    (e) => e instanceof r.ClassType && !e.isFixed && h(e.getProperties()) !== undefined
  );
  return e.rewrite(
    'infer maps',
    t,
    false,
    c.map((e) => [e]),
    a,
    function (e, t, r) {
      const a = (0, s.defined)((0, i.iterableFirst)(e));
      const c = h(a.getProperties());
      if (c === undefined) {
        return (0, s.panic)(`We shouldn't be replacing class ${a.getCombinedName()} with a map`);
      } else {
        return t.getMapType(
          a.getAttributes(),
          (0, o.unifyTypes)(
            c,
            a.getAttributes(),
            t,
            (0, o.unionBuilderForUnification)(t, false, false, n),
            n
          ),
          r
        );
      }
    }
  );
};
