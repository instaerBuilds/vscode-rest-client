Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.CompressedJSONFromString =
  exports.CompressedJSON =
  exports.valueTag =
  exports.makeValue =
  exports.Tag =
    undefined;
const i = require('collection-utils');
const r = require('../support/Support.js');
const a = require('../Type.js');
const s = require('../attributes/StringTypes.js');
var o;
(function (e) {
  e[(e.Null = 0)] = 'Null';
  e[(e.False = 1)] = 'False';
  e[(e.True = 2)] = 'True';
  e[(e.Integer = 3)] = 'Integer';
  e[(e.Double = 4)] = 'Double';
  e[(e.InternedString = 5)] = 'InternedString';
  e[(e.UninternedString = 6)] = 'UninternedString';
  e[(e.Object = 7)] = 'Object';
  e[(e.Array = 8)] = 'Array';
  e[(e.StringFormat = 9)] = 'StringFormat';
  e[(e.TransformedString = 10)] = 'TransformedString';
})((o = exports.Tag ||= {}));
const c = 15;
function u(e, t) {
  return e | (t << 4);
}
function l(e, t) {
  (0, r.assert)(p(e) === t, 'Trying to get index for value with invalid tag');
  return e >> 4;
}
function p(e) {
  return e & c;
}
exports.makeValue = u;
exports.valueTag = p;
class d {
  constructor(e, t) {
    this.dateTimeRecognizer = e;
    this.handleRefs = t;
    this._contextStack = [];
    this._strings = [];
    this._stringIndexes = {};
    this._objects = [];
    this._arrays = [];
    this.getObjectForValue = (e) => this._objects[l(e, o.Object)];
    this.getArrayForValue = (e) => this._arrays[l(e, o.Array)];
    this.internArray = (e) => {
      const t = this._arrays.length;
      this._arrays.push(e);
      return u(o.Array, t);
    };
  }
  parseSync(e) {
    return (0, r.panic)('parseSync not implemented in CompressedJSON');
  }
  getStringForValue(e) {
    const t = p(e);
    (0, r.assert)(t === o.InternedString || t === o.TransformedString);
    return this._strings[l(e, t)];
  }
  getStringFormatTypeKind(e) {
    const t = this._strings[l(e, o.StringFormat)];
    if ((0, a.isPrimitiveStringTypeKind)(t) && t !== 'string') {
      return t;
    } else {
      return (0, r.panic)('Not a transformed string type kind');
    }
  }
  get context() {
    return (0, r.defined)(this._ctx);
  }
  internString(e) {
    if (Object.prototype.hasOwnProperty.call(this._stringIndexes, e)) {
      return this._stringIndexes[e];
    }
    const t = this._strings.length;
    this._strings.push(e);
    this._stringIndexes[e] = t;
    return t;
  }
  makeString(e) {
    const t = u(o.InternedString, this.internString(e));
    (0, r.assert)(typeof t == 'number', `Interned string value is not a number: ${t}`);
    return t;
  }
  internObject(e) {
    const t = this._objects.length;
    this._objects.push(e);
    return u(o.Object, t);
  }
  get isExpectingRef() {
    return this._ctx !== undefined && this._ctx.currentKey === '$ref';
  }
  commitValue(e) {
    (0, r.assert)(typeof e == 'number', `CompressedJSON value is not a number: ${e}`);
    if (this._ctx === undefined) {
      (0, r.assert)(
        this._rootValue === undefined,
        'Committing value but nowhere to commit to - root value still there.'
      );
      this._rootValue = e;
    } else if (this._ctx.currentObject !== undefined) {
      if (this._ctx.currentKey === undefined) {
        return (0, r.panic)("Must have key and can't have string when committing");
      }
      this._ctx.currentObject.push(this.makeString(this._ctx.currentKey), e);
      this._ctx.currentKey = undefined;
    } else {
      if (this._ctx.currentArray === undefined) {
        return (0, r.panic)('Committing value but nowhere to commit to');
      }
      this._ctx.currentArray.push(e);
    }
  }
  commitNull() {
    this.commitValue(u(o.Null, 0));
  }
  commitBoolean(e) {
    this.commitValue(u(e ? o.True : o.False, 0));
  }
  commitNumber(e) {
    const t = e ? o.Double : o.Integer;
    this.commitValue(u(t, 0));
  }
  commitString(e) {
    let t;
    if (this.handleRefs && this.isExpectingRef) {
      t = this.makeString(e);
    } else {
      const n = (0, s.inferTransformedStringTypeKindForString)(e, this.dateTimeRecognizer);
      t =
        n !== undefined
          ? (0, r.defined)(a.transformedStringTypeTargetTypeKindsMap.get(n)).attributesProducer !==
            undefined
            ? u(o.TransformedString, this.internString(e))
            : u(o.StringFormat, this.internString(n))
          : e.length <= 64
            ? this.makeString(e)
            : u(o.UninternedString, 0);
    }
    this.commitValue(t);
  }
  finish() {
    const e = this._rootValue;
    if (e === undefined) {
      return (0, r.panic)('Finished without root document');
    } else {
      (0, r.assert)(
        this._ctx === undefined && this._contextStack.length === 0,
        'Finished with contexts present'
      );
      this._rootValue = undefined;
      return e;
    }
  }
  pushContext() {
    if (this._ctx !== undefined) {
      this._contextStack.push(this._ctx);
    }
    this._ctx = {
      currentObject: undefined,
      currentArray: undefined,
      currentKey: undefined,
      currentNumberIsDouble: false
    };
  }
  pushObjectContext() {
    this.pushContext();
    (0, r.defined)(this._ctx).currentObject = [];
  }
  setPropertyKey(e) {
    this.context.currentKey = e;
  }
  finishObject() {
    const e = this.context.currentObject;
    if (e === undefined) {
      return (0, r.panic)('Object ended but not started');
    }
    this.popContext();
    this.commitValue(this.internObject(e));
  }
  pushArrayContext() {
    this.pushContext();
    (0, r.defined)(this._ctx).currentArray = [];
  }
  finishArray() {
    const e = this.context.currentArray;
    if (e === undefined) {
      return (0, r.panic)('Array ended but not started');
    }
    this.popContext();
    this.commitValue(this.internArray(e));
  }
  popContext() {
    (0, r.assert)(this._ctx !== undefined, "Popping context when there isn't one");
    this._ctx = this._contextStack.pop();
  }
  equals(e) {
    return this === e;
  }
  hashCode() {
    let e = i.hashCodeInit;
    for (const t of this._strings) {
      e = (0, i.addHashCode)(e, (0, i.hashString)(t));
    }
    for (const t of Object.getOwnPropertyNames(this._stringIndexes).sort()) {
      e = (0, i.addHashCode)(e, (0, i.hashString)(t));
      e = (0, i.addHashCode)(e, this._stringIndexes[t]);
    }
    for (const t of this._objects) {
      for (const n of t) {
        e = (0, i.addHashCode)(e, n);
      }
    }
    for (const t of this._arrays) {
      for (const n of t) {
        e = (0, i.addHashCode)(e, n);
      }
    }
    return e;
  }
}
exports.CompressedJSON = d;
exports.CompressedJSONFromString = class extends d {
  async parse(e) {
    return this.parseSync(e);
  }
  parseSync(e) {
    const t = JSON.parse(e);
    this.process(t);
    return this.finish();
  }
  process(e) {
    if (e === null) {
      this.commitNull();
    } else if (typeof e == 'boolean') {
      this.commitBoolean(e);
    } else if (typeof e == 'string') {
      this.commitString(e);
    } else if (typeof e == 'number') {
      const t = e !== Math.floor(e) || e < Number.MIN_SAFE_INTEGER || e > Number.MAX_SAFE_INTEGER;
      this.commitNumber(t);
    } else if (Array.isArray(e)) {
      this.pushArrayContext();
      for (const t of e) {
        this.process(t);
      }
      this.finishArray();
    } else {
      if (typeof e != 'object') {
        return (0, r.panic)('Invalid JSON object');
      }
      this.pushObjectContext();
      for (const t of Object.getOwnPropertyNames(e)) {
        this.setPropertyKey(t);
        this.process(e[t]);
      }
      this.finishObject();
    }
  }
};
