Object.defineProperty(exports, '__esModule', {
  value: true
});
const i = require('./collection-import-models.js');
const r = require('./import-models.js');
exports.default = class {
  constructor() {
    this.dataProvider = 'VSCode REST Client';
  }
  canImportCollection(e, t) {
    try {
      if (!t.toLowerCase().includes('.json')) {
        return false;
      }
      let n = JSON.parse(e);
      return !!n.client && !!n.client.includes(this.dataProvider) && !!n.collectionName;
    } catch (e) {
      return false;
    }
  }
  importCollection(e, t) {
    let n = JSON.parse(e);
    var r = new i.CollectionImportModel();
    r.dataProviderName = this.dataProvider;
    r.name = n.collectionName;
    r.requests = n.requests;
    r.folders = n.folders || [];
    r.settings = n.settings;
    return [r];
  }
  canImportEnvironment(e, t) {
    try {
      if (!t.toLowerCase().includes('.json')) {
        return false;
      }
      let n = JSON.parse(e);
      return !!n.client && !!n.client.includes(this.dataProvider) && !!n.environmentName;
    } catch (e) {
      return false;
    }
  }
  importEnvFile(e, t) {
    let n = JSON.parse(e);
    var i = new r.EnvironmentImportModel();
    i.dataProviderName = this.dataProvider;
    i.name = n.environmentName;
    i.variables = n.variables;
    i.envFile = n.envFile;
    i.global = n.global;
    i.local = n.local;
    return [i];
  }
};
