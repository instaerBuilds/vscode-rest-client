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
const s = __importStar(require('./default-type-languages.js'));
const o = require('../models/type-models.js');
exports.default = class {
  async generateCode(e, t) {
    t = t || s.DEFAULT_TYPE_LANG;
    let n = new o.TypeResultModel(t ?? '');
    try {
      let i = await s.default.generateCode(t, e);
      n.code = i?.code ?? '';
    } catch (e) {
      n.code = 'Error while generating code snippet';
    }
    n.lang = t ?? 'text';
    return {
      codeResult: n,
      langSettingKey: t || '',
      codeHightlightLang: this.getCodeHighlightLang(t)
    };
  }
  getCodeHighlightLang(e) {
    return e || 'text';
  }
};
