Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.RequestImportModel = exports.PreReqCondition = undefined;
const i = require('uuid');
(function (e) {
  e.RunOnce = 'run-once';
  e.RunAlways = 'run-always';
  e.RunEveryMinutes = 'run-mins';
  e.RunWhenVarEmpty = 'run-var-empty';
})((exports.PreReqCondition ||= {}));
exports.RequestImportModel = class {
  constructor() {
    this.containerId = '';
    this.colId = '';
    this.sortNum = 0;
    this.method = '';
    this.url = '';
    this.name = '';
    this.headers = [];
    this._id = i.v4();
    this.created = new Date().toISOString();
  }
};
