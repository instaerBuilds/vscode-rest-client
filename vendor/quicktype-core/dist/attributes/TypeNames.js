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
exports.makeNamesTypeAttributes =
  exports.singularizeTypeNames =
  exports.modifyTypeNames =
  exports.namesTypeAttributeKind =
  exports.TooManyTypeNames =
  exports.RegularTypeNames =
  exports.TypeNames =
  exports.tooManyNamesThreshold =
  exports.initTypeNames =
    undefined;
const s = __importStar(require('pluralize'));
const o = require('collection-utils');
const c = require('../support/Support.js');
const u = require('./TypeAttributes.js');
const l = require('../support/Strings.js');
const p = require('../support/Chance.js');
let d;
let h;
function f() {
  d = new p.Chance(31415);
  h = new Set();
}
exports.initTypeNames = f;
f();
exports.tooManyNamesThreshold = 1000;
class m {
  constructor(e) {
    this.distance = e;
  }
  static makeWithDistance(e, n, i) {
    if (e.size >= exports.tooManyNamesThreshold) {
      return new b(i);
    } else {
      if (n === undefined || n.size > exports.tooManyNamesThreshold) {
        n = undefined;
      }
      return new v(e, n, i);
    }
  }
  static make(e, t, n) {
    return m.makeWithDistance(e, t, n ? 1 : 0);
  }
  get areInferred() {
    return this.distance > 0;
  }
}
exports.TypeNames = m;
class v extends m {
  constructor(e, t, n) {
    super(n);
    this.names = e;
    this._alternativeNames = t;
  }
  add(e, t = 0) {
    let n = new Set(this.names);
    let i = this.distance;
    let r = (0, o.definedMap)(this._alternativeNames, (e) => new Set(e));
    for (let a = t; a < e.length; a++) {
      const t = e[a];
      if (t instanceof v && t._alternativeNames !== undefined) {
        if (r === undefined) {
          r = new Set();
        }
        (0, o.setUnionInto)(r, t._alternativeNames);
      }
      if (!(t.distance > i)) {
        if (!(t instanceof v)) {
          (0, c.assert)(t instanceof b, 'Unknown TypeNames instance');
          return t.add(e, a + 1);
        }
        if (t.distance < i) {
          n = new Set(t.names);
          i = t.distance;
          r = (0, o.definedMap)(t._alternativeNames, (e) => new Set(e));
        } else {
          (0, c.assert)(t.distance === i, 'This should be the only case left');
          (0, o.setUnionInto)(n, t.names);
        }
      }
    }
    return m.makeWithDistance(n, r, i);
  }
  clearInferred() {
    const e = this.areInferred ? new Set() : this.names;
    return m.makeWithDistance(e, new Set(), this.distance);
  }
  get combinedName() {
    return (function (e) {
      let t = (0, o.iterableFirst)(e);
      if (t === undefined) {
        return (0, c.panic)('Named type has no names');
      }
      if (e.size === 1) {
        return t;
      }
      const n = (0, o.setMap)(e, (e) =>
        (0, l.splitIntoWords)(e)
          .map((e) => e.word.toLowerCase())
          .join('_')
      );
      const i = (0, c.defined)((0, o.iterableFirst)(n));
      if (n.size === 1) {
        return i;
      }
      let r = i.length;
      let a = i.length;
      for (const e of (0, o.iterableSkip)(n, 1)) {
        r = Math.min(r, e.length);
        for (let t = 0; t < r; t++) {
          if (i[t] !== e[t]) {
            r = t;
            break;
          }
        }
        a = Math.min(a, e.length);
        for (let t = 0; t < a; t++) {
          if (i[i.length - t - 1] !== e[e.length - t - 1]) {
            a = t;
            break;
          }
        }
      }
      const s = (r > 2 ? i.substr(0, r) : '') + (a > 2 ? i.substr(i.length - a) : '');
      if (s.length > 2) {
        return s;
      } else {
        return i;
      }
    })(this.names);
  }
  get proposedNames() {
    const e = new Set([this.combinedName]);
    if (this._alternativeNames !== undefined) {
      (0, o.setUnionInto)(e, this._alternativeNames);
    }
    return e;
  }
  makeInferred() {
    return m.makeWithDistance(this.names, this._alternativeNames, this.distance + 1);
  }
  singularize() {
    return m.makeWithDistance(
      (0, o.setMap)(this.names, s.singular),
      (0, o.definedMap)(this._alternativeNames, (e) => (0, o.setMap)(e, s.singular)),
      this.distance + 1
    );
  }
  toString() {
    const e = `${this.areInferred ? `distance ${this.distance}` : 'given'} ${Array.from(this.names).join(',')}`;
    if (this._alternativeNames === undefined) {
      return e;
    } else {
      return `${e} (${Array.from(this._alternativeNames).join(',')})`;
    }
  }
}
exports.RegularTypeNames = v;
class b extends m {
  constructor(e, t) {
    super(e);
    if (t === undefined) {
      t = (function () {
        while (true) {
          const e = `${d.city()} ${d.animal()}`;
          if (!h.has(e)) {
            h.add(e);
            return e;
          }
        }
      })();
    }
    this.names = new Set([t]);
  }
  get combinedName() {
    return (0, c.defined)((0, o.iterableFirst)(this.names));
  }
  get proposedNames() {
    return this.names;
  }
  add(e, t = 0) {
    if (!this.areInferred) {
      return this;
    }
    for (let n = t; n < e.length; n++) {
      const t = e[n];
      if (t.distance < this.distance) {
        return t.add(e, n + 1);
      }
    }
    return this;
  }
  clearInferred() {
    if (this.areInferred) {
      return m.makeWithDistance(new Set(), new Set(), this.distance);
    } else {
      return this;
    }
  }
  makeInferred() {
    return new b(this.distance + 1, (0, o.iterableFirst)(this.names));
  }
  singularize() {
    return this;
  }
  toString() {
    return `too many ${this.combinedName}`;
  }
}
exports.TooManyTypeNames = b;
class y extends u.TypeAttributeKind {
  constructor() {
    super('names');
  }
  combine(e) {
    (0, c.assert)(e.length > 0, "Can't combine zero type names");
    return e[0].add(e, 1);
  }
  makeInferred(e) {
    return e.makeInferred();
  }
  increaseDistance(e) {
    return e.makeInferred();
  }
  stringify(e) {
    return e.toString();
  }
}
function g(e, n) {
  return exports.namesTypeAttributeKind.modifyInAttributes(e, n);
}
exports.namesTypeAttributeKind = new y();
exports.modifyTypeNames = g;
exports.singularizeTypeNames = function (e) {
  return g(e, (e) => {
    if (e !== undefined) {
      return e.singularize();
    }
  });
};
exports.makeNamesTypeAttributes = function (e, n) {
  let i;
  i = typeof e == 'string' ? m.make(new Set([e]), new Set(), (0, c.defined)(n)) : e;
  return exports.namesTypeAttributeKind.makeAttributes(i);
};
