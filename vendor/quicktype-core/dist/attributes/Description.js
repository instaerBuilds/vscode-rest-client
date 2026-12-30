Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.descriptionAttributeProducer =
  exports.propertyDescriptionsTypeAttributeKind =
  exports.descriptionTypeAttributeKind =
  exports.addDescriptionToSchema =
    undefined;
const i = require('collection-utils');
const r = require('./TypeAttributes.js');
const a = require('../input/JSONSchemaInput.js');
function s(e, t) {
  if (t !== undefined) {
    e.description = Array.from(t).join('\n');
  }
}
exports.addDescriptionToSchema = s;
class o extends r.TypeAttributeKind {
  constructor() {
    super('description');
  }
  combine(e) {
    return (0, i.setUnionManyInto)(new Set(), e);
  }
  makeInferred(e) {}
  addToSchema(e, t, n) {
    s(e, n);
  }
  stringify(e) {
    let t = (0, i.iterableFirst)(e);
    if (t !== undefined) {
      if (t.length > 8) {
        t = `${t.substr(0, 5)}...`;
      }
      if (e.size > 1) {
        t = `${t}, ...`;
      }
      return t;
    }
  }
}
exports.descriptionTypeAttributeKind = new o();
class c extends r.TypeAttributeKind {
  constructor() {
    super('propertyDescriptions');
  }
  combine(e) {
    const t = new Map();
    for (const n of e) {
      (0, i.mapMergeWithInto)(t, (e, t) => (0, i.setUnion)(e, t), n);
    }
    return t;
  }
  makeInferred(e) {}
  stringify(e) {
    if (e.size !== 0) {
      return `prop descs: ${e.size}`;
    }
  }
}
exports.propertyDescriptionsTypeAttributeKind = new c();
exports.descriptionAttributeProducer = function (e, n, s) {
  if (typeof e != 'object') {
    return;
  }
  let o = r.emptyTypeAttributes;
  let c = r.emptyTypeAttributes;
  const u = n.path.length;
  if (
    s.has('object') ||
    (0, i.setSubtract)(s, ['null']).size > 1 ||
    e.enum !== undefined ||
    u < 2 ||
    (l = n.path[u - 2]).kind !== a.PathElementKind.KeyOrIndex ||
    l.key !== 'properties'
  ) {
    const n = e.description;
    if (typeof n == 'string') {
      o = exports.descriptionTypeAttributeKind.makeAttributes(new Set([n]));
    }
  }
  var l;
  if (s.has('object') && typeof e.properties == 'object') {
    const n = (0, i.mapFilterMap)((0, i.mapFromObject)(e.properties), (e) => {
      if (typeof e == 'object') {
        const t = e.description;
        if (typeof t == 'string') {
          return new Set([t]);
        }
      }
    });
    if (n.size > 0) {
      c = exports.propertyDescriptionsTypeAttributeKind.makeAttributes(n);
    }
  }
  return {
    forType: o,
    forObject: c
  };
};
