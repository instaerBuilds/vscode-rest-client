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
exports.RequestHelper = exports.HttpConstants = undefined;
var o = require('encodeurl');
const c = __importDefault(require('fs-extra'));
const u = __importStar(require('path'));
const l = __importDefault(require('form-data'));
const p = __importDefault(require('strip-json-comments'));
const d = require('../core/logger.js');
const h = require('../utils/common-util.js');
const f = require('../core/app-constants.js');
const m = require('../core/app-settings.js');
const v = require('../utils/file-util.js');
const b = require('../models/response-model.js');
const y = require('../utils/shared-constants.js');
const g = require('./random-variable-generator.js');
const w = require('./run-source.js');
const k = require('../utils/encoding.js');
exports.HttpConstants = {
  Http2: 'HTTP/2',
  ContentTypeHeader: 'Content-Type',
  AuthorizationHeader: 'Authorization',
  ConnectionHeader: 'Connection',
  CookieHeader: 'Cookie',
  ResponseTooLargeMessage: 'The response is more than ##MB, display not supported',
  BinaryResponseMessage: 'The response is binary file, display not supported',
  RequestBodyLabel: 'Request Body:',
  RequestHeadersLabel: 'Request Headers:',
  AxiosClient: 'axios',
  String: 'string',
  ClearedAllCookiesMessage: 'Cleared All Cookies Successfully',
  ClearedCookiesForDomainMessage: 'Cleared Cookies for Domain:',
  BodyTypeFormdata: 'formdata',
  BodyTypeFormencoded: 'formencoded',
  SetCookieHeader: 'set-cookie',
  GotLibraryName: 'got'
};
class j {
  static logRedirects(e, t, n) {
    if (n != w.RunSource.CliRequest && n != w.RunSource.CliRunCollection && t && t.length != 0) {
      d.Logger.logLine('');
      for (const n of t) {
        if (n != e) {
          d.Logger.logLine(`Redirected to Url: ${n}`);
        }
      }
    }
  }
  static recordRequestInfo(e, n, i, r, a) {
    let s = h.CommonUtil.deepClone(r || {});
    if (a == w.RunSource.Request || a == w.RunSource.RunCollection) {
      d.Logger.logLine(`Request Url: ${n}`);
    }
    let o = j.getBodyDisplayText(i.body);
    if (a === w.RunSource.Request || a == w.RunSource.RunCollection) {
      d.Logger.logLine(`Method: ${i.method}`);
      d.Logger.logLine(exports.HttpConstants.RequestHeadersLabel);
      d.Logger.logJson(s);
      if (o) {
        d.Logger.logLine(exports.HttpConstants.RequestBodyLabel);
        d.Logger.logLine(o);
      }
    }
    let c = h.CommonUtil.objectToNameValueArray(s);
    e.sentRequestInfo = {};
    e.sentRequestInfo.reqUrl = n;
    e.sentRequestInfo.headers = c;
    e.sentRequestInfo.body = o;
    e.sentRequestInfo.type = i.body?.type;
  }
  static getBodyDisplayText(e) {
    if (e) {
      var n;
      if (e.form && e.form.length > 0 && (e.type === exports.HttpConstants.BodyTypeFormencoded || e.type === exports.HttpConstants.BodyTypeFormdata)) {
        var i = {};
        if (e.form.length > 0) {
          e.form.forEach((e) => {
            i[e.name] = e.value;
          });
        }
        if (e.files && e.files.length > 0) {
          e.files.forEach((e) => {
            let t = h.CommonUtil.getProjectAbsolutePath(e.value);
            i[e.name] = t;
          });
        }
        n = JSON.stringify(i, null, 2);
      } else if (e.raw && e.type === 'json') {
        n = (0, p.default)(e.raw);
      } else if (e.raw) {
        n = e.raw;
      } else if (e.graphql) {
        let t = e.graphql.variables;
        let i = t ? JSON.parse(t) : undefined;
        let r = {
          query: e.graphql.query,
          variables: i
        };
        n = JSON.stringify(r, null, 2);
      } else if (e.binary) {
        n = h.CommonUtil.getProjectAbsolutePath(e.binary);
      }
      return n;
    }
  }
  static buildRequestHeaders(e) {
    var n = {};
    let i = false;
    let r = e.headers;
    if (r && r.length > 0) {
      r.forEach((e) => {
        let r = e.name;
        if (n[r]) {
          n[r] =
            r.toLowerCase() === exports.HttpConstants.CookieHeader.toLowerCase()
              ? `${n[r]};${e.value}`
              : `${n[r]},${e.value}`;
        } else {
          n[r] = e.value;
        }
        if (e.name.toLowerCase() === exports.HttpConstants.ContentTypeHeader.toLowerCase()) {
          i = true;
        }
      });
    }
    if (!i && m.AppSettings.ContentTypeHeader) {
      let i = j.getContentTypeFromBody(e.body);
      if (i) {
        n[exports.HttpConstants.ContentTypeHeader] = i;
      }
    }
    var a = j.getAuthHeaderValue(e.auth);
    if (a) {
      n[exports.HttpConstants.AuthorizationHeader] = a;
    }
    return n;
  }
  static isHttp2Enabled() {
    let e;
    if (m.AppSettings.httpVersionSetting == exports.HttpConstants.Http2) {
      e = true;
    }
    return e;
  }
  static readCertificateFile(e) {
    if (e) {
      if (c.default.existsSync(e)) {
        return c.default.readFileSync(e);
      } else {
        d.Logger.logLine(`Error: Certificate file does not exist at path: ${e}`);
        return;
      }
    }
  }
  static toBase64(e) {
    return e.toString('base64');
  }
  static async saveResponseToTempFile(e, t) {
    var n = h.CommonUtil.getExtensionForContentType(t);
    var i = g.RandomVariableGenerator.generateGuid();
    var r = u.join(h.CommonUtil.requestFilesDir, `file_${i}.${n}`);
    await v.FileUtil.writeTextFile(r, e);
    return r;
  }
  static applyAuthAndContentTypeHeaders(e) {
    var t = j.getAuthHeaderValue(e.auth);
    var n = j.getContentTypeFromBody(e.body);
    if (t) {
      e.headers.push({
        name: 'Authorization',
        value: t
      });
    }
    if (n) {
      if (!e.headers.find((e) => e.name.toLowerCase() === 'content-type')) {
        e.headers.push({
          name: 'Content-Type',
          value: n
        });
      }
    }
    let i = e.body;
    i?.files?.forEach((e) => {
      e.value = h.CommonUtil.getProjectAbsolutePath(e.value);
    });
    if (i?.binary) {
      i.binary = h.CommonUtil.getProjectAbsolutePath(i.binary);
    }
  }
  static getContentTypeFromBody(e) {
    if (e && e.type) {
      var t = undefined;
      switch (e.type) {
        case 'text':
          t = f.ContentTypeHeader.TextPlain;
          break;
        case 'json':
        case 'graphql':
          t = f.ContentTypeHeader.ApplicationJson;
          break;
        case 'xml':
          t = f.ContentTypeHeader.ApplicationXml;
          break;
        case 'formencoded':
          t = f.ContentTypeHeader.FormUrlEncoded;
          break;
        case 'binary':
          t = f.ContentTypeHeader.ApplicationOctetStream;
      }
      return t;
    }
  }
  static getAuthHeaderValue(e) {
    if (e && e.type !== 'none') {
      if (e.type === 'bearer' && e.bearer) {
        let t = e.bearerPrefix ? e.bearerPrefix : y.BEARER_PREFIX;
        if (t === y.NO_PREFIX || e.bearer.startsWith(y.BEARER_PREFIX)) {
          return e.bearer;
        } else {
          return `${t} ${e.bearer}`;
        }
      }
      if (e.type === 'basic' && e.basic) {
        let t = e.basic.username;
        let n = e.basic.password;
        if (t) {
          return 'Basic ' + Buffer.from(`${t}:${n}`).toString('base64');
        }
      }
      if (e.type === 'oauth2' && e.oauth2?.accessToken) {
        let t = e.oauth2;
        let n = e.oauth2.accessToken;
        let i = t.tokenPrefix ? t.tokenPrefix : y.BEARER_PREFIX;
        if (i === y.NO_PREFIX || n.includes('Bearer')) {
          return n;
        } else {
          return `${i} ${n}`;
        }
      }
    }
  }
  static async getRequestBody(e) {
    if (e) {
      var t;
      if (e.form && e.form.length > 0 && e.type === 'formencoded') {
        var n = [];
        e.form.forEach((e) => {
          let t = e.value ? e.value.replace(/\+/g, '%2B').replace(/\&/g, '%26') : '';
          n.push(`${e.name}=${t}`);
        });
        t = n.join('&');
      } else if (e.type === 'formdata') {
        var i = new l.default();
        if (e.form && e.form.length > 0) {
          e.form.forEach((e) => {
            i.append(e.name, e.value);
          });
        }
        if (e.files && e.files.length > 0) {
          e.files.forEach((e) => {
            let t = h.CommonUtil.getProjectAbsolutePath(e.value);
            i.append(e.name, c.default.createReadStream(t));
          });
        }
        t = i;
      } else if (e.raw && e.type === 'json') {
        t = (0, p.default)(e.raw);
      } else if (e.raw) {
        t = e.raw;
      } else if (e.graphql) {
        let n = e.graphql.variables;
        let i = n ? JSON.parse(n) : undefined;
        let r = {
          query: e.graphql.query,
          variables: i
        };
        t = JSON.stringify(r);
      } else if (e.binary) {
        let n = h.CommonUtil.getProjectAbsolutePath(e.binary);
        t = await c.default.readFile(n);
      }
      return t;
    }
  }
  static encodeUrl(e) {
    if (!e) {
      return e;
    }
    let t = o(e);
    t = t.replace(/\#/g, '%23');
    if (t.includes('%')) {
      try {
        decodeURIComponent(t);
      } catch (e) {
        t = t.replace(/\%(?!(2|3|5))/g, '%25');
      }
    }
    return t;
  }
  static isImageContentType(e) {
    let t = e || '';
    t = t.toLowerCase();
    return !!f.imageContentTypes.find((e) => t.includes(e));
  }
  static isResponseTooLarge(e) {
    if (e) {
      if ((0, y.bytesToMb)(e) > m.AppSettings.responseLimit) {
        return true;
      }
    }
    return false;
  }
  static getResponseType(e, t, n) {
    e = e?.toLowerCase();
    if (e == 'text/event-stream') {
      return b.ResType.SSE;
    } else if (t) {
      if ((e && e.includes('json')) || t.startsWith('[') || t.startsWith('{')) {
        return b.ResType.Json;
      } else if (e && e) {
        if (e.includes('javascript')) {
          return b.ResType.Javascript;
        } else if (this.isImageContentType(e)) {
          return b.ResType.Image;
        } else if (
          (e.includes('xml') && !e.includes('openxml')) ||
          (t.startsWith('<') &&
            !t.includes('<html') &&
            !t.includes('<script') &&
            !t.includes('<div') &&
            !t.includes('<span') &&
            !t.includes('<body'))
        ) {
          return b.ResType.Xml;
        } else if (e.includes('html')) {
          return b.ResType.Html;
        } else if (e.includes('text/')) {
          return b.ResType.Text;
        } else if (e.includes('/pdf') || e.includes('/x-pdf')) {
          return b.ResType.File;
        } else if (n) {
          if ((0, k.getEncoding)(n) === 'utf8') {
            return b.ResType.Text;
          } else {
            return b.ResType.File;
          }
        } else {
          return b.ResType.Text;
        }
      } else {
        return b.ResType.Text;
      }
    } else {
      return b.ResType.Text;
    }
  }
  static parseSetCookieHeaders(e) {
    var t = [];
    var n = e['set-cookie'];
    if (n) {
      n.forEach((e, n) => {
        var i = e.split(';')[0];
        var r = i.split('=')[0];
        var a = i.split('=')[1];
        if (r) {
          t.push({
            name: r.toLowerCase(),
            value: a
          });
        }
      });
    }
    return t;
  }
  static responseHeadersToArray(e) {
    var n = [];
    for (const r in e) {
      if (r == exports.HttpConstants.SetCookieHeader) {
        var i = e['set-cookie'];
        if (i) {
          i.forEach((e, i) => {
            n.push({
              name: exports.HttpConstants.SetCookieHeader,
              value: e || ''
            });
          });
        }
      } else {
        n.push({
          name: r.toLowerCase(),
          value: e[r]?.toString() || ''
        });
      }
    }
    return n;
  }
}
exports.RequestHelper = j;
