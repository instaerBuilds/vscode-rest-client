const utils = require('./utils.js');
const domUtils = require('./dom-utils.js');
const sharedConstants = require('./shared-constants.js');
const commands = require('./commands.js');
let constants = {
  AuthTabs: '#auth-tabs',
  ShowPassword: 'show-pd',
  FormRow: '.form-row',
  None: 'none',
  Basic: 'basic',
  Inherit: 'inherit',
  Bearer: 'bearer',
  Aws: 'aws',
  OAuth2: 'oauth2',
  Ntlm: 'ntlm',
  NoAuth: 'none',
  CollectionIdAttribute: 'data-colid',
  AuthIdAttribute: 'data-auth-id',
  TypeAttribute: 'data-type',
  DefaultAttribute: 'data-default',
  OAuthButton: '#button-oauth',
  TokenUrlInput: '#input-oauth-token-url',
  ClientIdInput: '#input-oauth-client-id',
  ClientSecretInput: '#input-oauth-client-secret',
  AuthenticationInput: '#input-oauth-authentication',
  AccessTokenInput: '#input-oauth-access-token',
  LockIcon: '.icon-lock',
  PasswordInput: '.input-password',
  Div: 'div',
  Input: 'input',
  NoAuthSelected: 'No Authentication Selected',
  InheritAuthMessage: 'Inherit Authentication values from Parent',
  NTLMUsernameInput: '#input-ntlm-username',
  NTLMPasswordInput: '#input-ntlm-password',
  NTLMWorkstationInput: '#input-ntlm-workstation',
  NTLMDomainInput: '#input-ntlm-domain',
  AWSAccessKeyInput: '#input-aws-accesskey',
  AWSSecretInput: '#input-aws-secret',
  AWSRegionInput: '#input-aws-region',
  AWSServiceInput: '#input-aws-service',
  AWSSessionInput: '#input-aws-session',
};
var accessTokenInput = (0, domUtils.querySelector)(constants.AccessTokenInput);
var grantTypeInput = (0, domUtils.querySelector)('#input-oauth-grant-type');
var authUrlInput = (0, domUtils.querySelector)('#input-oauth-auth-url');
var callbackUrlInput = (0, domUtils.querySelector)('#input-oauth-callback-url');
var scopeInput = (0, domUtils.querySelector)('#input-oauth-scope');
var stateInput = (0, domUtils.querySelector)('#input-oauth-state');
var prefixInput = (0, domUtils.querySelector)('#input-oauth-prefix');
var audienceInput = (0, domUtils.querySelector)('#input-oauth-audience');
var resourceInput = (0, domUtils.querySelector)('#input-oauth-resource');
var originInput = (0, domUtils.querySelector)('#input-oauth-origin');
var tokenNameInput = (0, domUtils.querySelector)('#input-oauth-token-name');
let clientIdInput = (0, domUtils.querySelector)(constants.ClientIdInput);
let clientSecretInput = (0, domUtils.querySelector)(
  constants.ClientSecretInput,
);
let tokenUrlInput = (0, domUtils.querySelector)(constants.TokenUrlInput);
let clientAuthInput = (0, domUtils.querySelector)(
  constants.AuthenticationInput,
);
var codeVerifierInput = (0, domUtils.querySelector)('#input-oauth-verifier');
var challengeMethodInput = (0, domUtils.querySelector)(
  '#input-oauth-challenge-method',
);
var authTab = (0, domUtils.querySelector)('._tab-auth');
var oauthUsernameInput = (0, domUtils.querySelector)('#input-oauth-username');
var oauthPasswordInput = (0, domUtils.querySelector)('#input-oauth-password');
var bearerTokenInput = (0, domUtils.querySelector)('#input-bearer-token');
var bearerPrefixInput = (0, domUtils.querySelector)('#input-bearer-prefix');
var inheritMessage = (0, domUtils.querySelector)('#inherit-msg');
var inheritCheckbox = (0, domUtils.querySelector)('#cbox-inherit');
var basicUsernameInput = (0, domUtils.querySelector)('#input-basic-username');
var basicPasswordInput = (0, domUtils.querySelector)('#input-basic-password');
let authTabs = (0, domUtils.querySelector)(constants.AuthTabs);
var ntlmUsernameInput = (0, domUtils.querySelector)(
  constants.NTLMUsernameInput,
);
var ntlmPasswordInput = (0, domUtils.querySelector)(
  constants.NTLMPasswordInput,
);
var ntlmWorkstationInput = (0, domUtils.querySelector)(
  constants.NTLMWorkstationInput,
);
var ntlmDomainInput = (0, domUtils.querySelector)(constants.NTLMDomainInput);
let awsAccessKeyInput = (0, domUtils.querySelector)(
  constants.AWSAccessKeyInput,
);
let awsSecretInput = (0, domUtils.querySelector)(constants.AWSSecretInput);
let awsRegionInput = (0, domUtils.querySelector)(constants.AWSRegionInput);
let awsServiceInput = (0, domUtils.querySelector)(constants.AWSServiceInput);
let awsSessionInput = (0, domUtils.querySelector)(constants.AWSSessionInput);
function getOAuth2Settings() {
  let e;
  let t = accessTokenInput.value || undefined;
  let n = grantTypeInput.value;
  let o = authUrlInput.innerText || undefined;
  let i = tokenUrlInput.innerText;
  let r = callbackUrlInput.innerText || undefined;
  if (r === sharedConstants.EmptyString) {
    r = undefined;
  }
  let l;
  let j;
  let O;
  let A;
  let R = clientIdInput.innerText;
  let _ = clientSecretInput.innerText;
  let I = scopeInput.innerText || undefined;
  let S = stateInput.innerText || undefined;
  let M = clientAuthInput.value;
  let N = oauthUsernameInput.innerText || undefined;
  let z = oauthPasswordInput.innerText || undefined;
  if (
    prefixInput.innerText &&
    prefixInput.innerText !== sharedConstants.BEARER_PREFIX
  ) {
    l = prefixInput.innerText;
  }
  if (
    tokenNameInput.textContent &&
    tokenNameInput.textContent !== sharedConstants.DEFAULT_TOKEN_NAME
  ) {
    j = tokenNameInput.textContent;
  }
  if (n === sharedConstants.grantTypeEnum.AuthorizationCodeWithPkce) {
    O = codeVerifierInput.innerText || undefined;
    A = challengeMethodInput.value;
  }
  e = {
    grantType: n,
    callbackUrl: r,
    authUrl: o,
    tokenUrl: i,
    clientId: R,
    clientSecret: _,
    clientAuth: M,
    scope: I,
    state: S,
    username: N,
    password: z,
    tokenPrefix: l,
    audience: audienceInput.textContent || undefined,
    resource: resourceInput.textContent || undefined,
    origin: originInput.textContent || undefined,
    tokenName: j,
    codeVerifier: O,
    challengeMethod: A,
  };
  if (!o && !i && !t) {
    e = undefined;
  }
  return e;
}
function showFormRow(e, t = '') {
  e.closest(constants.FormRow).style.display = t;
}
function updateGrantTypeFields() {
  var e = grantTypeInput.value;
  if (e === sharedConstants.grantTypeEnum.ClientCredentials) {
    showFormRow(authUrlInput, constants.None);
    showFormRow(stateInput, constants.None);
    showFormRow(callbackUrlInput, constants.None);
    showFormRow(originInput, constants.None);
    showFormRow(oauthUsernameInput, constants.None);
    showFormRow(oauthPasswordInput, constants.None);
    showFormRow(codeVerifierInput, constants.None);
    showFormRow(challengeMethodInput, constants.None);
    showFormRow(resourceInput);
    showFormRow(clientSecretInput);
  } else if (e === sharedConstants.grantTypeEnum.Password) {
    showFormRow(authUrlInput, constants.None);
    showFormRow(stateInput, constants.None);
    showFormRow(callbackUrlInput, constants.None);
    showFormRow(resourceInput, constants.None);
    showFormRow(originInput, constants.None);
    showFormRow(codeVerifierInput, constants.None);
    showFormRow(challengeMethodInput, constants.None);
    showFormRow(oauthUsernameInput);
    showFormRow(oauthPasswordInput);
    showFormRow(clientSecretInput);
  } else if (e === sharedConstants.grantTypeEnum.Implicit) {
    showFormRow(clientSecretInput, constants.None);
    showFormRow(tokenUrlInput, constants.None);
    showFormRow(resourceInput, constants.None);
    showFormRow(originInput, constants.None);
    showFormRow(codeVerifierInput, constants.None);
    showFormRow(challengeMethodInput, constants.None);
    showFormRow(clientAuthInput, constants.None);
    showFormRow(authUrlInput);
    showFormRow(callbackUrlInput);
    showFormRow(stateInput);
    showFormRow(scopeInput);
    showFormRow(audienceInput);
  } else {
    showFormRow(oauthUsernameInput, constants.None);
    showFormRow(oauthPasswordInput, constants.None);
    showFormRow(authUrlInput);
    showFormRow(tokenUrlInput);
    showFormRow(callbackUrlInput);
    showFormRow(clientIdInput);
    showFormRow(clientSecretInput);
    showFormRow(stateInput);
    showFormRow(resourceInput);
    showFormRow(originInput);
    showFormRow(clientAuthInput);
    if (e === sharedConstants.grantTypeEnum.AuthorizationCodeWithPkce) {
      showFormRow(codeVerifierInput);
      showFormRow(challengeMethodInput);
    } else {
      showFormRow(codeVerifierInput, constants.None);
      showFormRow(challengeMethodInput, constants.None);
    }
  }
}
function updateInheritMessage() {
  if (inheritCheckbox) {
    if (inheritCheckbox.checked) {
      inheritMessage.innerText = constants.NoAuthSelected;
    } else {
      inheritMessage.innerText = constants.InheritAuthMessage;
    }
  }
}
var defaultAuthType;
var defaultAuthTab;
exports.getAuth = function () {
  var e;
  var t;
  var n;
  var r;
  var c;
  let s;
  var u = (0, domUtils.querySelector)(
    `${constants.AuthTabs} li.active`,
  ).getAttr(constants.TypeAttribute);
  let d = authTabs.getAttr(constants.DefaultAttribute);
  var p;
  if (inheritCheckbox && inheritCheckbox.checked) {
    p = inheritCheckbox.checked;
  }
  if (u === constants.Basic) {
    let t = basicUsernameInput.innerText;
    let n = basicPasswordInput.value;
    if (t) {
      e = {
        username: t,
        password: n,
      };
    }
  } else if (u === constants.Bearer) {
    let e = bearerTokenInput.innerText;
    if (e) {
      t = e;
      if (
        bearerPrefixInput.value &&
        bearerPrefixInput.value !== sharedConstants.BEARER_PREFIX
      ) {
        s = bearerPrefixInput.value;
      }
    }
  } else if (u === constants.OAuth2) {
    n = getOAuth2Settings();
  } else if (u === constants.Aws) {
    c = (function () {
      let e = awsAccessKeyInput.innerText;
      let t = awsSecretInput.innerText;
      let n = awsRegionInput.innerText;
      let o = awsServiceInput.innerText;
      let i = awsSessionInput.innerText;
      if (e && t) {
        return {
          accessKeyId: e,
          secretKey: t,
          region: n,
          service: o,
          sessionToken: i,
        };
      }
    })();
  } else if (u === constants.Ntlm) {
    let e = ntlmUsernameInput.innerText;
    let t = ntlmPasswordInput.value;
    let n = ntlmWorkstationInput.innerText;
    let o = ntlmDomainInput.innerText;
    if (e) {
      r = {
        username: e,
        password: t,
        workstation: n,
        domain: o,
      };
    }
  }
  if (e || t || n || r || c || p) {
    if (p || d != u) {
      if (u !== constants.NoAuth && u !== constants.Inherit) {
        (0, utils.setTabCount)(authTab, 1);
      }
      return {
        type: u,
        basic: e,
        bearer: t,
        bearerPrefix: s,
        oauth2: n,
        ntlm: r,
        aws: c,
      };
    }
  } else {
    (0, utils.setTabCount)(authTab, 0);
  }
};
exports.handleMessage = function (e) {
  const t = e.data;
  switch (t.command) {
    case commands.Commands.Oauth2Complete:
      accessTokenInput.value = t.result || '';
      break;
    case commands.Commands.OauthTokenRefresh: {
      let e = authTabs.getAttr(constants.AuthIdAttribute);
      if (t.authId == e) {
        accessTokenInput.value = t.result || '';
      }
    }
  }
};
(0, domUtils.addEventListener)(domUtils.EventName.Click, function (e) {
  let t = e.target;
  if ((0, domUtils.matchesSelector)(t, constants.LockIcon)) {
    let e = t.closest(constants.FormRow);
    e?.toggleClass(constants.ShowPassword);
  }
  if ((0, domUtils.matchesSelector)(t, constants.OAuthButton)) {
    (function (e) {
      e.preventDefault();
      var t = getOAuth2Settings();
      let n = {
        command: '',
        auth: {
          oauth2: t,
        },
        colId: authTabs.getAttr(constants.CollectionIdAttribute),
        authId: authTabs.getAttr(constants.AuthIdAttribute),
      };
      if (t?.grantType === sharedConstants.grantTypeEnum.AuthorizationCode) {
        n.command = commands.Commands.AuthCode;
        (0, domUtils.postMessage)(n);
      } else if (
        t?.grantType === sharedConstants.grantTypeEnum.AuthorizationCodeWithPkce
      ) {
        n.command = commands.Commands.AuthCodePkce;
        (0, domUtils.postMessage)(n);
      } else if (
        t?.grantType === sharedConstants.grantTypeEnum.ClientCredentials
      ) {
        n.command = commands.Commands.AuthCredentials;
        (0, domUtils.postMessage)(n);
      } else if (t?.grantType === sharedConstants.grantTypeEnum.Password) {
        n.command = commands.Commands.AuthPassword;
        (0, domUtils.postMessage)(n);
      } else if (t?.grantType === sharedConstants.grantTypeEnum.Implicit) {
        n.command = commands.Commands.AuthImplicit;
        (0, domUtils.postMessage)(n);
      }
    })(e);
  }
});
(0, domUtils.addEventListener)(domUtils.EventName.KeyUp, function (e) {
  let t = e.target;
  if ((0, domUtils.matchesSelector)(t, constants.PasswordInput)) {
    let e = t.closest(constants.FormRow);
    if (t.tagName === constants.Div.toUpperCase()) {
      let n = e?.find(`${constants.Input}${constants.PasswordInput}`);
      if (n) {
        n.value = t.innerText;
      }
    } else if (t.tagName === constants.Input.toUpperCase()) {
      let n = e?.find(`${constants.Div}${constants.PasswordInput}`);
      if (n) {
        n.innerHTML = t.value;
      }
    }
  }
});
(0, domUtils.addEventListener)(domUtils.EventName.Input, function (e) {
  let t = e.target;
  if ((0, domUtils.matchesSelector)(t, constants.AccessTokenInput)) {
    let e = authTabs.getAttr(constants.AuthIdAttribute);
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
    updateGrantTypeFields,
    grantTypeInput,
  );
}
if (inheritCheckbox) {
  (0, domUtils.addEventListener)(
    domUtils.EventName.Change,
    updateInheritMessage,
    inheritCheckbox,
  );
}
(0, domUtils.addEventListener)(domUtils.EventName.DomContentLoaded, () => {
  if (inheritCheckbox) {
    updateInheritMessage();
  }
});
defaultAuthType = authTabs.getAttr(constants.TypeAttribute);
if (
  (defaultAuthTab = authTabs.find(
    `li[${constants.TypeAttribute}=${defaultAuthType}]`,
  ))
) {
  defaultAuthTab.click();
  if (
    defaultAuthType !== constants.NoAuth &&
    defaultAuthType !== constants.Inherit
  ) {
    (0, utils.setTabCount)(authTab, 1);
  }
}
if (grantTypeInput) {
  updateGrantTypeFields();
}
