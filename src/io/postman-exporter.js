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
const o = __importStar(require('vscode'));
const c = __importStar(require('url'));
const u = require('../models/collection-model.js');
const l = require('../core/index.js');
const p = require('uuid');
const d = __importDefault(require('./import-export-service.js'));
const h = require('../panels/webview-common.js');
const f = {
  'Json files': ['json'],
  'All files': ['*']
};
var m = 'VSCode REST Client';
var v = 'https://schema.getpostman.com/json/collection/v2.1.0/collection.json';
var b = 'Convert Evironment';
var y = 'Select Environment';
var g = 'Select Collection';
var w = 'Select Collection or Environment';
var k = 'formencoded';
var j = 'urlencoded';
var x = 'formdata';
var E = 'graphql';
var S = 'binary';
var T = 'json';
var O = 'text';
var _ = 'xml';
var D = 'file';
var C = 'raw';
var N = 'secret';
var A = 'environment';
exports.default = class {
  static async exportToPostman() {
    let e = {
      isSuccess: false
    };
    try {
      let u = l.CollectionStore.getAll();
      let p = [];
      p.push({
        label: b
      });
      let m = u.map((e) => ({
        label: e.colName
      }));
      p.push({
        label: g,
        kind: o.QuickPickItemKind.Separator
      });
      p.push(...m);
      const v = await h.vscodeWindow.showQuickPick(p, {
        placeHolder: w
      });
      if (!v) {
        return e;
      }
      var t;
      var n = '';
      var i = '';
      var r = true;
      if (v.label == b) {
        r = false;
        var a = l.EnvironmentStore.getAll();
        let i = (a = a
          .filter((e) => !e.global)
          .sort((e, t) => Number(t.default) - Number(e.default))).map((e) => ({
          label: e.name
        }));
        const s = await h.vscodeWindow.showQuickPick(i, {
          placeHolder: y
        });
        if (!s) {
          return e;
        }
        let o = a.find((e) => e.name == s.label);
        t = d.default.toExportModelEnv(o);
        n = `rest-client-environment_${o.name}_postman.json`;
      } else {
        var s = u.find((e) => e.colName == v.label);
        if (!s) {
          e.errorMessage = 'Collection not found for ' + v;
          return e;
        }
        i = s.settings?.docs || '';
        t = d.default.toExportModelCol(s);
        n = `rest-client-collection_${s.colName}_postman.json`;
      }
      var c = await h.vscodeWindow.showSaveDialog({
        defaultUri: o.Uri.file(n),
        filters: f
      });
      if (!c?.fsPath) {
        return e;
      }
      if (r) {
        await this.savePostmanCollection(t, i, c.fsPath);
      } else {
        await this.savePostmanEnvironment(t, c.fsPath);
      }
    } catch (t) {
      e.errorMessage = t.message;
      return e;
    }
    return {
      isSuccess: true
    };
  }
  static async savePostmanEnvironment(e, t) {
    let n = {
      name: e.environmentName
    };
    n.id = (0, p.v4)();
    n._postman_variable_scope = A;
    n._postman_exported_at = new Date().toISOString();
    n._postman_exported_using = m;
    n.values = [];
    e.variables = e.variables || [];
    for (const t of e.variables) {
      let e = {
        key: t.name,
        value: t.value,
        enabled: true,
        type: t.secret ? N : undefined
      };
      n.values.push(e);
    }
    await l.FileUtil.writeJsonFile(t, n);
  }
  static async savePostmanCollection(e, t, n) {
    let i = {};
    i.info = {
      _postman_id: (0, p.v4)(),
      name: e.collectionName,
      schema: v,
      description: t
    };
    let r = new u.CollectionModel(e.collectionName);
    r.folders = e.folders;
    let a = e.requests;
    i.item = this.getNestedItems('', r, a);
    let s = this.convertAuth(e.settings?.auth);
    if (s) {
      i.auth = s;
    }
    await l.FileUtil.writeJsonFile(n, i);
  }
  static getNestedItems(e, t, n) {
    let i = e || '';
    t.folders = t.folders || [];
    var r = t.folders.filter((e) => e.containerId == i);
    var a = n.filter((e) => e.containerId == i);
    let s = [];
    r.forEach((e) => {
      let i = {
        name: e.name
      };
      let r = this.getNestedItems(e._id, t, n);
      i.item = r;
      s.push(i);
    });
    a.forEach((e) => {
      let t = {
        name: e.name
      };
      t.request = this.toPostmanRequest(e);
      s.push(t);
    });
    return s;
  }
  static toPostmanRequest(e) {
    let t = {
      method: e.method
    };
    if (e.url) {
      t.url = {
        raw: e.url
      };
      if (e.params && e.params.length > 0) {
        t.url.query = [];
        t.url.variable = [];
        for (const n of e.params) {
          if (n.isPath === true) {
            t.url.raw = t.url.raw?.replace(`{${n.name}}`, `:${n.name}`);
            t.url.variable.push({
              key: n.name,
              value: n.value
            });
          } else {
            t.url.query.push({
              key: n.name,
              value: n.value,
              disabled: n.isDisabled
            });
          }
        }
      }
      if (t.url.raw) {
        try {
          t.url.path = undefined;
          let e = t.url.raw;
          if (e.endsWith('/')) {
            t.url.path = [''];
          }
          let n;
          let i = false;
          if (
            e !== '/' &&
            !e.toLowerCase().startsWith('https://') &&
            !e.toLowerCase().startsWith('http://')
          ) {
            e = 'http://' + e;
            i = true;
          }
          if (e !== '/') {
            n = new c.URL(e);
          }
          if (n) {
            if (!i) {
              t.url.protocol = n.protocol.replace(':', '');
            }
            t.url.host = n.hostname.split('.');
            let r = n.pathname;
            if (r && r !== '/') {
              if (!e.includes(r)) {
                r = decodeURIComponent(r);
              }
              t.url.path = r.split('/').filter((e) => e);
            }
            if (n.username) {
              t.url.auth = {
                user: n.username,
                password: n.password
              };
            }
            if (n.port) {
              t.url.port = n.port;
            }
          }
        } catch (e) {
          let n = t.url.raw;
          let i = n.split('://');
          let r = i.slice(-1)[0].split('/');
          if (n.includes('://')) {
            t.url.protocol = i[0];
          }
          let a = r[0];
          if (a.includes(':')) {
            t.url.host = a.split(':')[0].split('.');
            t.url.port = a.split(':')[1];
          } else {
            t.url.host = a.split('.');
          }
          if (r.length > 1) {
            t.url.path = r.slice(1);
          }
        }
      }
    }
    if (e.headers && e.headers.length > 0) {
      t.header = [];
      for (const n of e.headers) {
        t.header.push({
          key: n.name,
          value: n.value,
          disabled: n.isDisabled
        });
      }
    }
    if (e.body) {
      let n = {};
      switch (e.body.type) {
        case k:
          n.mode = j;
          n.urlencoded = [];
          if (e.body.form) {
            for (const t of e.body.form) {
              n.urlencoded.push({
                key: t.name,
                value: t.value,
                disabled: t.isDisabled
              });
            }
          }
          break;
        case x:
          n.mode = x;
          n.formdata = [];
          if (e.body.form) {
            for (const t of e.body.form) {
              n.formdata.push({
                key: t.name,
                value: t.value,
                disabled: t.isDisabled,
                type: 'default'
              });
            }
          }
          if (e.body.files) {
            for (const t of e.body.files) {
              n.formdata.push({
                key: t.name,
                src: t.value,
                disabled: t.isDisabled,
                type: 'file'
              });
            }
          }
          break;
        case E:
          n.mode = E;
          n.graphql = e.body.graphql;
          break;
        case T:
          n.mode = C;
          n.options = {
            raw: {
              language: T
            }
          };
          n.raw = e.body.raw;
          break;
        case _:
          n.mode = C;
          n.options = {
            raw: {
              language: _
            }
          };
          n.raw = e.body.raw;
          break;
        case O:
          n.mode = C;
          n.options = {
            raw: {
              language: O
            }
          };
          n.raw = e.body.raw;
          break;
        case S:
          n.mode = D;
          n.file = {
            src: e.body.binary
          };
      }
      t.body = n;
    }
    t.auth = this.convertAuth(e.auth);
    return t;
  }
  static convertAuth(e) {
    if (!e) {
      return;
    }
    let t = {};
    switch (e.type) {
      case 'none':
        t.type = 'noauth';
        break;
      case 'basic': {
        if (!e.basic) {
          break;
        }
        let n = e.basic;
        let i = n.username;
        let r = n.password;
        if (i) {
          t.type = 'basic';
          t.basic = [];
          t.basic.push({
            key: 'username',
            value: i,
            type: 'string'
          });
          t.basic.push({
            key: 'password',
            value: r,
            type: 'string'
          });
        }
        break;
      }
      case 'bearer':
        if (!e.bearer) {
          break;
        }
        t.type = 'bearer';
        t.bearer = [
          {
            key: 'token',
            value: e.bearer,
            type: 'string'
          }
        ];
        break;
      case 'ntlm':
        if (!e.ntlm) {
          break;
        }
        t.type = 'ntlm';
        t.ntlm = [];
        t.ntlm.push({
          key: 'workstation',
          value: e.ntlm.workstation,
          type: 'string'
        });
        t.ntlm.push({
          key: 'domain',
          value: e.ntlm.domain,
          type: 'string'
        });
        t.ntlm.push({
          key: 'username',
          value: e.ntlm.username,
          type: 'string'
        });
        t.ntlm.push({
          key: 'password',
          value: e.ntlm.password,
          type: 'string'
        });
        break;
      case 'aws':
        if (!e.aws) {
          break;
        }
        t.type = 'awsv4';
        t.awsv4 = [];
        t.awsv4.push({
          key: 'accessKey',
          value: e.aws.accessKeyId,
          type: 'string'
        });
        t.awsv4.push({
          key: 'secretKey',
          value: e.aws.secretKey,
          type: 'string'
        });
        t.awsv4.push({
          key: 'region',
          value: e.aws.region,
          type: 'string'
        });
        t.awsv4.push({
          key: 'service',
          value: e.aws.service,
          type: 'string'
        });
        t.awsv4.push({
          key: 'sessionToken',
          value: e.aws.sessionToken,
          type: 'string'
        });
        break;
      case 'oauth2': {
        if (!e.oauth2) {
          break;
        }
        t.type = 'oauth2';
        t.oauth2 = [];
        let n = e.oauth2;
        t.oauth2.push({
          key: 'accessToken',
          value: n.accessToken,
          type: 'string'
        });
        let i = 'authorization_code';
        i = n.grantType === 'password' ? 'password_credentials' : n.grantType;
        t.oauth2.push({
          key: 'grant_type',
          value: i,
          type: 'string'
        });
        t.oauth2.push({
          key: 'clientId',
          value: n.clientId,
          type: 'string'
        });
        t.oauth2.push({
          key: 'clientSecret',
          value: n.clientSecret,
          type: 'string'
        });
        t.oauth2.push({
          key: 'accessTokenUrl',
          value: n.tokenUrl,
          type: 'string'
        });
        t.oauth2.push({
          key: 'authUrl',
          value: n.authUrl,
          type: 'string'
        });
        t.oauth2.push({
          key: 'username',
          value: n.username,
          type: 'string'
        });
        t.oauth2.push({
          key: 'password',
          value: n.password,
          type: 'string'
        });
        t.oauth2.push({
          key: 'state',
          value: n.state,
          type: 'string'
        });
        t.oauth2.push({
          key: 'scope',
          value: n.scope,
          type: 'string'
        });
        t.oauth2.push({
          key: 'headerPrefix',
          value: n.tokenPrefix,
          type: 'string'
        });
        t.oauth2.push({
          key: 'code_verifier',
          value: n.codeVerifier,
          type: 'string'
        });
        t.oauth2.push({
          key: 'challengeAlgorithm',
          value: n.challengeMethod,
          type: 'string'
        });
        if (n.audience) {
          let e = {
            value: {},
            key: 'audience',
            type: 'any'
          };
          e.value[(0, p.v4)()] = n.audience;
          t.oauth2.push(e);
        }
        if (n.resource) {
          let e = {
            value: {},
            key: 'resource',
            type: 'any'
          };
          e.value[(0, p.v4)()] = n.resource;
          t.oauth2.push(e);
        }
        let r = n.clientAuth === 'in-body' ? 'body' : 'header';
        t.oauth2.push({
          key: 'client_authentication',
          value: r,
          type: 'string'
        });
        break;
      }
      default:
        t = undefined;
    }
    return t;
  }
};
