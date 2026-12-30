var __createBinding =
  (this && this.__createBinding) ||
  (Object.create
    ? function (e, t, n, i = n) {
        var r = Object.getOwnPropertyDescriptor(t, n);
        if (!r || !!('get' in r ? !t.__esModule : r.writable || r.configurable)) {
          r = {
            enumerable: true,
            get: function () {
              return t[n];
            }
          };
        }
        Object.defineProperty(e, i, r);
      }
    : function (e, t, n, i = n) {
        e[i] = t[n];
      });
var __setModuleDefault =
  (this && this.__setModuleDefault) ||
  (Object.create
    ? function (e, t) {
        Object.defineProperty(e, 'default', {
          enumerable: true,
          value: t
        });
      }
    : function (e, t) {
        e.default = t;
      });
var __importStar =
  (this && this.__importStar) ||
  function (e) {
    if (e && e.__esModule) {
      return e;
    }
    var t = {};
    if (e != null) {
      for (var n in e) {
        if (n !== 'default' && Object.prototype.hasOwnProperty.call(e, n)) {
          __createBinding(t, e, n);
        }
      }
    }
    __setModuleDefault(t, e);
    return t;
  };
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
const o = __importStar(require('url'));
const c = require('../utils/format-util.js');
const u = __importDefault(require('tough-cookie'));
const l = require('./request-helper.js');
const p = __importDefault(require('axios'));
const d = __importDefault(require('https'));
const h = __importDefault(require('aws4'));
const f = require('perf_hooks');
const m = require('../utils/common-util.js');
const v = require('../core/app-settings.js');
const b = require('../models/response-model.js');
const y = require('./run-source.js');
const g = require('../core/cookie-store.js');
const w = require('../core/app-constants.js');
const k = require('http-proxy-agent');
const j = require('https-proxy-agent');
let x;
class E {
  constructor() {
    if (!E.cookieInterceptorsInstalled) {
      E.setupCookieInterceptors();
      E.cookieInterceptorsInstalled = true;
    }
  }
  async sendRequest(e, t = y.RunSource.Request) {
    return this.sendRequestWithAxios(e, t);
  }
  cancelRequest() {
    x?.abort();
  }
  static async sendRawRequest(e, t, n, i) {
    let r = v.AppSettings.followRedirects;
    let a = E.buildHttpsOptions(e);
    let s = E.createHttpProxyAgent(e);
    let o = v.AppSettings.requestTimeout;
    let c = r ? 10 : 0;
    return (
      await (0, p.default)({
        url: e,
        method: t.toLowerCase(),
        data: i,
        headers: n,
        proxy: false,
        httpsAgent: a,
        httpAgent: s,
        maxRedirects: c,
        timeout: o,
        responseType: 'arraybuffer',
        maxContentLength: Infinity,
        maxBodyLength: Infinity,
        validateStatus: () => true
      })
    ).data.toString('utf8');
  }
  async sendRequestWithAxios(e, t) {
    let n = e.url;
    var i = {
      responseResult: new b.ResponseModel()
    };
    if (!n) {
      i.responseResult.errorMessage = 'Url cannot be empty';
      return i;
    }
    try {
      if (!n.includes('https://') && !n.includes('http://')) {
        n = 'http://' + n;
      }
      let u = e.method.toUpperCase();
      let d = e.body;
      let h = v.AppSettings.followRedirects;
      var r = await l.RequestHelper.getRequestBody(d);
      let m = l.RequestHelper.buildRequestHeaders(e);
      E.sentRequestHeaders = {};
      let y = l.RequestHelper.encodeUrl(n);
      i.responseResult.url = y;
      let g = v.AppSettings.requestTimeout;
      await this.storeRequestCookiesInJar(n, m);
      let k;
      let j = {};
      if (e.auth?.aws) {
        k = this.signAwsRequest(n, r, u, m, e.auth.aws);
        j = k;
      } else {
        j.method = u;
        j.headers = m;
      }
      let S = E.buildHttpsOptions(n);
      let T = h ? 10 : 0;
      x = new AbortController();
      if (e.body?.type === l.HttpConstants.BodyTypeFormdata) {
        E.sentRequestHeaders[l.HttpConstants.ContentTypeHeader] = w.ContentTypeHeader.MultipartFormData;
      }
      let O = E.createHttpProxyAgent(n);
      const _ = f.performance.now();
      let D;
      try {
        D = await (0, p.default)({
          ...j,
          url: y,
          data: r,
          proxy: false,
          httpsAgent: S,
          httpAgent: O,
          maxRedirects: T,
          timeout: g,
          responseType: 'arraybuffer',
          maxContentLength: Infinity,
          maxBodyLength: Infinity,
          signal: x.signal,
          validateStatus: () => true
        });
      } catch (n) {
        l.RequestHelper.recordRequestInfo(i, y, e, E.sentRequestHeaders, t);
        i.responseResult.errorMessage = n.message;
        return i;
      }
      l.RequestHelper.recordRequestInfo(i, y, e, E.sentRequestHeaders, t);
      let C = D?.request?.res?.responseUrl;
      if (C) {
        l.RequestHelper.logRedirects(y, [C], t);
      }
      const N = f.performance.now();
      let A = l.RequestHelper.parseSetCookieHeaders(D.headers);
      let R = l.RequestHelper.responseHeadersToArray(D.headers);
      var a = D.data.toString('utf8');
      a &&= a.trim();
      const F = N - _;
      let I = D.data.byteLength;
      let P = D.headers[l.HttpConstants.ContentTypeHeader.toLowerCase()]?.toString() || '';
      var s = l.RequestHelper.getResponseType(P, a, D.data);
      let M = l.RequestHelper.isResponseTooLarge(I);
      if (s === b.ResType.Image) {
        i.responseResult.filePath = await l.RequestHelper.saveResponseToTempFile(D.data, P);
        i.responseResult.responseText = l.RequestHelper.toBase64(D.data);
      } else if (s === b.ResType.File) {
        i.responseResult.filePath = await l.RequestHelper.saveResponseToTempFile(D.data, P);
        i.responseResult.responseText = l.HttpConstants.BinaryResponseMessage;
      } else if (M) {
        i.responseResult.filePath = await l.RequestHelper.saveResponseToTempFile(D.data, P);
        i.responseResult.responseText = a;
      } else {
        var o = c.FormatUtil.formatResponseText(a, s);
        i.responseResult.responseText = o;
      }
      i.responseResult.headers = R;
      i.responseResult.cookies = A;
      i.responseResult.type = s;
      i.responseResult.contentType = P;
      i.responseResult.status = D.status;
      i.responseResult.statusText = D.statusText;
      i.responseResult.responseTimeText = c.FormatUtil.formatResponseTime(F);
      i.responseResult.responseTime = F;
      i.responseResult.responseSize = I;
      i.responseResult.contentLength = c.FormatUtil.formatBytes(I);
      return i;
    } catch (e) {
      i.responseResult.errorMessage = 'Error when sending request: ' + e?.message;
    }
    return i;
  }
  static setupCookieInterceptors() {
    p.default.interceptors.request.use(function (e) {
      g.CookieStore.getCookieJar().getCookies(e.url, function (t, n) {
        e.headers = e.headers ?? {};
        let i = n.map((e) => `${e.key}=${e.value}`).join('; ');
        if (i) {
          e.headers.cookie = i;
        }
      });
      for (var t in e.headers) {
        E.sentRequestHeaders[t] = e.headers[t];
      }
      return e;
    });
    p.default.interceptors.response.use(function (e) {
      if (e.headers['set-cookie'] instanceof Array) {
        e.headers['set-cookie'].forEach(function (t) {
          let n = u.default.Cookie.parse(t);
          if (n) {
            g.CookieStore.getCookieJar().setCookie(n, e.config.url, {
              ignoreError: true
            });
          }
        });
      }
      return e;
    });
  }
  static async postWithBearerToken(e, t) {
    let n = v.AppSettings.followRedirects;
    let i = E.buildHttpsOptions(e);
    let r = v.AppSettings.requestTimeout;
    let a = n ? 10 : 0;
    const s = await (0, p.default)({
      url: e,
      method: 'POST',
      headers: {
        Authorization: `Bearer ${t}`
      },
      httpsAgent: i,
      maxRedirects: a,
      timeout: r,
      responseType: 'arraybuffer',
      maxContentLength: Infinity,
      maxBodyLength: Infinity,
      validateStatus: () => true
    });
    return {
      response: s.data.toString('utf8'),
      status: s.status
    };
  }
  static async fetchUrlContent(e) {
    let t = v.AppSettings.followRedirects;
    let n = E.buildHttpsOptions(e);
    let i = E.createHttpProxyAgent(e);
    let r = v.AppSettings.requestTimeout;
    let a = t ? 10 : 0;
    const s = await (0, p.default)({
      url: e,
      method: m.CommonUtil.defaultMethod.toLowerCase(),
      proxy: false,
      httpsAgent: n,
      httpAgent: i,
      maxRedirects: a,
      timeout: r,
      responseType: 'arraybuffer',
      maxContentLength: Infinity,
      maxBodyLength: Infinity
    });
    let o = s.headers[l.HttpConstants.ContentTypeHeader.toLowerCase()]?.toString() || '';
    return {
      response: s.data.toString('utf8'),
      contentType: o,
      status: s.status
    };
  }
  async storeRequestCookiesInJar(e, t) {
    let n = g.CookieStore.getCookieJar();
    let i = m.CommonUtil.getValueIgnoreCase(t, l.HttpConstants.CookieHeader);
    if (i) {
      var r = i.split(';');
      for (const t of r) {
        let i = u.default.Cookie.parse(t);
        if (i) {
          await n.setCookie(i, e, {
            ignoreError: true
          });
        }
      }
    }
  }
  static createHttpProxyAgent(e) {
    if (!v.AppSettings.proxySetting || v.AppSettings.isVscodeExtension) {
      return;
    }
    let t = new o.URL(e);
    if (v.AppSettings.excludeProxyHostList.find((e) => t.host.includes(e))) {
      return;
    }
    let n = v.AppSettings.proxySetting;
    return new k.HttpProxyAgent(n);
  }
  static buildHttpsOptions(e) {
    let t;
    let n = v.AppSettings.certificates || [];
    if ((!v.AppSettings.proxySetting || v.AppSettings.isVscodeExtension) && n.length === 0) {
      return new d.default.Agent({
        rejectUnauthorized: false,
        requestCert: true
      });
    }
    if (n.length > 0) {
      let i = new o.URL(e);
      t = n.find((e) => e.host && i.host.includes(e.host));
    }
    let i = new o.URL(e);
    let r = v.AppSettings.excludeProxyHostList.find((e) => i.host.includes(e));
    if (v.AppSettings.proxySetting && !v.AppSettings.isVscodeExtension && !r) {
      let e = v.AppSettings.proxySetting;
      return new S(e, {
        rejectUnauthorized: false,
        ca: l.RequestHelper.readCertificateFile(t?.certPath),
        cert: l.RequestHelper.readCertificateFile(t?.certPath),
        key: l.RequestHelper.readCertificateFile(t?.keyPath),
        pfx: l.RequestHelper.readCertificateFile(t?.pfxPath),
        passphrase: t?.passphrase
      });
    }
    let a = {
      rejectUnauthorized: false,
      requestCert: true
    };
    try {
      if (t) {
        a.ca = l.RequestHelper.readCertificateFile(t.certPath);
        a.cert = l.RequestHelper.readCertificateFile(t.certPath);
        a.key = l.RequestHelper.readCertificateFile(t.keyPath);
        a.pfx = l.RequestHelper.readCertificateFile(t.pfxPath);
        a.passphrase = t.passphrase;
      }
    } catch (e) {}
    return new d.default.Agent(a);
  }
  signAwsRequest(e, t, n, i, r) {
    let a;
    a = new o.URL(e);
    if (!a) {
      return;
    }
    const s = {
      accessKeyId: r.accessKeyId,
      secretAccessKey: r.secretKey,
      sessionToken: r.sessionToken
    };
    const c = {
      region: r.region,
      service: r.service,
      path: a.pathname + a.search,
      method: n,
      body: t,
      headers: i,
      host: a.host
    };
    return h.default.sign(c, s);
  }
}
exports.default = E;
E.cookieInterceptorsInstalled = false;
E.sentRequestHeaders = {};
class S extends j.HttpsProxyAgent {
  constructor(e, t) {
    super(e, t);
    this.optsNew = t;
  }
  async connect(e, t) {
    const n = {
      ...this.optsNew,
      ...t
    };
    return super.connect(e, n);
  }
}
