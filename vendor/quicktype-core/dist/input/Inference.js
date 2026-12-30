Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.TypeInference = undefined;
const i = require('./CompressedJSON.js');
const r = require('../support/Support.js');
const a = require('../UnionBuilder.js');
const s = require('../Type.js');
const o = require('../attributes/TypeAttributes.js');
const c = require('../attributes/StringTypes.js');
const u = require('../TypeGraph.js');
const l = require('../Messages.js');
const p = require('../TypeUtils.js');
function d(e, t) {
  if (e.length !== 0) {
    if (Array.isArray(e[0])) {
      for (const n of e) {
        d(n, t);
      }
    } else {
      t(e);
    }
  }
}
class h extends a.UnionBuilder {
  constructor(e, t, n) {
    super(e);
    this._typeInference = t;
    this._fixed = n;
  }
  makeObject(e, t, n) {
    return this._typeInference.inferClassType(t, e, this._fixed, n);
  }
  makeArray(e, t, n) {
    return this.typeBuilder.getArrayType(
      t,
      this._typeInference.inferType(o.emptyTypeAttributes, e, this._fixed, n)
    );
  }
}
exports.TypeInference = class {
  constructor(e, t, n, i) {
    this._cjson = e;
    this._typeBuilder = t;
    this._inferMaps = n;
    this._inferEnums = i;
  }
  addValuesToAccumulator(e, t) {
    var n;
    n = (e) => {
      const n = (0, i.valueTag)(e);
      switch (n) {
        case i.Tag.Null:
          t.addPrimitive('null', o.emptyTypeAttributes);
          break;
        case i.Tag.False:
        case i.Tag.True:
          t.addPrimitive('bool', o.emptyTypeAttributes);
          break;
        case i.Tag.Integer:
          t.addPrimitive('integer', o.emptyTypeAttributes);
          break;
        case i.Tag.Double:
          t.addPrimitive('double', o.emptyTypeAttributes);
          break;
        case i.Tag.InternedString:
          if (this._inferEnums) {
            const n = this._cjson.getStringForValue(e);
            t.addStringCase(n, 1, o.emptyTypeAttributes);
          } else {
            t.addStringType('string', o.emptyTypeAttributes);
          }
          break;
        case i.Tag.UninternedString:
          t.addStringType('string', o.emptyTypeAttributes);
          break;
        case i.Tag.Object:
          t.addObject(this._cjson.getObjectForValue(e), o.emptyTypeAttributes);
          break;
        case i.Tag.Array:
          t.addArray(this._cjson.getArrayForValue(e), o.emptyTypeAttributes);
          break;
        case i.Tag.StringFormat: {
          const n = this._cjson.getStringFormatTypeKind(e);
          t.addStringType(
            'string',
            o.emptyTypeAttributes,
            new c.StringTypes(new Map(), new Set([n]))
          );
          break;
        }
        case i.Tag.TransformedString: {
          const n = this._cjson.getStringForValue(e);
          const i = (0, c.inferTransformedStringTypeKindForString)(
            n,
            this._cjson.dateTimeRecognizer
          );
          if (i === undefined) {
            return (0, r.panic)('TransformedString does not have a kind');
          }
          const a = (0, r.defined)(
            s.transformedStringTypeTargetTypeKindsMap.get(i)
          ).attributesProducer;
          if (a === undefined) {
            return (0, r.panic)('TransformedString does not have attribute producer');
          }
          t.addStringType('string', a(n), new c.StringTypes(new Map(), new Set([i])));
          break;
        }
        default:
          return (0, r.assertNever)(n);
      }
    };
    d(e, (e) => {
      for (const t of e) {
        n(t);
      }
    });
  }
  inferType(e, t, n, i) {
    const r = this.accumulatorForArray(t);
    return this.makeTypeFromAccumulator(r, e, n, i);
  }
  resolveRef(e, t) {
    if (!e.startsWith('#/')) {
      return (0, l.messageError)('InferenceJSONReferenceNotRooted', {
        reference: e
      });
    }
    const n = e.split('/').slice(1);
    const i = this._typeBuilder.typeGraph;
    let r = t;
    for (const t of n) {
      let n = (0, u.derefTypeRef)(r, i);
      if (n instanceof s.UnionType) {
        const t = (0, p.nullableFromUnion)(n);
        if (t === null) {
          return (0, l.messageError)('InferenceJSONReferenceToUnion', {
            reference: e
          });
        }
        n = t;
      }
      if (n instanceof s.ClassType) {
        const i = n.getProperties().get(t);
        if (i === undefined) {
          return (0, l.messageError)('InferenceJSONReferenceWrongProperty', {
            reference: e
          });
        }
        r = i.typeRef;
      } else if (n instanceof s.MapType) {
        r = n.values.typeRef;
      } else {
        if (!(n instanceof s.ArrayType)) {
          return (0, l.messageError)('InferenceJSONReferenceWrongProperty', {
            reference: e
          });
        }
        if (t.match('^[0-9]+$') === null) {
          return (0, l.messageError)('InferenceJSONReferenceInvalidArrayIndex', {
            reference: e
          });
        }
        r = n.items.typeRef;
      }
    }
    return r;
  }
  inferTopLevelType(e, t, n) {
    (0, r.assert)(
      this._refIntersections === undefined,
      "Didn't reset ref intersections - nested invocations?"
    );
    if (this._cjson.handleRefs) {
      this._refIntersections = [];
    }
    const i = this.inferType(e, t, n);
    if (this._cjson.handleRefs) {
      for (const [e, t] of (0, r.defined)(this._refIntersections)) {
        const n = t.map((e) => this.resolveRef(e, i));
        this._typeBuilder.setSetOperationMembers(e, new Set(n));
      }
      this._refIntersections = undefined;
    }
    return i;
  }
  accumulatorForArray(e) {
    const t = new a.UnionAccumulator(true);
    this.addValuesToAccumulator(e, t);
    return t;
  }
  makeTypeFromAccumulator(e, t, n, i) {
    return new h(this._typeBuilder, this, n).buildUnion(e, false, t, i);
  }
  inferClassType(e, t, n, s) {
    const c = [];
    const u = {};
    d(t, (e) => {
      for (let t = 0; t < e.length; t += 2) {
        const n = this._cjson.getStringForValue(e[t]);
        const i = e[t + 1];
        if (!Object.prototype.hasOwnProperty.call(u, n)) {
          c.push(n);
          u[n] = [];
        }
        u[n].push(i);
      }
    });
    if (this._cjson.handleRefs && c.length === 1 && c[0] === '$ref') {
      const t = u.$ref;
      if (t.every((e) => (0, i.valueTag)(e) === i.Tag.InternedString)) {
        const n = t.map((e) => this._cjson.getStringForValue(e));
        const i = this._typeBuilder.getUniqueIntersectionType(e, undefined);
        (0, r.defined)(this._refIntersections).push([i, n]);
        return i;
      }
    }
    if (this._inferMaps && c.length > 500) {
      const t = new a.UnionAccumulator(true);
      for (const e of c) {
        this.addValuesToAccumulator(u[e], t);
      }
      const i = this.makeTypeFromAccumulator(t, o.emptyTypeAttributes, n);
      return this._typeBuilder.getMapType(e, i, s);
    }
    const l = new Map();
    for (const e of c) {
      const n = u[e];
      const i = this.inferType(o.emptyTypeAttributes, n, false);
      const r = n.length < t.length;
      l.set(e, this._typeBuilder.makeClassProperty(i, r));
    }
    if (n) {
      return this._typeBuilder.getUniqueClassType(e, true, l, s);
    } else {
      return this._typeBuilder.getClassType(e, l, s);
    }
  }
};
