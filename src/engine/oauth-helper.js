Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.OAuthHelper = undefined;
const i = require('url');
const r = require('../core/app-constants.js');
const a = require('../models/auth-result.js');
const s = require('./run-source.js');
const o = require('../utils/shared-constants.js');
const c = require('./http-client.js');
const u = require('../core/logger.js');
const l = 'refresh_token';
const p = 'expires_in';
exports.OAuthHelper = class {
  static async requestClientCredentialsToken(e, t) {
    let n = new a.AuthResult();
    if (!e) {
      n.isError = true;
      n.errorMessage = 'Required fields are not provided';
      return n;
    }
    try {
      var s = {
        'Content-Type': r.ContentTypeHeader.FormUrlEncoded
      };
      const a = new i.URLSearchParams();
      a.append('grant_type', e.grantType);
      if (e.scope) {
        a.append('scope', e.scope);
      }
      if (e.audience) {
        a.append('audience', e.audience);
      }
      if (e.resource) {
        a.append('resource', e.resource);
      }
      if (e.clientAuth == 'in-body') {
        a.append('client_id', e.clientId);
        a.append('client_secret', e.clientSecret);
      } else {
        let t = 'Basic ' + Buffer.from(`${e.clientId}:${e.clientSecret}`).toString('base64');
        s.Authorization = t;
      }
      let l = `OAuth2 Client Credentials Request: ${e.tokenUrl}`;
      this.logOAuth2Request(l, 'POST', s, a.toString(), t);
      let p = await c.HttpClient.sendRawRequest(e.tokenUrl, 'POST', s, a.toString());
      this.logOAuth2Response(p, t);
      var u = JSON.parse(p);
      let d = e.tokenName || o.DEFAULT_TOKEN_NAME;
      n.accessToken = u[d] || '';
      this.buildTokenDetails(e, n, u);
      return n;
    } catch (e) {
      this.logError('ERROR - ' + e.message, t);
      n.isError = true;
      n.errorMessage = e.message;
      return n;
    }
  }
  static async requestPasswordGrantToken(e, t) {
    let n = new a.AuthResult();
    if (!e) {
      n.isError = true;
      n.errorMessage = 'Required fields are not provided';
      return n;
    }
    try {
      var s = {
        'Content-Type': r.ContentTypeHeader.FormUrlEncoded
      };
      const a = new i.URLSearchParams();
      a.append('grant_type', e.grantType);
      a.append('username', e.username ?? '');
      a.append('password', e.password ?? '');
      if (e.scope) {
        a.append('scope', e.scope);
      }
      if (e.audience) {
        a.append('audience', e.audience);
      }
      if (e.clientAuth == 'in-body') {
        a.append('client_id', e.clientId);
        a.append('client_secret', e.clientSecret);
      } else {
        let t = 'Basic ' + Buffer.from(`${e.clientId}:${e.clientSecret}`).toString('base64');
        s.Authorization = t;
      }
      let l = `OAuth2 Password Request: ${e.tokenUrl}`;
      this.logOAuth2Request(l, 'POST', s, a.toString(), t);
      let p = await c.HttpClient.sendRawRequest(e.tokenUrl, 'POST', s, a.toString());
      this.logOAuth2Response(p, t);
      var u = JSON.parse(p);
      let d = e.tokenName || o.DEFAULT_TOKEN_NAME;
      n.accessToken = u[d] || '';
      this.buildTokenDetails(e, n, u);
      return n;
    } catch (e) {
      this.logError('ERROR - ' + e.message, t);
      n.isError = true;
      n.errorMessage = e.message;
      return n;
    }
  }
  static async requestRefreshTokenGrant(e, t, n) {
    let s = new a.AuthResult();
    if (!e) {
      s.isError = true;
      s.errorMessage = 'Required fields are not provided';
      return s;
    }
    try {
      var u = {
        'Content-Type': r.ContentTypeHeader.FormUrlEncoded
      };
      if (e.origin) {
        u.Origin = e.origin;
      }
      const a = new i.URLSearchParams();
      a.append('grant_type', l);
      a.append(l, t);
      if (e.audience) {
        a.append('audience', e.audience);
      }
      if (e.scope) {
        a.append('scope', e.scope);
      }
      if (e.resource) {
        a.append('resource', e.resource);
      }
      a.append('client_id', e.clientId);
      a.append('client_secret', e.clientSecret);
      let d = `OAuth2 Refresh Token Request: ${e.tokenUrl}`;
      this.logOAuth2Request(d, 'POST', u, a.toString(), n);
      let h = await c.HttpClient.sendRawRequest(e.tokenUrl, 'POST', u, a.toString());
      this.logOAuth2Response(h, n);
      var p = JSON.parse(h);
      let f = e.tokenName || o.DEFAULT_TOKEN_NAME;
      s.accessToken = p[f] || '';
      this.buildTokenDetails(e, s, p);
      return s;
    } catch (e) {
      this.logError('ERROR Refresh Token - ' + e.message, n);
      s.isError = true;
      s.errorMessage = e.message;
      return s;
    }
  }
  static buildTokenDetails(e, t, n) {
    if (t.accessToken) {
      t.tokenDetails = {
        access_token: t.accessToken,
        refresh_token: n[l],
        expires_in: n[p],
        active_env: '',
        last_updated: new Date().getTime(),
        token_id: e.authId ?? ''
      };
    }
  }
  static logOAuth2Request(e, t = 'POST', n, i, r) {
    if (r != s.RunSource.CliRequest && r != s.RunSource.CliRunCollection) {
      u.Logger.logLine(`\n${e}`);
      u.Logger.logLine(`Request Method: ${t}`);
      if (n) {
        u.Logger.logLine('Request Headers:');
        u.Logger.logJson(n);
      }
      if (i) {
        u.Logger.logLine('Request Body:');
        u.Logger.logLine(i);
        u.Logger.logLine('');
      }
    }
  }
  static logError(e, t) {
    if (t != s.RunSource.CliRequest && t != s.RunSource.CliRunCollection) {
      u.Logger.logError(e);
    }
  }
  static logOAuth2Response(e, t) {
    if (t == s.RunSource.CliRequest || t == s.RunSource.CliRunCollection) {
      return;
    }
    if (!e) {
      return;
    }
    u.Logger.logLine('OAuth Response:');
    if (typeof e == 'object') {
      u.Logger.logJson(e);
      return;
    }
    if (this.isJson(e)) {
      u.Logger.logJson(JSON.parse(e));
    } else {
      u.Logger.logLine(e);
    }
  }
  static isJson(e) {
    var t = false;
    if (e && (e.startsWith('{') || e.startsWith('['))) {
      t = true;
    }
    return t;
  }
};
