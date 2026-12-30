Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.resolveIntersections = undefined;
const i = require('collection-utils');
const r = require('../UnionBuilder.js');
const a = require('../Type.js');
const s = require('../TypeUtils.js');
const o = require('../support/Support.js');
const c = require('../attributes/TypeAttributes.js');
function u(e) {
  const t = (0, s.setOperationMembersRecursively)(e, undefined)[0];
  return (
    t.size <= 1 || (0, i.iterableEvery)(t, (e) => !(e instanceof a.UnionType) || e.isCanonical)
  );
}
class l {
  constructor() {
    this._primitiveAttributes = new Map();
    this._arrayAttributes = c.emptyTypeAttributes;
    this._objectProperties = new Map();
    this._objectAttributes = c.emptyTypeAttributes;
    this._additionalPropertyTypes = new Set();
    this._lostTypeAttributes = false;
  }
  updatePrimitiveTypes(e) {
    const t = (0, i.setFilter)(e, (e) => (0, a.isPrimitiveTypeKind)(e.kind));
    const n = (function (e) {
      return (0, i.mapMapEntries)(e.entries(), (e) => [e.kind, e.getAttributes()]);
    })(t);
    (0, i.mapMergeWithInto)(
      this._primitiveAttributes,
      (e, t) => (0, c.combineTypeAttributes)('intersect', e, t),
      n
    );
    const r = (0, i.setMap)(t, (e) => e.kind);
    if (this._primitiveTypes === undefined) {
      this._primitiveTypes = new Set(r);
      return;
    }
    const s =
      (0, i.iterableFind)(this._primitiveTypes, a.isNumberTypeKind) !== undefined &&
      (0, i.iterableFind)(r, a.isNumberTypeKind) !== undefined;
    this._primitiveTypes = (0, i.setIntersect)(this._primitiveTypes, r);
    if (s && (0, i.iterableFind)(this._primitiveTypes, a.isNumberTypeKind) === undefined) {
      this._primitiveTypes = this._primitiveTypes.add('integer');
    }
  }
  updateArrayItemTypes(e) {
    const t = (0, i.iterableFind)(e, (e) => e instanceof a.ArrayType);
    if (t !== undefined) {
      this._arrayAttributes = (0, c.combineTypeAttributes)(
        'intersect',
        this._arrayAttributes,
        t.getAttributes()
      );
      if (this._arrayItemTypes === undefined) {
        this._arrayItemTypes = new Set();
      } else if (this._arrayItemTypes !== false) {
        this._arrayItemTypes.add(t.items);
      }
    } else {
      this._arrayItemTypes = false;
    }
  }
  updateObjectProperties(e) {
    const t = (0, i.iterableFind)(e, (e) => e instanceof a.ObjectType);
    if (t === undefined) {
      this._objectProperties = undefined;
      this._additionalPropertyTypes = undefined;
      return;
    }
    this._objectAttributes = (0, c.combineTypeAttributes)(
      'intersect',
      this._objectAttributes,
      t.getAttributes()
    );
    const n = t.getAdditionalProperties();
    if (this._objectProperties === undefined) {
      (0, o.assert)(this._additionalPropertyTypes === undefined);
      return;
    }
    const r = (0, i.setUnionInto)(new Set(this._objectProperties.keys()), t.getProperties().keys());
    for (const e of r) {
      const i = (0, o.defined)(this._objectProperties).get(e);
      const r = t.getProperties().get(e);
      if (i !== undefined && r !== undefined) {
        const t = new a.GenericClassProperty(i.typeData.add(r.type), i.isOptional && r.isOptional);
        (0, o.defined)(this._objectProperties).set(e, t);
      } else if (i !== undefined && n !== undefined) {
        const t = new a.GenericClassProperty(i.typeData.add(n), i.isOptional);
        (0, o.defined)(this._objectProperties).set(e, t);
      } else if (i !== undefined) {
        (0, o.defined)(this._objectProperties).delete(e);
      } else if (r !== undefined && this._additionalPropertyTypes !== undefined) {
        const t = new Set(this._additionalPropertyTypes).add(r.type);
        (0, o.defined)(this._objectProperties).set(e, new a.GenericClassProperty(t, r.isOptional));
      } else {
        if (r === undefined) {
          return (0, o.mustNotHappen)();
        }
        (0, o.defined)(this._objectProperties).delete(e);
      }
    }
    if (this._additionalPropertyTypes !== undefined && n !== undefined) {
      this._additionalPropertyTypes.add(n);
    } else if (this._additionalPropertyTypes !== undefined || n !== undefined) {
      this._additionalPropertyTypes = undefined;
      this._lostTypeAttributes = true;
    }
  }
  addUnionSet(e) {
    this.updatePrimitiveTypes(e);
    this.updateArrayItemTypes(e);
    this.updateObjectProperties(e);
  }
  addType(e) {
    let t = e.getAttributes();
    (0, s.matchTypeExhaustive)(
      e,
      (e) => (0, o.panic)("There shouldn't be a none type"),
      (e) =>
        (0, o.panic)(
          'The any type should have been filtered out in setOperationMembersRecursively'
        ),
      (e) => this.addUnionSet([e]),
      (e) => this.addUnionSet([e]),
      (e) => this.addUnionSet([e]),
      (e) => this.addUnionSet([e]),
      (e) => this.addUnionSet([e]),
      (e) => this.addUnionSet([e]),
      (e) => (0, o.panic)('We should never see class types in intersections'),
      (e) => (0, o.panic)('We should never see map types in intersections'),
      (e) => this.addUnionSet([e]),
      (e) => (0, o.panic)('We should never see enum types in intersections'),
      (e) => {
        t = (0, c.combineTypeAttributes)(
          'intersect',
          [t].concat(Array.from(e.members).map((e) => e.getAttributes()))
        );
        this.addUnionSet(e.members);
      },
      (e) => this.addUnionSet([e])
    );
    return (0, c.makeTypeAttributesInferred)(t);
  }
  get arrayData() {
    if (this._arrayItemTypes === undefined || this._arrayItemTypes === false) {
      return (0, o.panic)("This should not be called if the type can't be an array");
    } else {
      return this._arrayItemTypes;
    }
  }
  get objectData() {
    if (this._objectProperties !== undefined) {
      return [this._objectProperties, this._additionalPropertyTypes];
    }
    (0, o.assert)(this._additionalPropertyTypes === undefined);
  }
  get enumCases() {
    return (0, o.panic)("We don't support enums in intersections");
  }
  getMemberKinds() {
    const e = (0, i.mapMap)((0, o.defined)(this._primitiveTypes).entries(), (e) =>
      (0, o.defined)(this._primitiveAttributes.get(e))
    );
    const t = this._primitiveAttributes.get('double');
    if (t !== undefined && !e.has('double') && e.has('integer')) {
      (0, i.mapUpdateInto)(e, 'integer', (e) =>
        (0, c.combineTypeAttributes)('intersect', (0, o.defined)(e), t)
      );
    }
    if (this._arrayItemTypes !== undefined && this._arrayItemTypes !== false) {
      e.set('array', this._arrayAttributes);
    } else if (this._arrayAttributes.size > 0) {
      this._lostTypeAttributes = true;
    }
    if (this._objectProperties !== undefined) {
      e.set('object', this._objectAttributes);
    } else if (this._objectAttributes.size > 0) {
      this._lostTypeAttributes = true;
    }
    return e;
  }
  get lostTypeAttributes() {
    return this._lostTypeAttributes;
  }
}
class p extends r.UnionBuilder {
  constructor() {
    super(...arguments);
    this._createdNewIntersections = false;
  }
  makeIntersection(e, t) {
    const n = (0, i.setMap)(e, (e) => this.typeBuilder.reconstituteTypeRef(e.typeRef));
    const r = (0, o.defined)((0, i.iterableFirst)(n));
    if (n.size === 1) {
      this.typeBuilder.addAttributes(r, t);
      return r;
    } else {
      this._createdNewIntersections = true;
      return this.typeBuilder.getUniqueIntersectionType(t, n);
    }
  }
  get createdNewIntersections() {
    return this._createdNewIntersections;
  }
  makeObject(e, t, n) {
    if (e === undefined) {
      return (0, o.panic)(
        'Either properties or additional properties must be given to make an object type'
      );
    }
    const [r, a] = e;
    const s = (0, i.mapMap)(r, (e) =>
      this.typeBuilder.makeClassProperty(
        this.makeIntersection(e.typeData, c.emptyTypeAttributes),
        e.isOptional
      )
    );
    const u = a === undefined ? undefined : this.makeIntersection(a, c.emptyTypeAttributes);
    return this.typeBuilder.getUniqueObjectType(t, s, u, n);
  }
  makeArray(e, t, n) {
    const i = this.makeIntersection(e, c.emptyTypeAttributes);
    return this.typeBuilder.getArrayType(t, i, n);
  }
}
exports.resolveIntersections = function (e, t, n) {
  let r = false;
  const d = (0, i.setFilter)(e.allTypesUnordered(), (e) => e instanceof a.IntersectionType);
  const h = (0, i.setFilter)(d, u);
  const f = (0, s.makeGroupsToFlatten)(h, undefined);
  return [
    (e = e.rewrite('resolve intersections', t, false, f, n, function (e, t, n) {
      const u = (0, i.setFilter)(e, (e) => e instanceof a.IntersectionType);
      const [d, h] = (0, s.setOperationMembersRecursively)(Array.from(u), 'intersect');
      if (d.size === 0) {
        return t.getPrimitiveType('any', h, n);
      }
      if (d.size === 1) {
        return t.reconstituteType((0, o.defined)((0, i.iterableFirst)(d)), h, n);
      }
      const f = new l();
      const m = (0, c.makeTypeAttributesInferred)(
        (0, c.combineTypeAttributes)(
          'intersect',
          Array.from(d).map((e) => f.addType(e))
        )
      );
      const v = (0, c.combineTypeAttributes)('intersect', h, m);
      const b = new p(t);
      const y = b.buildUnion(f, true, v, n);
      if (b.createdNewIntersections) {
        r = true;
      }
      return y;
    })),
    !r && d.size === h.size
  ];
};
