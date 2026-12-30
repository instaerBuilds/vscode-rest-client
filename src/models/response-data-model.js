Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.ResponseDataModel = undefined;
exports.ResponseDataModel = class {
  constructor(e, t, n, i, r) {
    this._id = '';
    this.colId = '';
    this._id = e;
    this.colId = t;
    if (r) {
      this.iteration = r;
    }
    let a = new Date().toISOString();
    this.created = a;
    this.modified = a;
    this.response = n;
    this.requestInfo = i;
  }
};
