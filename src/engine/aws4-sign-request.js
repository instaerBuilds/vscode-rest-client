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
const o = __importDefault(require('aws4'));
const c = __importStar(require('url'));
const u = require('../utils/common-util.js');
const l = require('../core/logger.js');
exports.default = function (e, t) {
  try {
    let n;
    let i = 'Host';
    let r = u.CommonUtil.getValueIgnoreCase(e.headers, i);
    if (e.url && !r) {
      n = new c.URL(e.url.toString());
      e.host = n.host;
    }
    if (!n) {
      return;
    }
    const a = {
      accessKeyId: t.accessKeyId,
      secretAccessKey: t.secretKey,
      sessionToken: t.sessionToken
    };
    const s = {
      region: t.region,
      service: t.service,
      path: n.pathname + n.search,
      method: e.method,
      body: e.body,
      headers: e.headers,
      host: e.host
    };
    o.default.sign(s, a);
  } catch (e) {
    l.Logger.logLine('Error in AWS Auth: ' + e.message);
  }
};
