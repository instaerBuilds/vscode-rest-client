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
exports.FilterHelper = exports.ScriptConstants = undefined;
var r = require('papaparse');
const a = require('../core/activity-store.js');
const s = require('../core/collection-store.js');
const o = require('../utils/data-file-util.js');
const c = require('../core/environment-store.js');
const u = require('../models/request-model.js');
const l = require('../models/response-model.js');
const p = require('../utils/common-util.js');
const d = require('../core/app-constants.js');
const h = require('../core/app-settings.js');
var f = require('json-bigint');
const m = __importDefault(require('path'));
exports.ScriptConstants = {
  ConsoleLogRegex: /console.log\(/g,
  ConsoleErrorRegex: /console.error\(/g,
  RequireRegex: /require\(/g,
  String: 'string',
  FuncListKey: 'funcList',
  VarStartTag: '{{',
  GetModuleCall: 'tc.getModule(',
  LogCall: 'tc.log(',
  SetEnvVarType: 'set-env-var',
  JsonQueryType: 'json-query',
  FilterNotDefinedError: 'Error {0} in Filters: filter is not defined',
  ERROR_PREFIX: 'Error in Custom Filter:',
  ErrorInScript: 'Error in Script:',
  RequirePathInvalidError: 'Error: require file path is not valid',
  RequirePathNotFoundError: 'Error: require file path not found -',
  UuidModule: 'uuid',
  CryptoJsModule: 'crypto-js',
  UrlModule: 'url',
  PapaparseModule: 'papaparse',
  AxiosClient: 'axios',
  ChaiModule: 'chai',
  ToughCookieModule: 'tough-cookie',
  HttpModule: 'http',
  HttpsModule: 'https',
  AssertModule: 'assert',
  BufferModule: 'buffer',
  StreamModule: 'stream',
  AjvModule: 'ajv',
  AjvFormatsModule: 'ajv-formats',
  FastXmlParserModule: 'fast-xml-parser',
  FsModule: 'fs',
  ErrorMarker1: '#1',
  ErrorMarker2: '#2',
  ErrorMarker3: '#3',
  ErrorDetailsSeparator: '=> Error:',
  Atob: 'atob',
  Btoa: 'btoa'
};
class v {
  static parseFilterArgs(e) {
    let t = [];
    let n = e.indexOf('(');
    if (n > -1) {
      let i = e.substring(n + 1, e.length - 1);
      i = i.replace(/\\\\\\"/g, '"').replace(/\\"/g, '"');
      let a = r.parse(i, {
        delimiter: ',',
        quoteChar: '"',
        escapeChar: '"',
        transform: (e) => {
          if (
            (e = e === ' ' ? e : e.trimStart())[0] == '"' &&
            e[e.length - 1] == '"' &&
            (e = e.slice(1))[e.length - 1] == '"'
          ) {
            e = e.slice(0, e.length - 1);
          }
          return e;
        }
      }).data;
      t = a ? a[0] : [];
    }
    return t;
  }
  static buildScriptRequest(e) {
    let t = p.CommonUtil.deepClone(e);
    var n = {
      id: t._id,
      url: t.url,
      method: t.method,
      headers: t.headers,
      body: t.body
    };
    n.getHeader = function (e) {
      return n.headers.find((t) => t.name.toLowerCase() == e.toLowerCase())?.value;
    };
    n.setHeader = function (e, t) {
      let i = n.headers.find((t) => t.name.toLowerCase() == e.toLowerCase());
      if (i) {
        i.value = t;
      } else {
        n.headers.push({
          name: e,
          value: t
        });
      }
    };
    return n;
  }
  static buildScriptResponse(e) {
    if (!e) {
      return;
    }
    let t = p.CommonUtil.deepClone(e);
    var n = {
      status: t.status,
      time: t.responseTime,
      size: t.responseSize,
      contentType: t.contentType,
      headers: t.headers,
      cookies: t.cookies,
      customTests: [],
      text: '',
      json: undefined
    };
    n.getHeader = function (e) {
      return n.headers.find((t) => t.name.toLowerCase() == e.toLowerCase())?.value;
    };
    if (t.type !== l.ResType.Image && t.type !== l.ResType.File && t.type !== l.ResType.LargeBody) {
      n.text = t.responseText;
    }
    if (t.type == l.ResType.Json && n.text) {
      n.json = f.parse(n.text);
    }
    return n;
  }
  static getScriptScopeVars(e, t) {
    let n = [];
    if (t && t !== u.HISTORY_COL_ID) {
      let i = s.CollectionStore.getById(t);
      let r = i?.requests?.find((t) => t._id === e);
      n.push({
        name: d.EnvVarConstants.CollectionNameVar,
        value: i.colName
      });
      if (r) {
        let e = r.containerId;
        let t = i.folders?.find((t) => t._id === e);
        n.push({
          name: d.EnvVarConstants.RequestNameVar,
          value: r.name
        });
        n.push({
          name: d.EnvVarConstants.FolderNameVar,
          value: t?.name ?? ''
        });
      }
    } else {
      let t = a.ActivityStore.getById(e);
      n.push({
        name: d.EnvVarConstants.RequestNameVar,
        value: t?.name ?? ''
      });
    }
    return n;
  }
  static getScriptInfo(e, t) {
    let n = {};
    let i = c.EnvironmentStore.getDefaultEnvironment();
    let r = v.getScriptScopeVars(e, t);
    let a = i?.name ?? '';
    n.environmentName = a;
    n.requestName = r.find((e) => e.name === d.EnvVarConstants.RequestNameVar)?.value;
    n.collectionName = r.find((e) => e.name === d.EnvVarConstants.CollectionNameVar)?.value;
    n.folderName = r.find((e) => e.name === d.EnvVarConstants.FolderNameVar)?.value;
    return n;
  }
  static resolveScriptPath(e) {
    let t = p.CommonUtil.toAbsolutePath(o.DataFileUtil.workspaceFolderPath, e);
    if (!h.AppSettings.isVscodeExtension) {
      t = m.default.resolve(e);
    }
    return t;
  }
}
exports.FilterHelper = v;
