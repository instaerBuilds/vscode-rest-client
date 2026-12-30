var __createBinding =
  (this && this.__createBinding) ||
  (Object.create
    ? function (e, t, n, i = n) {
        var r = Object.getOwnPropertyDescriptor(t, n);
        if (!r || !!('get' in r ? !t.__esModule : r.writable || r.configurable)) {
          r = {
            enumerable: true,
            get: function () {
              return t[n];
            }
          };
        }
        Object.defineProperty(e, i, r);
      }
    : function (e, t, n, i = n) {
        e[i] = t[n];
      });
var __setModuleDefault =
  (this && this.__setModuleDefault) ||
  (Object.create
    ? function (e, t) {
        Object.defineProperty(e, 'default', {
          enumerable: true,
          value: t
        });
      }
    : function (e, t) {
        e.default = t;
      });
var __importStar =
  (this && this.__importStar) ||
  function (e) {
    if (e && e.__esModule) {
      return e;
    }
    var t = {};
    if (e != null) {
      for (var n in e) {
        if (n !== 'default' && Object.prototype.hasOwnProperty.call(e, n)) {
          __createBinding(t, e, n);
        }
      }
    }
    __setModuleDefault(t, e);
    return t;
  };
Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.uriSchemaAttributesProducer =
  exports.uriInferenceAttributesProducer =
  exports.uriTypeAttributeKind =
    undefined;
const s = require('./TypeAttributes.js');
const o = require('collection-utils');
const c = require('../support/Support.js');
const u = __importStar(require('url'));
const l = 'qt-uri-protocols';
const p = 'qt-uri-extensions';
class d extends s.TypeAttributeKind {
  constructor() {
    super('uriAttributes');
  }
  get inIdentity() {
    return true;
  }
  combine(e) {
    const t = e.map((e) => e[0]);
    const n = e.map((e) => e[1]);
    return [(0, o.setUnionManyInto)(new Set(), t), (0, o.setUnionManyInto)(new Set(), n)];
  }
  makeInferred(e) {}
  addToSchema(e, t, n) {
    if (t.kind !== 'string' && t.kind !== 'uri') {
      return;
    }
    const [i, r] = n;
    if (i.size > 0) {
      e[l] = Array.from(i).sort();
    }
    if (r.size > 0) {
      e[p] = Array.from(r).sort();
    }
  }
}
exports.uriTypeAttributeKind = new d();
const h = /^.+(\.[^./\\]+)$/;
exports.uriInferenceAttributesProducer = function (e) {
  try {
    const n = new u.URL(e);
    const i = (function (e) {
      const t = e.match(h);
      if (t !== null) {
        return t[1];
      }
    })(n.pathname);
    const r = i === undefined ? [] : [i.toLowerCase()];
    return exports.uriTypeAttributeKind.makeAttributes([
      new Set([n.protocol.toLowerCase()]),
      new Set(r)
    ]);
  } catch {
    return s.emptyTypeAttributes;
  }
};
exports.uriSchemaAttributesProducer = function (e, n, i) {
  if (typeof e != 'object') {
    return;
  }
  if (!i.has('string')) {
    return;
  }
  let r;
  const a = e[l];
  let s;
  r = a !== undefined ? new Set((0, c.checkArray)(a, c.checkString)) : new Set();
  const o = e[p];
  s = o !== undefined ? new Set((0, c.checkArray)(o, c.checkString)) : new Set();
  if (r.size !== 0 || s.size !== 0) {
    return {
      forString: exports.uriTypeAttributeKind.makeAttributes([r, s])
    };
  } else {
    return undefined;
  }
};
