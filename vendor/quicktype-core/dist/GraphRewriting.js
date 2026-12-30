Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.GraphRewriteBuilder =
  exports.GraphRemapBuilder =
  exports.BaseGraphRewriteBuilder =
  exports.TypeReconstituter =
    undefined;
const i = require('collection-utils');
const r = require('./TypeUtils.js');
const a = require('./TypeGraph.js');
const s = require('./attributes/TypeAttributes.js');
const o = require('./support/Support.js');
const c = require('./TypeBuilder.js');
class u {
  constructor(e, t, n, i, r) {
    this._typeBuilder = e;
    this._makeClassUnique = t;
    this._typeAttributes = n;
    this._forwardingRef = i;
    this._register = r;
    this._wasUsed = false;
    this._typeRef = undefined;
  }
  builderForNewType() {
    (0, o.assert)(!this._wasUsed, 'TypeReconstituter used more than once');
    this._wasUsed = true;
    return this._typeBuilder;
  }
  builderForSetting() {
    (0, o.assert)(
      this._wasUsed && this._typeRef !== undefined,
      "Can't set type members before constructing a type"
    );
    return this._typeBuilder;
  }
  getResult() {
    if (this._typeRef === undefined) {
      return (0, o.panic)('Type was not reconstituted');
    } else {
      return this._typeRef;
    }
  }
  register(e) {
    (0, o.assert)(this._typeRef === undefined, 'Cannot register a type twice');
    this._typeRef = e;
    this._register(e);
  }
  registerAndAddAttributes(e) {
    this._typeBuilder.addAttributes(e, this._typeAttributes);
    this.register(e);
  }
  lookup(e) {
    (0, o.assert)(!this._wasUsed, 'Cannot lookup constituents after building type');
    if ((0, a.isTypeRef)(e)) {
      return this._typeBuilder.lookupTypeRefs([e], undefined, false);
    }
    {
      const t = Array.from(e).map((e) => this._typeBuilder.lookupTypeRefs([e], undefined, false));
      if (t.some((e) => e === undefined)) {
        return;
      }
      return t;
    }
  }
  lookupMap(e) {
    const t = this.lookup(e.values());
    if (t === undefined) {
      return;
    }
    (0, o.assert)(t.length === e.size, "Didn't get back the correct number of types");
    const n = new Map();
    let i = 0;
    for (const r of e.keys()) {
      n.set(r, t[i]);
      i += 1;
    }
    return n;
  }
  reconstitute(e) {
    (0, o.assert)(this._wasUsed, 'Cannot reconstitute constituents before building type');
    if ((0, a.isTypeRef)(e)) {
      return this._typeBuilder.reconstituteTypeRef(e);
    } else {
      return Array.from(e).map((e) => this._typeBuilder.reconstituteTypeRef(e));
    }
  }
  reconstituteMap(e) {
    return (0, i.mapMap)(e, (e) => this._typeBuilder.reconstituteTypeRef(e));
  }
  getPrimitiveType(e) {
    this.register(
      this.builderForNewType().getPrimitiveType(e, this._typeAttributes, this._forwardingRef)
    );
  }
  getEnumType(e) {
    this.register(
      this.builderForNewType().getEnumType(this._typeAttributes, e, this._forwardingRef)
    );
  }
  getUniqueMapType() {
    this.registerAndAddAttributes(this.builderForNewType().getUniqueMapType(this._forwardingRef));
  }
  getMapType(e) {
    this.register(
      this.builderForNewType().getMapType(this._typeAttributes, e, this._forwardingRef)
    );
  }
  getUniqueArrayType() {
    this.registerAndAddAttributes(this.builderForNewType().getUniqueArrayType(this._forwardingRef));
  }
  getArrayType(e) {
    this.register(
      this.builderForNewType().getArrayType(this._typeAttributes, e, this._forwardingRef)
    );
  }
  setArrayItems(e) {
    this.builderForSetting().setArrayItems(this.getResult(), e);
  }
  makeClassProperty(e, t) {
    return this._typeBuilder.makeClassProperty(e, t);
  }
  getObjectType(e, t) {
    this.register(
      this.builderForNewType().getUniqueObjectType(this._typeAttributes, e, t, this._forwardingRef)
    );
  }
  getUniqueObjectType(e, t) {
    this.register(
      this.builderForNewType().getUniqueObjectType(this._typeAttributes, e, t, this._forwardingRef)
    );
  }
  getClassType(e) {
    if (this._makeClassUnique) {
      this.getUniqueClassType(false, e);
    } else {
      this.register(
        this.builderForNewType().getClassType(this._typeAttributes, e, this._forwardingRef)
      );
    }
  }
  getUniqueClassType(e, t) {
    this.register(
      this.builderForNewType().getUniqueClassType(this._typeAttributes, e, t, this._forwardingRef)
    );
  }
  setObjectProperties(e, t) {
    this.builderForSetting().setObjectProperties(this.getResult(), e, t);
  }
  getUnionType(e) {
    this.register(
      this.builderForNewType().getUnionType(this._typeAttributes, e, this._forwardingRef)
    );
  }
  getUniqueUnionType() {
    this.register(
      this.builderForNewType().getUniqueUnionType(
        this._typeAttributes,
        undefined,
        this._forwardingRef
      )
    );
  }
  getIntersectionType(e) {
    this.register(
      this.builderForNewType().getIntersectionType(this._typeAttributes, e, this._forwardingRef)
    );
  }
  getUniqueIntersectionType(e) {
    this.register(
      this.builderForNewType().getUniqueIntersectionType(
        this._typeAttributes,
        e,
        this._forwardingRef
      )
    );
  }
  setSetOperationMembers(e) {
    this.builderForSetting().setSetOperationMembers(this.getResult(), e);
  }
}
exports.TypeReconstituter = u;
class l extends c.TypeBuilder {
  constructor(e, t, n, i, r) {
    super(e.serial + 1, t, n, false, false, i);
    this.originalGraph = e;
    this.debugPrint = r;
    this.reconstitutedTypes = new Map();
    this._lostTypeAttributes = false;
    this._printIndent = 0;
  }
  withForwardingRef(e, t) {
    if (e !== undefined) {
      return t(e);
    }
    const n = this.reserveTypeRef();
    const i = t(n);
    (0, o.assert)(i === n, "Type creator didn't return its forwarding ref");
    return i;
  }
  reconstituteType(e, t, n) {
    return this.reconstituteTypeRef(e.typeRef, t, n);
  }
  reconstituteTypeRef(e, t, n) {
    const i = this.lookupTypeRefs([e], n);
    if (i !== undefined) {
      if (t !== undefined) {
        this.addAttributes(i, t);
      }
      return i;
    } else {
      return this.forceReconstituteTypeRef(e, t, n);
    }
  }
  reconstituteTypeAttributes(e) {
    return (0, i.mapMap)(e, (e, t) => t.reconstitute(this, e));
  }
  assertTypeRefsToReconstitute(e, t) {
    (0, o.assert)(e.length > 0, 'Must have at least one type to reconstitute');
    for (const t of e) {
      (0, a.assertTypeRefGraph)(t, this.originalGraph);
    }
    if (t !== undefined) {
      (0, a.assertTypeRefGraph)(t, this.typeGraph);
    }
  }
  changeDebugPrintIndent(e) {
    this._printIndent += e;
  }
  get debugPrintIndentation() {
    return (0, o.indentationString)(this._printIndent);
  }
  finish() {
    for (const [e, t] of this.originalGraph.topLevels) {
      this.addTopLevel(e, this.reconstituteType(t));
    }
    return super.finish();
  }
  setLostTypeAttributes() {
    this._lostTypeAttributes = true;
  }
  get lostTypeAttributes() {
    return this._lostTypeAttributes;
  }
}
exports.BaseGraphRewriteBuilder = l;
exports.GraphRemapBuilder = class extends l {
  constructor(e, t, n, i, r, a) {
    super(e, t, n, i, a);
    this._map = r;
    this._attributeSources = new Map();
    for (const [e, t] of r) {
      let n = this._attributeSources.get(t);
      if (n === undefined) {
        n = [t];
        this._attributeSources.set(t, n);
      }
      n.push(e);
    }
  }
  makeIdentity(e) {}
  getMapTarget(e) {
    const t = this._map.get((0, a.derefTypeRef)(e, this.originalGraph));
    if (t === undefined) {
      return e;
    } else {
      (0, o.assert)(
        this._map.get(t) === undefined,
        "We have a type that's remapped to a remapped type"
      );
      return t.typeRef;
    }
  }
  addForwardingIntersection(e, t) {
    return (0, o.panic)(
      "We can't add forwarding intersections when we're removing forwarding intersections"
    );
  }
  lookupTypeRefs(e, t) {
    (0, o.assert)(t === undefined, "We can't have a forwarding ref when we remap");
    this.assertTypeRefsToReconstitute(e, t);
    const n = this.reconstitutedTypes.get((0, a.typeRefIndex)(this.getMapTarget(e[0])));
    if (n !== undefined) {
      for (let t = 1; t < e.length; t++) {
        if (n !== this.reconstitutedTypes.get((0, a.typeRefIndex)(this.getMapTarget(e[t])))) {
          return;
        }
      }
      return n;
    }
  }
  forceReconstituteTypeRef(e, t, n) {
    e = this.getMapTarget(e);
    const i = (0, a.typeRefIndex)(e);
    (0, o.assert)(
      this.reconstitutedTypes.get(i) === undefined,
      'Type has already been reconstituted'
    );
    (0, o.assert)(n === undefined, "We can't have a forwarding ref when we remap");
    return this.withForwardingRef(undefined, (n) => {
      this.reconstitutedTypes.set(i, n);
      if (this.debugPrint) {
        this.changeDebugPrintIndent(1);
      }
      const [c, l] = (0, a.typeAndAttributesForTypeRef)(e, this.originalGraph);
      const p = this._attributeSources.get(c);
      if (t === undefined) {
        t = s.emptyTypeAttributes;
      }
      const d = (t =
        p === undefined
          ? (0, s.combineTypeAttributes)('union', t, this.reconstituteTypeAttributes(l))
          : (0, s.combineTypeAttributes)(
              'union',
              t,
              this.reconstituteTypeAttributes((0, r.combineTypeAttributesOfTypes)('union', p))
            ));
      const h = new u(this, this.canonicalOrder, d, n, (e) => {
        (0, o.assert)(e === n, 'Reconstituted type as a different ref');
        if (this.debugPrint) {
          this.changeDebugPrintIndent(-1);
        }
      });
      c.reconstitute(h, this.canonicalOrder);
      return h.getResult();
    });
  }
};
exports.GraphRewriteBuilder = class extends l {
  constructor(e, t, n, r, a, s, c) {
    super(e, t, n, r, s);
    this._replacer = c;
    this._reconstitutedUnions = new i.EqualityMap();
    this._setsToReplaceByMember = new Map();
    for (const e of a) {
      const t = new Set(e);
      for (const e of t) {
        const n = e.index;
        (0, o.assert)(
          !this._setsToReplaceByMember.has(n),
          'A type is member of more than one set to be replaced'
        );
        this._setsToReplaceByMember.set(n, t);
      }
    }
  }
  registerUnion(e, t) {
    const n = new Set(e);
    (0, o.assert)(!this._reconstitutedUnions.has(n), 'Cannot register reconstituted set twice');
    this._reconstitutedUnions.set(n, t);
  }
  replaceSet(e, t) {
    return this.withForwardingRef(t, (t) => {
      if (this.debugPrint) {
        this.changeDebugPrintIndent(1);
      }
      for (const n of e) {
        const e = n.typeRef;
        const i = (0, a.typeRefIndex)(e);
        this.reconstitutedTypes.set(i, t);
        this._setsToReplaceByMember.delete(i);
      }
      const n = this._replacer(e, this, t);
      (0, o.assert)(n === t, 'The forwarding ref got lost when replacing');
      if (this.debugPrint) {
        this.changeDebugPrintIndent(-1);
      }
      return n;
    });
  }
  forceReconstituteTypeRef(e, t, n) {
    const [i, r] = (0, a.typeAndAttributesForTypeRef)(e, this.originalGraph);
    const c = (0, a.typeRefIndex)(e);
    if (this.debugPrint) {
      this.changeDebugPrintIndent(1);
    }
    t =
      t === undefined
        ? this.reconstituteTypeAttributes(r)
        : (0, s.combineTypeAttributes)('union', t, this.reconstituteTypeAttributes(r));
    const l = new u(this, this.canonicalOrder, t, n, (e) => {
      if (this.debugPrint) {
        this.changeDebugPrintIndent(-1);
      }
      if (n !== undefined) {
        (0, o.assert)(e === n, "We didn't pass the forwarding ref");
      }
      const t = this.reconstitutedTypes.get(c);
      if (t === undefined) {
        this.reconstitutedTypes.set(c, e);
      } else {
        (0, o.assert)(e === t, 'We reconstituted a type twice differently');
      }
    });
    i.reconstitute(l, this.canonicalOrder);
    return l.getResult();
  }
  lookupTypeRefs(e, t, n = true) {
    this.assertTypeRefsToReconstitute(e, t);
    let i = this.reconstitutedTypes.get((0, a.typeRefIndex)(e[0]));
    if (i !== undefined && i !== t) {
      let n = true;
      for (let t = 1; t < e.length; t++) {
        if (this.reconstitutedTypes.get((0, a.typeRefIndex)(e[t])) !== i) {
          n = false;
          break;
        }
      }
      if (n) {
        return this.forwardIfNecessary(t, i);
      }
    }
    i = this._reconstitutedUnions.get(new Set(e));
    if (i !== undefined && i !== t) {
      return this.forwardIfNecessary(t, i);
    }
    const r = this._setsToReplaceByMember.get((0, a.typeRefIndex)(e[0]));
    if (r !== undefined) {
      for (let t = 1; t < e.length; t++) {
        if (this._setsToReplaceByMember.get((0, a.typeRefIndex)(e[t])) !== r) {
          return;
        }
      }
      if (n) {
        return this.replaceSet(r, t);
      }
    }
  }
};
