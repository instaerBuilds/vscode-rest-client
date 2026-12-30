Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.test =
  exports.generate =
  exports.evaluate =
  exports.evaluateFull =
  exports.load =
  exports.train =
    undefined;
const i = require('./support/Support.js');
const r = require('./EncodedMarkovChain.js');
function a() {
  const e = [];
  for (let t = 0; t < 128; t++) {
    e.push(null);
  }
  return {
    count: 0,
    arr: e
  };
}
function s(e, t, n) {
  if (n >= t.length) {
    return e;
  }
  let i = t.charCodeAt(n);
  if (i >= 128) {
    i = 0;
  }
  const r = e.arr[i];
  if (r !== null) {
    if (typeof r == 'object') {
      return s(r, t, n + 1);
    } else {
      return r / e.count;
    }
  } else {
    return undefined;
  }
}
function o(e, t, n) {
  let r = t.charCodeAt(n);
  if (r >= 128) {
    r = 0;
  }
  if (n >= t.length - 1) {
    if (typeof e != 'object') {
      return (0, i.panic)('Malformed trie');
    }
    let t = e.arr[r];
    if (t === null) {
      t = 0;
    } else if (typeof t == 'object') {
      return (0, i.panic)('Malformed trie');
    }
    e.arr[r] = t + 1;
    e.count += 1;
    return;
  }
  let s = e.arr[r];
  if (s === null) {
    e.arr[r] = s = a();
  }
  if (typeof s != 'object') {
    return (0, i.panic)('Malformed trie');
  } else {
    return o(s, t, n + 1);
  }
}
function c() {
  return JSON.parse((0, i.inflateBase64)(r.encodedMarkovChain));
}
function u(e, t) {
  const { trie: n, depth: r } = e;
  if (t.length < r) {
    return [1, []];
  }
  let a = 1;
  const o = [];
  for (let e = r; e <= t.length; e++) {
    let c = s(n, t.substr(e - r, r), 0);
    if (typeof c == 'object') {
      return (0, i.panic)('Did we mess up the depth?');
    }
    if (c === undefined) {
      c = 0.0001;
    }
    o.push(c);
    a *= c;
  }
  return [Math.pow(a, 1 / (t.length - r + 1)), o];
}
function l(e, t) {
  const n = t - e;
  return e + Math.floor(Math.random() * n);
}
exports.train = function (e, t) {
  const n = a();
  for (const i of e) {
    for (let e = t; e <= i.length; e++) {
      o(n, i.substr(e - t, t), 0);
    }
  }
  return {
    trie: n,
    depth: t
  };
};
exports.load = c;
exports.evaluateFull = u;
exports.evaluate = function (e, t) {
  return u(e, t)[0];
};
exports.generate = function (e, t, n) {
  (0, i.assert)(t.length === e.depth - 1, "State and chain length don't match up");
  const r = s(e.trie, t, 0);
  if (typeof r == 'number') {
    return (0, i.panic)('Wrong depth?');
  }
  if (r === undefined) {
    return String.fromCharCode(l(32, 127));
  }
  const a = r.arr.map((e, t) => (e === null ? (t === 0 ? 0 : n) : e));
  let o = 0;
  for (const e of a) {
    o += e;
  }
  const c = l(0, o);
  let u = 0;
  for (let e = 0; e < a.length; e++) {
    u += a[e];
    if (c < u) {
      return String.fromCharCode(e);
    }
  }
  return (0, i.panic)('We screwed up bookkeeping, or randomInt');
};
exports.test = function () {
  c();
};
