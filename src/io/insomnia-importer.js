Object.defineProperty(exports, '__esModule', {
  value: true
});
const i = require('./import-models.js');
const r = require('./collection-import-models.js');
const a = require('./request-import-model.js');
const s = require('../core/app-constants.js');
var o = 'environment';
var c = 'formencoded';
var u = 'formdata';
var l = 'json';
var p = 'text';
var d = 'xml';
var h = 'graphql';
var f = 'binary';
var m = 'object';
var v = 'bearer';
var b = 'basic';
var y = 'oauth2';
var g = 'ntlm';
var w = 'aws';
var k = 'content-type';
var j = 'authorization_code';
var x = 'client_credentials';
var E = 'password';
var S = 'in-header';
var T = 'in-body';
var O = 'none';
var _ = 'inherit';
var D = 'request';
var C = 'request_group';
var N = 'workspace';
var A = 'iam';
var R = 'file';
var F = 'Insomnia';
exports.default = class {
  constructor() {
    this.dataProvider = F;
    this.folderSort = 0;
    this.requestSort = 0;
    this.errorCount = 0;
  }
  canImportEnvironment(e, t) {
    try {
      if (!t.toLowerCase().includes('.json')) {
        return false;
      }
      e = e.replace(/__export_/g, 'inso_');
      let n = JSON.parse(e);
      return (
        !!n.resources &&
        !!n.inso_source &&
        n.inso_format === 4 &&
        !!n.inso_source.includes(this.dataProvider.toLowerCase())
      );
    } catch (e) {
      return false;
    }
  }
  importEnvFile(e) {
    let t = JSON.parse(e);
    let n = [];
    t.resources
      .filter((e) => e._type === o)
      .sort((e, t) => e.metaSortKey - t.metaSortKey)
      .forEach((e) => {
        let t = new i.EnvironmentImportModel();
        t.name = e.name;
        t.dataProviderName = this.dataProvider;
        let r = [];
        Object.keys(e.data).forEach(function (t, n) {
          let i = e.data[t];
          if (typeof i === m) {
            i = JSON.stringify(i);
          }
          r.push({
            name: t,
            value: i
          });
        });
        t.variables = r;
        n.push(t);
      });
    return n;
  }
  canImportCollection(e, t) {
    try {
      if (!t.toLowerCase().includes('.json')) {
        return false;
      }
      e = e.replace(/__export_/g, 'inso_');
      let n = JSON.parse(e);
      return (
        !!n.resources &&
        !!n.inso_source &&
        n.inso_format === 4 &&
        !!n.inso_source.includes(this.dataProvider.toLowerCase())
      );
    } catch (e) {
      return false;
    }
  }
  importCollection(e, t) {
    let n = JSON.parse(e);
    let r = [];
    let a = n.resources.filter((e) => e._type === D) || [];
    let s = n.resources.filter((e) => e._type === C) || [];
    n.resources
      .filter((e) => e._type === N)
      .forEach((e) => {
        let t = new i.CollectionImportModel();
        t.name = e.name;
        t.dataProviderName = this.dataProvider;
        let n = [];
        let o = [];
        this.collectFoldersAndRequests(e._id, s, a, o, n);
        t.folders = n;
        t.requests = o;
        t.errorCount = this.errorCount;
        r.push(t);
      });
    return r;
  }
  collectFoldersAndRequests(e, t, n, i, a, s = '') {
    var o = t.filter((t) => t.parentId == e).sort((e, t) => e.metaSortKey - t.metaSortKey);
    var c = n.filter((t) => t.parentId == e).sort((e, t) => e.metaSortKey - t.metaSortKey);
    for (const e of o) {
      let o = new r.FolderImportModel(e.name, s);
      this.folderSort += 1;
      o.sortNum = this.folderSort;
      a.push(o);
      this.collectFoldersAndRequests(e._id, t, n, i, a, o._id);
    }
    for (const e of c) {
      try {
        var u = this.convertRequestToImportModel(e, s);
        this.requestSort += 1;
        u.sortNum = this.requestSort;
        i.push(u);
      } catch (e) {
        this.errorCount += 1;
      }
    }
  }
  convertRequestToImportModel(e, t) {
    let n = new a.RequestImportModel();
    n.containerId = t;
    n.name = e.name;
    n.url = e.url || '';
    n.method = e.method;
    n.docs = e.description;
    let i = e.parameters;
    if (e.url && i) {
      n.params = [];
      for (let t of i) {
        if (e.url.includes(`:${t.name}`)) {
          n.url = n.url.replace(`:${t.name}`, `{${t.name}}`);
          n.params.push({
            name: t.name,
            value: t.value,
            isDisabled: false,
            isPath: true
          });
        }
      }
      for (let t of i) {
        if (!e.url.includes(`:${t.name}`)) {
          n.params.push({
            name: t.name,
            value: t.value,
            isDisabled: t.disabled
          });
        }
      }
    }
    if (e.headers) {
      let t = e.headers;
      n.headers = [];
      for (let e of t) {
        n.headers.push({
          name: e.name,
          value: e.value,
          isDisabled: e.disabled
        });
      }
    }
    if (e.body) {
      n.headers = n.headers.filter((e) => e.name.toLowerCase() !== k);
      n.body = {};
      switch (e.body.mimeType) {
        case s.ContentTypeHeader.FormUrlEncoded:
          if (e.body.params) {
            n.body.form = [];
            n.body.type = c;
            for (let t of e.body.params) {
              n.body.form.push({
                name: t.name,
                value: t.value,
                isDisabled: t.disabled
              });
            }
          }
          break;
        case s.ContentTypeHeader.MultipartFormData:
          if (e.body.params) {
            n.body.form = [];
            n.body.files = [];
            n.body.type = u;
            for (let t of e.body.params) {
              if (t.type === R) {
                n.body.files.push({
                  name: t.name,
                  value: t.fileName || '',
                  isDisabled: t.disabled
                });
              } else {
                n.body.form.push({
                  name: t.name,
                  value: t.value,
                  isDisabled: t.disabled
                });
              }
            }
          }
          break;
        case s.ContentTypeHeader.ApplicationJson:
        case s.ContentTypeHeader.ApplicationXml:
        case s.ContentTypeHeader.TextPlain:
          n.body.type = this.getBodyTypeFromContentType(e.body.mimeType);
          n.body.raw = e.body.text;
          break;
        case s.ContentTypeHeader.ApplicationGraphQL:
          n.body.type = h;
          var r = e.body.text;
          if (r) {
            var o = JSON.parse(r);
            o.variables &&= JSON.stringify(o.variables, null, 2);
            n.body.graphql = o;
          }
          break;
        case s.ContentTypeHeader.ApplicationOctetStream:
          n.body.type = f;
          n.body.binary = e.body.fileName;
          break;
        default:
          n.body = undefined;
      }
    }
    if (e.authentication && e.authentication.type) {
      let t = e.authentication;
      n.auth = {
        type: _
      };
      let i = t.type;
      if (i === O) {
        n.auth.type = O;
      } else if (i === b && t.username) {
        n.auth.type = b;
        n.auth.basic = {
          username: t.username,
          password: t.password
        };
      } else if (i === v && t.token) {
        n.auth.type = v;
        n.auth.bearer = t.token;
        n.auth.bearerPrefix = t.prefix;
      } else if (i === y) {
        var l = {
          grantType: t.grantType,
          clientId: t.clientId || '',
          clientSecret: t.clientSecret || '',
          tokenUrl: t.accessTokenUrl || '',
          authUrl: t.authorizationUrl,
          username: t.username,
          password: t.password,
          state: t.state,
          scope: t.scope,
          tokenPrefix: t.tokenPrefix,
          audience: t.audience,
          resource: t.resource,
          origin: t.origin
        };
        let e = t.credentialsInBody;
        l.clientAuth = e === true ? T : S;
        if (l.grantType !== j && l.grantType !== x && l.grantType !== E) {
          l = undefined;
        }
        if (l) {
          n.auth.type = y;
          n.auth.oauth2 = l;
        }
      } else if (i === g && t.username) {
        n.auth.type = g;
        n.auth.ntlm = {
          username: t.username,
          password: t.password
        };
      } else if (i === A) {
        let e = t.accessKeyId;
        let i = t.secretAccessKey;
        let r = t.region;
        let a = t.service;
        let s = t.sessionToken;
        if (e && i) {
          n.auth.type = w;
          n.auth.aws = {
            accessKeyId: e,
            secretKey: i,
            region: r,
            service: a,
            sessionToken: s
          };
        }
      } else {
        n.auth = undefined;
      }
    }
    return n;
  }
  getBodyTypeFromContentType(e) {
    let t = l;
    if (!e) {
      return t;
    }
    let n = e.toLowerCase();
    if (n.includes(s.ContentTypeHeader.TextPlain)) {
      t = p;
    } else if (n.includes(d)) {
      t = d;
    } else if (n.includes(l)) {
      t = l;
    }
    return t;
  }
};
