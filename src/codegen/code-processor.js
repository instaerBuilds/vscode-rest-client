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
exports.CodeProcessor = undefined;
const r = require('./code-models.js');
const a = __importDefault(require('./code-generator-list.js'));
exports.CodeProcessor = class {
  constructor() {
    this._codegenList = a.default.getCodeGenerators();
  }
  findMatchGenerator(e) {
    return this._codegenList.find((t) => t.id == e);
  }
  getCode(e, t) {
    var n = this.findMatchGenerator(e);
    if (n) {
      return n.getCode(t);
    }
  }
  getCodegenList() {
    let e = this._codegenList.sort((e, t) => e.displayName.localeCompare(t.displayName));
    let t = [];
    e.forEach((e) => {
      t.push(new r.CodeItemModel(e.displayName, e.id));
    });
    return t;
  }
};
