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
exports.ImportProcessor = undefined;
const r = __importDefault(require('./importer-provider-factory.js'));
exports.ImportProcessor = class {
  constructor() {
    this._imports = r.default.createDefaultInstances();
  }
  registerImporter(e) {
    this._imports.push(e);
  }
  findCollectionProcessor(e, t) {
    for (const n of this._imports) {
      if (n.canImportCollection(e, t)) {
        return n;
      }
    }
  }
  findEnvironmentProcessor(e, t) {
    for (const n of this._imports) {
      if (n.canImportEnvironment(e, t)) {
        return n;
      }
    }
  }
  importCollection(e, t) {
    var n = this.findCollectionProcessor(e, t);
    if (n) {
      return n.importCollection(e, t);
    }
  }
  importEnvironment(e, t) {
    var n = this.findEnvironmentProcessor(e, t);
    if (n) {
      return n.importEnvFile(e, t);
    }
  }
};
