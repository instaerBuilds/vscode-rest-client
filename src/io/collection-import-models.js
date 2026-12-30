Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.FolderImportModel = exports.CollectionImportModel = undefined;
const i = require('uuid');
exports.CollectionImportModel = class {
  constructor() {
    this.name = '';
    this.dataProviderName = '';
    this.requests = [];
    this.folders = [];
    this.errorCount = 0;
  }
};
exports.FolderImportModel = class {
  constructor(e, t = '') {
    this.containerId = '';
    this.sortNum = 0;
    this.name = e;
    this._id = i.v4();
    this.containerId = t || '';
    this.created = new Date().toISOString();
  }
};
