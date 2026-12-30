Object.defineProperty(exports, '__esModule', {
  value: true
});
const i = require('./collection-import-models.js');
const r = require('./request-import-model.js');
const a = require('./import-models.js');
const s = require('./postman-event-listen-type.js');
exports.default = class {
  constructor() {
    this.folderSort = 0;
    this.requestSort = 0;
    this.errorCount = 0;
    this.dataProvider = 'Postman';
  }
  canImportEnvironment(e, t) {
    try {
      if (!t.toLowerCase().includes('.json')) {
        return false;
      }
      let n = JSON.parse(e);
      return !!n.name && n._postman_variable_scope === 'environment' && !!n._postman_exported_using;
    } catch (e) {
      return false;
    }
  }
  importEnvFile(e, t) {
    let n = JSON.parse(e);
    var i = new a.EnvironmentImportModel();
    i.name = n.name;
    i.dataProviderName = this.dataProvider;
    let r = [];
    for (const e of n.values) {
      let t = e.type === 'secret' || undefined;
      r.push({
        name: e.key,
        value: e.value,
        secret: t
      });
    }
    i.variables = r;
    return [i];
  }
  canImportCollection(e, t) {
    try {
      if (!t.toLowerCase().includes('.json')) {
        return false;
      }
      let n = JSON.parse(e);
      return !!n.info && !!n.info.schema && !!n.info.name;
    } catch (e) {
      return false;
    }
  }
  importCollection(e, t) {
    let n = JSON.parse(e);
    this.folderSort = 0;
    this.requestSort = 0;
    this.errorCount = 0;
    let r = new i.CollectionImportModel();
    r.dataProviderName = this.dataProvider;
    r.name = n.info.name;
    let a = [];
    let s = [];
    this.collectFoldersAndRequests(n, s, a);
    r.folders = a;
    r.requests = s;
    let o = this.convertAuth(n.auth);
    if (o) {
      r.settings = {
        auth: o
      };
    }
    let c = this.convertScriptEvents(n.event);
    if (c.preReq || c.postReq) {
      r.settings = r.settings ?? {};
      r.settings.preReq = c.preReq;
      r.settings.postReq = c.postReq;
    }
    r.errorCount = this.errorCount;
    return [r];
  }
  collectFoldersAndRequests(e, t, n, r = '') {
    let a = e.item;
    if (a && a.length > 0) {
      for (let e of a) {
        if (e.item) {
          let a = new i.FolderImportModel(e.name, r);
          this.folderSort += 1;
          a.sortNum = this.folderSort;
          let s = this.convertAuth(e.auth);
          if (s) {
            a.settings = {
              auth: s
            };
          }
          let o = this.convertScriptEvents(e.event);
          if (o.preReq || o.postReq) {
            a.settings = a.settings ?? {};
            a.settings.preReq = o.preReq;
            a.settings.postReq = o.postReq;
          }
          n.push(a);
          this.collectFoldersAndRequests(e, t, n, a._id);
        } else if (e.request) {
          try {
            var s = this.convertRequestToImportModel(e, r);
            this.requestSort += 1;
            s.sortNum = this.requestSort;
            t.push(s);
          } catch (e) {
            this.errorCount += 1;
          }
        }
      }
    }
  }
  convertRequestToImportModel(e, t) {
    let { name: n, event: i, request: a } = e;
    let s = new r.RequestImportModel();
    s.containerId = t;
    s.name = n;
    s.url = a.url?.raw || '';
    s.method = a.method;
    let o = this.convertScriptEvents(i);
    s.preReq = o.preReq;
    s.postReq = o.postReq;
    if (a.url && (a.url.query || a.url.variable)) {
      s.params = [];
      if (a.url.variable) {
        for (let e of a.url.variable) {
          s.url = s.url.replace(`:${e.key}`, `{${e.key}}`);
          s.params.push({
            name: e.key,
            value: e.value,
            isDisabled: false,
            isPath: true
          });
        }
      }
      if (a.url.query) {
        for (let e of a.url.query) {
          s.params.push({
            name: e.key,
            value: e.value,
            isDisabled: e.disabled
          });
        }
      }
    }
    if (a.header) {
      s.headers = [];
      for (let e of a.header) {
        s.headers.push({
          name: e.key,
          value: e.value,
          isDisabled: e.disabled
        });
      }
    }
    if (a.body) {
      s.body = {};
      if (a.body.mode === 'urlencoded') {
        s.body.form = [];
        s.body.type = 'formencoded';
        for (let e of a.body.urlencoded) {
          s.body.form.push({
            name: e.key,
            value: e.value,
            isDisabled: e.disabled
          });
        }
      } else if (a.body.mode === 'formdata') {
        s.body.form = [];
        s.body.files = [];
        s.body.type = 'formdata';
        for (let e of a.body.formdata) {
          if (e.type == 'file') {
            s.body.files.push({
              name: e.key,
              value: e.src,
              isDisabled: e.disabled
            });
          } else {
            s.body.form.push({
              name: e.key,
              value: e.value,
              isDisabled: e.disabled
            });
          }
        }
      } else if (a.body.mode === 'raw') {
        if (a.body.options) {
          s.body.type = a.body.options.raw.language;
        } else {
          s.body.type = this.getBodyTypeFromContentType(s.headers);
        }
        s.body.raw = a.body.raw;
      } else if (a.body.mode === 'graphql') {
        s.body.type = 'graphql';
        s.body.graphql = a.body.graphql;
      } else if (a.body.mode === 'file') {
        s.body.type = 'binary';
        s.body.binary = a.body.file?.src;
      } else {
        s.body = undefined;
      }
    }
    s.auth = this.convertAuth(a.auth);
    return s;
  }
  getBodyTypeFromContentType(e) {
    let t = 'json';
    var n = e.find((e) => e.name?.toLowerCase() == 'content-type');
    if (!n) {
      return t;
    }
    var i = n.value;
    if (i.includes('text/plain')) {
      t = 'text';
    } else if (i.includes('xml')) {
      t = 'xml';
    } else if (i.includes('json')) {
      t = 'json';
    }
    return t;
  }
  convertAuth(e) {
    if (!e) {
      return;
    }
    let t = {
      type: 'inherit'
    };
    let n = e.type;
    if (n === 'noauth') {
      t.type = 'none';
    } else if (n === 'basic' && e.basic) {
      let n = e.basic;
      let i = n.find((e) => e.key == 'username');
      let r = n.find((e) => e.key == 'password');
      if (i) {
        t.type = 'basic';
        t.basic = {
          username: i.value,
          password: r?.value
        };
      }
    } else if (n === 'bearer' && e.bearer) {
      t.type = 'bearer';
      t.bearer = e.bearer[0]?.value;
    } else if (n === 'oauth2' && e.oauth2) {
      var i = {};
      let n = e.oauth2;
      let s = n.find((e) => e.key == 'grant_type')?.value;
      if (s === 'implicit') {
        return;
      }
      if (s && s === 'password_credentials') {
        s = 'password';
      }
      i.grantType = s;
      i.state = n.find((e) => e.key == 'state')?.value;
      i.scope = n.find((e) => e.key == 'scope')?.value;
      i.clientId = n.find((e) => e.key == 'clientId')?.value ?? '';
      i.clientSecret = n.find((e) => e.key == 'clientSecret')?.value ?? '';
      i.tokenUrl = n.find((e) => e.key == 'accessTokenUrl')?.value ?? '';
      i.authUrl = n.find((e) => e.key == 'authUrl')?.value;
      i.username = n.find((e) => e.key == 'username')?.value;
      i.password = n.find((e) => e.key == 'password')?.value;
      i.codeVerifier = n.find((e) => e.key == 'code_verifier')?.value;
      i.challengeMethod = n.find((e) => e.key == 'challengeAlgorithm')?.value;
      i.tokenPrefix = n.find((e) => e.key == 'headerPrefix')?.value;
      var r = n.find((e) => e.key == 'audience');
      var a = n.find((e) => e.key == 'resource');
      if (r && r.value) {
        let e = Object.keys(r.value);
        i.audience = e.length > 0 ? r.value[e[0]] : undefined;
      }
      if (a && a.value) {
        let e = Object.keys(a.value);
        i.resource = e.length > 0 ? a.value[e[0]] : undefined;
      }
      let o = n.find((e) => e.key == 'client_authentication')?.value;
      i.clientAuth = o == 'body' ? 'in-body' : 'in-header';
      if (i) {
        t.type = 'oauth2';
        t.oauth2 = i;
      }
    } else if (n === 'ntlm' && e.ntlm) {
      let n = e.ntlm;
      let i = n.find((e) => e.key == 'username');
      let r = n.find((e) => e.key == 'password');
      let a = n.find((e) => e.key == 'workstation');
      let s = n.find((e) => e.key == 'domain');
      if (i) {
        t.type = 'ntlm';
        t.ntlm = {
          username: i.value,
          password: r?.value,
          workstation: a?.value,
          domain: s?.value
        };
      }
    } else if (n === 'awsv4' && e.awsv4) {
      let n = e.awsv4;
      let i = n.find((e) => e.key == 'accessKey');
      let r = n.find((e) => e.key == 'secretKey');
      let a = n.find((e) => e.key == 'region');
      let s = n.find((e) => e.key == 'service');
      let o = n.find((e) => e.key == 'sessionToken');
      if (i && r) {
        t.type = 'aws';
        t.aws = {
          accessKeyId: i.value,
          secretKey: r.value,
          region: a?.value,
          service: s?.value,
          sessionToken: o?.value
        };
      }
    } else {
      t = undefined;
    }
    return t;
  }
  convertScriptEvents(e) {
    let t;
    let n;
    if (e) {
      t = {};
      n = {};
      t.inlineScripts = [];
      n.inlineScripts = [];
      for (let i of e) {
        let e = i.script;
        if (e) {
          let r = e.exec;
          r = r.map((e) => e.replace(/pm.environment.set/g, 'tc.setVar'));
          r = r.map((e) => e.replace(/pm.environment.get/g, 'tc.getVar'));
          r = r.map((e) => e.replace(/pm.response.text()/g, 'tc.response.text'));
          r = r.map((e) => e.replace(/pm.response.json()/g, 'tc.response.json'));
          r = r.map((e) => e.replace(/pm.response.code/g, 'tc.response.status'));
          r = r.map((e) => e.replace(/pm.response.responseTime/g, 'tc.response.time'));
          r = r.map((e) => e.replace(/pm.response.responseSize/g, 'tc.response.size'));
          r = r.map((e) => e.replace(/pm.response.headers.get/g, 'tc.response.getHeader'));
          r = r.map((e) => e.replace(/pm.test/g, 'tc.test'));
          let a = {
            script: r
          };
          if (i.listen === s.PostmanEventListenType.PreRequest) {
            t.inlineScripts.push(a);
          }
          if (i.listen === s.PostmanEventListenType.Test) {
            n.inlineScripts.push(a);
          }
        }
      }
    }
    return {
      preReq: t,
      postReq: n
    };
  }
};
