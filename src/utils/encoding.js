var __createBinding =
  (this && this.__createBinding) ||
  (Object.create
    ? function (e, t, n, i = n) {
        Object.defineProperty(e, i, {
          enumerable: true,
          get: function () {
            return t[n];
          }
        });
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
var __importDefault =
  (this && this.__importDefault) ||
  function (e) {
    if (e && e.__esModule) {
      return e;
    } else {
      return {
        default: e
      };
    }
  };
Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.getEncoding = exports.isBinary = exports.isText = undefined;
const o = __importStar(require('path'));
const c = __importDefault(require('textextensions'));
const u = __importDefault(require('./binary-extensions.js'));
function l(e, t) {
  if (e) {
    const t = o.basename(e).split('.').reverse();
    for (const e of t) {
      if (c.default.indexOf(e) !== -1) {
        return true;
      }
      if (u.default.indexOf(e) !== -1) {
        return false;
      }
    }
  }
  if (t) {
    return p(t) === 'utf8';
  } else {
    return null;
  }
}
function p(e, t) {
  if (!e) {
    return null;
  }
  const r = 'utf8';
  const a = 'binary';
  const s = (t == null ? undefined : t.chunkLength) ?? 24;
  let o = (t == null ? undefined : t.chunkBegin) ?? 0;
  if ((t == null ? undefined : t.chunkBegin) == null) {
    let t = p(e, {
      chunkLength: s,
      chunkBegin: o
    });
    if (t === r) {
      o = Math.max(0, Math.floor(e.length / 2) - s);
      t = p(e, {
        chunkLength: s,
        chunkBegin: o
      });
      if (t === r) {
        o = Math.max(0, e.length - s);
        t = p(e, {
          chunkLength: s,
          chunkBegin: o
        });
      }
    }
    return t;
  }
  {
    o = (function (e, t) {
      if (t === 0) {
        return 0;
      }
      n = e[t];
      if (n >> 6 != 2) {
        return t;
      }
      var n;
      let i = t - 3;
      if (i >= 0 && d(e[i])) {
        return i;
      }
      i = t - 2;
      if (i >= 0 && (d(e[i]) || h(e[i]))) {
        return i;
      }
      i = t - 1;
      if (i >= 0 && (d(e[i]) || h(e[i]) || f(e[i]))) {
        return i;
      }
      return -1;
    })(e, o);
    if (o === -1) {
      return a;
    }
    const t = (function (e, t) {
      if (t === e.length) {
        return t;
      }
      let n = t - 3;
      if (n >= 0 && d(e[n])) {
        return t + 1;
      }
      n = t - 2;
      if (n >= 0) {
        if (d(e[n])) {
          return t + 2;
        }
        if (h(e[n])) {
          return t + 1;
        }
      }
      n = t - 1;
      if (n >= 0) {
        if (d(e[n])) {
          return t + 3;
        }
        if (h(e[n])) {
          return t + 2;
        }
        if (f(e[n])) {
          return t + 1;
        }
      }
      return t;
    })(e, Math.min(e.length, o + s));
    if (t > e.length) {
      return a;
    }
    const n = e.toString(r, o, t);
    for (let e = 0; e < n.length; ++e) {
      const t = n.charCodeAt(e);
      if (t === 65533 || t <= 8) {
        return a;
      }
    }
    return r;
  }
}
function d(e) {
  return e >> 3 == 30;
}
function h(e) {
  return e >> 4 == 14;
}
function f(e) {
  return e >> 5 == 6;
}
exports.isText = l;
exports.isBinary = function (e, t) {
  const n = l(e, t);
  if (n == null) {
    return null;
  } else {
    return !n;
  }
};
exports.getEncoding = p;
