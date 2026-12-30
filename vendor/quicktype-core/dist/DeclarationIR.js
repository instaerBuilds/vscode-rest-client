Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.declarationsForGraph =
  exports.cycleBreakerTypesForGraph =
  exports.DeclarationIR =
    undefined;
const i = require('collection-utils');
const r = require('./support/Support.js');
const a = require('./Graph.js');
const s = require('./Messages.js');
class o {
  constructor(e, t) {
    this.forwardedTypes = t;
    this.declarations = Array.from(e);
  }
}
exports.DeclarationIR = o;
exports.cycleBreakerTypesForGraph = function (e, t, n) {
  const i = new Set();
  const a = new Set();
  const s = Array.from(e.topLevels.values());
  function o(e, c) {
    if (!i.has(e)) {
      if (t(e)) {
        for (const t of e.getChildren()) {
          s.push(t);
        }
      } else {
        const t = (function (e, t, n) {
          const i = t.indexOf(e);
          if (i < 0) {
            return;
          }
          if (n === undefined) {
            return t[i];
          }
          const a = t
            .slice(0, i + 1)
            .reverse()
            .find(n);
          if (a === undefined) {
            return (0, r.panic)('Found a cycle that cannot be broken');
          } else {
            return a;
          }
        })(e, c, n);
        if (t !== undefined) {
          a.add(t);
          return;
        }
        for (const t of e.getChildren()) {
          c.unshift(e);
          o(t, c);
          c.shift();
        }
      }
      i.add(e);
    }
  }
  while (true) {
    const e = s.pop();
    if (e === undefined) {
      break;
    }
    const t = [];
    o(e, t);
    (0, r.assert)(t.length === 0);
  }
  return a;
};
exports.declarationsForGraph = function (e, t, n, c) {
  const u = t === undefined;
  const l = [];
  const p = new Set();
  const d = new Set();
  (function e(o, h) {
    const f = o.stronglyConnectedComponents();
    function m(o) {
      if (d.has(o)) {
        return;
      }
      d.add(o);
      const u = (0, i.setFilter)(o, c);
      if (u.size === 1) {
        l.push({
          kind: 'define',
          type: (0, r.defined)((0, i.iterableFirst)(u))
        });
        return;
      }
      if (u.size === 0 && o.size === 1) {
        return;
      }
      if (u.size === 0) {
        l.push({
          kind: 'define',
          type: (0, r.defined)((0, i.iterableFirst)(o))
        });
        return;
      }
      if (t === undefined) {
        for (const e of u) {
          l.push({
            kind: 'define',
            type: e
          });
        }
        return;
      }
      const h = (0, i.setFilter)(o, t);
      if (h.size === 0) {
        return (0, s.messageError)('IRNoForwardDeclarableTypeInCycle', {});
      }
      for (const e of h) {
        l.push({
          kind: 'forward',
          type: e
        });
      }
      (0, i.setUnionInto)(p, h);
      const f = (0, i.setSubtract)(o, h);
      e(new a.Graph(f, true, (e) => (0, i.setIntersect)(n(e), f)), false);
      for (const e of h) {
        l.push({
          kind: 'define',
          type: e
        });
      }
    }
    const v = f.findRoots();
    for (const e of v) {
      f.dfsTraversal(e, u, m);
    }
  })(e.makeGraph(false, n));
  return new o(l, p);
};
