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
exports.schemaTypeDict = exports.Ref = exports.PathElementKind = undefined;
const s = __importStar(require('url'));
const o = require('collection-utils');
require('../Type.js');
const c = require('../support/Support.js');
const u = require('../Messages.js');
var l;
function p(e) {
  if (e.kind === l.KeyOrIndex) {
    return e.key;
  }
}
function d(e, t) {
  if (e.kind !== t.kind) {
    return false;
  }
  switch (e.kind) {
    case l.Type:
      return e.index === t.index;
    case l.KeyOrIndex:
      return e.key === t.key;
    default:
      return true;
  }
}
function h(e, t) {
  const n = typeof e == 'function' ? e() : e instanceof m ? e : e.canonicalRef;
  return Object.assign(
    {
      ref: n
    },
    t === undefined ? {} : t
  );
}
function f(e, t) {
  if (Array.isArray(e)) {
    return (0, u.messageError)('SchemaArrayIsInvalidSchema', h(t));
  } else if (e === null) {
    return (0, u.messageError)('SchemaNullIsInvalidSchema', h(t));
  } else if (typeof e != 'object') {
    return (0, u.messageError)(
      'SchemaInvalidJSONSchemaType',
      h(t, {
        type: typeof e
      })
    );
  } else {
    return e;
  }
}
(function (e) {
  e[(e.Root = 0)] = 'Root';
  e[(e.KeyOrIndex = 1)] = 'KeyOrIndex';
  e[(e.Type = 2)] = 'Type';
  e[(e.Object = 3)] = 'Object';
})((l = exports.PathElementKind ||= {}));
class m {
  constructor(e, t) {
    var n;
    this.path = t;
    if (e !== undefined) {
      (0, c.assert)(e.hash === '', `Ref URI with fragment is not allowed: ${e.toString()}`);
      this.addressURI = (typeof (n = e) == 'string' && (n = new s.URL(n)), n);
    } else {
      this.addressURI = undefined;
    }
  }
  static root(e) {
    const t = (0, o.definedMap)(e, (e) => new s.URL(e));
    return new m(t, []);
  }
  static parsePath(e) {
    const t = [];
    if (e.startsWith('/')) {
      t.push({
        kind: l.Root
      });
      e = e.substr(1);
    }
    if (e !== '') {
      const n = e.split('/');
      for (let e = 0; e < n.length; e++) {
        t.push({
          kind: l.KeyOrIndex,
          key: n[e]
        });
      }
    }
    return t;
  }
  static parseURI(e, t = false) {
    let n = e.hash;
    e.hash = '';
    if ((e.host !== '' || e.pathname !== '') && n === '') {
      n = '/';
    }
    const i = m.parsePath(n);
    return new m(e, i);
  }
  static parse(e) {
    return m.parseURI(new URL(e), true);
  }
  get hasAddress() {
    return this.addressURI !== undefined;
  }
  get address() {
    return (0, c.defined)(this.addressURI).toString();
  }
  get isRoot() {
    return this.path.length === 1 && this.path[0].kind === l.Root;
  }
  pushElement(e) {
    const t = Array.from(this.path);
    t.push(e);
    return new m(this.addressURI, t);
  }
  push(...e) {
    let t = this;
    for (const n of e) {
      t = t.pushElement({
        kind: l.KeyOrIndex,
        key: n
      });
    }
    return t;
  }
  pushObject() {
    return this.pushElement({
      kind: l.Object
    });
  }
  pushType(e) {
    return this.pushElement({
      kind: l.Type,
      index: e
    });
  }
  get definitionName() {
    const e = (0, o.arrayGetFromEnd)(this.path, 2);
    if (e !== undefined) {
      if (p(e) === 'definitions') {
        return p((0, c.defined)((0, o.arrayLast)(this.path)));
      } else {
        return undefined;
      }
    }
  }
  toString() {
    return (
      (this.addressURI === undefined ? '' : this.addressURI.toString()) +
      '#' +
      this.path
        .map(function (e) {
          switch (e.kind) {
            case l.Root:
              return '';
            case l.Type:
              return `type/${e.index.toString()}`;
            case l.Object:
              return 'object';
            case l.KeyOrIndex:
              return e.key;
            default:
              return (0, c.assertNever)(e);
          }
        })
        .join('/')
    );
  }
  lookup(e, t, n) {
    const i = () => new m(this.addressURI, t);
    const r = t[0];
    if (r === undefined) {
      s = i;
      if (typeof (a = e) == 'boolean') {
        return a;
      } else {
        return f(a, s);
      }
    }
    var a;
    var s;
    const p = t.slice(1);
    switch (r.kind) {
      case l.Root:
        return this.lookup(n, p, n);
      case l.KeyOrIndex:
        const t = r.key;
        if (Array.isArray(e)) {
          if (!/^\d+$/.test(t)) {
            return (0, u.messageError)(
              'SchemaCannotIndexArrayWithNonNumber',
              h(i, {
                actual: t
              })
            );
          }
          const a = parseInt(r.key, 10);
          if (a >= e.length) {
            return (0, u.messageError)(
              'SchemaIndexNotInArray',
              h(i, {
                index: a
              })
            );
          } else {
            return this.lookup(e[a], p, n);
          }
        }
        if ((0, o.hasOwnProperty)(e, t)) {
          return this.lookup(f(e, i)[r.key], p, n);
        } else {
          return (0, u.messageError)(
            'SchemaKeyNotInObject',
            h(i, {
              key: t
            })
          );
        }
      case l.Type:
        return (0, c.panic)('Cannot look up path that indexes "type"');
      case l.Object:
        return (0, c.panic)('Cannot look up path that indexes "object"');
      default:
        return (0, c.assertNever)(r);
    }
  }
  lookupRef(e) {
    return this.lookup(e, this.path, e);
  }
  equals(e) {
    if (!(e instanceof m)) {
      return false;
    }
    if (this.addressURI !== undefined && e.addressURI !== undefined) {
      if (this.addressURI != e.addressURI) {
        return false;
      }
    } else if ((this.addressURI === undefined) != (e.addressURI === undefined)) {
      return false;
    }
    const t = this.path.length;
    if (t !== e.path.length) {
      return false;
    }
    for (let n = 0; n < t; n++) {
      if (!d(this.path[n], e.path[n])) {
        return false;
      }
    }
    return true;
  }
  hashCode() {
    let e = (0, o.hashCodeOf)((0, o.definedMap)(this.addressURI, (e) => e.toString()));
    for (const t of this.path) {
      e = (0, o.addHashCode)(e, t.kind);
      switch (t.kind) {
        case l.Type:
          e = (0, o.addHashCode)(e, t.index);
          break;
        case l.KeyOrIndex:
          e = (0, o.addHashCode)(e, (0, o.hashString)(t.key));
      }
    }
    return e;
  }
}
exports.Ref = m;
exports.schemaTypeDict = {
  null: true,
  boolean: true,
  string: true,
  integer: true,
  number: true,
  array: true,
  object: true
};
Object.getOwnPropertyNames(exports.schemaTypeDict);
