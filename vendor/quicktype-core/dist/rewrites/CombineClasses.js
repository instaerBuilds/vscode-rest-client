Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.combineClasses = undefined;
const i = require('../Type.js');
const r = require('../TypeUtils.js');
const a = require('../support/Support.js');
const s = require('../UnifyClasses.js');
const o = 3 / 4;
function c(e, t, n) {
  const s = e.getProperties();
  const c = t.getProperties();
  if (n) {
    if (s.size !== c.size) {
      return false;
    }
  } else if (s.size < c.size * o || c.size < s.size * o) {
    return false;
  }
  let u;
  let l;
  let p;
  if (s.size > c.size) {
    u = s;
    l = c;
  } else {
    u = c;
    l = s;
  }
  if (n) {
    p = 0;
  } else {
    const e = Math.ceil(u.size * o);
    p = l.size - e;
  }
  (0, a.assert)(p >= 0, 'Max faults negative');
  const d = [];
  let h = 0;
  for (const [e] of l) {
    if (u.has(e)) {
      d.push(e);
    } else {
      h += 1;
      if (h > p) {
        break;
      }
    }
  }
  if (h > p) {
    return false;
  }
  for (const e of d) {
    let t = l.get(e);
    let n = u.get(e);
    if (t === undefined || n === undefined) {
      return (0, a.panic)(`Both classes should have property ${e}`);
    }
    const s = (0, r.nonNullTypeCases)(t.type);
    const o = (0, r.nonNullTypeCases)(n.type);
    if (
      s.size > 0 &&
      o.size > 0 &&
      ((f = s),
      (m = o),
      !(0, i.setOperationCasesEqual)(f, m, true, (e, t) => e.structurallyCompatible(t, true)))
    ) {
      return false;
    }
  }
  var f;
  var m;
  return true;
}
function u(e, t, n) {
  for (const n of t.prototypes) {
    if (n.structurallyCompatible(e)) {
      t.members.push(e);
      return true;
    }
  }
  for (const i of t.prototypes) {
    if (c(i, e, n)) {
      t.prototypes.push(e);
      t.members.push(e);
      return true;
    }
  }
  return false;
}
exports.combineClasses = function (e, t, n, o, c, l) {
  const p = e.time('  find similarity cliques', () =>
    (function (e, t, n) {
      const r = Array.from(e.allNamedTypesSeparated().objects).filter(
        (e) => e instanceof i.ClassType && (n || !e.isFixed)
      );
      const a = [];
      for (const e of r) {
        let n;
        for (let i = 0; i < a.length; i++) {
          if (u(e, a[i], t)) {
            n = i;
            break;
          }
        }
        if (n === undefined) {
          n = a.length;
          a.push({
            members: [e],
            prototypes: [e]
          });
        }
        const i = a[0];
        a[0] = a[n];
        a[n] = i;
      }
      return a.map((e) => e.members).filter((e) => e.length > 1);
    })(t, c, false)
  );
  return t.rewrite('combine classes', e.stringTypeMapping, n, p, l, function (e, t, n) {
    (0, a.assert)(e.size > 0, "Clique can't be empty");
    const i = (0, r.combineTypeAttributesOfTypes)('union', e);
    return (0, s.unifyTypes)(e, i, t, (0, s.unionBuilderForUnification)(t, false, false, o), o, n);
  });
};
