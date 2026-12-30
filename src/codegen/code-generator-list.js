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
const r = __importDefault(require('./generators/csharp-httpclient.js'));
const a = __importDefault(require('./generators/curl.js'));
const s = __importDefault(require('./generators/js-fetch.js'));
const o = __importDefault(require('./generators/js-axios.js'));
const c = __importDefault(require('./generators/python-httpclient.js'));
const u = __importDefault(require('./generators/python-requests.js'));
const l = __importDefault(require('./generators/powershell.js'));
const p = __importDefault(require('./generators/dart.js'));
const d = __importDefault(require('./generators/laravel-http.js'));
const h = __importDefault(require('./generators/python-httpx.js'));
exports.default = class {
  static getCodeGenerators() {
    var e = [];
    e.push(new s.default());
    e.push(new o.default());
    e.push(new r.default());
    e.push(new a.default());
    e.push(new c.default());
    e.push(new u.default());
    e.push(new h.default());
    e.push(new l.default());
    e.push(new p.default());
    e.push(new d.default());
    return e;
  }
};
