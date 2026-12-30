Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.increaseTypeAttributesDistance =
  exports.makeTypeAttributesInferred =
  exports.combineTypeAttributes =
  exports.emptyTypeAttributes =
  exports.TypeAttributeKind =
    undefined;
const i = require('collection-utils');
const r = require('../support/Support.js');
class a {
  constructor(e) {
    this.name = e;
  }
  appliesToTypeKind(e) {
    return e !== 'any';
  }
  combine(e) {
    return (0, r.panic)(`Cannot combine type attribute ${this.name}`);
  }
  intersect(e) {
    return this.combine(e);
  }
  makeInferred(e) {
    return (0, r.panic)(`Cannot make type attribute ${this.name} inferred`);
  }
  increaseDistance(e) {
    return e;
  }
  addToSchema(e, t, n) {}
  children(e) {
    return new Set();
  }
  stringify(e) {}
  get inIdentity() {
    return false;
  }
  requiresUniqueIdentity(e) {
    return false;
  }
  reconstitute(e, t) {
    return t;
  }
  makeAttributes(e) {
    return new Map([[this, e]]);
  }
  tryGetInAttributes(e) {
    return e.get(this);
  }
  setInAttributes(e, t) {
    return new Map(e).set(this, t);
  }
  modifyInAttributes(e, t) {
    const n = t(this.tryGetInAttributes(e));
    if (n === undefined) {
      const t = new Map(e);
      t.delete(this);
      return t;
    }
    return this.setInAttributes(e, n);
  }
  setDefaultInAttributes(e, t) {
    if (this.tryGetInAttributes(e) !== undefined) {
      return e;
    } else {
      return this.modifyInAttributes(e, t);
    }
  }
  removeInAttributes(e) {
    return (0, i.mapFilter)(e, (e, t) => t !== this);
  }
  equals(e) {
    return e instanceof a && this.name === e.name;
  }
  hashCode() {
    return (0, i.hashString)(this.name);
  }
}
exports.TypeAttributeKind = a;
exports.emptyTypeAttributes = new Map();
exports.combineTypeAttributes = function (e, t, n) {
  const a = e === 'union';
  let s;
  if (Array.isArray(t)) {
    s = t;
  } else {
    if (n === undefined) {
      return (0, r.panic)('Must have on array or two attributes');
    }
    s = [t, n];
  }
  const o = (0, i.mapTranspose)(s);
  return (0, i.mapFilterMap)(o, function (e, t) {
    (0, r.assert)(e.length > 0, 'Cannot combine zero type attributes');
    if (e.length === 1) {
      return e[0];
    } else if (a) {
      return t.combine(e);
    } else {
      return t.intersect(e);
    }
  });
};
exports.makeTypeAttributesInferred = function (e) {
  return (0, i.mapFilterMap)(e, (e, t) => t.makeInferred(e));
};
exports.increaseTypeAttributesDistance = function (e) {
  return (0, i.mapFilterMap)(e, (e, t) => t.increaseDistance(e));
};
