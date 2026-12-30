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
const r = require('./import-models.js');
const a = __importDefault(require('js-yaml'));
const s = require('./collection-import-models.js');
const o = require('uuid');
const c = require('../core/index.js');
const u = require('../core/app-constants.js');
var l = 'formencoded';
var p = 'formdata';
var d = 'json';
var h = 'text';
var f = 'OpenAPI';
var m = 'Error importing OpenAPI request:';
var v = 'array';
var b = 'string';
var y = 'object';
var g = 'date-time';
var w = 'integer';
var k = 'number';
var j = 'boolean';
var x = 'example';
var E = 'bearer';
var S = 'basic';
var T = 'oauth2';
var O = 'path';
var _ = 'query';
var D = 'header';
var C = '{{baseUrl}}';
var N = '{{username}}';
var A = '{{password}}';
var R = 'clientCredentials';
var F = 'client_credentials';
var I = 'authorizationCode';
var P = 'authorization_code';
var M = 'password';
var L = '{{clientSecret}}';
var q = '{{clientId}}';
var z = '{{token}}';
var B = 'http';
var V = 'cookie';
var U = '.yaml';
var H = '.yml';
var $ = '.json';
exports.default = class {
  constructor() {
    this.methodList = ['get', 'post', 'put', 'delete', 'patch', 'options', 'head'];
    this.dataProvider = f;
    this.folderSort = 0;
    this.requestSort = 0;
    this.errorCount = 0;
  }
  canImportEnvironment(e, t) {
    return false;
  }
  importEnvFile(e, t) {
    return [];
  }
  canImportCollection(e, t) {
    if (
      !t.toLowerCase().includes($) &&
      !t.toLowerCase().includes(U) &&
      !t.toLowerCase().includes(H)
    ) {
      return false;
    }
    let n;
    n = t.toLowerCase().includes($) ? JSON.parse(e) : a.default.load(e);
    return !!n.openapi && !!n.info && !!n.openapi.startsWith('3.');
  }
  importCollection(e, t) {
    let n;
    n = t.toLowerCase().includes($) ? JSON.parse(e) : a.default.load(e);
    let i = new r.CollectionImportModel();
    i.name = n.info.title;
    i.dataProviderName = this.dataProvider;
    let s = this.convertTagsToFolders(n.tags);
    let o = this.convertPathsToRequests(n, s);
    i.folders = s;
    i.requests = o;
    i.errorCount = this.errorCount;
    i.settings = {
      options: {
        baseUrl: C
      }
    };
    return [i];
  }
  convertTagsToFolders(e) {
    let t = [];
    if (e) {
      e.forEach((e, n) => {
        this.ensureDirectory(e.name, t);
      });
      return t;
    } else {
      return t;
    }
  }
  ensureDirectory(e, t) {
    let n = new s.FolderImportModel(e, '');
    this.folderSort += 1;
    n.sortNum = this.folderSort;
    t.push(n);
    return n;
  }
  convertPathsToRequests(e, t) {
    let n = [];
    var i = e.paths;
    for (const s in i) {
      let u = i[s];
      if (u) {
        for (const i in u) {
          if (!this.methodList.includes(i)) {
            continue;
          }
          let l = u[i];
          let p = l.tags && l.tags.length > 0 ? l.tags : [''];
          let d = l.summary ?? l.operationId ?? s;
          for (const h of p) {
            try {
              var a = new r.RequestImportModel();
              a.name = d;
              a.method = i;
              a.url = s;
              a._id = (0, o.v4)();
              let c = this.getParametersByLocation(l, O, e, u);
              let p = this.getParametersByLocation(l, _, e, u);
              let f = this.getApiKeySecurityParams(l, e);
              if (p.length > 0) {
                let e = p.map((e) => `${e.name}=${e.value}`).join('&');
                a.url = `${a.url}?${e}`;
              }
              a.params = [...c, ...p, ...f.paramsList];
              a.headers = this.getParametersByLocation(l, D, e, u);
              a.headers = [...a.headers, ...f.headerList];
              a.body = this.convertRequestBody(l, e);
              a.auth = this.convertSecurityToAuth(l, e);
              let m = t.find((e) => e.name === h);
              if (m == null && h) {
                m = this.ensureDirectory(h, t);
              }
              a.containerId = m ? m._id : '';
              this.requestSort += 1;
              a.sortNum = this.requestSort;
              n.push(a);
            } catch (e) {
              this.errorCount += 1;
              c.Logger.logLine(`${m} (${d}) `);
            }
          }
        }
      }
    }
    return n;
  }
  convertRequestBody(e, t) {
    var n = e.requestBody;
    if (!n) {
      return;
    }
    var i = n.content;
    let r = u.ContentTypeHeader.ApplicationJson;
    var a = {};
    if (!i) {
      let e = this.getRefName(n.$ref);
      let r = this.resolveRequestBodyRef(e, t);
      if (r && r.content) {
        i = r.content;
      }
    }
    if (!i) {
      return;
    }
    let s = Object.keys(i)[0];
    r = s.toLowerCase().includes(d) ? u.ContentTypeHeader.ApplicationJson : s;
    switch (r) {
      case u.ContentTypeHeader.FormUrlEncoded: {
        let e = i[r]?.schema;
        let n = this.buildExampleFromSchema(e, t);
        let s = this.convertToFormFields(n);
        if (s) {
          a.type = l;
          a.form = s;
        }
        break;
      }
      case u.ContentTypeHeader.MultipartFormData: {
        let e = i[r].schema;
        let n = this.buildExampleFromSchema(e, t);
        let s = this.convertToFormFields(n);
        if (s) {
          a.type = p;
          a.form = s;
        }
        break;
      }
      case u.ContentTypeHeader.ApplicationJson: {
        let e = i[r].schema;
        let n = this.buildExampleFromSchema(e, t);
        if (n) {
          a.type = d;
          a.raw = JSON.stringify(n, null, 2);
        }
        break;
      }
      case u.ContentTypeHeader.TextPlain: {
        let e = i[r].schema;
        let n = this.getSchemaExampleValue(e, t);
        if (n) {
          a.type = h;
          a.raw = `${n}`;
        }
        break;
      }
      case u.ContentTypeHeader.ApplicationXml:
      case u.ContentTypeHeader.ApplicationGraphQL:
      case u.ContentTypeHeader.ApplicationOctetStream:
      default:
        a = undefined;
    }
    return a;
  }
  buildExampleFromSchema(e, t) {
    if (!e) {
      return;
    }
    if (e.$ref) {
      let n = e.$ref.split('/');
      let i = n[n.length - 1];
      let r = this.resolveSchemaRef(i, t);
      return this.buildExampleFromSchema(r, t);
    }
    if (e.type === v) {
      return this.getSchemaExampleValue(e, t);
    }
    let n = {};
    let i = e.properties;
    if (i) {
      for (const e in i) {
        let r = i[e];
        if (r.$ref) {
          n[e] = this.buildExampleFromSchema(r, t);
        } else {
          n[e] = this.getSchemaExampleValue(r, t);
        }
      }
    }
    return n;
  }
  getRefName(e) {
    let t = e.split('/');
    return t[t.length - 1];
  }
  resolveRequestBodyRef(e, t) {
    let n = t.components?.requestBodies?.[e];
    return n;
  }
  resolveSchemaRef(e, t) {
    let n = this.getRefName(e);
    let i = t.components?.schemas?.[n];
    return i;
  }
  resolveParameterRef(e, t) {
    let n = this.getRefName(e);
    let i = t.components?.parameters?.[n];
    return i;
  }
  getSchemaExampleValue(e, t) {
    if (!e) {
      return;
    }
    let n = e.default;
    if (n) {
      return n;
    }
    let i = e.example;
    if (i) {
      return i;
    }
    let r = e.type;
    if (e.enum) {
      return e.enum[0];
    }
    if (r === b && e.format === g) {
      return new Date().toISOString();
    }
    if (r === b) {
      return x;
    }
    if (r === j) {
      return true;
    }
    if (r === k || r === w) {
      return Math.floor(Math.random() * 100);
    }
    if (r === v) {
      let n = e.items;
      if (n.$ref) {
        return [this.buildExampleFromSchema(n, t)];
      } else if (n.type) {
        return [this.getSchemaExampleValue(n, t)];
      } else {
        return [];
      }
    }
    if (r === y) {
      return this.buildExampleFromSchema(e, t);
    } else {
      return undefined;
    }
  }
  getParametersByLocation(e, t, n, i) {
    if (!e.parameters && !i.parameters) {
      return [];
    }
    let r = e.parameters || [];
    r.push(...(i.parameters || []));
    let a = [];
    for (const e of r) {
      let i = {};
      let r = e;
      if (e.$ref) {
        let t = e;
        let i = this.resolveParameterRef(t.$ref, n);
        if (i) {
          r = i;
        }
      }
      if (r.in !== t) {
        continue;
      }
      i.name = r.name;
      i.isPath = r.in === O;
      i.value = r.example;
      let s = r.schema;
      if (r.schema.$ref) {
        s = this.resolveSchemaRef(r.schema.$ref, n);
      }
      i.value ||= this.getSchemaExampleValue(s, n);
      i.value = i.value ? i.value.toString() : '';
      a.push(i);
    }
    return a;
  }
  getApiKeySecurityParams(e, t) {
    let n = [];
    let i = [];
    if ((!e.security && !t.security) || !t.components || !t.components.securitySchemes) {
      return {
        paramsList: n,
        headerList: i
      };
    }
    let r = t.components.securitySchemes;
    let a = e.security ?? [];
    if (t.security) {
      a = a.concat(t.security);
    }
    let s = a
      .map((e) => Object.keys(e))
      .flat()
      .map((e) => r[e]);
    let o = [];
    for (const e of s) {
      if (e.type === 'apiKey') {
        if (e.in === D) {
          i.push({
            name: e.name,
            value: `{{${e.name.toLowerCase()}}}`
          });
        }
        if (e.in === V) {
          o.push(`${e.name}={{${e.name.toLowerCase()}}}`);
        }
        if (e.in === _) {
          n.push({
            name: e.name,
            value: `{{${e.name.toLowerCase()}}}`
          });
        }
      }
    }
    if (o.length > 0) {
      i.push({
        name: 'Cookie',
        value: o.join('; ')
      });
    }
    return {
      paramsList: n,
      headerList: i
    };
  }
  convertSecurityToAuth(e, t) {
    let n = {};
    if ((!e.security && !t.security) || !t.components || !t.components.securitySchemes) {
      return;
    }
    let i = t.components.securitySchemes;
    let r = e.security ?? [];
    if (t.security) {
      r = r.concat(t.security);
    }
    let a = r
      .map((e) => Object.keys(e))
      .flat()
      .map((e) => i[e]);
    for (const e of a) {
      if (e.type === B && e.scheme === E) {
        n.type = E;
        n.bearer = z;
        return n;
      }
      if (e.type === B && e.scheme === S) {
        n.type = S;
        n.basic = {
          username: N,
          password: A
        };
        return n;
      }
      if (e.type === T && e.flows) {
        try {
          n.type = T;
          let t = {
            clientId: q,
            clientSecret: L
          };
          let i = Object.keys(e.flows)[0];
          if (i === M) {
            let r = e.flows[i];
            t.grantType = M;
            t.username = N;
            t.password = A;
            t.scope = Object.keys(r?.scopes || {}).join(' ');
            t.tokenUrl = r?.tokenUrl || '';
            n.oauth2 = t;
            return n;
          }
          if (i === R) {
            let r = e.flows[i];
            t.grantType = F;
            t.scope = Object.keys(r?.scopes || {}).join(' ');
            t.tokenUrl = r?.tokenUrl || '';
            n.oauth2 = t;
            return n;
          }
          if (i === I) {
            let r = e.flows[i];
            t.grantType = P;
            t.username = N;
            t.password = A;
            t.scope = Object.keys(r?.scopes || {}).join(' ');
            t.tokenUrl = r?.tokenUrl || '';
            t.authUrl = r?.authorizationUrl || '';
            n.oauth2 = t;
            return n;
          }
          return;
        } catch (e) {}
        return n;
      }
    }
    return n;
  }
  convertToFormFields(e) {
    if (!e) {
      return;
    }
    let t = [];
    for (const n in e) {
      let i = e[n] ?? '';
      if (Array.isArray(i)) {
        i = i.length > 0 ? i[0] : '';
      }
      i = typeof i === y ? JSON.stringify(i) : `${i}`;
      t.push({
        name: n,
        value: i
      });
    }
    return t;
  }
};
