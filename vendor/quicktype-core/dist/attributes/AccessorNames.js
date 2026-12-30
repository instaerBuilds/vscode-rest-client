Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.accessorNamesAttributeProducer =
  exports.makeAccessorNames =
  exports.unionMemberName =
  exports.makeUnionMemberNamesAttribute =
  exports.unionMemberNamesTypeAttributeKind =
  exports.makeUnionIdentifierAttribute =
  exports.unionIdentifierTypeAttributeKind =
  exports.getAccessorName =
  exports.enumCaseNames =
  exports.objectPropertyNames =
  exports.lookupKey =
  exports.accessorNamesTypeAttributeKind =
    undefined;
const i = require('collection-utils');
const r = require('./TypeAttributes.js');
const a = require('../support/Support.js');
const s = require('../Messages.js');
class o extends r.TypeAttributeKind {
  constructor() {
    super('accessorNames');
  }
  makeInferred(e) {}
}
function c(e, t) {
  if (typeof e == 'string') {
    return [e, false];
  }
  const n = e.get(t);
  if (n !== undefined) {
    return [n, true];
  }
  const i = e.get('*');
  if (i !== undefined) {
    return [i, false];
  } else {
    return undefined;
  }
}
function u(e, t, n) {
  const i = e.get(t);
  if (i !== undefined) {
    return c(i, n);
  }
}
exports.accessorNamesTypeAttributeKind = new o();
exports.lookupKey = u;
exports.objectPropertyNames = function (e, n) {
  const r = exports.accessorNamesTypeAttributeKind.tryGetInAttributes(e.getAttributes());
  const a = e.getProperties();
  if (r === undefined) {
    return (0, i.mapMap)(a, (e) => {});
  } else {
    return (0, i.mapMap)(a, (e, t) => u(r, t, n));
  }
};
exports.enumCaseNames = function (e, n) {
  const r = exports.accessorNamesTypeAttributeKind.tryGetInAttributes(e.getAttributes());
  if (r === undefined) {
    return (0, i.mapMap)(e.cases.entries(), (e) => {});
  } else {
    return (0, i.mapMap)(e.cases.entries(), (e) => u(r, e, n));
  }
};
exports.getAccessorName = function (e, t) {
  const n = e.get(t);
  if (n === undefined) {
    return [undefined, false];
  } else {
    return n;
  }
};
class l extends r.TypeAttributeKind {
  constructor() {
    super('unionIdentifier');
  }
  combine(e) {
    return (0, i.setUnionManyInto)(new Set(), e);
  }
  makeInferred(e) {
    return new Set();
  }
}
exports.unionIdentifierTypeAttributeKind = new l();
let p = 0;
function d() {
  const e = exports.unionIdentifierTypeAttributeKind.makeAttributes(new Set([p]));
  p += 1;
  return e;
}
exports.makeUnionIdentifierAttribute = d;
class h extends r.TypeAttributeKind {
  constructor() {
    super('unionMemberNames');
  }
  combine(e) {
    const t = new Map();
    for (const n of e) {
      (0, i.mapMergeInto)(t, n);
    }
    return t;
  }
}
function f(e, n) {
  const r = (0, a.defined)(exports.unionIdentifierTypeAttributeKind.tryGetInAttributes(e));
  const s = (0, i.mapFromIterable)(r, (e) => n);
  return exports.unionMemberNamesTypeAttributeKind.makeAttributes(s);
}
function m(e) {
  return typeof e == 'string' || (0, a.isStringMap)(e, (e) => typeof e == 'string');
}
function v(e) {
  if (typeof e == 'string') {
    return e;
  } else {
    return (0, i.mapFromObject)(e);
  }
}
function b(e) {
  const t = (0, a.checkStringMap)(e, m);
  return (0, i.mapMap)((0, i.mapFromObject)(t), v);
}
exports.unionMemberNamesTypeAttributeKind = new h();
exports.makeUnionMemberNamesAttribute = f;
exports.unionMemberName = function (e, n, r) {
  const a = exports.unionIdentifierTypeAttributeKind.tryGetInAttributes(e.getAttributes());
  if (a === undefined) {
    return [undefined, false];
  }
  const o = exports.unionMemberNamesTypeAttributeKind.tryGetInAttributes(n.getAttributes());
  if (o === undefined) {
    return [undefined, false];
  }
  const u = new Set();
  const l = new Set();
  for (const e of a) {
    const t = o.get(e);
    if (t === undefined) {
      continue;
    }
    const n = c(t, r);
    if (n === undefined) {
      continue;
    }
    const [i, a] = n;
    if (a) {
      l.add(i);
    } else {
      u.add(i);
    }
  }
  let p;
  let d;
  let h = (0, i.iterableFirst)(l);
  if (h !== undefined) {
    p = l.size;
    d = true;
  } else {
    h = (0, i.iterableFirst)(u);
    if (h === undefined) {
      return [undefined, false];
    }
    p = u.size;
    d = false;
  }
  (0, s.messageAssert)(p === 1, 'SchemaMoreThanOneUnionMemberName', {
    names: Array.from(u)
  });
  return [h, d];
};
exports.makeAccessorNames = b;
exports.accessorNamesAttributeProducer = function (e, n, i, r) {
  if (typeof e != 'object') {
    return;
  }
  const o = e['qt-accessors'];
  if (o !== undefined) {
    if (r === undefined) {
      return {
        forType: exports.accessorNamesTypeAttributeKind.makeAttributes(b(o))
      };
    }
    {
      const e = d();
      const t = (0, a.checkArray)(o, m);
      (0, s.messageAssert)(r.length === t.length, 'SchemaWrongAccessorEntryArrayLength', {
        operation: 'oneOf',
        ref: n.push('oneOf')
      });
      const i = t.map((t) => f(e, v(t)));
      return {
        forUnion: e,
        forCases: i
      };
    }
  }
};
