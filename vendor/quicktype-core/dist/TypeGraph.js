Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.removeIndirectionIntersections =
  exports.optionalToNullable =
  exports.noneToAny =
  exports.TypeGraph =
  exports.TypeAttributeStoreView =
  exports.TypeAttributeStore =
  exports.typeAndAttributesForTypeRef =
  exports.attributesForTypeRef =
  exports.derefTypeRef =
  exports.assertTypeRefGraph =
  exports.typeRefIndex =
  exports.makeTypeRef =
  exports.isTypeRef =
    undefined;
const i = require('collection-utils');
const r = require('./Type.js');
const a = require('./TypeUtils.js');
const s = require('./support/Support.js');
const o = require('./TypeBuilder.js');
const c = require('./GraphRewriting.js');
const u = require('./attributes/TypeNames.js');
const l = require('./Graph.js');
const p = require('./attributes/TypeAttributes.js');
const d = require('./Messages.js');
const h = 26;
const f = (1 << h) - 1;
const m = (1 << (31 - h)) - 1;
function v(e) {
  return e & f;
}
function b(e, t) {
  (0, s.assert)(((e >> h) & m) == (t.serial & m), 'Mixing the wrong type reference and graph');
}
function y(e) {
  if (e instanceof j) {
    return e;
  } else {
    return e.originalGraph;
  }
}
function g(e, t) {
  const n = y(t);
  b(e, n);
  return n.typeAtIndex(v(e));
}
exports.isTypeRef = function (e) {
  return typeof e == 'number';
};
exports.makeTypeRef = function (e, t) {
  (0, s.assert)(t <= f, 'Too many types in graph');
  return ((e.serial & m) << h) | t;
};
exports.typeRefIndex = v;
exports.assertTypeRefGraph = b;
exports.derefTypeRef = g;
exports.attributesForTypeRef = function (e, t) {
  const n = y(t);
  b(e, n);
  return n.atIndex(v(e))[1];
};
exports.typeAndAttributesForTypeRef = function (e, t) {
  const n = y(t);
  b(e, n);
  return n.atIndex(v(e));
};
class w {
  constructor(e, t) {
    this._typeGraph = e;
    this._values = t;
    this._topLevelValues = new Map();
  }
  getTypeIndex(e) {
    const t = e.typeRef;
    b(t, this._typeGraph);
    return v(t);
  }
  attributesForType(e) {
    const t = this.getTypeIndex(e);
    const n = this._values[t];
    if (n !== undefined) {
      return n;
    } else {
      return p.emptyTypeAttributes;
    }
  }
  attributesForTopLevel(e) {
    const t = this._topLevelValues.get(e);
    if (t !== undefined) {
      return t;
    } else {
      return p.emptyTypeAttributes;
    }
  }
  setInMap(e, t, n) {
    return new Map(e).set(t, n);
  }
  set(e, t, n) {
    const i = this.getTypeIndex(t);
    while (i >= this._values.length) {
      this._values.push(undefined);
    }
    this._values[i] = this.setInMap(this.attributesForType(t), e, n);
  }
  setForTopLevel(e, t, n) {
    this._topLevelValues.set(t, this.setInMap(this.attributesForTopLevel(t), e, n));
  }
  tryGetInMap(e, t) {
    return e.get(t);
  }
  tryGet(e, t) {
    return this.tryGetInMap(this.attributesForType(t), e);
  }
  tryGetForTopLevel(e, t) {
    return this.tryGetInMap(this.attributesForTopLevel(t), e);
  }
}
exports.TypeAttributeStore = w;
class k {
  constructor(e, t) {
    this._attributeStore = e;
    this._definition = t;
  }
  set(e, t) {
    this._attributeStore.set(this._definition, e, t);
  }
  setForTopLevel(e, t) {
    this._attributeStore.setForTopLevel(this._definition, e, t);
  }
  tryGet(e) {
    return this._attributeStore.tryGet(this._definition, e);
  }
  get(e) {
    return (0, s.defined)(this.tryGet(e));
  }
  tryGetForTopLevel(e) {
    return this._attributeStore.tryGetForTopLevel(this._definition, e);
  }
  getForTopLevel(e) {
    return (0, s.defined)(this.tryGetForTopLevel(e));
  }
}
exports.TypeAttributeStoreView = k;
class j {
  constructor(e, t, n) {
    this.serial = t;
    this._haveProvenanceAttributes = n;
    this._attributeStore = undefined;
    this._topLevels = new Map();
    this._parents = undefined;
    this._printOnRewrite = false;
    this._typeBuilder = e;
  }
  get isFrozen() {
    return this._typeBuilder === undefined;
  }
  get attributeStore() {
    return (0, s.defined)(this._attributeStore);
  }
  freeze(e, t, n) {
    (0, s.assert)(!this.isFrozen, 'Tried to freeze TypeGraph a second time');
    for (const e of t) {
      b(e.typeRef, this);
    }
    this._attributeStore = new w(this, n);
    this._types = t;
    this._typeBuilder = undefined;
    this._topLevels = (0, i.mapMap)(e, (e) => g(e, this));
  }
  get topLevels() {
    (0, s.assert)(this.isFrozen, 'Cannot get top-levels from a non-frozen graph');
    return this._topLevels;
  }
  typeAtIndex(e) {
    if (this._typeBuilder !== undefined) {
      return this._typeBuilder.typeAtIndex(e);
    } else {
      return (0, s.defined)(this._types)[e];
    }
  }
  atIndex(e) {
    if (this._typeBuilder !== undefined) {
      return this._typeBuilder.atIndex(e);
    }
    const t = this.typeAtIndex(e);
    return [t, (0, s.defined)(this._attributeStore).attributesForType(t)];
  }
  filterTypes(e) {
    const t = new Set();
    let n = [];
    function i(r) {
      if (t.has(r)) {
        return;
      }
      t.add(r);
      if (e === undefined || e(r)) {
        n.push(r);
      }
      for (const e of r.getChildren()) {
        i(e);
      }
    }
    for (const [, e] of this.topLevels) {
      i(e);
    }
    return new Set(n);
  }
  allNamedTypes() {
    return this.filterTypes(a.isNamedType);
  }
  allNamedTypesSeparated() {
    const e = this.allNamedTypes();
    return (0, a.separateNamedTypes)(e);
  }
  allProvenance() {
    (0, s.assert)(this._haveProvenanceAttributes);
    const e = new k(this.attributeStore, o.provenanceTypeAttributeKind);
    const t = Array.from(this.allTypesUnordered()).map((t) => {
      const n = e.tryGet(t);
      if (n !== undefined) {
        return n;
      } else {
        return new Set();
      }
    });
    const n = new Set();
    (0, i.setUnionManyInto)(n, t);
    return n;
  }
  setPrintOnRewrite() {
    this._printOnRewrite = true;
  }
  checkLostTypeAttributes(e, t) {
    if (!this._haveProvenanceAttributes || e.lostTypeAttributes) {
      return;
    }
    const n = this.allProvenance();
    const r = t.allProvenance();
    if (n.size !== r.size) {
      const e = (0, i.setSubtract)(n, r);
      const t = Array.from(e);
      return (0, d.messageError)('IRTypeAttributesNotPropagated', {
        count: e.size,
        indexes: t
      });
    }
  }
  printRewrite(e) {
    this._printOnRewrite;
  }
  rewrite(e, t, n, i, r, a, s = false) {
    this.printRewrite(e);
    if (!s && i.length === 0) {
      return this;
    }
    const o = new c.GraphRewriteBuilder(this, t, n, this._haveProvenanceAttributes, i, r, a);
    const u = o.finish();
    this.checkLostTypeAttributes(o, u);
    if (this._printOnRewrite) {
      u.setPrintOnRewrite();
      u.printGraph();
    }
    if (o.didAddForwardingIntersection) {
      return x(u, t, r);
    } else {
      return u;
    }
  }
  remap(e, t, n, i, r, a = false) {
    this.printRewrite(e);
    if (!a && i.size === 0) {
      return this;
    }
    const o = new c.GraphRemapBuilder(this, t, n, this._haveProvenanceAttributes, i, r);
    const u = o.finish();
    this.checkLostTypeAttributes(o, u);
    if (this._printOnRewrite) {
      u.setPrintOnRewrite();
      u.printGraph();
    }
    (0, s.assert)(!o.didAddForwardingIntersection);
    return u;
  }
  garbageCollect(e, t) {
    return this.remap('GC', (0, o.getNoStringTypeMapping)(), e, new Map(), t, true);
  }
  rewriteFixedPoint(e, t) {
    let n = this;
    while (true) {
      const i = this.rewrite(
        'fixed-point',
        (0, o.getNoStringTypeMapping)(),
        e,
        [],
        t,
        s.mustNotHappen,
        true
      );
      if (n.allTypesUnordered().size === i.allTypesUnordered().size) {
        return n;
      }
      n = i;
    }
  }
  allTypesUnordered() {
    (0, s.assert)(this.isFrozen, 'Tried to get all graph types before it was frozen');
    return new Set((0, s.defined)(this._types));
  }
  makeGraph(e, t) {
    return new l.Graph((0, s.defined)(this._types), e, t);
  }
  getParentsOfType(e) {
    b(e.typeRef, this);
    if (this._parents === undefined) {
      const e = (0, s.defined)(this._types).map((e) => new Set());
      for (const t of this.allTypesUnordered()) {
        for (const n of t.getChildren()) {
          const i = n.index;
          e[i] = e[i].add(t);
        }
      }
      this._parents = e;
    }
    return this._parents[e.index];
  }
  printGraph() {
    const e = (0, s.defined)(this._types);
    for (let t = 0; t < e.length; t++) {
      const n = e[t];
      const i = [];
      i.push(`${n.debugPrintKind}${n.hasNames ? ` ${n.getCombinedName()}` : ''}`);
      const r = n.getChildren();
      if (r.size > 0) {
        i.push(
          `children ${Array.from(r)
            .map((e) => e.index)
            .join(',')}`
        );
      }
      for (const [e, t] of n.getAttributes()) {
        const n = e.stringify(t);
        if (n !== undefined) {
          i.push(n);
        }
      }
    }
  }
}
function x(e, t, n) {
  const a = [];
  for (const t of e.allTypesUnordered()) {
    if (!(t instanceof r.IntersectionType)) {
      continue;
    }
    const e = new Set([t]);
    let n = t;
    while (n.members.size === 1) {
      const o = (0, s.defined)((0, i.iterableFirst)(n.members));
      if (!(o instanceof r.IntersectionType)) {
        a.push([t, o]);
        break;
      }
      if (e.has(o)) {
        return (0, s.panic)("There's a cycle of intersection types");
      }
      e.add(o);
      n = o;
    }
  }
  return e.remap('remove indirection intersections', t, false, new Map(a), n);
}
exports.TypeGraph = j;
exports.noneToAny = function (e, t, n) {
  const r = (0, i.setFilter)(e.allTypesUnordered(), (e) => e.kind === 'none');
  if (r.size === 0) {
    return e;
  } else {
    (0, s.assert)(r.size === 1, 'Cannot have more than one none type');
    return e.rewrite('none to any', t, false, [Array.from(r)], n, (e, t, n) => {
      const i = (0, a.combineTypeAttributesOfTypes)('union', e);
      return t.getPrimitiveType('any', i, n);
    });
  }
};
exports.optionalToNullable = function (e, t, n) {
  const a = (0, i.setFilter)(
    e.allTypesUnordered(),
    (e) => e instanceof r.ClassType && (0, i.mapSome)(e.getProperties(), (e) => e.isOptional)
  );
  const o = Array.from(a).map((e) => [e]);
  if (a.size === 0) {
    return e;
  } else {
    return e.rewrite('optional to nullable', t, false, o, n, (e, t, n) => {
      (0, s.assert)(e.size === 1);
      return (function (e, t, n) {
        const a = (0, i.mapMap)(e.getProperties(), (e, n) => {
          const a = e.type;
          let s;
          if (!e.isOptional || a.isNullable) {
            s = t.reconstituteType(a);
          } else {
            const e = t.getPrimitiveType('null');
            let o;
            o =
              a instanceof r.UnionType
                ? (0, i.setMap)(a.members, (e) => t.reconstituteType(e)).add(e)
                : new Set([t.reconstituteType(a), e]);
            const c = u.namesTypeAttributeKind.setDefaultInAttributes(a.getAttributes(), () =>
              u.TypeNames.make(new Set([n]), new Set(), true)
            );
            s = t.getUnionType(c, o);
          }
          return t.makeClassProperty(s, false);
        });
        if (e.isFixed) {
          return t.getUniqueClassType(e.getAttributes(), true, a, n);
        } else {
          return t.getClassType(e.getAttributes(), a, n);
        }
      })((0, s.defined)((0, i.iterableFirst)(e)), t, n);
    });
  }
};
exports.removeIndirectionIntersections = x;
