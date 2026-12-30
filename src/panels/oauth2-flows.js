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
const c = require('../models/auth-result.js');
const u = require('../utils/shared-constants.js');
const l = require('../constants.js');
const p = __importDefault(require('./activity-view-service.js'));
const d = __importStar(require('crypto'));
const h = __importDefault(require('./collection-settings-panel.js'));
const f = require('./webview-common.js');
const m = require('../core/index.js');
const v = require('../core/app-constants.js');
const b = __importDefault(require('polka'));
const y = require('../engine/run-source.js');
const g = require('./webview-panel-commands.js');
class w {
  static runImplicitFlow(e, t) {
    var n = new c.AuthResult();
    try {
      if (!e || !e.authUrl) {
        n.isError = true;
        n.errorMessage = 'Required fields are not provided';
        t(n);
        return;
      }
      const a = (0, b.default)();
      a.listen(6789);
      var i = e.callbackUrl || '';
      let s = '';
      let c = '';
      let p = e.authUrl.includes('?') ? '&' : '?';
      let d = '';
      if (e.state) {
        s += `&state=${encodeURIComponent(e.state)}`;
      }
      if (e.audience) {
        d += `&audience=${encodeURIComponent(e.audience)}`;
      }
      if (e.scope) {
        c = `&scope=${encodeURIComponent(e.scope)}`;
      }
      var r = `${e.authUrl}${p}response_type=token${s}&client_id=${e.clientId}${c}&redirect_uri=${encodeURIComponent(i)}${d}`;
      let h = y.RunSource.Request;
      let v = `OAuth2 AuthUrl Request:\n${r}`;
      m.OAuthHelper.logOAuth2Request(v, 'GET', undefined, undefined, h);
      (0, f.executeVscodeCommand)(l.Commands.VSCODE_OPEN, o.Uri.parse(r));
      let g = '';
      let w = '';
      a.use((e, t, n) => {
        n();
      });
      a.get('/*', async (i, r) => {
        (i.url?.split('#')[1]?.split('&') || []).forEach((e) => {
          if (e.includes('access_token')) {
            g = e.split('=')[1];
          }
          if (e.includes('state')) {
            w = e.split('=')[1];
          }
        });
        var s = g ? 'Success! Please close this tab.' : 'Something went wrong, please try again.';
        if (w && e.state && w !== e.state) {
          s = 'State value is not matching, please try again.';
        }
        r.end(
          `\n                    <!doctype html>\n                    <html lang="en">\n                    <head>\n                        <meta charset="utf-8">\n                        <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no">\n                    </head>\n                    <body>\n                        <h2 style="font-weight:500;">${s}</h2>\n                        <style>\n                            html, body {\n                            background-color: #fff;\n                            color: #555;\n                            display: flex;\n                            justify-content: center;\n                            align-items: center;\n                            height: 100%;\n                            width: 100%;                            \n                            margin: 0;\n                            font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif,"Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol"\n                            }\n                        </style>\n                    </body>\n                    </html>\n                    `
        );
        a.server?.close();
        if (w && e.state && w !== e.state) {
          s = 'State value is not matching, please try again.';
          n.isError = true;
          n.errorMessage = 'State value is not matching, please try again.';
        }
        if (g) {
          n.accessToken = g;
          m.OAuthHelper.buildTokenDetails(e, n, {});
        } else {
          n.isError = true;
          n.errorMessage = 'Cannot find OAuth access token in the URL, please try again.';
        }
        t(n);
      });
    } catch (e) {
      m.Logger.logLine('ERROR - ' + e.message);
      n.isError = true;
      n.errorMessage = 'Error: ' + e.message;
      t(n);
    }
  }
  static runAuthorizationCodeFlow(e, t) {
    var n = new c.AuthResult();
    try {
      if (!e || !e.authUrl) {
        n.isError = true;
        n.errorMessage = 'Required fields are not provided';
        t(n);
        return;
      }
      const a = (0, b.default)();
      a.listen(6789);
      var i = e.callbackUrl || '';
      let s;
      let c = e.state ?? '';
      let p = '';
      let d = e.authUrl.includes('?') ? '&' : '?';
      let h = '';
      if (e.audience) {
        h += `&audience=${encodeURIComponent(e.audience)}`;
      }
      if (e.resource) {
        h += `&resource=${encodeURIComponent(e.resource)}`;
      }
      if (e.scope) {
        p = `&scope=${encodeURIComponent(e.scope)}`;
      }
      if (e.grantType === u.grantTypeEnum.AuthorizationCodeWithPkce) {
        s = e.codeVerifier ? e.codeVerifier : w.generateCodeVerifier();
        let t = s;
        if (e.challengeMethod === 'S256') {
          t = w.generateCodeChallenge(s);
        }
        h += `&code_challenge=${t}&code_challenge_method=${e.challengeMethod}`;
      }
      var r = `${e.authUrl}${d}response_type=code&state=${c}&client_id=${e.clientId}${p}&redirect_uri=${encodeURIComponent(i)}${h}`;
      let v = y.RunSource.Request;
      let g = `OAuth2 AuthUrl Request:\n${r}`;
      m.OAuthHelper.logOAuth2Request(g, 'GET', undefined, undefined, v);
      (0, f.executeVscodeCommand)(l.Commands.VSCODE_OPEN, o.Uri.parse(r));
      let k = '';
      a.get('/callback', async (i, r) => {
        k = i.query.code?.toString();
        var o = k ? 'Success! Please close this tab.' : 'Something went wrong, please try again.';
        r.end(
          `\n                    <!doctype html>\n                    <html lang="en">\n                    <head>\n                        <meta charset="utf-8">\n                        <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no">\n                    </head>\n                    <body>\n                        <h2 style="font-weight:500;">${o}</h2>\n                        <style>\n                            html, body {\n                            background-color: #fff;\n                            color: #555;\n                            display: flex;\n                            justify-content: center;\n                            align-items: center;\n                            height: 100%;\n                            width: 100%;                            \n                            margin: 0;\n                            font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif,"Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol"\n                            }\n                        </style>\n                    </body>\n                    </html>\n                    `
        );
        a.server?.close();
        if (k) {
          n = await this.exchangeAuthorizationCode(e, k, s, v);
        } else {
          n.isError = true;
          n.errorMessage = 'Something went wrong, please try again.';
        }
        t(n);
      });
    } catch (e) {
      m.Logger.logLine('ERROR - ' + e.message);
      n.isError = true;
      n.errorMessage = 'Error: ' + e.message;
      t(n);
    }
  }
  static async exchangeAuthorizationCode(e, t, n, i) {
    let r = new c.AuthResult();
    try {
      var a = {
        Accept: v.ContentTypeHeader.ApplicationJson,
        'Content-Type': v.ContentTypeHeader.FormUrlEncoded
      };
      const o = new URLSearchParams();
      o.append('grant_type', 'authorization_code');
      o.append('code', t);
      o.append('redirect_uri', e.callbackUrl || '');
      o.append('client_id', e.clientId);
      if (n) {
        o.append('code_verifier', n);
      }
      if (e.audience) {
        o.append('audience', e.audience);
      }
      if (e.resource) {
        o.append('resource', e.resource);
      }
      if (e.clientAuth == 'in-header') {
        let t = 'Basic ' + Buffer.from(`${e.clientId}:${e.clientSecret ?? ''}`).toString('base64');
        a.Authorization = t;
      } else if (e.clientSecret) {
        o.append('client_secret', e.clientSecret);
      }
      if (e.origin) {
        a.Origin = e.origin;
      }
      let c = `OAuth2 TokenUrl Request: ${e.tokenUrl}`;
      m.OAuthHelper.logOAuth2Request(c, 'POST', a, o.toString(), i);
      let l = await m.HttpClient.sendRawRequest(e.tokenUrl, 'POST', a, o.toString());
      m.OAuthHelper.logOAuth2Response(l, i);
      var s = JSON.parse(l);
      let p = e.tokenName || u.DEFAULT_TOKEN_NAME;
      r.accessToken = s[p] || '';
      m.OAuthHelper.buildTokenDetails(e, r, s);
      return r;
    } catch (e) {
      r.isError = true;
      r.errorMessage = e.message;
      return r;
    }
  }
  static async handleOAuth2Command(e, t, n) {
    switch (t.command) {
      case g.WebviewPanelCommands.CMD_AUTH_CODE:
      case g.WebviewPanelCommands.CMD_AUTH_CODE_PKCE: {
        let i = p.default.toRequestModel(t);
        let r = m.CollectionStore.getCollectionEnvId(i.colId);
        let a = await m.EnvironmentStore.resolveRequestVariables(i, n, r);
        let s = a?.auth?.oauth2;
        this.runAuthorizationCodeFlow(s, async (n) => {
          await this.completeOAuth2Auth(e, t, n);
        });
        break;
      }
      case g.WebviewPanelCommands.CMD_AUTH_IMPLICIT: {
        let i = p.default.toRequestModel(t);
        let r = m.CollectionStore.getCollectionEnvId(i.colId);
        let a = await m.EnvironmentStore.resolveRequestVariables(i, n, r);
        let s = a?.auth?.oauth2;
        this.runImplicitFlow(s, async (n) => {
          await this.completeOAuth2Auth(e, t, n);
        });
        break;
      }
      case g.WebviewPanelCommands.CMD_AUTH_CREDENTIALS: {
        let r = p.default.toRequestModel(t);
        let a = m.CollectionStore.getCollectionEnvId(r.colId);
        let s = await m.EnvironmentStore.resolveRequestVariables(r, n, a);
        var i = s?.auth?.oauth2;
        let o = await m.OAuthHelper.requestClientCredentialsToken(i, n);
        await this.completeOAuth2Auth(e, t, o);
        break;
      }
      case g.WebviewPanelCommands.CMD_AUTH_PASSWORD: {
        let a = p.default.toRequestModel(t);
        let s = m.CollectionStore.getCollectionEnvId(a.colId);
        let o = await m.EnvironmentStore.resolveRequestVariables(a, n, s);
        i = o?.auth?.oauth2;
        var r = await m.OAuthHelper.requestPasswordGrantToken(i, n);
        await this.completeOAuth2Auth(e, t, r);
        break;
      }
    }
  }
  static async completeOAuth2Auth(e, t, n) {
    if (n.isError) {
      f.vscodeWindow.showErrorMessage('Error: ' + n.errorMessage);
    } else {
      e.webview.postMessage({
        command: g.WebviewPanelCommands.CMD_OAUTH2_COMPLETE,
        result: n.accessToken
      });
      m.PreRequestRunner.saveRefreshedTokenDetails(n, t.authId);
      setTimeout(() => {
        e.webview.postMessage({
          command: l.WebviewMessages.SAVE
        });
      }, 1000);
    }
  }
  static notifyOAuthTokenRefresh(e, t, n) {
    if (!n || !t) {
      return;
    }
    let i = {
      command: g.WebviewPanelCommands.CMD_OAUTH_TOKEN_REFRESH,
      result: n,
      authId: t
    };
    e?.webview.postMessage(i);
    h.default.postMessageToWebview(i);
  }
  static generateCodeVerifier() {
    var e = d.randomBytes(32);
    return this.toBase64Url(e);
  }
  static generateCodeChallenge(e) {
    return this.toBase64Url(this.Sha256(e));
  }
  static toBase64Url(e) {
    return e.toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '');
  }
  static Sha256(e) {
    return d.createHash('sha256').update(e).digest();
  }
}
exports.default = w;
