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
exports.HttpClient = undefined;
const r = require('../core/app-settings.js');
const a = require('./run-source.js');
const s = __importDefault(require('./axios-client.js'));
const o = __importDefault(require('./got-client.js'));
const c = require('./request-helper.js');
const u = require('dns');
exports.HttpClient = class {
  constructor() {
    this.gotClient = new o.default();
    this.axiosClient = new s.default();
  }
  async sendRequest(e, t = a.RunSource.Request) {
    if (r.AppSettings.httpLibrary !== c.HttpConstants.AxiosClient || e.auth?.ntlm) {
      return this.gotClient.sendRequest(e, t);
    } else {
      return this.axiosClient.sendRequest(e, t);
    }
  }
  static preferIpv4Dns() {
    (0, u.setDefaultResultOrder)('ipv4first');
  }
  cancelRequest() {
    if (r.AppSettings.httpLibrary === c.HttpConstants.AxiosClient) {
      this.axiosClient.cancelRequest();
    } else {
      this.gotClient.cancelRequest();
    }
  }
  static async fetchUrlContent(e) {
    if (r.AppSettings.httpLibrary === c.HttpConstants.AxiosClient) {
      return s.default.fetchUrlContent(e);
    } else {
      return o.default.fetchUrlContent(e);
    }
  }
  static async postWithBearerToken(e, t) {
    return await s.default.postWithBearerToken(e, t);
  }
  static async sendRawRequest(e, t, n, i) {
    if (r.AppSettings.httpLibrary === c.HttpConstants.AxiosClient) {
      return s.default.sendRawRequest(e, t, n, i);
    } else {
      return o.default.sendRawRequest(e, t, n, i);
    }
  }
};
