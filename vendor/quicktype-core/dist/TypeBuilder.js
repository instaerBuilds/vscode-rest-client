Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.TypeBuilder =
  exports.getNoStringTypeMapping =
  exports.stringTypeMappingGet =
  exports.provenanceTypeAttributeKind =
    undefined;
const i = require('collection-utils');
const r = require('./Type.js');
const a = require('./TypeGraph.js');
const s = require('./attributes/TypeAttributes.js');
const o = require('./support/Support.js');
const c = require('./attributes/StringTypes.js');
class u extends s.TypeAttributeKind {
  constructor() {
    super('provenance');
  }
  appliesToTypeKind(e) {
    return true;
  }
  combine(e) {
    return (0, i.setUnionManyInto)(new Set(), e);
  }
  makeInferred(e) {
    return e;
  }
  stringify(e) {
    return Array.from(e)
      .sort()
      .map((e) => e.toString())
      .join(',');
  }
}
function l(e, t) {
  const n = e.get(t);
  if (n === undefined) {
    return 'string';
  } else {
    return n;
  }
}
let p;
exports.provenanceTypeAttributeKind = new u();
exports.stringTypeMappingGet = l;
exports.getNoStringTypeMapping = function () {
  if (p === undefined) {
    p = new Map(Array.from(r.transformedStringTypeKinds).map((e) => [e, e]));
  }
  return p;
};
exports.TypeBuilder = class {
  constructor(e, t, n, r, s, c) {
    this._stringTypeMapping = t;
    this.canonicalOrder = n;
    this._allPropertiesOptional = r;
    this._addProvenanceAttributes = s;
    this.topLevels = new Map();
    this.types = [];
    this.typeAttributes = [];
    this._addedForwardingIntersection = false;
    this._typeForIdentity = new i.EqualityMap();
    (0, o.assert)(!s || !c, "We can't both inherit as well as add provenance");
    this.typeGraph = new a.TypeGraph(this, e, s || c);
  }
  addTopLevel(e, t) {
    (0, o.assert)(!this.topLevels.has(e), 'Trying to add top-level with existing name');
    (0, o.assert)(
      this.types[(0, a.typeRefIndex)(t)] !== undefined,
      "Trying to add a top-level type that doesn't exist (yet?)"
    );
    this.topLevels.set(e, t);
  }
  reserveTypeRef() {
    const e = this.types.length;
    this.types.push(undefined);
    const n = (0, a.makeTypeRef)(this.typeGraph, e);
    const i = this._addProvenanceAttributes
      ? exports.provenanceTypeAttributeKind.makeAttributes(new Set([e]))
      : s.emptyTypeAttributes;
    this.typeAttributes.push(i);
    return n;
  }
  assertTypeRefGraph(e) {
    if (e !== undefined) {
      (0, a.assertTypeRefGraph)(e, this.typeGraph);
    }
  }
  assertTypeRefSetGraph(e) {
    if (e !== undefined) {
      e.forEach((e) => this.assertTypeRefGraph(e));
    }
  }
  filterTypeAttributes(e, t) {
    const n = (0, i.mapFilter)(t, (t, n) => n.appliesToTypeKind(e.kind));
    if (t.size !== n.size) {
      this.setLostTypeAttributes();
    }
    return n;
  }
  commitType(e, t) {
    this.assertTypeRefGraph(e);
    const n = (0, a.typeRefIndex)(e);
    (0, o.assert)(this.types[n] === undefined, 'A type index was committed twice');
    this.types[n] = t;
    this.typeAttributes[n] = this.filterTypeAttributes(t, this.typeAttributes[n]);
  }
  addType(e, t, n) {
    if (e !== undefined) {
      this.assertTypeRefGraph(e);
      (0, o.assert)(this.types[(0, a.typeRefIndex)(e)] === undefined);
    }
    const i = e !== undefined ? e : this.reserveTypeRef();
    if (n !== undefined) {
      const e = (0, a.typeRefIndex)(i);
      this.typeAttributes[e] = (0, s.combineTypeAttributes)('union', this.typeAttributes[e], n);
    }
    const r = t(i);
    this.commitType(i, r);
    return i;
  }
  typeAtIndex(e) {
    const t = this.types[e];
    if (t === undefined) {
      return (0, o.panic)('Trying to deref an undefined type in a type builder');
    } else {
      return t;
    }
  }
  atIndex(e) {
    return [this.typeAtIndex(e), this.typeAttributes[e]];
  }
  addAttributes(e, t) {
    this.assertTypeRefGraph(e);
    const n = (0, a.typeRefIndex)(e);
    const r = this.typeAttributes[n];
    (0, o.assert)(
      (0, i.iterableEvery)(t, ([e, t]) => {
        if (!e.inIdentity) {
          return true;
        }
        const n = r.get(e);
        return n !== undefined && (0, i.areEqual)(n, t);
      }),
      "Can't add different identity type attributes to an existing type"
    );
    const c = this.types[n];
    if (c !== undefined) {
      t = this.filterTypeAttributes(c, t);
    }
    const u = (0, i.mapFilter)(t, (e, t) => !t.inIdentity);
    this.typeAttributes[n] = (0, s.combineTypeAttributes)('union', r, u);
  }
  finish() {
    this.typeGraph.freeze(this.topLevels, this.types.map(o.defined), this.typeAttributes);
    return this.typeGraph;
  }
  addForwardingIntersection(e, t) {
    this.assertTypeRefGraph(t);
    this._addedForwardingIntersection = true;
    return this.addType(
      e,
      (e) => new r.IntersectionType(e, this.typeGraph, new Set([t])),
      undefined
    );
  }
  forwardIfNecessary(e, t) {
    if (t !== undefined) {
      if (e === undefined) {
        return t;
      } else {
        return this.addForwardingIntersection(e, t);
      }
    }
  }
  get didAddForwardingIntersection() {
    return this._addedForwardingIntersection;
  }
  registerTypeForIdentity(e, t) {
    if (e !== undefined) {
      this._typeForIdentity.set(e, t);
    }
  }
  makeIdentity(e) {
    return e();
  }
  getOrAddType(e, t, n, r) {
    const a = this.makeIdentity(e);
    let s;
    s = a === undefined ? undefined : this._typeForIdentity.get(a);
    if (s !== undefined) {
      const e = this.forwardIfNecessary(r, s);
      if (n !== undefined) {
        this.addAttributes(
          e,
          (0, i.mapFilter)(n, (e, t) => !t.inIdentity)
        );
      }
      return e;
    }
    const o = this.addType(r, t, n);
    this.registerTypeForIdentity(a, o);
    return o;
  }
  registerType(e) {
    this.registerTypeForIdentity(e.identity, e.typeRef);
  }
  getPrimitiveType(e, t, n) {
    const a = (0, i.withDefault)(t, s.emptyTypeAttributes);
    let o = e === 'string' ? undefined : c.StringTypes.unrestricted;
    if ((0, r.isPrimitiveStringTypeKind)(e) && e !== 'string') {
      e = l(this._stringTypeMapping, e);
    }
    if (e === 'string') {
      return this.getStringType(a, o, n);
    } else {
      return this.getOrAddType(
        () => (0, r.primitiveTypeIdentity)(e, a),
        (t) => new r.PrimitiveType(t, this.typeGraph, e),
        a,
        n
      );
    }
  }
  getStringType(e, t, n) {
    const a = (0, i.mapFind)(e, (e, t) => t === c.stringTypesTypeAttributeKind);
    (0, o.assert)(
      (t === undefined) != (a === undefined),
      'Must instantiate string type with one enum case attribute'
    );
    if (a === undefined) {
      e = (0, s.combineTypeAttributes)(
        'union',
        e,
        c.stringTypesTypeAttributeKind.makeAttributes((0, o.defined)(t))
      );
    }
    return this.getOrAddType(
      () => (0, r.primitiveTypeIdentity)('string', e),
      (e) => new r.PrimitiveType(e, this.typeGraph, 'string'),
      e,
      n
    );
  }
  getEnumType(e, t, n) {
    return this.getOrAddType(
      () => (0, r.enumTypeIdentity)(e, t),
      (e) => new r.EnumType(e, this.typeGraph, t),
      e,
      n
    );
  }
  makeClassProperty(e, t) {
    return new r.ClassProperty(e, this.typeGraph, t);
  }
  getUniqueObjectType(e, t, n, a) {
    this.assertTypeRefGraph(n);
    t = (0, i.definedMap)(t, (e) => this.modifyPropertiesIfNecessary(e));
    return this.addType(a, (e) => new r.ObjectType(e, this.typeGraph, 'object', true, t, n), e);
  }
  getUniqueMapType(e) {
    return this.addType(e, (e) => new r.MapType(e, this.typeGraph, undefined), undefined);
  }
  getMapType(e, t, n) {
    this.assertTypeRefGraph(t);
    return this.getOrAddType(
      () => (0, r.mapTypeIdentify)(e, t),
      (e) => new r.MapType(e, this.typeGraph, t),
      e,
      n
    );
  }
  setObjectProperties(e, t, n) {
    this.assertTypeRefGraph(n);
    const i = (0, a.derefTypeRef)(e, this.typeGraph);
    if (!(i instanceof r.ObjectType)) {
      return (0, o.panic)('Tried to set properties of non-object type');
    }
    i.setProperties(this.modifyPropertiesIfNecessary(t), n);
    this.registerType(i);
  }
  getUniqueArrayType(e) {
    return this.addType(e, (e) => new r.ArrayType(e, this.typeGraph, undefined), undefined);
  }
  getArrayType(e, t, n) {
    this.assertTypeRefGraph(t);
    return this.getOrAddType(
      () => (0, r.arrayTypeIdentity)(e, t),
      (e) => new r.ArrayType(e, this.typeGraph, t),
      e,
      n
    );
  }
  setArrayItems(e, t) {
    this.assertTypeRefGraph(t);
    const n = (0, a.derefTypeRef)(e, this.typeGraph);
    if (!(n instanceof r.ArrayType)) {
      return (0, o.panic)('Tried to set items of non-array type');
    }
    n.setItems(t);
    this.registerType(n);
  }
  modifyPropertiesIfNecessary(e) {
    e.forEach((e) => this.assertTypeRefGraph(e.typeRef));
    if (this.canonicalOrder) {
      e = (0, i.mapSortByKey)(e);
    }
    if (this._allPropertiesOptional) {
      e = (0, i.mapMap)(e, (e) => this.makeClassProperty(e.typeRef, true));
    }
    return e;
  }
  getClassType(e, t, n) {
    t = this.modifyPropertiesIfNecessary(t);
    return this.getOrAddType(
      () => (0, r.classTypeIdentity)(e, t),
      (e) => new r.ClassType(e, this.typeGraph, false, t),
      e,
      n
    );
  }
  getUniqueClassType(e, t, n, a) {
    n = (0, i.definedMap)(n, (e) => this.modifyPropertiesIfNecessary(e));
    return this.addType(a, (e) => new r.ClassType(e, this.typeGraph, t, n), e);
  }
  getUnionType(e, t, n) {
    this.assertTypeRefSetGraph(t);
    return this.getOrAddType(
      () => (0, r.unionTypeIdentity)(e, t),
      (e) => new r.UnionType(e, this.typeGraph, t),
      e,
      n
    );
  }
  getUniqueUnionType(e, t, n) {
    this.assertTypeRefSetGraph(t);
    return this.addType(n, (e) => new r.UnionType(e, this.typeGraph, t), e);
  }
  getIntersectionType(e, t, n) {
    this.assertTypeRefSetGraph(t);
    return this.getOrAddType(
      () => (0, r.intersectionTypeIdentity)(e, t),
      (e) => new r.IntersectionType(e, this.typeGraph, t),
      e,
      n
    );
  }
  getUniqueIntersectionType(e, t, n) {
    this.assertTypeRefSetGraph(t);
    return this.addType(n, (e) => new r.IntersectionType(e, this.typeGraph, t), e);
  }
  setSetOperationMembers(e, t) {
    this.assertTypeRefSetGraph(t);
    const n = (0, a.derefTypeRef)(e, this.typeGraph);
    if (!(n instanceof r.UnionType) && !(n instanceof r.IntersectionType)) {
      return (0, o.panic)('Tried to set members of non-set-operation type');
    }
    n.setMembers(t);
    this.registerType(n);
  }
  setLostTypeAttributes() {}
};
