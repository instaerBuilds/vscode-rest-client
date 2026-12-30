Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.EnvironmentModel = undefined;
const i = require('uuid');
exports.EnvironmentModel = class {
  constructor(e) {
    this._id = (0, i.v4)();
    this.name = e;
    this.default = false;
    this.global = undefined;
    this.local = undefined;
    this.sortNum = 0;
    this.created = new Date().toISOString();
    this.modified = new Date().toISOString();
    this.data = [];
  }
};
