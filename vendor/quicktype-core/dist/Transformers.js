Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.followTargetType =
  exports.transformationForType =
  exports.transformationTypeAttributeKind =
  exports.Transformation =
  exports.MinMaxValueTransformer =
  exports.MinMaxLengthCheckTransformer =
  exports.StringifyTransformer =
  exports.ParseStringTransformer =
  exports.StringProducerTransformer =
  exports.UnionInstantiationTransformer =
  exports.StringMatchTransformer =
  exports.UnionMemberMatchTransformer =
  exports.DecodingChoiceTransformer =
  exports.ChoiceTransformer =
  exports.ArrayEncodingTransformer =
  exports.ArrayDecodingTransformer =
  exports.EncodingTransformer =
  exports.DecodingTransformer =
  exports.MatchTransformer =
  exports.ProducerTransformer =
  exports.Transformer =
    undefined;
const i = require('collection-utils');
const r = require('./Type.js');
const a = require('./attributes/TypeAttributes.js');
const s = require('./support/Support.js');
const o = require('./TypeGraph.js');
function c(e) {
  const t = C(e);
  if (e === t) {
    return e.kind;
  } else {
    return `${e.kind} (${t.kind})`;
  }
}
function u(e) {
  return (0, i.definedMapWithDefault)(e, 0, (e) => e.getNumberOfNodes());
}
class l {
  constructor(e, t, n) {
    this.kind = e;
    this.graph = t;
    this.sourceTypeRef = n;
  }
  get sourceType() {
    return (0, o.derefTypeRef)(this.sourceTypeRef, this.graph);
  }
  getChildren() {
    return new Set([this.sourceType]);
  }
  getNumberOfNodes() {
    return 1;
  }
  equals(e) {
    return e instanceof l && this.sourceTypeRef === e.sourceTypeRef;
  }
  hashCode() {
    return (0, i.hashCodeOf)(this.sourceTypeRef);
  }
  debugDescription() {
    return `${c(this.sourceType)} -> ${this.kind}`;
  }
  debugPrintContinuations(e) {}
  debugPrint(e) {
    this.debugPrintContinuations(e + 1);
  }
}
exports.Transformer = l;
class p extends l {
  constructor(e, t, n, i) {
    super(e, t, n);
    this.consumer = i;
  }
  getChildren() {
    const e = super.getChildren();
    if (this.consumer === undefined) {
      return e;
    } else {
      return (0, i.setUnionInto)(e, this.consumer.getChildren());
    }
  }
  getNumberOfNodes() {
    return super.getNumberOfNodes() + u(this.consumer);
  }
  equals(e) {
    return !!super.equals(e) && e instanceof p && (0, i.areEqual)(this.consumer, e.consumer);
  }
  hashCode() {
    const e = super.hashCode();
    return (0, i.addHashCode)(e, (0, i.hashCodeOf)(this.consumer));
  }
  debugPrintContinuations(e) {
    if (this.consumer !== undefined) {
      this.consumer.debugPrint(e);
    }
  }
}
exports.ProducerTransformer = p;
class d extends l {
  constructor(e, t, n, i) {
    super(e, t, n);
    this.transformer = i;
  }
  getChildren() {
    return (0, i.setUnionInto)(super.getChildren(), this.transformer.getChildren());
  }
  getNumberOfNodes() {
    return super.getNumberOfNodes() + this.transformer.getNumberOfNodes();
  }
  equals(e) {
    return !!super.equals(e) && e instanceof d && this.transformer.equals(e.transformer);
  }
  hashCode() {
    const e = super.hashCode();
    return (0, i.addHashCode)(e, this.transformer.hashCode());
  }
  debugPrintContinuations(e) {
    this.transformer.debugPrint(e);
  }
}
exports.MatchTransformer = d;
class h extends p {
  constructor(e, t, n) {
    super('decode', e, t, n);
  }
  get canFail() {
    return false;
  }
  reverse(e, t) {
    if (t !== undefined) {
      return (0, s.panic)('Reversing a decoding transformer cannot have a continuation');
    } else if (this.consumer === undefined) {
      return new f(this.graph, e);
    } else {
      return this.consumer.reverse(e, new f(this.graph, this.consumer.sourceTypeRef));
    }
  }
  reconstitute(e) {
    return new h(
      e.typeGraph,
      e.reconstituteTypeRef(this.sourceTypeRef),
      (0, i.definedMap)(this.consumer, (t) => t.reconstitute(e))
    );
  }
  equals(e) {
    return !!super.equals(e) && e instanceof h;
  }
}
exports.DecodingTransformer = h;
class f extends l {
  constructor(e, t) {
    super('encode', e, t);
  }
  get canFail() {
    return false;
  }
  reverse(e, t) {
    return (0, s.panic)("Can't reverse encoding transformer");
  }
  reconstitute(e) {
    return new f(e.typeGraph, e.reconstituteTypeRef(this.sourceTypeRef));
  }
  equals(e) {
    return !!super.equals(e) && e instanceof f;
  }
}
exports.EncodingTransformer = f;
class m extends p {
  constructor(e, t, n, i, r) {
    super('decode-array', e, t, n);
    this._itemTargetTypeRef = i;
    this.itemTransformer = r;
  }
  getChildren() {
    const e = super.getChildren();
    e.add(this.itemTargetType);
    return (0, i.setUnionInto)(e, this.itemTransformer.getChildren());
  }
  getNumberOfNodes() {
    return super.getNumberOfNodes() + this.itemTransformer.getNumberOfNodes();
  }
  get canFail() {
    return false;
  }
  get itemTargetType() {
    return (0, o.derefTypeRef)(this._itemTargetTypeRef, this.graph);
  }
  reverse(e, t) {
    if (t !== undefined) {
      return (0, s.panic)('Reversing a decoding transformer cannot have a continuation');
    }
    const n = this.itemTransformer.reverse(this._itemTargetTypeRef, undefined);
    if (this.consumer === undefined) {
      return new v(this.graph, e, this.itemTransformer.sourceTypeRef, n);
    } else {
      return this.consumer.reverse(
        e,
        new v(this.graph, this.consumer.sourceTypeRef, this.itemTransformer.sourceTypeRef, n)
      );
    }
  }
  reconstitute(e) {
    return new m(
      e.typeGraph,
      e.reconstituteTypeRef(this.sourceTypeRef),
      (0, i.definedMap)(this.consumer, (t) => t.reconstitute(e)),
      e.reconstituteTypeRef(this._itemTargetTypeRef),
      this.itemTransformer.reconstitute(e)
    );
  }
  hashCode() {
    let e = super.hashCode();
    e = (0, i.addHashCode)(e, (0, i.hashCodeOf)(this._itemTargetTypeRef));
    e = (0, i.addHashCode)(e, this.itemTransformer.hashCode());
    return e;
  }
  equals(e) {
    return (
      !!super.equals(e) &&
      e instanceof m &&
      !!(0, i.areEqual)(this._itemTargetTypeRef, e._itemTargetTypeRef) &&
      this.itemTransformer.equals(e.itemTransformer)
    );
  }
  debugPrintContinuations(e) {
    this.itemTransformer.debugPrint(e);
    super.debugPrintContinuations(e);
  }
}
exports.ArrayDecodingTransformer = m;
class v extends l {
  constructor(e, t, n, i) {
    super('encode-array', e, t);
    this._itemTargetTypeRef = n;
    this.itemTransformer = i;
  }
  getChildren() {
    const e = super.getChildren();
    e.add(this.itemTargetType);
    return (0, i.setUnionInto)(e, this.itemTransformer.getChildren());
  }
  getNumberOfNodes() {
    return super.getNumberOfNodes() + this.itemTransformer.getNumberOfNodes();
  }
  get canFail() {
    return false;
  }
  get itemTargetType() {
    return (0, o.derefTypeRef)(this._itemTargetTypeRef, this.graph);
  }
  reverse(e, t) {
    return (0, s.panic)("Can't reverse array encoding transformer");
  }
  reconstitute(e) {
    return new v(
      e.typeGraph,
      e.reconstituteTypeRef(this.sourceTypeRef),
      e.reconstituteTypeRef(this._itemTargetTypeRef),
      this.itemTransformer.reconstitute(e)
    );
  }
  hashCode() {
    let e = super.hashCode();
    e = (0, i.addHashCode)(e, (0, i.hashCodeOf)(this._itemTargetTypeRef));
    return (0, i.addHashCode)(e, this.itemTransformer.hashCode());
  }
  equals(e) {
    return (
      !!super.equals(e) &&
      e instanceof v &&
      !!(0, i.areEqual)(this._itemTargetTypeRef, e._itemTargetTypeRef) &&
      this.itemTransformer.equals(e.itemTransformer)
    );
  }
  debugPrintContinuations(e) {
    this.itemTransformer.debugPrint(e);
    super.debugPrintContinuations(e);
  }
}
exports.ArrayEncodingTransformer = v;
class b extends l {
  constructor(e, t, n) {
    super('choice', e, t);
    this.transformers = n;
    (0, s.assert)(n.length > 0, 'Choice must have at least one transformer');
  }
  getChildren() {
    let e = super.getChildren();
    for (const t of this.transformers) {
      (0, i.setUnionInto)(e, t.getChildren());
    }
    return e;
  }
  getNumberOfNodes() {
    let e = 0;
    for (const t of this.transformers) {
      e += t.getNumberOfNodes();
    }
    return super.getNumberOfNodes() + e;
  }
  get canFail() {
    return this.transformers.some((e) => e.canFail);
  }
  reverse(e, t) {
    const n = this.transformers.map((n) => n.reverse(e, t));
    if (n.every((e) => e instanceof g)) {
      const t = n;
      const i = t[0];
      if (t.every((e) => i.memberType.equals(e.memberType))) {
        const n = t.map((e) => e.transformer);
        return new g(this.graph, e, new b(this.graph, n[0].sourceTypeRef, n), i.memberTypeRef);
      }
    }
    return new b(this.graph, e, n);
  }
  reconstitute(e) {
    return new b(
      e.typeGraph,
      e.reconstituteTypeRef(this.sourceTypeRef),
      this.transformers.map((t) => t.reconstitute(e))
    );
  }
  equals(e) {
    return (
      !!super.equals(e) && e instanceof b && (0, i.areEqual)(this.transformers, e.transformers)
    );
  }
  hashCode() {
    const e = super.hashCode();
    return (0, i.addHashCode)(e, (0, i.hashCodeOf)(this.transformers));
  }
  debugPrintContinuations(e) {
    for (const t of this.transformers) {
      t.debugPrint(e);
    }
  }
}
exports.ChoiceTransformer = b;
class y extends l {
  constructor(e, t, n, i, r, a, s, o, c) {
    super('decoding-choice', e, t);
    this.nullTransformer = n;
    this.integerTransformer = i;
    this.doubleTransformer = r;
    this.boolTransformer = a;
    this.stringTransformer = s;
    this.arrayTransformer = o;
    this.objectTransformer = c;
  }
  get transformers() {
    const e = [];
    function t(t) {
      if (t !== undefined) {
        e.push(t);
      }
    }
    t(this.nullTransformer);
    t(this.integerTransformer);
    t(this.doubleTransformer);
    t(this.boolTransformer);
    t(this.stringTransformer);
    t(this.arrayTransformer);
    t(this.objectTransformer);
    return e;
  }
  getChildren() {
    let e = super.getChildren();
    for (const t of this.transformers) {
      (0, i.setUnionInto)(e, t.getChildren());
    }
    return e;
  }
  getNumberOfNodes() {
    let e = super.getNumberOfNodes();
    for (const t of this.transformers) {
      e += u(t);
    }
    return e;
  }
  get canFail() {
    return false;
  }
  reverse(e, t) {
    (0, s.assert)(
      t === undefined,
      "Reversing a decoding transformer can't have a target transformer"
    );
    let n = new Map();
    let r = new Map();
    function a(e) {
      if (e instanceof g) {
        const t = e.memberType;
        let n = r.get(t);
        if (n === undefined) {
          n = [];
          r.set(t, n);
        }
        n.push(e);
      } else {
        const t = e.sourceType.kind;
        let i = n.get(t);
        if (i === undefined) {
          i = [];
          n.set(t, i);
        }
        i.push(e);
      }
    }
    this.transformers.forEach(function (t) {
      const n = t.reverse(e, undefined);
      let i = [];
      i = n instanceof b ? n.transformers : [n];
      for (const e of i) {
        a(e);
      }
    });
    const o = Array.from(n.values()).concat(Array.from(r.values()));
    const c = [].concat(
      ...o.map(function (e) {
        (0, s.assert)(e.length > 0, 'Must have at least one transformer');
        const t = e.filter((e) => (e instanceof g ? !e.transformer.canFail : !e.canFail));
        if (t.length === 0) {
          return e;
        } else {
          return [
            (0, i.arraySortByInto)(
              t.map((e) => [e.getNumberOfNodes(), e]),
              ([e, t]) => e
            )[0][1]
          ];
        }
      })
    );
    if (c.length === 1) {
      return c[0];
    } else {
      return new b(this.graph, e, c);
    }
  }
  reconstitute(e) {
    function t(t) {
      if (t !== undefined) {
        return t.reconstitute(e);
      }
    }
    return new y(
      e.typeGraph,
      e.reconstituteTypeRef(this.sourceTypeRef),
      t(this.nullTransformer),
      t(this.integerTransformer),
      t(this.doubleTransformer),
      t(this.boolTransformer),
      t(this.stringTransformer),
      t(this.arrayTransformer),
      t(this.objectTransformer)
    );
  }
  equals(e) {
    return (
      !!super.equals(e) &&
      e instanceof y &&
      !!(0, i.areEqual)(this.nullTransformer, e.nullTransformer) &&
      !!(0, i.areEqual)(this.integerTransformer, e.integerTransformer) &&
      !!(0, i.areEqual)(this.doubleTransformer, e.doubleTransformer) &&
      !!(0, i.areEqual)(this.boolTransformer, e.boolTransformer) &&
      !!(0, i.areEqual)(this.stringTransformer, e.stringTransformer) &&
      !!(0, i.areEqual)(this.arrayTransformer, e.arrayTransformer) &&
      !!(0, i.areEqual)(this.objectTransformer, e.objectTransformer)
    );
  }
  hashCode() {
    let e = super.hashCode();
    e = (0, i.addHashCode)(e, (0, i.hashCodeOf)(this.nullTransformer));
    e = (0, i.addHashCode)(e, (0, i.hashCodeOf)(this.integerTransformer));
    e = (0, i.addHashCode)(e, (0, i.hashCodeOf)(this.doubleTransformer));
    e = (0, i.addHashCode)(e, (0, i.hashCodeOf)(this.boolTransformer));
    e = (0, i.addHashCode)(e, (0, i.hashCodeOf)(this.stringTransformer));
    e = (0, i.addHashCode)(e, (0, i.hashCodeOf)(this.arrayTransformer));
    e = (0, i.addHashCode)(e, (0, i.hashCodeOf)(this.objectTransformer));
    return e;
  }
  debugPrintContinuations(e) {
    for (const t of this.transformers) {
      t.debugPrint(e);
    }
  }
}
exports.DecodingChoiceTransformer = y;
class g extends d {
  constructor(e, t, n, i) {
    super('union-member-match', e, t, n);
    this.memberTypeRef = i;
  }
  get sourceType() {
    const e = (0, o.derefTypeRef)(this.sourceTypeRef, this.graph);
    if (e instanceof r.UnionType) {
      return e;
    } else {
      return (0, s.panic)('The source of a union member match transformer must be a union type');
    }
  }
  get canFail() {
    return true;
  }
  get memberType() {
    return (0, o.derefTypeRef)(this.memberTypeRef, this.graph);
  }
  getChildren() {
    return super.getChildren().add(this.memberType);
  }
  reverse(e, t) {
    return (0, s.panic)("Can't reverse union member match transformer");
  }
  reconstitute(e) {
    return new g(
      e.typeGraph,
      e.reconstituteTypeRef(this.sourceTypeRef),
      this.transformer.reconstitute(e),
      e.reconstituteTypeRef(this.memberTypeRef)
    );
  }
  equals(e) {
    return !!super.equals(e) && e instanceof g && this.memberTypeRef === e.memberTypeRef;
  }
  hashCode() {
    const e = super.hashCode();
    return (0, i.addHashCode)(e, (0, i.hashCodeOf)(this.memberTypeRef));
  }
  debugDescription() {
    return `${super.debugDescription()} - member: ${c(this.memberType)}`;
  }
}
exports.UnionMemberMatchTransformer = g;
class w extends d {
  constructor(e, t, n, i) {
    super('string-match', e, t, n);
    this.stringCase = i;
  }
  get sourceType() {
    const e = (0, o.derefTypeRef)(this.sourceTypeRef, this.graph);
    if (e instanceof r.EnumType || (e instanceof r.PrimitiveType && e.kind === 'string')) {
      return e;
    } else {
      return (0, s.panic)(
        'The source of a string match transformer must be an enum or string type'
      );
    }
  }
  get canFail() {
    return true;
  }
  reverse(e, t) {
    return this.transformer.reverse(
      e,
      new j(this.graph, this.transformer.sourceTypeRef, t, this.stringCase)
    );
  }
  reconstitute(e) {
    return new w(
      e.typeGraph,
      e.reconstituteTypeRef(this.sourceTypeRef),
      this.transformer.reconstitute(e),
      this.stringCase
    );
  }
  equals(e) {
    return !!super.equals(e) && e instanceof w && this.stringCase !== e.stringCase;
  }
  hashCode() {
    const e = super.hashCode();
    return (0, i.addHashCode)(e, (0, i.hashString)(this.stringCase));
  }
  debugDescription() {
    return `${super.debugDescription()} - case: ${this.stringCase}`;
  }
}
exports.StringMatchTransformer = w;
class k extends l {
  constructor(e, t) {
    super('union-instantiation', e, t);
  }
  get canFail() {
    return false;
  }
  reverse(e, t) {
    if (t === undefined) {
      return (0, s.panic)('Union instantiation transformer reverse must have a continuation');
    } else {
      return new g(this.graph, e, t, this.sourceTypeRef);
    }
  }
  reconstitute(e) {
    return new k(e.typeGraph, e.reconstituteTypeRef(this.sourceTypeRef));
  }
  equals(e) {
    return !!super.equals(e) && e instanceof k;
  }
}
exports.UnionInstantiationTransformer = k;
class j extends p {
  constructor(e, t, n, i) {
    super('string-producer', e, t, n);
    this.result = i;
  }
  get canFail() {
    return false;
  }
  reverse(e, t) {
    if (t === undefined) {
      return (0, s.panic)('Reversing a string producer transformer must have a continuation');
    } else if (this.consumer === undefined) {
      return new w(this.graph, e, t, this.result);
    } else {
      return this.consumer.reverse(
        e,
        new w(this.graph, this.consumer.sourceTypeRef, t, this.result)
      );
    }
  }
  reconstitute(e) {
    return new j(
      e.typeGraph,
      e.reconstituteTypeRef(this.sourceTypeRef),
      (0, i.definedMap)(this.consumer, (t) => t.reconstitute(e)),
      this.result
    );
  }
  equals(e) {
    return !!super.equals(e) && e instanceof j && this.result === e.result;
  }
  hashCode() {
    const e = super.hashCode();
    return (0, i.addHashCode)(e, (0, i.hashCodeOf)(this.consumer));
  }
  debugDescription() {
    return `${super.debugDescription()} - result: ${this.result}`;
  }
}
exports.StringProducerTransformer = j;
class x extends p {
  constructor(e, t, n) {
    super('parse-string', e, t, n);
  }
  get canFail() {
    return true;
  }
  reverse(e, t) {
    if (this.consumer === undefined) {
      return new E(this.graph, e, t);
    } else {
      return this.consumer.reverse(e, new E(this.graph, this.consumer.sourceTypeRef, t));
    }
  }
  reconstitute(e) {
    return new x(
      e.typeGraph,
      e.reconstituteTypeRef(this.sourceTypeRef),
      (0, i.definedMap)(this.consumer, (t) => t.reconstitute(e))
    );
  }
  equals(e) {
    return !!super.equals(e) && e instanceof x;
  }
}
exports.ParseStringTransformer = x;
class E extends p {
  constructor(e, t, n) {
    super('stringify', e, t, n);
  }
  get canFail() {
    return false;
  }
  reverse(e, t) {
    if (this.consumer === undefined) {
      return new x(this.graph, e, t);
    } else {
      return this.consumer.reverse(e, new x(this.graph, this.consumer.sourceTypeRef, t));
    }
  }
  reconstitute(e) {
    return new E(
      e.typeGraph,
      e.reconstituteTypeRef(this.sourceTypeRef),
      (0, i.definedMap)(this.consumer, (t) => t.reconstitute(e))
    );
  }
  equals(e) {
    return !!super.equals(e) && e instanceof E;
  }
}
exports.StringifyTransformer = E;
class S extends p {
  constructor(e, t, n, i, r) {
    super('min-max-length-check', e, t, n);
    this.minLength = i;
    this.maxLength = r;
  }
  get canFail() {
    return true;
  }
  reverse(e, t) {
    if (this.consumer === undefined) {
      return new S(this.graph, e, t, this.minLength, this.maxLength);
    } else {
      return this.consumer.reverse(
        e,
        new S(this.graph, this.consumer.sourceTypeRef, t, this.minLength, this.maxLength)
      );
    }
  }
  reconstitute(e) {
    return new S(
      e.typeGraph,
      e.reconstituteTypeRef(this.sourceTypeRef),
      (0, i.definedMap)(this.consumer, (t) => t.reconstitute(e)),
      this.minLength,
      this.maxLength
    );
  }
  equals(e) {
    return (
      !!super.equals(e) &&
      e instanceof S &&
      this.minLength === e.minLength &&
      this.maxLength === e.maxLength
    );
  }
}
exports.MinMaxLengthCheckTransformer = S;
class T extends p {
  constructor(e, t, n, i, r) {
    super('min-max-value-check', e, t, n);
    this.minimum = i;
    this.maximum = r;
  }
  get canFail() {
    return true;
  }
  reverse(e, t) {
    if (this.consumer === undefined) {
      return new T(this.graph, e, t, this.minimum, this.maximum);
    } else {
      return this.consumer.reverse(
        e,
        new T(this.graph, this.consumer.sourceTypeRef, t, this.minimum, this.maximum)
      );
    }
  }
  reconstitute(e) {
    return new T(
      e.typeGraph,
      e.reconstituteTypeRef(this.sourceTypeRef),
      (0, i.definedMap)(this.consumer, (t) => t.reconstitute(e)),
      this.minimum,
      this.maximum
    );
  }
  equals(e) {
    return (
      !!super.equals(e) &&
      e instanceof T &&
      this.minimum === e.minimum &&
      this.maximum === e.maximum
    );
  }
}
exports.MinMaxValueTransformer = T;
class O {
  constructor(e, t, n) {
    this._graph = e;
    this._targetTypeRef = t;
    this.transformer = n;
  }
  get sourceType() {
    return this.transformer.sourceType;
  }
  get targetType() {
    return (0, o.derefTypeRef)(this._targetTypeRef, this._graph);
  }
  get reverse() {
    return new O(
      this._graph,
      this.transformer.sourceTypeRef,
      this.transformer.reverse(this._targetTypeRef, undefined)
    );
  }
  getChildren() {
    return this.transformer.getChildren().add(this.targetType);
  }
  reconstitute(e) {
    return new O(
      e.typeGraph,
      e.reconstituteTypeRef(this._targetTypeRef),
      this.transformer.reconstitute(e)
    );
  }
  equals(e) {
    return (
      e instanceof O &&
      this._targetTypeRef === e._targetTypeRef &&
      this.transformer.equals(e.transformer)
    );
  }
  hashCode() {
    let e = (0, i.hashCodeOf)(this._targetTypeRef);
    e = (0, i.addHashCode)(e, this.transformer.hashCode());
    return e;
  }
  debugPrint() {
    this.transformer.debugPrint(0);
  }
}
exports.Transformation = O;
class _ extends a.TypeAttributeKind {
  constructor() {
    super('transformation');
  }
  appliesToTypeKind(e) {
    return true;
  }
  get inIdentity() {
    return true;
  }
  children(e) {
    return e.getChildren();
  }
  reconstitute(e, t) {
    return t.reconstitute(e);
  }
  stringify(e) {
    return 'transformation';
  }
}
function D(e) {
  return exports.transformationTypeAttributeKind.tryGetInAttributes(e.getAttributes());
}
function C(e) {
  while (true) {
    const t = D(e);
    if (t === undefined) {
      return e;
    }
    e = t.targetType;
  }
}
exports.transformationTypeAttributeKind = new _();
exports.transformationForType = D;
exports.followTargetType = C;
