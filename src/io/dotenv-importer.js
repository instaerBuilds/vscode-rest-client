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
Object.defineProperty(exports, '__esModule', {
  value: true
});
const s = __importStar(require('dotenv'));
const o = __importStar(require('dotenv-expand'));
const c = require('./environment-import-model.js');
exports.default = class {
  constructor() {
    this.dataProvider = '.env file';
  }
  canImportCollection(e, t) {
    return false;
  }
  importCollection(e, t) {
    return [];
  }
  canImportEnvironment(e, t) {
    return !!t.toLowerCase().includes('.env');
  }
  importEnvFile(e, t) {
    try {
      let n = [];
      let i = s.parse(e);
      o.expand({
        ignoreProcessEnv: true,
        parsed: i
      }).parsed;
      for (const e in i) {
        n.push({
          name: e,
          value: i[e]
        });
      }
      let r = new c.EnvironmentImportModel();
      r.dataProviderName = this.dataProvider;
      r.name = t.startsWith('.') ? t.substring(1) : t;
      r.variables = n;
      return [r];
    } catch (e) {
      return [];
    }
  }
};
