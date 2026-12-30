Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.ImportResult = exports.EnvironmentExportModel = exports.CollectionExportModel = undefined;
exports.CollectionExportModel = class {
  constructor() {
    this.client = '';
    this.collectionName = '';
    this.dateExported = '';
    this.version = '1.1';
    this.folders = [];
    this.requests = [];
    this.client = 'VSCode REST Client';
    this.dateExported = new Date().toISOString();
  }
};
exports.EnvironmentExportModel = class {
  constructor() {
    this.client = '';
    this.environmentName = '';
    this.dateExported = '';
    this.version = '1.0';
    this.global = undefined;
    this.local = undefined;
    this.envFile = undefined;
    this.variables = [];
    this.client = 'VSCode REST Client';
    this.dateExported = new Date().toISOString();
  }
};
exports.ImportResult = class {
  constructor() {
    this.importedIds = [];
    this.isFailed = false;
    this.failureCount = 0;
    this.importTypeLabel = 'Import';
  }
};
