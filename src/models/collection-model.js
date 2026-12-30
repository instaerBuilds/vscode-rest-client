Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.FolderModel = exports.CollectionModel = undefined;
const i = require('uuid');
exports.CollectionModel = class {
  constructor(e) {
    this._id = (0, i.v4)();
    this.colName = e;
    this.created = new Date().toISOString();
    this.sortNum = 0;
    this.folders = [];
    this.settings = undefined;
    this.requests = [];
  }
};
exports.FolderModel = class {
  constructor(e, t = '') {
    this._id = (0, i.v4)();
    this.name = e;
    this.containerId = t || '';
    this.created = new Date().toISOString();
    this.sortNum = 0;
  }
};
