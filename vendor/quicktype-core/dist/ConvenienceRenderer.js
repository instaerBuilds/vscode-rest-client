Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.ConvenienceRenderer = exports.inferredNameOrder = exports.topLevelNameOrder = undefined;
const i = require('collection-utils');
const r = require('./Type.js');
const a = require('./TypeUtils.js');
const s = require('./Naming.js');
const o = require('./Renderer.js');
const c = require('./support/Support.js');
const u = require('./support/Strings.js');
const l = require('./Source.js');
const p = require('./DeclarationIR.js');
const d = require('./TypeGraph.js');
const h = require('./attributes/TypeAttributes.js');
const f = require('./attributes/Description.js');
const m = require('./attributes/AccessorNames.js');
const v = require('./Transformers.js');
const b = require('wordwrap')(90);
exports.topLevelNameOrder = 1;
exports.inferredNameOrder = 30;
function y(e) {
  if (e === undefined) {
    return;
  }
  const t = Array.from(e).join('\n\n').trim();
  if (t !== '') {
    return b(t)
      .split('\n')
      .map((e) => e.trim());
  } else {
    return undefined;
  }
}
const g = new h.TypeAttributeKind('assignedName');
const w = new h.TypeAttributeKind('assignedPropertyNames');
const k = new h.TypeAttributeKind('assignedMemberNames');
const j = new h.TypeAttributeKind('assignedCaseNames');
class x extends o.Renderer {
  constructor(e, t) {
    super(e, t);
    this._alphabetizeProperties = false;
  }
  get topLevels() {
    return this.typeGraph.topLevels;
  }
  forbiddenNamesForGlobalNamespace() {
    return [];
  }
  forbiddenForObjectProperties(e, t) {
    return {
      names: [],
      includeGlobalForbidden: false
    };
  }
  forbiddenForUnionMembers(e, t) {
    return {
      names: [],
      includeGlobalForbidden: false
    };
  }
  forbiddenForEnumCases(e, t) {
    return {
      names: [],
      includeGlobalForbidden: false
    };
  }
  makeTopLevelDependencyNames(e, t) {
    return [];
  }
  makeNamedTypeDependencyNames(e, t) {
    return [];
  }
  makeNameForTransformation(e, t) {}
  namedTypeToNameForTopLevel(e) {
    if ((0, a.isNamedType)(e)) {
      return e;
    }
  }
  get unionMembersInGlobalNamespace() {
    return false;
  }
  get enumCasesInGlobalNamespace() {
    return false;
  }
  get needsTypeDeclarationBeforeUse() {
    return false;
  }
  canBeForwardDeclared(e) {
    return (0, c.panic)(
      'If needsTypeDeclarationBeforeUse returns true, canBeForwardDeclared must be implemented'
    );
  }
  unionNeedsName(e) {
    return (0, a.nullableFromUnion)(e) === null;
  }
  get globalNamespace() {
    return (0, c.defined)(this._globalNamespace);
  }
  get nameStoreView() {
    return (0, c.defined)(this._nameStoreView);
  }
  descriptionForType(e) {
    return y(this.typeGraph.attributeStore.tryGet(f.descriptionTypeAttributeKind, e));
  }
  descriptionForClassProperty(e, t) {
    const n = this.typeGraph.attributeStore.tryGet(f.propertyDescriptionsTypeAttributeKind, e);
    if (n !== undefined) {
      return y(n.get(t));
    }
  }
  setUpNaming() {
    this._nameStoreView = new d.TypeAttributeStoreView(this.typeGraph.attributeStore, g);
    this._propertyNamesStoreView = new d.TypeAttributeStoreView(this.typeGraph.attributeStore, w);
    this._memberNamesStoreView = new d.TypeAttributeStoreView(this.typeGraph.attributeStore, k);
    this._caseNamesStoreView = new d.TypeAttributeStoreView(this.typeGraph.attributeStore, j);
    this._namesForTransformations = new Map();
    this._namedTypeNamer = this.makeNamedTypeNamer();
    this._unionMemberNamer = this.makeUnionMemberNamer();
    this._enumCaseNamer = this.makeEnumCaseNamer();
    this._globalForbiddenNamespace = (0, s.keywordNamespace)(
      'forbidden',
      this.forbiddenNamesForGlobalNamespace()
    );
    this._otherForbiddenNamespaces = new Map();
    this._globalNamespace = new s.Namespace(
      'global',
      undefined,
      [this._globalForbiddenNamespace],
      []
    );
    const { objects: e, enums: t, unions: n } = this.typeGraph.allNamedTypesSeparated();
    const r = (0, i.setFilter)(n, (e) => this.unionNeedsName(e));
    for (const [e, t] of this.topLevels) {
      this.nameStoreView.setForTopLevel(e, this.addNameForTopLevel(t, e));
    }
    for (const t of e) {
      const e = this.addNameForNamedType(t);
      this.addPropertyNames(t, e);
    }
    for (const e of t) {
      const t = this.addNameForNamedType(e);
      this.addEnumCaseNames(e, t);
    }
    for (const e of r) {
      const t = this.addNameForNamedType(e);
      this.addUnionMemberNames(e, t);
    }
    for (const e of this.typeGraph.allTypesUnordered()) {
      this.addNameForTransformation(e);
    }
    return (0, i.setUnion)(
      [this._globalForbiddenNamespace, this._globalNamespace],
      this._otherForbiddenNamespaces.values()
    );
  }
  addDependenciesForNamedType(e, t) {
    const n = this.makeNamedTypeDependencyNames(e, t);
    for (const e of n) {
      this.globalNamespace.add(e);
    }
  }
  makeNameForTopLevel(e, n, i) {
    return new s.SimpleName([n], (0, c.defined)(this._namedTypeNamer), exports.topLevelNameOrder);
  }
  addNameForTopLevel(e, t) {
    const n = this.namedTypeToNameForTopLevel(e);
    const i = this.makeNameForTopLevel(e, t, n);
    this.globalNamespace.add(i);
    const r = this.makeTopLevelDependencyNames(e, i);
    for (const e of r) {
      this.globalNamespace.add(e);
    }
    if (n !== undefined) {
      this.addDependenciesForNamedType(n, i);
      this.nameStoreView.set(n, i);
    }
    return i;
  }
  makeNameForType(e, t, n, i) {
    const r = e.getNames();
    const a = r.areInferred ? i : n;
    return new s.SimpleName(r.proposedNames, t, a);
  }
  makeNameForNamedType(e) {
    return this.makeNameForType(
      e,
      (0, c.defined)(this._namedTypeNamer),
      10,
      exports.inferredNameOrder
    );
  }
  addNameForNamedType(e) {
    const t = this.nameStoreView.tryGet(e);
    if (t !== undefined) {
      return t;
    }
    const n = this.globalNamespace.add(this.makeNameForNamedType(e));
    this.addDependenciesForNamedType(e, n);
    this.nameStoreView.set(e, n);
    return n;
  }
  get typesWithNamedTransformations() {
    return (0, c.defined)(this._namesForTransformations);
  }
  nameForTransformation(e) {
    if ((0, v.transformationForType)(e) === undefined) {
      return;
    }
    const t = (0, c.defined)(this._namesForTransformations).get(e);
    if (t === undefined) {
      return (0, c.panic)('No name for transformation');
    } else {
      return t;
    }
  }
  addNameForTransformation(e) {
    const t = (0, v.transformationForType)(e);
    if (t === undefined) {
      return;
    }
    (0, c.assert)(
      (0, c.defined)(this._namesForTransformations).get(e) === undefined,
      'Tried to give two names to the same transformation'
    );
    const n = this.makeNameForTransformation(t, this.nameStoreView.tryGet(t.targetType));
    if (n !== undefined) {
      this.globalNamespace.add(n);
      (0, c.defined)(this._namesForTransformations).set(e, n);
    }
  }
  processForbiddenWordsInfo(e, t) {
    const n = [];
    const i = [];
    for (const t of e.names) {
      if (typeof t == 'string') {
        i.push(t);
      } else {
        n.push(t);
      }
    }
    let r = (0, c.defined)(this._otherForbiddenNamespaces).get(t);
    if (i.length > 0 && r === undefined) {
      r = (0, s.keywordNamespace)(t, i);
      this._otherForbiddenNamespaces = (0, c.defined)(this._otherForbiddenNamespaces).set(t, r);
    }
    let a = new Set();
    if (e.includeGlobalForbidden) {
      a = a.add((0, c.defined)(this._globalForbiddenNamespace));
    }
    if (r !== undefined) {
      a = a.add(r);
    }
    return {
      forbiddenNames: new Set(n),
      forbiddenNamespaces: a
    };
  }
  makeNameForProperty(e, t, n, i, r) {
    const a = this.namerForObjectProperty(e, n);
    if (a === null) {
      return;
    }
    const o = `${e.getCombinedName()}_${i}`;
    const c = r === undefined ? 20 : 10;
    const u = r === undefined ? [i, o] : [r];
    return new s.SimpleName(u, a, c);
  }
  makePropertyDependencyNames(e, t, n, i, r) {
    return [];
  }
  addPropertyNames(e, t) {
    const { forbiddenNames: n, forbiddenNamespaces: r } = this.processForbiddenWordsInfo(
      this.forbiddenForObjectProperties(e, t),
      'forbidden-for-properties'
    );
    let a;
    const o = (0, m.objectPropertyNames)(e, this.targetLanguage.name);
    const u = (0, i.mapFilterMap)(e.getSortedProperties(), (i, u) => {
      const [l, p] = (0, m.getAccessorName)(o, u);
      let d;
      d = p ? new s.FixedName((0, c.defined)(l)) : this.makeNameForProperty(e, t, i, u, l);
      if (d !== undefined) {
        if (a === undefined) {
          a = new s.Namespace(e.getCombinedName(), this.globalNamespace, r, n);
        }
        a.add(d);
        for (const n of this.makePropertyDependencyNames(e, t, i, u, d)) {
          a.add(n);
        }
        return d;
      }
    });
    (0, c.defined)(this._propertyNamesStoreView).set(e, u);
  }
  makeNameForUnionMember(e, t, n) {
    const [i, r] = (0, m.unionMemberName)(e, n, this.targetLanguage.name);
    if (r) {
      return new s.FixedName((0, c.defined)(i));
    } else {
      return new s.DependencyName((0, c.nonNull)(this._unionMemberNamer), 40, (r) =>
        i !== undefined ? i : this.proposeUnionMemberName(e, t, n, r)
      );
    }
  }
  addUnionMemberNames(e, t) {
    if (this._unionMemberNamer === null) {
      return;
    }
    const { forbiddenNames: n, forbiddenNamespaces: i } = this.processForbiddenWordsInfo(
      this.forbiddenForUnionMembers(e, t),
      'forbidden-for-union-members'
    );
    let r;
    r = this.unionMembersInGlobalNamespace
      ? this.globalNamespace
      : new s.Namespace(e.getCombinedName(), this.globalNamespace, i, n);
    let a = new Map();
    for (const n of e.members) {
      const i = this.makeNameForUnionMember(e, t, (0, v.followTargetType)(n));
      a.set(n, r.add(i));
    }
    (0, c.defined)(this._memberNamesStoreView).set(e, a);
  }
  makeNameForEnumCase(e, t, n, i) {
    const r = `${e.getCombinedName()}_${n}`;
    const a = i === undefined ? 20 : 10;
    const o = i === undefined ? [n, r] : [i];
    return new s.SimpleName(o, (0, c.nonNull)(this._enumCaseNamer), a);
  }
  addEnumCaseNames(e, t) {
    if (this._enumCaseNamer === null) {
      return;
    }
    const { forbiddenNames: n, forbiddenNamespaces: i } = this.processForbiddenWordsInfo(
      this.forbiddenForEnumCases(e, t),
      'forbidden-for-enum-cases'
    );
    let r;
    r = this.enumCasesInGlobalNamespace
      ? this.globalNamespace
      : new s.Namespace(e.getCombinedName(), this.globalNamespace, i, n);
    let a = new Map();
    const o = (0, m.enumCaseNames)(e, this.targetLanguage.name);
    for (const n of e.cases) {
      const [i, u] = (0, m.getAccessorName)(o, n);
      let l;
      l = u ? new s.FixedName((0, c.defined)(i)) : this.makeNameForEnumCase(e, t, n, i);
      a.set(n, r.add(l));
    }
    (0, c.defined)(this._caseNamesStoreView).set(e, a);
  }
  childrenOfType(e) {
    const t = this.names;
    if (e instanceof r.ClassType) {
      const n = (0, c.defined)(this._propertyNamesStoreView).get(e);
      const r = (0, i.mapFilterMap)(e.getProperties(), (e, t) => {
        if (n.get(t) !== undefined) {
          return e.type;
        }
      });
      const a = (0, i.mapSortBy)(r, (e, i) => (0, c.defined)(t.get((0, c.defined)(n.get(i)))));
      return new Set(a.values());
    }
    return e.getChildren();
  }
  get namedUnions() {
    return (0, c.defined)(this._namedUnions);
  }
  get haveNamedUnions() {
    return this.namedUnions.size > 0;
  }
  get haveNamedTypes() {
    return (0, c.defined)(this._namedTypes).length > 0;
  }
  get haveUnions() {
    return (0, c.defined)(this._haveUnions);
  }
  get haveMaps() {
    return (0, c.defined)(this._haveMaps);
  }
  get haveOptionalProperties() {
    return (0, c.defined)(this._haveOptionalProperties);
  }
  get enums() {
    return (0, c.defined)(this._namedEnums);
  }
  get haveEnums() {
    return this.enums.size > 0;
  }
  proposedUnionMemberNameForTypeKind(e) {
    return null;
  }
  proposeUnionMemberName(e, t, n, i) {
    const r = this.proposedUnionMemberNameForTypeKind(n.kind);
    if (r !== null) {
      return r;
    }
    const s = (e) =>
      (0, a.matchTypeExhaustive)(
        e,
        (e) => (0, c.panic)('none type should have been replaced'),
        (e) => 'anything',
        (e) => 'null',
        (e) => 'bool',
        (e) => 'integer',
        (e) => 'double',
        (e) => 'string',
        (e) => s(e.items) + '_array',
        (e) => i(this.nameForNamedType(e)),
        (e) => s(e.values) + '_map',
        (e) => {
          (0, c.assert)(
            this.targetLanguage.supportsFullObjectType,
            'Object type should have been replaced in `replaceObjectType`'
          );
          return i(this.nameForNamedType(e));
        },
        (e) => 'enum',
        (e) => 'union',
        (e) => e.kind.replace('-', '_')
      );
    return s(n);
  }
  nameForNamedType(e) {
    return this.nameStoreView.get(e);
  }
  isForwardDeclaredType(e) {
    return (0, c.defined)(this._declarationIR).forwardedTypes.has(e);
  }
  isImplicitCycleBreaker(e) {
    return (0, c.panic)(
      'A renderer that invokes isCycleBreakerType must implement isImplicitCycleBreaker'
    );
  }
  canBreakCycles(e) {
    return true;
  }
  isCycleBreakerType(e) {
    if (this._cycleBreakerTypes === undefined) {
      this._cycleBreakerTypes = (0, p.cycleBreakerTypesForGraph)(
        this.typeGraph,
        (e) => this.isImplicitCycleBreaker(e),
        (e) => this.canBreakCycles(e)
      );
    }
    return this._cycleBreakerTypes.has(e);
  }
  forEachTopLevel(e, t, n) {
    let r;
    r = n !== undefined ? (0, i.mapFilter)(this.topLevels, n) : this.topLevels;
    return this.forEachWithBlankLines(r, e, (e, n, i) =>
      t(e, this.nameStoreView.getForTopLevel(n), i)
    );
  }
  forEachDeclaration(e, t) {
    this.forEachWithBlankLines(
      (0, i.iterableEnumerate)((0, c.defined)(this._declarationIR).declarations),
      e,
      (e, n, i) => t(e, i)
    );
  }
  setAlphabetizeProperties(e) {
    this._alphabetizeProperties = e;
  }
  getAlphabetizeProperties() {
    return this._alphabetizeProperties;
  }
  propertyCount(e) {
    return (0, c.defined)(this._propertyNamesStoreView).get(e).size;
  }
  sortClassProperties(e, t) {
    if (this._alphabetizeProperties) {
      return (0, i.mapSortBy)(e, (e, n) => {
        const i = (0, c.defined)(t.get(n));
        return (0, c.defined)(this.names.get(i));
      });
    } else {
      return e;
    }
  }
  forEachClassProperty(e, t, n) {
    const i = (0, c.defined)(this._propertyNamesStoreView).get(e);
    const r = this.sortClassProperties(e.getProperties(), i);
    this.forEachWithBlankLines(r, t, (e, t, r) => {
      const a = (0, c.defined)(i.get(t));
      n(a, t, e, r);
    });
  }
  nameForUnionMember(e, t) {
    return (0, c.defined)((0, c.defined)(this._memberNamesStoreView).get(e).get(t));
  }
  nameForEnumCase(e, t) {
    const n = (0, c.defined)(this._caseNamesStoreView).get(e);
    return (0, c.defined)(n.get(t));
  }
  forEachUnionMember(e, t, n, r, a) {
    const s = t === null ? e.members : t;
    if (r === null) {
      r = (e) => (0, c.defined)(this.names.get(e));
    }
    const o = (0, i.mapFilter)((0, c.defined)(this._memberNamesStoreView).get(e), (e, t) =>
      s.has(t)
    );
    const u = (0, i.mapSortBy)(o, r);
    this.forEachWithBlankLines(u, n, a);
  }
  forEachEnumCase(e, t, n) {
    const r = (0, c.defined)(this._caseNamesStoreView).get(e);
    const a = (0, i.mapSortBy)(r, (e) => (0, c.defined)(this.names.get(e)));
    this.forEachWithBlankLines(a, t, n);
  }
  forEachTransformation(e, t) {
    this.forEachWithBlankLines((0, c.defined)(this._namesForTransformations), e, t);
  }
  forEachSpecificNamedType(e, t, n) {
    this.forEachWithBlankLines(t, e, (e, t, i) => n(e, this.nameForNamedType(e), i));
  }
  forEachObject(e, t) {
    this.forEachSpecificNamedType(e, (0, c.defined)(this._namedObjects).entries(), t);
  }
  forEachEnum(e, t) {
    this.forEachSpecificNamedType(e, this.enums.entries(), t);
  }
  forEachUnion(e, t) {
    this.forEachSpecificNamedType(e, this.namedUnions.entries(), t);
  }
  forEachUniqueUnion(e, t, n) {
    const i = new Map();
    for (const e of this.namedUnions) {
      const n = t(e);
      if (!i.has(n)) {
        i.set(n, e);
      }
    }
    this.forEachWithBlankLines(i, e, n);
  }
  forEachNamedType(e, t, n, i) {
    this.forEachWithBlankLines((0, c.defined)(this._namedTypes).entries(), e, (e, a, s) => {
      const o = this.nameForNamedType(e);
      if (e instanceof r.ObjectType) {
        t(e, o, s);
      } else if (e instanceof r.EnumType) {
        n(e, o, s);
      } else {
        if (!(e instanceof r.UnionType)) {
          return (0, c.panic)("Named type that's neither a class nor union");
        }
        i(e, o, s);
      }
    });
  }
  sourcelikeToString(e) {
    return (0, l.serializeRenderResult)((0, l.sourcelikeToSource)(e), this.names, '').lines.join(
      '\n'
    );
  }
  get commentLineStart() {
    return '// ';
  }
  emitCommentLines(e, t = this.commentLineStart, n, i, r = t) {
    if (n !== undefined) {
      this.emitLine(n);
    }
    let a = true;
    for (const n of e) {
      let e = a ? r : t;
      if (this.sourcelikeToString(n) === '') {
        e = (0, u.trimEnd)(e);
      }
      this.emitLine(e, n);
      a = false;
    }
    if (i !== undefined) {
      this.emitLine(i);
    }
  }
  emitDescription(e) {
    if (e !== undefined) {
      this.emitDescriptionBlock(e);
    }
  }
  emitDescriptionBlock(e) {
    this.emitCommentLines(e);
  }
  emitPropertyTable(e, t) {
    let n = [];
    const i = () => {
      if (n.length !== 0) {
        this.emitTable(n);
        n = [];
      }
    };
    this.forEachClassProperty(e, 'none', (r, a, s) => {
      const o = this.descriptionForClassProperty(e, a);
      if (o !== undefined) {
        i();
        this.emitDescription(o);
      }
      n.push(t(r, a, s));
    });
    i();
  }
  processGraph() {
    this._declarationIR = (0, p.declarationsForGraph)(
      this.typeGraph,
      this.needsTypeDeclarationBeforeUse ? (e) => this.canBeForwardDeclared(e) : undefined,
      (e) => this.childrenOfType(e),
      (e) => (e instanceof r.UnionType ? this.unionNeedsName(e) : (0, a.isNamedType)(e))
    );
    const e = this.typeGraph.allTypesUnordered();
    this._haveUnions = (0, i.iterableSome)(e, (e) => e instanceof r.UnionType);
    this._haveMaps = (0, i.iterableSome)(e, (e) => e instanceof r.MapType);
    const t = (0, i.setFilter)(e, (e) => e instanceof r.ClassType);
    this._haveOptionalProperties = (0, i.iterableSome)(t, (e) =>
      (0, i.mapSome)(e.getProperties(), (e) => e.isOptional)
    );
    this._namedTypes = this._declarationIR.declarations
      .filter((e) => e.kind === 'define')
      .map((e) => e.type);
    const { objects: n, enums: s, unions: o } = (0, a.separateNamedTypes)(this._namedTypes);
    this._namedObjects = new Set(n);
    this._namedEnums = new Set(s);
    this._namedUnions = new Set(o);
  }
  emitSource(e) {
    this.processGraph();
    this.emitSourceStructure(e);
  }
  forEachType(e) {
    const t = new Set();
    const n = new Set();
    const i = Array.from(this.typeGraph.topLevels.values());
    function r(r) {
      if (!t.has(r)) {
        for (const e of r.getChildren()) {
          i.push(e);
        }
        t.add(r);
        n.add(e(r));
      }
    }
    while (true) {
      const e = i.pop();
      if (e === undefined) {
        break;
      }
      r(e);
    }
    return n;
  }
}
exports.ConvenienceRenderer = x;
