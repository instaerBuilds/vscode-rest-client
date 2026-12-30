Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.parenIfNeeded =
  exports.multiWord =
  exports.singleWord =
  exports.serializeRenderResult =
  exports.modifySource =
  exports.maybeAnnotated =
  exports.annotated =
  exports.sourcelikeToSource =
  exports.newline =
    undefined;
const i = require('collection-utils');
const r = require('./Naming.js');
const a = require('./support/Support.js');
const s = require('./support/Strings.js');
function o() {
  return {
    kind: 'newline',
    indentationChange: 0
  };
}
function c(e) {
  if (e instanceof Array) {
    return {
      kind: 'sequence',
      sequence: e.map(c)
    };
  }
  if (typeof e == 'string') {
    const t = e.split('\n');
    if (t.length === 1) {
      return {
        kind: 'text',
        text: e
      };
    } else {
      return {
        kind: 'sequence',
        sequence: (0, i.arrayIntercalate)(
          {
            kind: 'newline',
            indentationChange: 0
          },
          t.map((e) => ({
            kind: 'text',
            text: e
          }))
        )
      };
    }
  }
  if (e instanceof r.Name) {
    return {
      kind: 'name',
      named: e
    };
  } else {
    return e;
  }
}
function u(e, t) {
  return {
    kind: 'annotated',
    annotation: e,
    source: c(t)
  };
}
function l(e, t) {
  switch (e.kind) {
    case 'text':
      return e.text.length;
    case 'newline':
      return (0, a.panic)('Newline must not occur within a line.');
    case 'sequence':
      return e.sequence.map((e) => l(e, t)).reduce((e, t) => e + t, 0);
    case 'table':
      return (0, a.panic)('Table must not occur within a  line.');
    case 'annotated':
      return l(e.source, t);
    case 'name':
      return (0, a.defined)(t.get(e.named)).length;
    case 'modified':
      return p(e, t, '').lines.join('\n').length;
    default:
      return (0, a.assertNever)(e);
  }
}
function p(e, t, n) {
  let r = 0;
  let o = 0;
  const c = [];
  let u = [];
  const d = [];
  function h() {
    if (o !== 0) {
      u.push((0, s.repeatString)(n, o));
      o = 0;
    }
  }
  function f() {
    const e = u.join('');
    u = [e];
    return e;
  }
  function m() {
    return {
      line: c.length,
      column: f().length
    };
  }
  function v() {
    c.push(f());
    u = [];
  }
  (function e(c) {
    switch (c.kind) {
      case 'text':
        h();
        u.push(c.text);
        break;
      case 'newline':
        v();
        r += c.indentationChange;
        o = r;
        break;
      case 'sequence':
        for (const t of c.sequence) {
          e(t);
        }
        break;
      case 'table':
        const f = c.table;
        const b = f.length;
        if (b === 0) {
          break;
        }
        const y = f.map((e) => e.map((e) => l(e, t)));
        const g = (0, a.defined)((0, i.iterableMax)(f.map((e) => e.length)));
        if (g === 0) {
          break;
        }
        const w = [];
        for (let e = 0; e < g; e++) {
          w.push((0, a.defined)((0, i.iterableMax)(y.map((t) => (0, i.withDefault)(t[e], 0)))));
        }
        for (let t = 0; t < b; t++) {
          h();
          const n = (0, a.defined)(f[t]);
          const c = (0, a.defined)(y[t]);
          for (let t = 0; t < g; t++) {
            const r = w[t];
            const a = (0, i.withDefault)(n[t], {
              kind: 'text',
              text: ''
            });
            const o = (0, i.withDefault)(c[t], 0);
            e(a);
            if (t < g - 1 && o < r) {
              u.push((0, s.repeatString)(' ', r - o));
            }
          }
          if (t < b - 1) {
            v();
            o = r;
          }
        }
        break;
      case 'annotated':
        const k = m();
        e(c.source);
        const j = m();
        d.push({
          annotation: c.annotation,
          span: {
            start: k,
            end: j
          }
        });
        break;
      case 'name':
        (0, a.assert)(t.has(c.named), 'No name for Named');
        h();
        u.push((0, a.defined)(t.get(c.named)));
        break;
      case 'modified':
        h();
        const x = p(c.source, t, n).lines;
        (0, a.assert)(x.length === 1, 'Cannot modify more than one line.');
        u.push(c.modifier(x[0]));
        break;
      default:
        return (0, a.assertNever)(c);
    }
  })(e);
  v();
  return {
    lines: c,
    annotations: d
  };
}
function d(...e) {
  return {
    source: e,
    needsParens: false
  };
}
exports.newline = o;
exports.sourcelikeToSource = c;
exports.annotated = u;
exports.maybeAnnotated = function (e, t, n) {
  if (e) {
    return u(t, n);
  } else {
    return n;
  }
};
exports.modifySource = function (e, t) {
  return {
    kind: 'modified',
    modifier: e,
    source: c(t)
  };
};
exports.serializeRenderResult = p;
exports.singleWord = d;
exports.multiWord = function (e, ...t) {
  (0, a.assert)(t.length > 0, 'Zero words is not multiple');
  if (t.length === 1) {
    return d(t[0]);
  }
  const n = [];
  for (let i = 0; i < t.length; i++) {
    if (i > 0) {
      n.push(e);
    }
    n.push(t[i]);
  }
  return {
    source: n,
    needsParens: true
  };
};
exports.parenIfNeeded = function ({ source: e, needsParens: t }) {
  if (t) {
    return ['(', e, ')'];
  } else {
    return e;
  }
};
