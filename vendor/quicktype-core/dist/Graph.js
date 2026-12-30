Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.Graph = undefined;
const i = require('collection-utils');
const r = require('./support/Support.js');
function a(e) {
  if (e.length === 0) {
    return 0;
  }
  let t = -1;
  let n = 0;
  for (const i of e) {
    (0, r.assert)(i.length > 0, 'Empty component not allowed');
    for (const e of i) {
      (0, r.assert)(e >= 0, 'Negative vertex index is invalid');
      t = Math.max(t, e);
      n += 1;
    }
  }
  (0, r.assert)(t + 1 === n, "Vertex indexes and count don't match up");
  return n;
}
function s(e, t) {
  const n = t.length;
  const i = (function (e, t) {
    const n = t.length;
    const i = e.length;
    (0, r.assert)(i === a(t), "Components don't match up with graph");
    const s = (0, r.repeated)(i, -1);
    for (let e = 0; e < n; e++) {
      for (const n of t[e]) {
        (0, r.assert)(s[n] < 0, "We have a node that's in two components");
        s[n] = e;
      }
    }
    return s;
  })(e, t);
  const s = (0, r.repeated)(n, false);
  const o = [];
  for (let a = 0; a < n; a++) {
    const n = [];
    for (const r of t[a]) {
      for (const t of e[r]) {
        const e = i[t];
        if (e !== a && !s[e]) {
          n.push(e);
          s[e] = true;
        }
      }
    }
    for (const e of n) {
      (0, r.assert)(s[e]);
      s[e] = false;
    }
    o.push(n);
  }
  return o;
}
function o(e) {
  const t = e.length;
  const n = (function (e) {
    const t = e.length;
    const n = (0, r.repeated)(t, 0);
    for (const t of e) {
      for (const e of t) {
        n[e] += 1;
      }
    }
    return n;
  })(e);
  const i = [];
  for (let e = 0; e < t; e++) {
    if (n[e] === 0) {
      i.push(e);
    }
  }
  return i;
}
class c {
  constructor(e, t, n) {
    let i;
    this._nodes = Array.from(e);
    this._indexByNode = new Map(this._nodes.map((e, t) => [e, t]));
    i = Array.isArray(n)
      ? n
      : this._nodes.map((e) =>
          Array.from(n(e)).map((e) => (0, r.defined)(this._indexByNode.get(e)))
        );
    if (t) {
      i = (function (e) {
        const t = e.length;
        const n = (0, r.repeatedCall)(t, () => []);
        for (let i = 0; i < t; i++) {
          for (const t of e[i]) {
            n[t].push(i);
          }
        }
        return n;
      })(i);
    }
    this._successors = i;
  }
  get size() {
    return this._nodes.length;
  }
  get nodes() {
    return this._nodes;
  }
  findRoots() {
    const e = o(this._successors);
    return new Set(e.map((e) => this._nodes[e]));
  }
  dfsTraversal(e, t, n) {
    const i = (0, r.repeated)(this.size, false);
    const a = (e) => {
      if (!i[e]) {
        i[e] = true;
        if (t) {
          n(this._nodes[e]);
        }
        for (const t of this._successors[e]) {
          a(t);
        }
        if (!t) {
          n(this._nodes[e]);
        }
      }
    };
    a((0, r.defined)(this._indexByNode.get(e)));
  }
  stronglyConnectedComponents() {
    const e = (function (e) {
      let t = 0;
      const n = [];
      const i = e.length;
      const s = (0, r.repeated)(i, -1);
      const o = (0, r.repeated)(i, -1);
      const c = (0, r.repeated)(i, false);
      const u = [];
      function l(i) {
        s[i] = t;
        o[i] = t;
        t += 1;
        n.push(i);
        c[i] = true;
        for (const t of e[i]) {
          if (s[t] < 0) {
            l(t);
            o[i] = Math.min(o[i], o[t]);
          } else if (c[t]) {
            o[i] = Math.min(o[i], s[t]);
          }
        }
        if (o[i] === s[i]) {
          const e = [];
          let t;
          do {
            t = (0, r.defined)(n.pop());
            c[t] = false;
            e.push(t);
          } while (t !== i);
          u.push(e);
        }
      }
      for (let e = 0; e < i; e++) {
        if (s[e] < 0) {
          l(e);
        }
      }
      (0, r.assert)(a(u) === i, "We didn't put all the nodes into SCCs");
      return u;
    })(this._successors);
    const t = s(this._successors, e);
    return new c(
      e.map((e) => (0, i.setMap)(e, (e) => this._nodes[e])),
      false,
      t
    );
  }
  makeDot(e, t) {
    const n = [];
    n.push('digraph G {');
    n.push('    ordering = out;');
    n.push('');
    for (let i = 0; i < this.size; i++) {
      const r = this._nodes[i];
      if (e(r)) {
        n.push(`    node${i} [label="${t(r)}"];`);
      }
    }
    for (let t = 0; t < this.size; t++) {
      if (e(this._nodes[t])) {
        for (const i of this._successors[t]) {
          if (e(this._nodes[i])) {
            n.push(`    node${t} -> node${i};`);
          }
        }
      }
    }
    n.push('}');
    n.push('');
    return n.join('\n');
  }
}
exports.Graph = c;
