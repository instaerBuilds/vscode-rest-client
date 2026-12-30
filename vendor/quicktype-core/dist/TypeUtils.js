Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.matchCompoundType =
  exports.matchType =
  exports.matchTypeExhaustive =
  exports.stringTypesForType =
  exports.directlyReachableSingleNamedType =
  exports.directlyReachableTypes =
  exports.separateNamedTypes =
  exports.isNamedType =
  exports.getNullAsOptional =
  exports.nonNullTypeCases =
  exports.nullableFromUnion =
  exports.removeNullFromType =
  exports.removeNullFromUnion =
  exports.isAnyOrNull =
  exports.combineTypeAttributesOfTypes =
  exports.makeGroupsToFlatten =
  exports.setOperationMembersRecursively =
  exports.assertIsClass =
  exports.assertIsObject =
    undefined;
const i = require('collection-utils');
const r = require('./support/Support.js');
const a = require('./attributes/TypeAttributes.js');
const s = require('./Type.js');
const o = require('./attributes/StringTypes.js');
function c(e, t) {
  const n = Array.isArray(e) ? e : [e];
  const i = n[0].kind;
  const r = i !== 'intersection';
  const s = new Set();
  const o = new Set();
  let c = a.emptyTypeAttributes;
  function u(e) {
    if (e.kind === i) {
      const n = e;
      if (s.has(n)) {
        return;
      }
      s.add(n);
      if (t !== undefined) {
        c = (0, a.combineTypeAttributes)(t, c, e.getAttributes());
      }
      for (const e of n.members) {
        u(e);
      }
    } else if (r || e.kind !== 'any') {
      o.add(e);
    } else if (t !== undefined) {
      c = (0, a.combineTypeAttributes)(t, c, e.getAttributes());
    }
  }
  for (const e of n) {
    u(e);
  }
  return [o, c];
}
function u(e, t = false) {
  function n(e) {
    if (t === false) {
      return e;
    } else if (t === true) {
      return (0, i.setSortBy)(e, (e) => e.kind);
    } else {
      return (0, i.setSortBy)(e, t);
    }
  }
  const r = e.findMember('null');
  if (r === undefined) {
    return [null, n(e.members)];
  } else {
    return [r, n((0, i.setFilter)(e.members, (e) => e.kind !== 'null'))];
  }
}
function l(e) {
  if (e.kind === 'null') {
    return [e, new Set()];
  } else if (e instanceof s.UnionType) {
    return u(e);
  } else {
    return [null, new Set([e])];
  }
}
function p(e) {
  const [t, n] = u(e);
  if (t === null || n.size !== 1) {
    return null;
  } else {
    return (0, r.defined)((0, i.iterableFirst)(n));
  }
}
function d(e) {
  return ['class', 'union', 'enum', 'object'].indexOf(e.kind) >= 0;
}
function h(e, t) {
  const n = t(e);
  if (n !== null) {
    return n;
  } else {
    return (0, i.setUnion)(...Array.from(e.getNonAttributeChildren()).map((e) => h(e, t)));
  }
}
function f(e, t, n, i, a, o, c, u, l, p, d, h, f, m, v) {
  if (e.isPrimitive()) {
    if ((0, s.isPrimitiveStringTypeKind)(e.kind)) {
      if (e.kind === 'string') {
        return u(e);
      } else {
        return v(e);
      }
    }
    const l = {
      none: t,
      any: n,
      null: i,
      bool: a,
      integer: o,
      double: c
    }[e.kind];
    if (l !== undefined) {
      return l(e);
    } else {
      return (0, r.assertNever)(l);
    }
  }
  if (e instanceof s.ArrayType) {
    return l(e);
  } else if (e instanceof s.ClassType) {
    return p(e);
  } else if (e instanceof s.MapType) {
    return d(e);
  } else if (e instanceof s.ObjectType) {
    return h(e);
  } else if (e instanceof s.EnumType) {
    return f(e);
  } else if (e instanceof s.UnionType) {
    return m(e);
  } else {
    return (0, r.panic)(`Unknown type ${e.kind}`);
  }
}
exports.assertIsObject = function (e) {
  if (e instanceof s.ObjectType) {
    return e;
  } else {
    return (0, r.panic)('Supposed object type is not an object type');
  }
};
exports.assertIsClass = function (e) {
  if (e instanceof s.ClassType) {
    return e;
  } else {
    return (0, r.panic)('Supposed class type is not a class type');
  }
};
exports.setOperationMembersRecursively = c;
exports.makeGroupsToFlatten = function (e, t) {
  const n = new i.EqualityMap();
  for (const a of e) {
    const e = new Set(c(a, undefined)[0]);
    if (t !== undefined && !t(e)) {
      continue;
    }
    let s = n.get(e);
    if (s === undefined) {
      s = new Set();
      if (e.size === 1) {
        s.add((0, r.defined)((0, i.iterableFirst)(e)));
      }
    }
    s.add(a);
    n.set(e, s);
  }
  return Array.from(n.values()).map((e) => Array.from(e));
};
exports.combineTypeAttributesOfTypes = function (e, t) {
  return (0, a.combineTypeAttributes)(
    e,
    Array.from(t).map((e) => e.getAttributes())
  );
};
exports.isAnyOrNull = function (e) {
  return e.kind === 'any' || e.kind === 'null';
};
exports.removeNullFromUnion = u;
exports.removeNullFromType = l;
exports.nullableFromUnion = p;
exports.nonNullTypeCases = function (e) {
  return l(e)[1];
};
exports.getNullAsOptional = function (e) {
  const [t, n] = l(e.type);
  if (e.isOptional) {
    return [true, n];
  } else {
    return [t !== null, n];
  }
};
exports.isNamedType = d;
exports.separateNamedTypes = function (e) {
  return {
    objects: (0, i.setFilter)(e, (e) => e.kind === 'object' || e.kind === 'class'),
    enums: (0, i.setFilter)(e, (e) => e instanceof s.EnumType),
    unions: (0, i.setFilter)(e, (e) => e instanceof s.UnionType)
  };
};
exports.directlyReachableTypes = h;
exports.directlyReachableSingleNamedType = function (e) {
  const t = h(e, (e) =>
    (!(e instanceof s.UnionType) && d(e)) || (e instanceof s.UnionType && p(e) === null)
      ? new Set([e])
      : null
  );
  (0, r.assert)(t.size <= 1, 'Cannot have more than one defined type per top-level');
  return (0, i.iterableFirst)(t);
};
exports.stringTypesForType = function (e) {
  (0, r.assert)(e.kind === 'string', 'Only strings can have string types');
  const t = o.stringTypesTypeAttributeKind.tryGetInAttributes(e.getAttributes());
  if (t === undefined) {
    return (0, r.panic)('All strings must have a string type attribute');
  } else {
    return t;
  }
};
exports.matchTypeExhaustive = f;
exports.matchType = function (e, t, n, i, a, s, o, c, u, l, p, d, h) {
  function m(e) {
    return (0, r.panic)(`Unsupported type ${e.kind} in non-exhaustive match`);
  }
  return f(e, m, t, n, i, a, s, o, c, u, l, m, p, d, h || m);
};
exports.matchCompoundType = function (e, t, n, i, r, a) {
  function s(e) {}
  return f(e, s, s, s, s, s, s, s, t, n, i, r, s, a, s);
};
