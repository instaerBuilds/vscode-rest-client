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
const r = __importDefault(require('./dotenv-importer.js'));
const a = __importDefault(require('./postman-importer.js'));
const s = __importDefault(require('./native-importer.js'));
exports.default = class {
  static createDefaultInstances() {
    var e = [];
    e.push(new s.default());
    e.push(new a.default());
    e.push(new r.default());
    return e;
  }
};
