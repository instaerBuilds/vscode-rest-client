var __createBinding =
  (this && this.__createBinding) ||
  (Object.create
    ? function (e, t, n, i = n) {
        var r = Object.getOwnPropertyDescriptor(t, n);
        if (!r || !!('get' in r ? !t.__esModule : r.writable || r.configurable)) {
          r = {
            enumerable: true,
            get: function () {
              return t[n];
            }
          };
        }
        Object.defineProperty(e, i, r);
      }
    : function (e, t, n, i = n) {
        e[i] = t[n];
      });
var __setModuleDefault =
  (this && this.__setModuleDefault) ||
  (Object.create
    ? function (e, t) {
        Object.defineProperty(e, 'default', {
          enumerable: true,
          value: t
        });
      }
    : function (e, t) {
        e.default = t;
      });
var __importStar =
  (this && this.__importStar) ||
  function (e) {
    if (e && e.__esModule) {
      return e;
    }
    var t = {};
    if (e != null) {
      for (var n in e) {
        if (n !== 'default' && Object.prototype.hasOwnProperty.call(e, n)) {
          __createBinding(t, e, n);
        }
      }
    }
    __setModuleDefault(t, e);
    return t;
  };
Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.gatherNames = undefined;
const s = __importStar(require('pluralize'));
const o = require('collection-utils');
const c = require('./Type.js');
const u = require('./TypeUtils.js');
const l = require('./attributes/TypeNames.js');
const p = require('./support/Support.js');
const d = require('./Transformers.js');
class h {
  constructor() {
    this._present = new Set();
    this._queue = [];
    this._front = 0;
  }
  get size() {
    return this._queue.length - this._front;
  }
  get isEmpty() {
    return this.size <= 0;
  }
  push(e) {
    if (!this._present.has(e)) {
      this._queue.push(e);
      this._present.add(e);
    }
  }
  unshift() {
    (0, p.assert)(!this.isEmpty, 'Trying to unshift from an empty queue');
    const e = this._queue[this._front];
    if (e === undefined) {
      return (0, p.panic)('Value should have been present in queue');
    } else {
      this._queue[this._front] = undefined;
      this._front += 1;
      this._present.delete(e);
      if (this._front > this.size) {
        this._queue = this._queue.slice(this._front);
        this._front = 0;
      }
      return e;
    }
  }
}
exports.gatherNames = function (e, t, n) {
  function i(t, n) {
    e.attributeStore.set(l.namesTypeAttributeKind, t, n);
  }
  if (t) {
    for (const t of e.allTypesUnordered()) {
      if (t.hasNames) {
        i(t, t.getNames().clearInferred());
      }
    }
  }
  const r = new h();
  const a = new Map();
  function f(e, t) {
    if (e.hasNames) {
      const n = e.getNames();
      if (!n.areInferred) {
        t = n.names;
      }
    }
    const n = a.get(e);
    if (n === null) {
      return;
    }
    let i;
    i = n === undefined ? t : t === null ? null : (0, o.setUnion)(n, t);
    if (i !== null && i.size >= l.tooManyNamesThreshold) {
      i = null;
    }
    a.set(e, i);
    const s = (0, d.transformationForType)(e);
    if (s !== undefined) {
      f(s.targetType, t);
    }
    if (n !== undefined && i !== null) {
      if (n.size === i.size) {
        return;
      }
    } else if (n === i) {
      return;
    }
    r.push(e);
  }
  for (const [t, n] of e.topLevels) {
    f(n, new Set([t]));
  }
  while (!r.isEmpty) {
    const e = r.unshift();
    const t = (0, p.defined)(a.get(e));
    if (e instanceof c.ObjectType) {
      const n = e.getSortedProperties();
      for (const [e, t] of n) {
        f(t.type, new Set([e]));
      }
      const i = e.getAdditionalProperties();
      if (i !== undefined) {
        f(i, t === null ? null : (0, o.setMap)(t, s.singular));
      }
    } else {
      (0, u.matchCompoundType)(
        e,
        (e) => {
          f(e.items, t === null ? null : (0, o.setMap)(t, s.singular));
        },
        (e) => (0, p.panic)('We handled this above'),
        (e) => (0, p.panic)('We handled this above'),
        (e) => (0, p.panic)('We handled this above'),
        (e) => {
          const n = (0, o.setSortBy)(e.members, (e) => e.kind);
          for (const e of n) {
            f(e, t);
          }
        }
      );
    }
  }
  if (n) {
    for (const t of e.allTypesUnordered()) {
      if (a.get(t) === undefined) {
        return;
      }
      t.index;
    }
  }
  const m = new Map();
  const v = new Map();
  const b = new Map();
  function y(e, t) {
    if (t.length === 0) {
      return e;
    } else {
      if (e === undefined) {
        e = new Set();
      }
      if ((e = (0, o.setUnion)(e, t)).size < l.tooManyNamesThreshold) {
        return e;
      } else {
        return null;
      }
    }
  }
  function g(e, t, n) {
    const i = (0, p.defined)(a.get(t));
    let r = b.get(e);
    if (r === undefined) {
      r = new Set();
    }
    if (r.has(t)) {
      return;
    }
    r.add(t);
    b.set(e, r);
    const s = (0, d.transformationForType)(t);
    if (s !== undefined) {
      g(e, s.targetType, n);
    }
    let l = v.get(t);
    let h = m.get(t);
    if (i === null) {
      l = null;
      h = null;
    } else {
      if (e !== undefined && l !== null) {
        const n = a.get(e);
        if (n === null) {
          l = null;
        } else if (n !== undefined) {
          const e = [];
          for (const r of i) {
            e.push(...Array.from(n).map((e) => `${e}_${r}`));
            e.push(...Array.from(n).map((e) => `${e}_${r}_${t.kind}`));
          }
          l = y(l, e);
        }
      }
      if (n !== undefined && h !== null) {
        const e = [];
        for (const t of i) {
          e.push(`${t}_${n}`);
        }
        h = y(h, e);
      }
    }
    if (l !== undefined) {
      v.set(t, l);
    }
    if (h !== undefined) {
      m.set(t, h);
    }
    if (t instanceof c.ObjectType) {
      const n = t.getSortedProperties();
      for (const [, e] of n) {
        g(t, e.type, undefined);
      }
      const i = t.getAdditionalProperties();
      if (i !== undefined) {
        g(n.size === 0 ? e : t, i, 'value');
      }
    } else {
      (0, u.matchCompoundType)(
        t,
        (t) => {
          g(e, t.items, 'element');
        },
        (e) => (0, p.panic)('We handled this above'),
        (e) => (0, p.panic)('We handled this above'),
        (e) => (0, p.panic)('We handled this above'),
        (t) => {
          const n = (0, o.setSortBy)(t.members, (e) => e.kind);
          const i =
            (t.hasNames && !t.getNames().areInferred) || (0, u.nullableFromUnion)(t) === null
              ? t
              : e;
          for (const e of n) {
            g(i, e, undefined);
          }
        }
      );
    }
  }
  for (const [, t] of e.topLevels) {
    g(undefined, t, undefined);
  }
  for (const t of e.allTypesUnordered()) {
    const e = a.get(t);
    if (e === undefined) {
      continue;
    }
    if (e === null) {
      m.set(t, null);
      continue;
    }
    let n = m.get(t);
    if (n !== null) {
      if (n === undefined) {
        n = new Set();
      }
      n = (0, o.setUnion)(
        n,
        (0, o.setMap)(e, (e) => `${e}_${t.kind}`)
      );
      m.set(t, n);
    }
  }
  for (const n of e.allTypesUnordered()) {
    const e = a.get(n);
    if (e === undefined) {
      continue;
    }
    let r;
    if (e === null) {
      r = new l.TooManyTypeNames(1);
    } else {
      const i = v.get(n);
      const a = m.get(n);
      let s;
      if (i === null && a === null) {
        s = undefined;
      } else {
        s = a ?? new Set();
        if (i != null) {
          s = (0, o.setUnion)(s, i);
        }
      }
      r = l.TypeNames.makeWithDistance(e, s, t ? 1 : 10);
    }
    i(n, n.hasNames ? n.getNames().add([r]) : r);
  }
};
