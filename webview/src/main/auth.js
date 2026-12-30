const constants = require('./constants.js');
const domUtils = require('./dom-utils.js');
const utils = require('./utils.js');
const commands = require('./commands.js');
let l = {
  AuthTabs: '#auth-tabs',
  ShowPassword: 'show-pd',
  FormRow: '.form-row',
  DisplayNone: 'none',
  Basic: 'basic',
  Inherit: 'inherit',
  Bearer: 'bearer',
  Aws: 'aws',
  Oauth2: 'oauth2',
  Ntlm: 'ntlm',
  NoAuth: 'none',
  DataColId: 'data-colid',
  DataAuthId: 'data-auth-id',
  DataType: 'data-type',
  DataDefault: 'data-default',
  OauthButton: '#button-oauth',
  OauthTokenUrl: '#input-oauth-token-url',
  OauthClientId: '#input-oauth-client-id',
  OauthClientSecret: '#input-oauth-client-secret',
  OauthAuthentication: '#input-oauth-authentication',
  OauthAccessToken: '#input-oauth-access-token',
  IconLock: '.icon-lock',
  InputPassword: '.input-password',
  Div: 'div',
  Input: 'input',
  NoAuthSelected: 'No Authentication Selected',
  InheritAuthMessage: 'Inherit Authentication values from Parent',
  NtlmUsername: '#input-ntlm-username',
  NtlmPassword: '#input-ntlm-password',
  NtlmWorkstation: '#input-ntlm-workstation',
  NtlmDomain: '#input-ntlm-domain',
  AwsAccessKey: '#input-aws-accesskey',
  AwsSecretKey: '#input-aws-secret',
  AwsRegion: '#input-aws-region',
  AwsService: '#input-aws-service',
  AwsSessionToken: '#input-aws-session',
};
var s = (0, domUtils.querySelector)(l.OauthAccessToken);
var grantTypeInput = (0, domUtils.querySelector)('#input-oauth-grant-type');
var authUrlInput = (0, domUtils.querySelector)('#input-oauth-auth-url');
var callbackUrlInput = (0, domUtils.querySelector)('#input-oauth-callback-url');
var p = (0, domUtils.querySelector)('#input-oauth-scope');
var f = (0, domUtils.querySelector)('#input-oauth-state');
var v = (0, domUtils.querySelector)('#input-oauth-prefix');
var m = (0, domUtils.querySelector)('#input-oauth-audience');
var h = (0, domUtils.querySelector)('#input-oauth-resource');
var b = (0, domUtils.querySelector)('#input-oauth-origin');
var g = (0, domUtils.querySelector)('#input-oauth-token-name');
let $ = (0, domUtils.querySelector)(l.OauthClientId);
let w = (0, domUtils.querySelector)(l.OauthClientSecret);
let y = (0, domUtils.querySelector)(l.OauthTokenUrl);
let x = (0, domUtils.querySelector)(l.OauthAuthentication);
var k = (0, domUtils.querySelector)('#input-oauth-verifier');
var q = (0, domUtils.querySelector)('#input-oauth-challenge-method');
var j = (0, domUtils.querySelector)('._tab-auth');
var _ = (0, domUtils.querySelector)('#input-oauth-username');
var C = (0, domUtils.querySelector)('#input-oauth-password');
var E = (0, domUtils.querySelector)('#input-bearer-token');
var O = (0, domUtils.querySelector)('#input-bearer-prefix');
var R = (0, domUtils.querySelector)('#inherit-msg');
var A = (0, domUtils.querySelector)('#cbox-inherit');
var S = (0, domUtils.querySelector)('#input-basic-username');
var I = (0, domUtils.querySelector)('#input-basic-password');
let T = (0, domUtils.querySelector)(l.AuthTabs);
var M = (0, domUtils.querySelector)(l.NtlmUsername);
var N = (0, domUtils.querySelector)(l.NtlmPassword);
var P = (0, domUtils.querySelector)(l.NtlmWorkstation);
var z = (0, domUtils.querySelector)(l.NtlmDomain);
let D = (0, domUtils.querySelector)(l.AwsAccessKey);
let F = (0, domUtils.querySelector)(l.AwsSecretKey);
let U = (0, domUtils.querySelector)(l.AwsRegion);
let L = (0, domUtils.querySelector)(l.AwsService);
let V = (0, domUtils.querySelector)(l.AwsSessionToken);
function getOauth2Auth() {
  let e;
  let t = s.value || undefined;
  let n = grantTypeInput.value;
  let i = authUrlInput.innerText || undefined;
  let o = y.innerText;
  let r = callbackUrlInput.innerText || undefined;
  let l;
  let j;
  let E;
  let O;
  let R = $.innerText;
  let A = w.innerText;
  let S = p.innerText || undefined;
  let I = f.innerText || undefined;
  let T = x.value;
  let M = _.innerText || undefined;
  let N = C.innerText || undefined;
  if (v.innerText && v.innerText !== utils.BEARER_PREFIX) {
    l = v.innerText;
  }
  if (g.textContent && g.textContent !== utils.DEFAULT_TOKEN_NAME) {
    j = g.textContent;
  }
  if (n === utils.grantTypeEnum.AuthorizationCodeWithPkce) {
    E = k.innerText || undefined;
    O = q.value;
  }
  e = {
    grantType: n,
    callbackUrl: r,
    authUrl: i,
    tokenUrl: o,
    clientId: R,
    clientSecret: A,
    clientAuth: T,
    scope: S,
    state: I,
    username: M,
    password: N,
    tokenPrefix: l,
    audience: m.textContent || undefined,
    resource: h.textContent || undefined,
    origin: b.textContent || undefined,
    tokenName: j,
    codeVerifier: E,
    challengeMethod: O,
  };
  if (!i && !o && !t) {
    e = undefined;
  }
  return e;
}
function setFormRowDisplay(e, t = '') {
  e.closest(l.FormRow).style.display = t;
}
function updateGrantTypeVisibility() {
  var e = grantTypeInput.value;
  if (e === utils.grantTypeEnum.ClientCredentials) {
    setFormRowDisplay(authUrlInput, l.DisplayNone);
    setFormRowDisplay(f, l.DisplayNone);
    setFormRowDisplay(callbackUrlInput, l.DisplayNone);
    setFormRowDisplay(b, l.DisplayNone);
    setFormRowDisplay(_, l.DisplayNone);
    setFormRowDisplay(C, l.DisplayNone);
    setFormRowDisplay(k, l.DisplayNone);
    setFormRowDisplay(q, l.DisplayNone);
    setFormRowDisplay(h);
    setFormRowDisplay(w);
  } else if (e === utils.grantTypeEnum.Password) {
    setFormRowDisplay(authUrlInput, l.DisplayNone);
    setFormRowDisplay(f, l.DisplayNone);
    setFormRowDisplay(callbackUrlInput, l.DisplayNone);
    setFormRowDisplay(h, l.DisplayNone);
    setFormRowDisplay(b, l.DisplayNone);
    setFormRowDisplay(k, l.DisplayNone);
    setFormRowDisplay(q, l.DisplayNone);
    setFormRowDisplay(_);
    setFormRowDisplay(C);
    setFormRowDisplay(w);
  } else if (e === utils.grantTypeEnum.Implicit) {
    setFormRowDisplay(w, l.DisplayNone);
    setFormRowDisplay(y, l.DisplayNone);
    setFormRowDisplay(h, l.DisplayNone);
    setFormRowDisplay(b, l.DisplayNone);
    setFormRowDisplay(k, l.DisplayNone);
    setFormRowDisplay(q, l.DisplayNone);
    setFormRowDisplay(x, l.DisplayNone);
    setFormRowDisplay(authUrlInput);
    setFormRowDisplay(callbackUrlInput);
    setFormRowDisplay(f);
    setFormRowDisplay(p);
    setFormRowDisplay(m);
  } else {
    setFormRowDisplay(_, l.DisplayNone);
    setFormRowDisplay(C, l.DisplayNone);
    setFormRowDisplay(authUrlInput);
    setFormRowDisplay(y);
    setFormRowDisplay(callbackUrlInput);
    setFormRowDisplay($);
    setFormRowDisplay(w);
    setFormRowDisplay(f);
    setFormRowDisplay(h);
    setFormRowDisplay(b);
    setFormRowDisplay(x);
    if (e === utils.grantTypeEnum.AuthorizationCodeWithPkce) {
      setFormRowDisplay(k);
      setFormRowDisplay(q);
    } else {
      setFormRowDisplay(k, l.DisplayNone);
      setFormRowDisplay(q, l.DisplayNone);
    }
  }
}
function updateInheritMessage() {
  if (A) {
    if (A.checked) {
      R.innerText = l.NoAuthSelected;
    } else {
      R.innerText = l.InheritAuthMessage;
    }
  }
}
var H;
var X;
exports.getAuth = function () {
  var e;
  var t;
  var n;
  var r;
  var s;
  let c;
  var d = (0, domUtils.querySelector)(`${l.AuthTabs} li.active`).getAttr(
    l.DataType,
  );
  let u = T.getAttr(l.DataDefault);
  var p;
  if (A && A.checked) {
    p = A.checked;
  }
  if (d === l.Basic) {
    let t = S.innerText;
    let n = I.value;
    if (t) {
      e = {
        username: t,
        password: n,
      };
    }
  } else if (d === l.Bearer) {
    let e = E.innerText;
    if (e) {
      t = e;
      if (O.value && O.value !== utils.BEARER_PREFIX) {
        c = O.value;
      }
    }
  } else if (d === l.Oauth2) {
    n = getOauth2Auth();
  } else if (d === l.Aws) {
    s = (function () {
      let e = D.innerText;
      let t = F.innerText;
      let n = U.innerText;
      let i = L.innerText;
      let o = V.innerText;
      if (e && t) {
        return {
          accessKeyId: e,
          secretKey: t,
          region: n,
          service: i,
          sessionToken: o,
        };
      }
    })();
  } else if (d === l.Ntlm) {
    let e = M.innerText;
    let t = N.value;
    let n = P.innerText;
    let i = z.innerText;
    if (e) {
      r = {
        username: e,
        password: t,
        workstation: n,
        domain: i,
      };
    }
  }
  if (e || t || n || r || s || p) {
    if (p || u != d) {
      if (d !== l.NoAuth && d !== l.Inherit) {
        (0, constants.setTabCount)(j, 1);
      }
      return {
        type: d,
        basic: e,
        bearer: t,
        bearerPrefix: c,
        oauth2: n,
        ntlm: r,
        aws: s,
      };
    }
  } else {
    (0, constants.setTabCount)(j, 0);
  }
};
exports.handleMessage = function (e) {
  const t = e.data;
  switch (t.command) {
    case commands.Commands.Oauth2Complete:
      s.value = t.result || '';
      break;
    case commands.Commands.OauthTokenRefresh: {
      let e = T.getAttr(l.DataAuthId);
      if (t.authId == e) {
        s.value = t.result || '';
      }
    }
  }
};
(0, domUtils.addEventListener)(domUtils.EventName.Click, function (e) {
  let t = e.target;
  if ((0, domUtils.matchesSelector)(t, l.IconLock)) {
    let e = t.closest(l.FormRow);
    e?.toggleClass(l.ShowPassword);
  }
  if ((0, domUtils.matchesSelector)(t, l.OauthButton)) {
    (function (e) {
      e.preventDefault();
      var t = getOauth2Auth();
      let n = {
        command: '',
        auth: {
          oauth2: t,
        },
        colId: T.getAttr(l.DataColId),
        authId: T.getAttr(l.DataAuthId),
      };
      if (t?.grantType === utils.grantTypeEnum.AuthorizationCode) {
        n.command = commands.Commands.AuthCode;
        (0, domUtils.postMessage)(n);
      } else if (
        t?.grantType === utils.grantTypeEnum.AuthorizationCodeWithPkce
      ) {
        n.command = commands.Commands.AuthCodePkce;
        (0, domUtils.postMessage)(n);
      } else if (t?.grantType === utils.grantTypeEnum.ClientCredentials) {
        n.command = commands.Commands.AuthCredentials;
        (0, domUtils.postMessage)(n);
      } else if (t?.grantType === utils.grantTypeEnum.Password) {
        n.command = commands.Commands.AuthPassword;
        (0, domUtils.postMessage)(n);
      } else if (t?.grantType === utils.grantTypeEnum.Implicit) {
        n.command = commands.Commands.AuthImplicit;
        (0, domUtils.postMessage)(n);
      }
    })(e);
  }
});
(0, domUtils.addEventListener)(domUtils.EventName.KeyUp, function (e) {
  let t = e.target;
  if ((0, domUtils.matchesSelector)(t, l.InputPassword)) {
    let e = t.closest(l.FormRow);
    if (t.tagName === l.Div.toUpperCase()) {
      let n = e?.find(`${l.Input}${l.InputPassword}`);
      if (n) {
        n.value = t.innerText;
      }
    } else if (t.tagName === l.Input.toUpperCase()) {
      let n = e?.find(`${l.Div}${l.InputPassword}`);
      if (n) {
        n.innerHTML = t.value;
      }
    }
  }
});
(0, domUtils.addEventListener)(domUtils.EventName.Input, function (e) {
  let t = e.target;
  if ((0, domUtils.matchesSelector)(t, l.OauthAccessToken)) {
    let e = T.getAttr(l.DataAuthId);
    let n = {
      command: commands.Commands.OauthCustomToken,
      customToken: t.value,
      authId: e,
    };
    (0, domUtils.postMessage)(n);
  }
});
if (grantTypeInput) {
  (0, domUtils.addEventListener)(
    domUtils.EventName.Change,
    updateGrantTypeVisibility,
    grantTypeInput,
  );
}
if (A) {
  (0, domUtils.addEventListener)(
    domUtils.EventName.Change,
    updateInheritMessage,
    A,
  );
}
(0, domUtils.addEventListener)(domUtils.EventName.DomContentLoaded, () => {
  if (A) {
    updateInheritMessage();
  }
});
H = T.getAttr(l.DataType);
if ((X = T.find(`li[${l.DataType}=${H}]`))) {
  X.click();
  if (H !== l.NoAuth && H !== l.Inherit) {
    (0, constants.setTabCount)(j, 1);
  }
}
if (grantTypeInput) {
  updateGrantTypeVisibility();
}
