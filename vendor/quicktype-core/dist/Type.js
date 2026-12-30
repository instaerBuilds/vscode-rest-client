Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.UnionType =
  exports.IntersectionType =
  exports.SetOperationType =
  exports.intersectionTypeIdentity =
  exports.unionTypeIdentity =
  exports.setOperationTypeIdentity =
  exports.setOperationCasesEqual =
  exports.EnumType =
  exports.enumTypeIdentity =
  exports.MapType =
  exports.ClassType =
  exports.ObjectType =
  exports.mapTypeIdentify =
  exports.classTypeIdentity =
  exports.ClassProperty =
  exports.GenericClassProperty =
  exports.ArrayType =
  exports.arrayTypeIdentity =
  exports.PrimitiveType =
  exports.primitiveTypeIdentity =
  exports.Type =
  exports.TypeIdentity =
  exports.isPrimitiveTypeKind =
  exports.isNumberTypeKind =
  exports.targetTypeKindForTransformedStringTypeKind =
  exports.isPrimitiveStringTypeKind =
  exports.transformedStringTypeKinds =
  exports.transformedStringTypeTargetTypeKindsMap =
    undefined;
const i = require('collection-utils');
const r = require('./support/Support.js');
const a = require('./attributes/TypeNames.js');
const s = require('./Messages.js');
const o = require('./TypeGraph.js');
const c = {
  date: {
    jsonSchema: 'date',
    primitive: undefined
  },
  time: {
    jsonSchema: 'time',
    primitive: undefined
  },
  'date-time': {
    jsonSchema: 'date-time',
    primitive: undefined
  },
  uuid: {
    jsonSchema: 'uuid',
    primitive: undefined
  },
  uri: {
    jsonSchema: 'uri',
    primitive: undefined,
    attributesProducer: require('./attributes/URIAttributes.js').uriInferenceAttributesProducer
  },
  'integer-string': {
    jsonSchema: 'integer',
    primitive: 'integer'
  },
  'bool-string': {
    jsonSchema: 'boolean',
    primitive: 'bool'
  }
};
function u(e) {
  return e === 'string' || (0, i.hasOwnProperty)(c, e);
}
function l(e) {
  return e === 'integer' || e === 'double';
}
function p(e, t) {
  return e.index === t.index || e.kind === 'none' || t.kind === 'none';
}
exports.transformedStringTypeTargetTypeKindsMap = (0, i.mapFromObject)(c);
exports.transformedStringTypeKinds = new Set(Object.getOwnPropertyNames(c));
exports.isPrimitiveStringTypeKind = u;
exports.targetTypeKindForTransformedStringTypeKind = function (e) {
  const n = exports.transformedStringTypeTargetTypeKindsMap.get(e);
  if (n !== undefined) {
    return n.primitive;
  }
};
exports.isNumberTypeKind = l;
exports.isPrimitiveTypeKind = function (e) {
  return !!u(e) || !!l(e) || e === 'none' || e === 'any' || e === 'null' || e === 'bool';
};
class d {
  constructor(e, t) {
    this._kind = e;
    this._components = t;
    let n = i.hashCodeInit;
    n = (0, i.addHashCode)(n, (0, i.hashCodeOf)(this._kind));
    for (const e of t) {
      n = (0, i.addHashCode)(n, (0, i.hashCodeOf)(e));
    }
    this._hashCode = n;
  }
  equals(e) {
    if (!(e instanceof d)) {
      return false;
    }
    if (this._kind !== e._kind) {
      return false;
    }
    const t = this._components.length;
    (0, r.assert)(
      t === e._components.length,
      "Components of a type kind's identity must have the same length"
    );
    for (let n = 0; n < t; n++) {
      if (!(0, i.areEqual)(this._components[n], e._components[n])) {
        return false;
      }
    }
    return true;
  }
  hashCode() {
    return this._hashCode;
  }
}
exports.TypeIdentity = d;
class h {
  constructor(e, t, n) {
    this.typeRef = e;
    this.graph = t;
    this.kind = n;
  }
  get index() {
    return (0, o.typeRefIndex)(this.typeRef);
  }
  getChildren() {
    let e = this.getNonAttributeChildren();
    for (const [t, n] of this.getAttributes()) {
      if (t.children !== undefined) {
        (0, i.setUnionInto)(e, t.children(n));
      }
    }
    return e;
  }
  getAttributes() {
    return (0, o.attributesForTypeRef)(this.typeRef, this.graph);
  }
  get hasNames() {
    return a.namesTypeAttributeKind.tryGetInAttributes(this.getAttributes()) !== undefined;
  }
  getNames() {
    return (0, r.defined)(a.namesTypeAttributeKind.tryGetInAttributes(this.getAttributes()));
  }
  getCombinedName() {
    return this.getNames().combinedName;
  }
  get debugPrintKind() {
    return this.kind;
  }
  equals(e) {
    return e instanceof h && this.typeRef === e.typeRef;
  }
  hashCode() {
    return (0, i.hashCodeOf)(this.typeRef);
  }
  structurallyCompatible(e, t = false) {
    function n(e, n) {
      return (
        e === n || (!!t && (e === 'integer' ? n === 'double' : e === 'double' && n === 'integer'))
      );
    }
    if (p(this, e)) {
      return true;
    }
    if (!n(this.kind, e.kind)) {
      return false;
    }
    const i = [[this, e]];
    const a = [];
    let s;
    const o = (e, t) =>
      !!p(e, t) || (n(e.kind, t.kind) ? (i.push([e, t]), true) : ((s = true), false));
    while (i.length > 0) {
      let [e, n] = (0, r.defined)(i.pop());
      if (e.index > n.index) {
        [e, n] = [n, e];
      }
      if (!e.isPrimitive()) {
        let t = e.index;
        let i = n.index;
        let r = false;
        for (const [e, n] of a) {
          if (e === t && n === i) {
            r = true;
            break;
          }
        }
        if (r) {
          continue;
        }
        a.push([t, i]);
      }
      s = false;
      if (!e.structuralEqualityStep(n, t, o)) {
        return false;
      }
      if (s) {
        return false;
      }
    }
    return true;
  }
  getParentTypes() {
    return this.graph.getParentsOfType(this);
  }
  getAncestorsNotInSet(e) {
    const t = [this];
    const n = new Set();
    const i = new Set();
    while (true) {
      const r = t.pop();
      if (r === undefined) {
        break;
      }
      const a = r.getParentTypes();
      for (const r of a) {
        if (!n.has(r)) {
          n.add(r);
          if (e.has(r.typeRef)) {
            t.push(r);
          } else {
            i.add(r);
          }
        }
      }
    }
    return i;
  }
}
function f(e) {
  return (0, i.mapSome)(e, (e, t) => t.requiresUniqueIdentity(e));
}
function m(e) {
  return (0, i.mapFilter)(e, (e, t) => t.inIdentity);
}
function v(e, t) {
  if (!f(t)) {
    return new d(e, [m(t)]);
  }
}
exports.Type = h;
exports.primitiveTypeIdentity = v;
function b(e, t) {
  if (!f(e)) {
    return new d('array', [m(e), t]);
  }
}
exports.PrimitiveType = class extends h {
  get isNullable() {
    return this.kind === 'null' || this.kind === 'any' || this.kind === 'none';
  }
  isPrimitive() {
    return true;
  }
  getNonAttributeChildren() {
    return new Set();
  }
  get identity() {
    return v(this.kind, this.getAttributes());
  }
  reconstitute(e) {
    e.getPrimitiveType(this.kind);
  }
  structuralEqualityStep(e, t, n) {
    return true;
  }
};
exports.arrayTypeIdentity = b;
exports.ArrayType = class extends h {
  constructor(e, t, n) {
    super(e, t, 'array');
    this._itemsRef = n;
  }
  setItems(e) {
    if (this._itemsRef !== undefined) {
      return (0, r.panic)('Can only set array items once');
    }
    this._itemsRef = e;
  }
  getItemsRef() {
    if (this._itemsRef === undefined) {
      return (0, r.panic)('Array items accessed before they were set');
    } else {
      return this._itemsRef;
    }
  }
  get items() {
    return (0, o.derefTypeRef)(this.getItemsRef(), this.graph);
  }
  getNonAttributeChildren() {
    return new Set([this.items]);
  }
  get isNullable() {
    return false;
  }
  isPrimitive() {
    return false;
  }
  get identity() {
    return b(this.getAttributes(), this.getItemsRef());
  }
  reconstitute(e) {
    const t = this.getItemsRef();
    const n = e.lookup(t);
    if (n === undefined) {
      e.getUniqueArrayType();
      e.setArrayItems(e.reconstitute(this.getItemsRef()));
    } else {
      e.getArrayType(n);
    }
  }
  structuralEqualityStep(e, t, n) {
    return n(this.items, e.items);
  }
};
class y {
  constructor(e, t) {
    this.typeData = e;
    this.isOptional = t;
  }
  equals(e) {
    return (
      e instanceof y &&
      (0, i.areEqual)(this.typeData, e.typeData) &&
      this.isOptional === e.isOptional
    );
  }
  hashCode() {
    return (0, i.hashCodeOf)(this.typeData) + (this.isOptional ? 17 : 23);
  }
}
exports.GenericClassProperty = y;
function g(e, t, n, i) {
  if (!f(t)) {
    return new d(e, [m(t), n, i]);
  }
}
exports.ClassProperty = class extends y {
  constructor(e, t, n) {
    super(e, n);
    this.graph = t;
  }
  get typeRef() {
    return this.typeData;
  }
  get type() {
    return (0, o.derefTypeRef)(this.typeRef, this.graph);
  }
};
exports.classTypeIdentity = function (e, t) {
  return g('class', e, t, undefined);
};
exports.mapTypeIdentify = function (e, t) {
  return g('map', e, new Map(), t);
};
class w extends h {
  constructor(e, t, n, i, a, s) {
    super(e, t, n);
    this.isFixed = i;
    this._properties = a;
    this._additionalPropertiesRef = s;
    if (n === 'map') {
      if (a !== undefined) {
        (0, r.assert)(a.size === 0);
      }
      (0, r.assert)(!i);
    } else if (n === 'class') {
      (0, r.assert)(s === undefined);
    } else {
      (0, r.assert)(i);
    }
  }
  setProperties(e, t) {
    (0, r.assert)(this._properties === undefined, 'Tried to set object properties twice');
    if (this instanceof j) {
      (0, r.assert)(e.size === 0, 'Cannot set properties on map type');
    }
    if (this instanceof k) {
      (0, r.assert)(t === undefined, 'Cannot set additional properties of class type');
    }
    this._properties = e;
    this._additionalPropertiesRef = t;
  }
  getProperties() {
    return (0, r.defined)(this._properties);
  }
  getSortedProperties() {
    return (0, i.mapSortByKey)(this.getProperties());
  }
  getAdditionalPropertiesRef() {
    (0, r.assert)(this._properties !== undefined, 'Properties are not set yet');
    return this._additionalPropertiesRef;
  }
  getAdditionalProperties() {
    const e = this.getAdditionalPropertiesRef();
    if (e !== undefined) {
      return (0, o.derefTypeRef)(e, this.graph);
    }
  }
  getNonAttributeChildren() {
    const e = (0, i.mapSortToArray)(this.getProperties(), (e, t) => t).map(([e, t]) => t.type);
    const t = this.getAdditionalProperties();
    if (t !== undefined) {
      e.push(t);
    }
    return new Set(e);
  }
  get isNullable() {
    return false;
  }
  isPrimitive() {
    return false;
  }
  get identity() {
    if (!this.isFixed) {
      return g(
        this.kind,
        this.getAttributes(),
        this.getProperties(),
        this.getAdditionalPropertiesRef()
      );
    }
  }
  reconstitute(e, t) {
    const n = this.getSortedProperties();
    const a = t ? n : this.getProperties();
    const s = e.lookupMap((0, i.mapMap)(n, (e) => e.typeRef));
    const o = (0, i.definedMap)(this._additionalPropertiesRef, (t) => e.lookup(t));
    if (s === undefined || (o === undefined && this._additionalPropertiesRef !== undefined)) {
      switch (this.kind) {
        case 'object':
          (0, r.assert)(this.isFixed);
          e.getUniqueObjectType(undefined, undefined);
          break;
        case 'map':
          e.getUniqueMapType();
          break;
        case 'class':
          e.getUniqueClassType(this.isFixed, undefined);
          break;
        default:
          return (0, r.panic)(`Invalid object type kind ${this.kind}`);
      }
      const t = (0, i.mapMap)(n, (t) => e.reconstitute(t.typeRef));
      const s = (0, i.mapMap)(a, (n, i) =>
        e.makeClassProperty((0, r.defined)(t.get(i)), n.isOptional)
      );
      const o = (0, i.definedMap)(this._additionalPropertiesRef, (t) => e.reconstitute(t));
      e.setObjectProperties(s, o);
    } else {
      const t = (0, i.mapMap)(a, (t, n) =>
        e.makeClassProperty((0, r.defined)(s.get(n)), t.isOptional)
      );
      switch (this.kind) {
        case 'object':
          (0, r.assert)(this.isFixed);
          e.getObjectType(t, o);
          break;
        case 'map':
          e.getMapType((0, r.defined)(o));
          break;
        case 'class':
          if (this.isFixed) {
            e.getUniqueClassType(true, t);
          } else {
            e.getClassType(t);
          }
          break;
        default:
          return (0, r.panic)(`Invalid object type kind ${this.kind}`);
      }
    }
  }
  structuralEqualityStep(e, t, n) {
    const i = this.getProperties();
    const r = e.getProperties();
    if (i.size !== r.size) {
      return false;
    }
    let a = false;
    for (const [e, t] of i) {
      const i = r.get(e);
      if (i === undefined || t.isOptional !== i.isOptional || !n(t.type, i.type)) {
        a = true;
        return false;
      }
    }
    if (a) {
      return false;
    }
    const s = this.getAdditionalProperties();
    const o = e.getAdditionalProperties();
    return (
      (s === undefined) == (o === undefined) && (s === undefined || o === undefined || n(s, o))
    );
  }
}
exports.ObjectType = w;
class k extends w {
  constructor(e, t, n, i) {
    super(e, t, 'class', n, i, undefined);
  }
}
exports.ClassType = k;
class j extends w {
  constructor(e, t, n) {
    super(
      e,
      t,
      'map',
      false,
      (0, i.definedMap)(n, () => new Map()),
      n
    );
  }
  get values() {
    return (0, r.defined)(this.getAdditionalProperties());
  }
}
function x(e, t) {
  if (!f(e)) {
    return new d('enum', [m(e), t]);
  }
}
exports.MapType = j;
exports.enumTypeIdentity = x;
function E(e, t, n, r) {
  const a = (0, i.toReadonlySet)(e);
  const s = (0, i.toReadonlySet)(t);
  return (
    a.size === s.size &&
    (0, i.iterableEvery)(a, (e) => {
      const t = (0, i.iterableFind)(s, (t) => t.kind === e.kind);
      if (t !== undefined && r(e, t)) {
        return true;
      }
      if (n) {
        if (e.kind === 'integer' && (0, i.iterableSome)(s, (e) => e.kind === 'double')) {
          return true;
        }
        if (e.kind === 'double' && (0, i.iterableSome)(s, (e) => e.kind === 'integer')) {
          return true;
        }
      }
      return false;
    })
  );
}
function S(e, t, n) {
  if (!f(t)) {
    return new d(e, [m(t), n]);
  }
}
exports.EnumType = class extends h {
  constructor(e, t, n) {
    super(e, t, 'enum');
    this.cases = n;
  }
  get isNullable() {
    return false;
  }
  isPrimitive() {
    return false;
  }
  get identity() {
    return x(this.getAttributes(), this.cases);
  }
  getNonAttributeChildren() {
    return new Set();
  }
  reconstitute(e) {
    e.getEnumType(this.cases);
  }
  structuralEqualityStep(e, t, n) {
    return (0, i.areEqual)(this.cases, e.cases);
  }
};
exports.setOperationCasesEqual = E;
exports.setOperationTypeIdentity = S;
exports.unionTypeIdentity = function (e, t) {
  return S('union', e, t);
};
exports.intersectionTypeIdentity = function (e, t) {
  return S('intersection', e, t);
};
class T extends h {
  constructor(e, t, n, i) {
    super(e, t, n);
    this._memberRefs = i;
  }
  setMembers(e) {
    if (this._memberRefs !== undefined) {
      return (0, r.panic)('Can only set map members once');
    }
    this._memberRefs = e;
  }
  getMemberRefs() {
    if (this._memberRefs === undefined) {
      return (0, r.panic)('Map members accessed before they were set');
    } else {
      return this._memberRefs;
    }
  }
  get members() {
    return (0, i.setMap)(this.getMemberRefs(), (e) => (0, o.derefTypeRef)(e, this.graph));
  }
  get sortedMembers() {
    return this.getNonAttributeChildren();
  }
  getNonAttributeChildren() {
    return (0, i.setSortBy)(this.members, (e) => e.kind);
  }
  isPrimitive() {
    return false;
  }
  get identity() {
    return S(this.kind, this.getAttributes(), this.getMemberRefs());
  }
  reconstituteSetOperation(e, t, n) {
    const a = (0, i.mapMap)(this.sortedMembers.entries(), (e) => e.typeRef);
    const s = t ? this.sortedMembers : this.members;
    const o = e.lookupMap(a);
    if (o === undefined) {
      n(undefined);
      const t = e.reconstituteMap(a);
      e.setSetOperationMembers((0, i.setMap)(s, (e) => (0, r.defined)(t.get(e))));
    } else {
      n((0, i.setMap)(s, (e) => (0, r.defined)(o.get(e))));
    }
  }
  structuralEqualityStep(e, t, n) {
    return E(this.members, e.members, t, n);
  }
}
exports.SetOperationType = T;
exports.IntersectionType = class extends T {
  constructor(e, t, n) {
    super(e, t, 'intersection', n);
  }
  get isNullable() {
    return (0, r.panic)('isNullable not implemented for IntersectionType');
  }
  reconstitute(e, t) {
    this.reconstituteSetOperation(e, t, (t) => {
      if (t === undefined) {
        e.getUniqueIntersectionType();
      } else {
        e.getIntersectionType(t);
      }
    });
  }
};
exports.UnionType = class extends T {
  constructor(e, t, n) {
    super(e, t, 'union', n);
    if (n !== undefined) {
      (0, s.messageAssert)(n.size > 0, 'IRNoEmptyUnions', {});
    }
  }
  setMembers(e) {
    (0, s.messageAssert)(e.size > 0, 'IRNoEmptyUnions', {});
    super.setMembers(e);
  }
  get stringTypeMembers() {
    return (0, i.setFilter)(this.members, (e) => u(e.kind) || e.kind === 'enum');
  }
  findMember(e) {
    return (0, i.iterableFind)(this.members, (t) => t.kind === e);
  }
  get isNullable() {
    return this.findMember('null') !== undefined;
  }
  get isCanonical() {
    const e = this.members;
    if (e.size <= 1) {
      return false;
    }
    const t = (0, i.setMap)(e, (e) => e.kind);
    if (t.size < e.size) {
      return false;
    }
    if (t.has('union') || t.has('intersection')) {
      return false;
    }
    if (t.has('none') || t.has('any')) {
      return false;
    }
    if (t.has('string') && t.has('enum')) {
      return false;
    }
    let n = 0;
    if (t.has('class')) {
      n += 1;
    }
    if (t.has('map')) {
      n += 1;
    }
    if (t.has('object')) {
      n += 1;
    }
    return !(n > 1);
  }
  reconstitute(e, t) {
    this.reconstituteSetOperation(e, t, (t) => {
      if (t === undefined) {
        e.getUniqueUnionType();
      } else {
        e.getUnionType(t);
      }
    });
  }
};
