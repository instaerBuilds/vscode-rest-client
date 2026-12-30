Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.JSONSchemaStore = undefined;
const i = require('../support/Support.js');
exports.JSONSchemaStore = class {
  constructor() {
    this._schemas = new Map();
  }
  add(e, t) {
    (0, i.assert)(!this._schemas.has(e), 'Cannot set a schema for an address twice');
    this._schemas.set(e, t);
  }
  async get(e, t) {
    let n = this._schemas.get(e);
    if (n !== undefined) {
      return n;
    }
    try {
      n = await this.fetch(e);
    } catch {}
    if (n !== undefined) {
      this.add(e, n);
      return n;
    } else {
      return undefined;
    }
  }
};
