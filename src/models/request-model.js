Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.RequestModel = exports.DEFAULT_HTTP_METHOD = exports.setEnvTestType = exports.HISTORY_COL_ID = undefined;
const i = require('uuid');
exports.HISTORY_COL_ID = 'history';
exports.setEnvTestType = 'set-env-var';
exports.DEFAULT_HTTP_METHOD = 'GET';
exports.RequestModel = class {
  constructor(e, n) {
    this._id = (0, i.v4)();
    this.colId = exports.HISTORY_COL_ID;
    this.containerId = '';
    this.name = e;
    this.url = e;
    n = n || exports.DEFAULT_HTTP_METHOD;
    this.method = n.toUpperCase();
    this.sortNum = 0;
    let r = new Date().toISOString();
    this.created = r;
    this.modified = r;
    this.headers = [];
  }
};
