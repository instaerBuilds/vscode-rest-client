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
const o = __importDefault(require('got'));
const c = __importStar(require('url'));
const u = require('../utils/format-util.js');
const l = __importDefault(require('tough-cookie'));
const p = __importDefault(require('./apply-header-casing.js'));
const d = __importDefault(require('./aws4-sign-request.js'));
const h = require('./request-helper.js');
const f = require('../utils/common-util.js');
const m = require('../core/app-settings.js');
const v = require('../models/response-model.js');
const b = require('../core/logger.js');
const y = require('./run-source.js');
const g = require('../core/cookie-store.js');
const w = require('./capture-request-headers.js');
const k = require('hpagent');
let j;
class x {
  async sendRequest(e, t = y.RunSource.Request) {
    if (e.auth?.ntlm) {
      return await this.sendRequestWithNtlm(e, t);
    } else {
      return this.sendRequestWithGot(e, t);
    }
  }
  cancelRequest() {
    j?.cancel();
  }
  static async sendRawRequest(e, t, n, i) {
    let r = m.AppSettings.followRedirects;
    let a = x.createProxyAgents(e);
    let s = x.buildHttpsOptions(e);
    let c = m.AppSettings.requestTimeout;
    let u = h.RequestHelper.isHttp2Enabled();
    try {
      return (
        await (0, o.default)(e, {
          method: t,
          body: i,
          headers: n,
          retry: 0,
          https: s,
          http2: u,
          timeout: {
            request: c
          },
          followRedirect: r,
          agent: {
            http: a.httpProxyAgent,
            https: a.httpsProxyAgent
          }
        })
      ).body;
    } catch (e) {
      if (e.response) {
        return e.response.body;
      } else {
        return e.message;
      }
    }
  }
  async sendRequestWithGot(e, t) {
    let n = e.url;
    var i = {
      responseResult: new v.ResponseModel()
    };
    if (!n) {
      i.responseResult.errorMessage = 'Url cannot be empty';
      return i;
    }
    try {
      if (!n.includes('https://') && !n.includes('http://')) {
        n = 'http://' + n;
      }
      let f = e.method.toUpperCase();
      let b = e.body;
      let y = m.AppSettings.followRedirects;
      let k = {};
      var r = await h.RequestHelper.getRequestBody(b);
      let E = h.RequestHelper.buildRequestHeaders(e);
      let S = x.createProxyAgents(n);
      let T = x.buildHttpsOptions(n);
      let O = h.RequestHelper.encodeUrl(n);
      i.responseResult.url = O;
      let _ = h.RequestHelper.isHttp2Enabled();
      let D = m.AppSettings.requestTimeout;
      await this.storeRequestCookiesInJar(n, E);
      let C;
      let N = [];
      N = [
        (e) => {
          (0, p.default)(e, E);
        }
      ];
      if (e.auth?.aws) {
        N.push((t) => {
          (0, d.default)(t, e.auth?.aws);
        });
      }
      N.push((e) => {
        (0, w.captureRequestHeaders)(e, k);
      });
      if (m.AppSettings.previewFeatures) {
        C = 'ipv4';
      }
      var a = g.CookieStore.getCookieJar();
      j = (0, o.default)(O, {
        hooks: {
          beforeRequest: N
        },
        method: f,
        headers: E,
        body: r,
        cookieJar: a,
        retry: 0,
        https: T,
        http2: _,
        dnsLookupIpVersion: C,
        allowGetBody: true,
        methodRewriting: true,
        followRedirect: y,
        timeout: {
          request: D
        },
        ignoreInvalidCookies: true,
        agent: {
          http: S.httpProxyAgent,
          https: S.httpsProxyAgent
        }
      });
      let A;
      let R = 0;
      j.on('response', (e) => {
        e.on('data', (e) => {
          R += e.length;
        });
      });
      try {
        A = await j;
        h.RequestHelper.recordRequestInfo(i, O, e, k, t);
      } catch (n) {
        h.RequestHelper.recordRequestInfo(i, O, e, k, t);
        if (j.isCanceled) {
          i.responseResult.errorMessage = this.getNetworkErrorMessage('CANCEL', O);
          return i;
        }
        if (n && !n.response) {
          i.responseResult.errorMessage = this.getNetworkErrorMessage(n.code, O);
          i.responseResult.errorMessage = i.responseResult.errorMessage || n.message;
          return i;
        }
        A = n.response;
      }
      let F = A?.request?.redirects ?? [];
      h.RequestHelper.logRedirects(O, F, t);
      let I = h.RequestHelper.parseSetCookieHeaders(A.headers);
      let P = h.RequestHelper.responseHeadersToArray(A.headers);
      var s = A.body;
      s &&= s.trim();
      let M = A.headers[h.HttpConstants.ContentTypeHeader.toLowerCase()]?.toString() || '';
      var c = h.RequestHelper.getResponseType(M, s, A.rawBody);
      let L = h.RequestHelper.isResponseTooLarge(R);
      if (c === v.ResType.Image) {
        i.responseResult.filePath = await h.RequestHelper.saveResponseToTempFile(A.rawBody, M);
        i.responseResult.responseText = h.RequestHelper.toBase64(A.rawBody);
      } else if (c === v.ResType.File) {
        i.responseResult.filePath = await h.RequestHelper.saveResponseToTempFile(A.rawBody, M);
        i.responseResult.responseText = h.HttpConstants.BinaryResponseMessage;
      } else if (L) {
        i.responseResult.filePath = await h.RequestHelper.saveResponseToTempFile(A.rawBody, M);
        i.responseResult.responseText = s;
      } else {
        var l = u.FormatUtil.formatResponseText(s, c);
        i.responseResult.responseText = l;
      }
      i.responseResult.headers = P;
      i.responseResult.cookies = I;
      i.responseResult.type = c;
      i.responseResult.contentType = M;
      i.responseResult.status = A.statusCode;
      i.responseResult.statusText = A.statusMessage;
      i.responseResult.responseTimeText = u.FormatUtil.formatResponseTime(A.timings.phases.total);
      i.responseResult.responseTime = A.timings.phases.total;
      i.responseResult.responseSize = R;
      i.responseResult.contentLength = u.FormatUtil.formatBytes(R);
      return i;
    } catch (e) {
      i.responseResult.errorMessage = 'Error when sending request: ' + e?.message;
    }
    return i;
  }
  async sendRequestWithNtlm(e, t) {
    let n = e.url;
    var i = {
      responseResult: new v.ResponseModel()
    };
    if (!n) {
      i.responseResult.errorMessage = 'Url cannot be empty';
      return i;
    }
    try {
      if (!n.includes('https://') && !n.includes('http://')) {
        n = 'http://' + n;
      }
      let d = e.method.toUpperCase();
      let f = e.body;
      var r = await h.RequestHelper.getRequestBody(f);
      let m = h.RequestHelper.buildRequestHeaders(e);
      let b = h.RequestHelper.encodeUrl(n);
      h.RequestHelper.recordRequestInfo(i, b, e, m, t);
      i.responseResult.url = b;
      var a = await this.sendHttpNtlmRequest(b, d, r, e.auth, m);
      var s = a.response;
      i.responseResult.errorMessage = a.errorMessage;
      if (!s) {
        return i;
      }
      var o = a.contentLength;
      let y = h.RequestHelper.parseSetCookieHeaders(s.headers);
      let g = h.RequestHelper.responseHeadersToArray(s.headers);
      var c = s.text;
      c &&= c.trim();
      let w = h.RequestHelper.isResponseTooLarge(o);
      let k = s.headers[h.HttpConstants.ContentTypeHeader.toLowerCase()]?.toString() || '';
      var l = h.RequestHelper.getResponseType(k, c, s.body);
      if (l === v.ResType.Image) {
        i.responseResult.filePath = await h.RequestHelper.saveResponseToTempFile(s.body, k);
        i.responseResult.responseText = h.RequestHelper.toBase64(s.body);
      } else if (l === v.ResType.File) {
        i.responseResult.filePath = await h.RequestHelper.saveResponseToTempFile(s.body, k);
        i.responseResult.responseText = h.HttpConstants.BinaryResponseMessage;
      } else if (w) {
        i.responseResult.filePath = await h.RequestHelper.saveResponseToTempFile(s.body, k);
        i.responseResult.responseText = c;
      } else {
        var p = u.FormatUtil.formatResponseText(c, l);
        i.responseResult.responseText = p;
      }
      i.responseResult.status = s.statusCode;
      i.responseResult.headers = g;
      i.responseResult.cookies = y;
      i.responseResult.type = l;
      i.responseResult.contentType = k;
      i.responseResult.statusText = '';
      i.responseResult.responseTimeText = u.FormatUtil.formatResponseTime(a.responseTime);
      i.responseResult.responseTime = a.responseTime;
      i.responseResult.responseSize = o;
      i.responseResult.contentLength = u.FormatUtil.formatBytes(o);
      return i;
    } catch (e) {
      i.responseResult.errorMessage = 'Error when sending request: ' + e?.message;
    }
    return i;
  }
  async sendHttpNtlmRequest(e, t, i, r, a) {
    var s = require('httpntlm');
    let o = new Date().getTime();
    let c = 0;
    var u;
    let l;
    try {
      l = await new Promise((n, o) => {
        s[t.toLowerCase()](
          {
            url: e,
            username: r?.ntlm?.username,
            password: r?.ntlm?.password ?? '',
            workstation: r?.ntlm?.workstation ?? '',
            domain: r?.ntlm?.domain ?? '',
            rejectUnauthorized: false,
            body: i,
            headers: a,
            binary: true
          },
          function (e, t) {
            if (e) {
              return o(e);
            }
            n(t);
          }
        );
      });
    } catch (e) {
      u = e.message;
    }
    let p = 0;
    if (l) {
      l.text = l.body.toString('utf8');
      p = new Date().getTime() - o;
      c = l.text.length;
    }
    return {
      response: l,
      contentLength: c,
      errorMessage: u,
      responseTime: p
    };
  }
  static async fetchUrlContent(e) {
    let t = m.AppSettings.followRedirects;
    let n = x.createProxyAgents(e);
    let i = x.buildHttpsOptions(e);
    let r = m.AppSettings.requestTimeout;
    let a = h.RequestHelper.isHttp2Enabled();
    let s = await (0, o.default)(e, {
      method: f.CommonUtil.defaultMethod,
      retry: 0,
      https: i,
      http2: a,
      timeout: {
        request: r
      },
      followRedirect: t,
      agent: {
        http: n.httpProxyAgent,
        https: n.httpsProxyAgent
      }
    });
    let c = s.headers[h.HttpConstants.ContentTypeHeader.toLowerCase()]?.toString() || '';
    return {
      response: s.body,
      contentType: c,
      status: s.statusCode
    };
  }
  async storeRequestCookiesInJar(e, t) {
    let n = f.CommonUtil.getValueIgnoreCase(t, h.HttpConstants.CookieHeader);
    if (n) {
      var i = n.split(';');
      for (const t of i) {
        let n = l.default.Cookie.parse(t);
        if (n) {
          await g.CookieStore.getCookieJar().setCookie(n, e);
        }
      }
    }
  }
  static buildHttpsOptions(e) {
    let t = {
      rejectUnauthorized: false
    };
    let n = m.AppSettings.certificates;
    try {
      if (n && n.length > 0) {
        let i = new c.URL(e);
        let r = n.find((e) => e.host && i.host.includes(e.host));
        if (r) {
          t.certificate = h.RequestHelper.readCertificateFile(r.certPath);
          t.key = h.RequestHelper.readCertificateFile(r.keyPath);
          t.pfx = h.RequestHelper.readCertificateFile(r.pfxPath);
          t.passphrase = r.passphrase;
        }
      }
    } catch (e) {
      b.Logger.logError('Error in parse SSL Certificate', e.message);
    }
    return t;
  }
  static createProxyAgents(e) {
    let t;
    let n;
    if (!m.AppSettings.proxySetting || m.AppSettings.isVscodeExtension) {
      return {
        httpProxyAgent: t,
        httpsProxyAgent: n
      };
    }
    try {
      new c.URL(m.AppSettings.proxySetting);
      let i = new c.URL(e);
      if (!m.AppSettings.excludeProxyHostList.find((e) => i.host.includes(e))) {
        const e = new k.HttpProxyAgent({
          proxy: m.AppSettings.proxySetting
        });
        n = new k.HttpsProxyAgent({
          proxy: m.AppSettings.proxySetting,
          proxyRequestOptions: {
            rejectUnauthorized: false
          }
        });
        t = e;
      }
    } catch (e) {}
    return {
      httpProxyAgent: t,
      httpsProxyAgent: n
    };
  }
  getNetworkErrorMessage(e, t) {
    var n = undefined;
    switch (e) {
      case 'CANCEL':
        n = 'The request has been cancelled by the user';
        break;
      case 'ENOTFOUND':
        n = `Couldn't resolve the hostname to an IP address, Verify Url: \n${t}`;
        break;
      case 'ECONNRESET':
        n = 'Connection was forcibly closed by a peer.';
        break;
      case 'EADDRINUSE':
        n = 'Could not bind to any free port.';
        break;
      case 'ECONNREFUSED':
        n = 'Connection was refused by the server.';
        break;
      case 'ENETUNREACH':
        n = 'No Internet Connection, Please connect to internet & try again.';
    }
    return n;
  }
  getDnsLookupIpVersion() {
    let e;
    if (m.AppSettings.previewFeatures) {
      e = 'ipv4';
    }
    return e;
  }
}
exports.default = x;
