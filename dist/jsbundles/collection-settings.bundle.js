/* eslint-disable */
// GENERATED from webview/src by webview/build.cjs - do not edit.
ace.require('ace/config').setDefaultValue('session', 'useWorker', false);
ace.config.set('modePath', modePath);
ace.config.set('workerPath', modePath);
var modules = [
/* 0: collection-settings/index.js */
function (module, exports, require) {
require(1);
require(2);
require(6);
require(9);
require(11);
require(14);
require(12);
require(17);
require(18);
require(19);
require(21);
require(22);
},
/* 1: collection-settings/tabs.js */
function (module, exports, require) {
(function () {
  var doc = document;
  let ActiveClass = 'active';
  let NoneDisplay = 'none';
  doc.querySelectorAll('.tabs-container').forEach((e) =>
    (function (e) {
      const o = e.querySelector('.tabs-header');
      const i = e.querySelector('.tabs');
      const a = [...o.children];
      const r = [...i.children];
      r.forEach((e) => (e.style.display = NoneDisplay));
      let l = -1;
      function c(e) {
        if (l > -1) {
          r[l].style.display = NoneDisplay;
          a[l].classList.remove(ActiveClass);
        }
        r[e].style.display = 'flex';
        a[e].classList.add(ActiveClass);
        l = e;
      }
      let s = a.findIndex((e) => e.classList.contains('default-tab'));
      s = s === -1 ? 0 : s;
      c(s);
      a.forEach((e, t) => (e.onclick = (e) => c(t)));
    })(e),
  );
})();
},
/* 2: collection-settings/theme-sync.js */
function (module, exports, require) {
const commonUtils = require(3);
const domUtils = require(4);
const utils = require(5);
var doc = document;
var themeId = '';
exports.handleMessage = function (e) {
  const t = e.data;
  switch (t.command) {
    case commonUtils.ViewCommands.ThemeData: {
      let e = t.theme;
      if (e) {
        n = e;
        (0, domUtils.querySelector)(
          utils.ThemeSelectors.themeElementSelector,
        ).innerText = n;
      }
      break;
    }
  }
  var n;
};
(function () {
  themeId = doc.body.getAttr(utils.ThemeSelectors.themeIdAttribute);
  let e = {
    command: commonUtils.ViewCommands.ThemeData,
    themeId: themeId,
  };
  var t;
  (0, domUtils.postMessage)(e);
  t = doc.body;
  new MutationObserver(function (e) {
    let t = doc.body.getAttr(utils.ThemeSelectors.themeIdAttribute);
    if (t != themeId) {
      let e = {
        command: commonUtils.ViewCommands.ThemeData,
        themeId: t,
      };
      (0, domUtils.postMessage)(e);
      themeId = t;
    }
  }).observe(t, {
    attributes: true,
    attributeFilter: ['class'],
    childList: false,
    characterData: false,
  });
})();
},
/* 3: collection-settings/common-utils.js */
function (module, exports, require) {
exports.ViewCommands = {
  ViewLoaded: 'view-loaded',
  OpenFileDialog: 'open-fd',
  EnvQuickPick: 'env-qpick',
  ThemeData: 'th-data',
};
var MacOs = 'mac-os';
var Mac = 'mac';
var Ipad = 'ipad';
function isMac() {
  try {
    let e = navigator.userAgent.toLowerCase();
    if (navigator.platform) {
      let e = navigator.platform.toLowerCase();
      if (e.includes(Mac) || e.includes(Ipad)) {
        return true;
      }
    } else if (e.includes(Mac) || e.includes(Ipad)) {
      return true;
    }
  } catch (e) {}
  return false;
}
exports.escapeDoubleQuotes = function (e) {
  if (e) {
    return e.replace(/"/g, '&quot;');
  } else {
    return e;
  }
};
exports.isMacPlatform = isMac;
exports.addMacOsBodyClass = function () {
  if (isMac()) {
    document.body.classList.add(MacOs);
  }
};
exports.escapeAmpersands = function (e) {
  if (e) {
    return e.replace(/&(?!(lt;|gt;|#))/g, '&amp;');
  } else {
    return '';
  }
};
},
/* 4: collection-settings/dom-utils.js */
function (module, exports, require) {
let elementClass = Element;
let doc = document;
exports.EventName = {
  KeyUp: 'keyup',
  KeyDown: 'keydown',
  Message: 'message',
  Click: 'click',
  Input: 'input',
  Change: 'change',
  Resize: 'resize',
  DomContentLoaded: 'DOMContentLoaded',
};
exports.EditorConstants = {
  InputEditable: '.input-editable',
  Paste: 'paste',
  KeyZ: 'KeyZ',
  KeyY: 'KeyY',
};
exports.postMessage = function (e) {
  vscode.postMessage(e);
};
exports.parseJson = function (e) {
  return JSON.parse(e);
};
exports.EmptyJson = {
  EmptyArray: '[]',
  EmptyObject: '{}',
};
exports.querySelector = function (e) {
  return doc.querySelector(e);
};
exports.querySelectorAll = function (e) {
  return doc.querySelectorAll(e);
};
elementClass.prototype.addClass = function (e) {
  this.classList.add(e);
};
elementClass.prototype.find = function (e) {
  return this.querySelector(e);
};
elementClass.prototype.getAttr = function (e) {
  return this.getAttribute(e);
};
elementClass.prototype.setAttr = function (e, t) {
  return this.setAttribute(e, t);
};
elementClass.prototype.matchesSelector = function (e) {
  return this.matches(e);
};
elementClass.prototype.hide = function () {
  this.style.display = 'none';
};
elementClass.prototype.show = function () {
  this.style.display = '';
};
exports.applyClassMethods = function (e, t = '') {
  e.addClass(t);
  e.removeClass(t);
  e.hasClass(t);
  e.toggleClass(t);
  e.matchesSelector(t);
};
elementClass.prototype.hasClass = function (e) {
  return this.classList.contains(e);
};
elementClass.prototype.toggleClass = function (e) {
  this.classList.toggle(e);
};
elementClass.prototype.removeClass = function (e) {
  this.classList.remove(e);
};
exports.matchesSelector = function (e, t) {
  return e.matches(t);
};
exports.addEventListener = function (e, t, n = doc, i) {
  n.addEventListener(e, t, i);
};
},
/* 5: collection-settings/utils.js */
function (module, exports, require) {
const commonUtils = require(3);
var tabHeadersSelector = '._tab-headers';
exports.editorFontFamily = 'var(--vscode-editor-font-family)';
exports.defaultFontSize = '14px';
exports.defaultIndentSize = 2;
exports.editorOptions = {
  showGutter: true,
  wrap: true,
  showPrintMargin: false,
  fontFamily: exports.editorFontFamily,
  fontSize: exports.defaultFontSize,
};
exports.CustomEvent = {
  RowDeleted: 'row-deleted',
  ReqUrlChanged: 'requrl-changed',
  AceChanged: 'ace-changed',
  ParamsChanged: 'params-changed',
  PanelResized: 'panel-resized',
  EnvUpdated: 'env-updated',
};
exports.typeValueList = [
  'application/json',
  'application/xml',
  'application/pdf',
  'text/html',
  'text/plain',
  'text/csv',
  'image/png',
  'image/jpeg',
  'image/svg+xml',
  'image/webp',
  'image/gif',
  'image/bmp',
  'string',
  'boolean',
  'number',
  'object',
  'array',
  'true',
  'false',
  'null',
  'undefined',
];
exports.headerNameList = [
  'Accept',
  'Accept-Charset',
  'Accept-Encoding',
  'Accept-Language',
  'Authorization',
  'Content-Type',
  'Connection',
  'Content-Encoding',
  'Content-Length',
  'Access-Control-Allow-Origin',
  'Access-Control-Allow-Credentials',
  'Access-Control-Allow-Headers',
  'Access-Control-Allow-Methods',
  'Access-Control-Expose-Headers',
  'Access-Control-Max-Age',
  'Access-Control-Request-Headers',
  'Access-Control-Request-Method',
  'Cache-Control',
  'Cookie',
  'Date',
  'DNT',
  'Expect',
  'Forwarded',
  'Host',
  'If-Match',
  'If-None-Match',
  'If-Modified-Since',
  'If-Unmodified-Since',
  'Location',
  'Max-Forwards',
  'Origin',
  'Pragma',
  'Proxy-Authorization',
  'Range',
  'Referer',
  'Set-Cookie',
  'Strict-Transport-Security',
  'User-Agent',
  'Upgrade-Insecure-Requests',
  'X-Authorization',
];
exports.contentTypeList = [
  'application/json',
  'application/xml',
  'application/ld+json',
  'application/hal+json',
  'application/javascript',
  'application/octet-stream',
  'application/x-www-form-urlencoded',
  'multipart/form-data',
  'text/html',
  'text/csv',
  'text/plain',
  'text/xml',
];
exports.AutocompleteClass = {
  List: 'autocomplete-list',
  Items: 'autocomplete-items',
  Active: 'autocomplete-active',
};
exports.ThemeSelectors = {
  themeIdAttribute: 'data-vscode-theme-id',
  themeElementSelector: '#vs-theme',
};
exports.applyEditorConfig = function (e, n = false) {
  e.setOptions(exports.editorOptions);
  e.renderer.setScrollMargin(0, 80, 0, 0);
  e.setDisplayIndentGuides(true);
  let a = (0, commonUtils.isMacPlatform)();
  let r = a ? 12 : 14;
  var l = document.querySelector(tabHeadersSelector)?.getAttribute('data-size');
  let c = l ? parseInt(l) : 0;
  let s = c == 0 ? r : c;
  let u = a ? 1.5 : 1.35;
  let d = Math.round(u * s);
  if (d < 8) {
    d = 8;
  }
  if (s) {
    e.setFontSize(s);
  }
  if (n) {
    var p = document
      .querySelector(tabHeadersSelector)
      ?.getAttribute('data-indent');
    if (p) {
      e.setOption('tabSize', parseInt(p));
    }
  }
  let v = `${d}px`;
  e.container.style.lineHeight = v;
  e.renderer.updateFontSize();
  let f = e.commands.byName.jumptomatching;
  let m = e.commands.byName.selecttomatching;
  e.commands.removeCommand(f);
  e.commands.removeCommand(m);
};
exports.setTabCount = function (e, t, n = false) {
  if (!e) {
    return;
  }
  var o = e.querySelector('.tab-count');
  let i = e.getAttr('data-text');
  let a = `${t}`;
  if ((t && !(t <= 0)) || i) {
    if (t === 0 && i) {
      a = i;
    }
    if (o) {
      o.innerText = a;
    } else {
      let t = n ? 'count-red' : '';
      e.insertAdjacentHTML(
        'beforeend',
        `<span class="tab-count ${t}">${a}</span>`,
      );
    }
  } else if (o) {
    o.remove();
  }
};
exports.getVariableRegex = function (e) {
  return new RegExp(`{{${e}(?:, ?(?:global|local|active|collection))*}}`);
};
},
/* 6: collection-settings/auth.js */
function (module, exports, require) {
const utils = require(5);
const domUtils = require(4);
const sharedConstants = require(7);
const commands = require(8);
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
},
/* 7: collection-settings/shared-constants.js */
function (module, exports, require) {
exports.BEARER_PREFIX = 'Bearer';
exports.NO_PREFIX = 'NONE';
exports.DEFAULT_TOKEN_NAME = 'access_token';
exports.EmptyString = '';
exports.CODEGEN_TAB = 'codegen-tab';
exports.TYPES_TAB = 'types-tab';
exports.FilterNames = {
  Replace: 'replace',
  Split: 'split',
  First: 'first',
  Last: 'last',
  Map: 'map',
  Join: 'join',
  Btoa: 'btoa',
  Atob: 'atob',
  Length: 'length',
  Substring: 'substring',
  Upper: 'upper',
  Lower: 'lower',
  RemoveQuotes: 'removeQuotes',
  RemoveSpaces: 'removeSpaces',
  Abs: 'abs',
  Slice: 'slice',
  Hash: 'hash',
  Exec: 'exec',
  Stringify: 'stringify',
  Hmac: 'hmac',
  Multiply: 'multiply',
  Add: 'add',
  Subtract: 'subtract',
  AtIndex: 'at',
  Format: 'format',
  Filter: 'filter',
  IsEmail: 'isEmail',
  IsUrl: 'isUrl',
  SetIfValue: 'setIfValue',
  SetNull: 'setNull',
  Prop: 'prop',
  UrlEncode: 'urlEncode',
  Unique: 'unique',
  UrlDecode: 'urlDecode',
  ReadFile: 'readFile',
  ParseJSON: 'parseJSON',
};
exports.RandomVariableTag = {
  Number: 'number',
  RandomNumber: 'randomNumber',
  Date: 'date',
  DateISO: 'dateISO',
  Enum: 'enum',
  EnvVar: 'env-var',
};
exports.getVariablePlaceholderRegex = function (
  e,
  n = false,
  o = false,
  i = false,
  a = [],
) {
  let r = i ? '<filter>' : ':';
  let l = i ? '<scope>' : ':';
  let c = i ? '<var>' : ':';
  let s = e ? `(?:${e})` : '(?:[^#,{{}}|])+';
  let u = (function () {
    let e = [];
    for (const n in exports.FilterNames) {
      e.push(exports.FilterNames[n]);
    }
    return e;
  })().join('|');
  let d = '';
  if (a && a.length > 0) {
    d = '|';
    d += a.join('|');
  }
  return new RegExp(
    `{{(?${c}${s})${o ? '' : `(?${r}(?: ?\| ?(?:${u}${d})(\((?:[^()])+\))?)*)`}${o ? `(?:, ?(?${l}(?:global|local|active|collection)))?` : ''}}}`,
    n ? 'g' : '',
  );
};
exports.escapeAngleBrackets = function (e) {
  if (e) {
    return e.replace(/</g, '&lt;').replace(/>/g, '&gt;');
  } else {
    return '';
  }
};
(function (e) {
  e.AuthorizationCode = 'authorization_code';
  e.AuthorizationCodeWithPkce = 'authorization_code_with_pkce';
  e.ClientCredentials = 'client_credentials';
  e.Password = 'password';
  e.Implicit = 'implicit';
})((exports.grantTypeEnum ||= {}));
exports.getRandomVariableRegex = function (e, n = false) {
  if (
    e == exports.RandomVariableTag.RandomNumber ||
    e == exports.RandomVariableTag.Number
  ) {
    return new RegExp(`({{#${e}(?:, ?(?:[0-9])+ ?)*}})`, 'g');
  }
  if (e == exports.RandomVariableTag.Enum) {
    return new RegExp(`({{#${e}(?:, ?(?:[^}}])+ ?)*}})`, 'g');
  }
  if (
    e == exports.RandomVariableTag.Date ||
    e == exports.RandomVariableTag.DateISO
  ) {
    let o = n ? '<format>' : ':';
    let i = n ? '<modify>' : ':';
    let a = n ? '' : 'g';
    let r =
      e == exports.RandomVariableTag.DateISO
        ? ''
        : `(?${o}, ?'(?:[^a-zA-Z0-9]|X|Y|M|D|h|m|s|f)+' ?)?`;
    return new RegExp(
      `({{#${e}${r}(?${i}, ?{ ?(?:(?:[^a-zA-Z0-9]|year|mon|day|hour|min|sec) ?: ?-?[0-9]+,? ?)+} ?)?}})`,
      a,
    );
  }
  return new RegExp(`({{#${e}}})`, 'g');
};
exports.bytesToMb = function (e) {
  return e / 1048576;
};
exports.getSelectWidth = function (e) {
  return 1.5 + e.length * 1 + 'rem';
};
exports.fixJsonString = function (e) {
  let t = false;
  try {
    JSON.parse(e);
    t = true;
  } catch (e) {}
  if (t) {
    return e;
  } else {
    return e
      .replace(/([\$w]+)\s*:/g, function (e, t) {
        return '"' + t + '":';
      })
      .replace(/'([^']+)'/g, function (e, t) {
        return '"' + t + '"';
      });
  }
};
exports.escapeRegExp = function (e) {
  return e.replace(/[-/\^$*+?.()|[]{}]/g, '$&');
};
},
/* 8: collection-settings/commands.js */
function (module, exports, require) {
exports.Commands = {
  ContentChanged: 'content-changed',
  UpdateEnvVarList: 'update-env-var-list',
  PreReqDropdown: 'pre-req-downdown',
  Codegen: 'codegen',
  GenerateTypes: 'gen-types',
  InitCodegen: 'init-codegen',
  InitCustomFunctions: 'init-cus-funs',
  Response: 'response',
  RequestSaved: 'req-saved',
  Save: 'save',
  SendRequest: 'send-request',
  CancelRequest: 'cancel-request',
  ClearCookie: 'clear-cookie',
  ManageCookie: 'manage-cookie',
  ImportCurl: 'import-curl',
  DownloadFile: 'download-file',
  MarkdownToHtml: 'md-html',
  OpenInCode: 'open-in-code',
  XmlToJson: 'xml-to-json',
  FormatJson: 'format-json',
  FormatGql: 'format-gql',
  FormatXml: 'format-xml',
  ImportRawValues: 'import-raw-values',
  UpdateBody: 'update-body',
  SaveHtmlView: 'save-html-view',
  EscapeKey: 'escape-key',
  OpenSetMarkdown: 'open-set-md',
  EnableGit: 'enable-git',
  AuthImplicit: 'auth-implicit',
  AuthPassword: 'auth-password',
  AuthCode: 'auth-code',
  AuthCodePkce: 'auth-code-pkce',
  AuthCredentials: 'auth-credentials',
  Oauth2Complete: 'oauth2-complete',
  OauthTokenRefresh: 'oauth-tk-refresh',
  OauthCustomToken: 'oauth-custom-token',
};
},
/* 9: collection-settings/headers.js */
function (module, exports, require) {
const autocomplete = require(10);
const utils = require(5);
const domUtils = require(4);
const sharedConstants = require(7);
const commands = require(8);
const commonUtils = require(3);
let constants = {
  HeaderName: '.hd-name',
  HeaderValue: '.hd-value',
  HeaderCheckbox: '.hd-checkbox',
  HeadersDataScript: '#_headers-script',
  None: 'none',
  HeaderItem: '.header-item',
  DeleteRowIcon: '.icon-del-hd',
  BeforeEnd: 'beforeend',
  HeaderTabContent: '#header-tab-content',
  RawHeadersCheckbox: '#cbox-raw-hd',
  TabHeaders: '._tab-headers',
  RawHeadersInput: '#input-raw-headers',
  RequestMessageClick: '._req-msg-clk',
  DataMessageAttribute: 'data-msg',
  DisabledPrefix: '~',
};
var headerTabContent = (0, domUtils.querySelector)(constants.HeaderTabContent);
var rawHeadersCheckbox = (0, domUtils.querySelector)(
  constants.RawHeadersCheckbox,
);
var headersTab = (0, domUtils.querySelector)(constants.TabHeaders);
var rawHeadersInput = (0, domUtils.querySelector)(constants.RawHeadersInput);
function headerRowHtml(e = '', t = '', n = false) {
  return `<div class="input-row header-item drag-row" draggable="true">
                                <input tabindex="-1" type="checkbox" ${n ? '' : 'checked="true"'} class="input-cbox hd-checkbox disable-drop">
                                <div class="autocomplete fixed">
                                    <div contenteditable="plaintext-only" class="input-editable form-input input-name hd-name disable-drop disable-drag" placeholder="header" title="header name" type="text">${e}</div>
                                </div>
                                <div class="autocomplete fixed">
                                    <div contenteditable="plaintext-only" class="input-editable form-input input-value hd-value disable-drop" placeholder="value" title="value" type="text">${(0, commonUtils.escapeAmpersands)(t)}</div>
                                </div>
                                <div title="delete" class="icon-del icon-del-hd disable-drop" ></div>
                            </div>`;
}
function readHeaderRows() {
  let e = [];
  (0, domUtils.querySelectorAll)(
    `${constants.HeaderTabContent} ${constants.HeaderItem}`,
  ).forEach((t) => {
    let n = t.find(constants.HeaderCheckbox).checked;
    let o = t.find(constants.HeaderName).innerText;
    let i = t.find(constants.HeaderValue).innerText;
    if (o) {
      let t = !n || undefined;
      e.push({
        name: o,
        value: i,
        isDisabled: t,
      });
    }
  });
  return e;
}
function renderHeaders(e) {
  let t = '';
  if (e && e.length > 0) {
    e.forEach((e) => {
      t += headerRowHtml(
        e.name,
        (0, sharedConstants.escapeAngleBrackets)(e.value),
        e.isDisabled,
      );
    });
  }
  t += headerRowHtml();
  headerTabContent.innerHTML = t;
  updateHeaderCount();
}
function parseRawHeaders() {
  var e = rawHeadersInput.value;
  if (!e) {
    return;
  }
  let t = [];
  e.split('\n').forEach((e) => {
    if (e) {
      let n = e.indexOf(':');
      let o = n > -1 ? e.substring(0, n) : e;
      let i = n > -1 ? e.substring(n + 1) : '';
      let a = {};
      if (o.startsWith(constants.DisabledPrefix)) {
        o = o.substring(1);
        a.isDisabled = true;
      }
      a.name = o.trim();
      a.value = i.trim();
      t.push(a);
    }
  });
  renderHeaders(t);
}
function updateHeaderCount() {
  let e = 0;
  (0, domUtils.querySelectorAll)(
    `${constants.HeaderTabContent} ${constants.HeaderItem}`,
  ).forEach((t) => {
    let n = t.find(constants.HeaderCheckbox).checked;
    if (t.find(constants.HeaderName).innerText && n) {
      e++;
    }
  });
  (0, utils.setTabCount)(headersTab, e);
}
exports.getHeaders = function () {
  if (rawHeadersCheckbox?.checked) {
    parseRawHeaders();
  }
  let e = readHeaderRows();
  updateHeaderCount();
  return e;
};
if (rawHeadersCheckbox) {
  (0, domUtils.addEventListener)(
    domUtils.EventName.Change,
    function (e) {
      if (e.target.checked) {
        rawHeadersInput.show();
        headerTabContent.hide();
        (function () {
          var e = readHeaderRows();
          let t = '';
          e.forEach((e) => {
            let n = e.isDisabled ? constants.DisabledPrefix : '';
            t += `${n}${e.name}: ${e.value}
`;
          });
          rawHeadersInput.value = t;
        })();
      } else {
        rawHeadersInput.hide();
        headerTabContent.show();
        parseRawHeaders();
      }
    },
    rawHeadersCheckbox,
  );
}
(0, domUtils.addEventListener)(domUtils.EventName.Input, function (e) {
  let t = e.target;
  if (
    t.matchesSelector(constants.HeaderName) ||
    t.matchesSelector(constants.HeaderValue)
  ) {
    var n = t.closest(constants.HeaderItem);
    var o = n?.parentNode;
    if (n === o.lastElementChild) {
      o.insertAdjacentHTML(constants.BeforeEnd, headerRowHtml());
    }
    updateHeaderCount();
  }
});
(0, domUtils.addEventListener)(domUtils.EventName.Click, function (e) {
  let t = e.target;
  if ((0, domUtils.matchesSelector)(t, constants.DeleteRowIcon)) {
    var n = t.closest(constants.HeaderItem);
    n?.remove();
    updateHeaderCount();
    document.dispatchEvent(new CustomEvent(utils.CustomEvent.RowDeleted));
  }
  if ((0, domUtils.matchesSelector)(t, constants.HeaderCheckbox)) {
    updateHeaderCount();
  }
  if (false) {
  }
});
(0, autocomplete.setupAutocomplete)(constants.HeaderName, utils.headerNameList);
(0, autocomplete.setupAutocomplete)(
  constants.HeaderValue,
  utils.contentTypeList,
);
(function () {
  let e = (0, domUtils.querySelector)(constants.HeadersDataScript);
  var t = e.innerHTML;
  t = t || domUtils.EmptyJson.EmptyArray;
  let n = (0, domUtils.parseJson)(t);
  e.remove();
  renderHeaders(n);
})();
},
/* 10: collection-settings/autocomplete.js */
function (module, exports, require) {
const utils = require(5);
const domUtils = require(4);
let divTag = 'div';
let doc = document;
exports.setupAutocomplete = function (e, t) {
  const n = new Event(domUtils.EventName.Input, {
    bubbles: true,
  });
  var l;
  function c(e) {
    if (e) {
      (function (e) {
        for (var t = 0; t < e.length; t++) {
          e[t].removeClass(utils.AutocompleteClass.Active);
        }
      })(e);
      if (l >= e.length) {
        l = 0;
      }
      if (l < 0) {
        l = e.length - 1;
      }
      e[l].addClass(utils.AutocompleteClass.Active);
    }
  }
  function s(e) {
    for (
      var t = doc.getElementsByClassName(utils.AutocompleteClass.Items), n = 0;
      n < t.length;
      n++
    ) {
      if (e != t[n]) {
        t[n].parentNode?.removeChild(t[n]);
      }
    }
  }
  (0, domUtils.addEventListener)(domUtils.EventName.Input, function (c) {
    var u = c.target;
    if (u.matchesSelector(e)) {
      var d;
      var p;
      var v;
      var f = u.isContentEditable ? u.innerText : u.value;
      s(u);
      if (f) {
        l = -1;
        (d = doc.createElement(divTag)).setAttr(
          'id',
          utils.AutocompleteClass.List,
        );
        d.setAttr('class', utils.AutocompleteClass.Items);
        if (u.parentNode.hasClass('fixed')) {
          d.setAttr('style', `width: ${u.offsetWidth}px`);
        }
        u.parentNode?.appendChild(d);
        var m = 0;
        for (v = 0; v < t.length; v++) {
          var h = t[v].toLowerCase().indexOf(f.toLowerCase());
          if (h > -1) {
            if (m >= 6) {
              return;
            }
            p = doc.createElement(divTag);
            var b = t[v].substring(h, h + f.length);
            p.innerHTML = t[v].replace(b, `<strong>${b}</strong>`);
            p.innerHTML += "<input type='hidden' value='" + t[v] + "'>";
            p.addEventListener(domUtils.EventName.Click, function (e) {
              let t = this.getElementsByTagName('input')[0].value;
              if (u.isContentEditable) {
                u.innerText = t;
              } else {
                u.value = t;
              }
              u.dispatchEvent(n);
              s();
            });
            d.appendChild(p);
            m++;
          }
        }
      }
    }
  });
  (0, domUtils.addEventListener)(domUtils.EventName.KeyDown, function (t) {
    if (t.target.matchesSelector(e)) {
      var n = doc.getElementById(utils.AutocompleteClass.List);
      n &&= n.getElementsByTagName(divTag);
      if (t.key == 'ArrowDown') {
        l++;
        c(n);
      } else if (t.key == 'ArrowUp') {
        l--;
        c(n);
      } else if (t.key == 'Enter') {
        t.preventDefault();
        if (l > -1 && n) {
          n[l].click();
          t.stopImmediatePropagation();
        }
      }
    }
  });
  (0, domUtils.addEventListener)(domUtils.EventName.Click, function (e) {
    s(e.target);
  });
};
},
/* 11: collection-settings/tests.js */
function (module, exports, require) {
const autocomplete = require(10);
const utils = require(5);
const domUtils = require(4);
const commonUtils = require(3);
const sharedConstants = require(7);
const preRequest = require(12);
let constants = {
  TestValue: '.test-value',
  TestType: '.test-type',
  TestRow: '.test-row',
  TestAction: '.test-action',
  TestHeader: '.test-header',
  JsonQuery: 'json-query',
  TestJsonQuery: '.test-json-query',
  DeleteRowIcon: '.icon-del-test',
  Escape: 'Escape',
  WrapperSuffix: '-wrapper',
  SetToOption: '.setto',
  SetTo: 'setto',
  FalseValue: 'false',
  TrueValue: 'true',
  None: 'none',
  Block: 'block',
  HiddenAttribute: 'hidden',
  DraggableAttribute: 'data-draggable',
  Draggable: 'draggable',
  BeforeEnd: 'beforeend',
  EnvInput: 'env-input',
  EnvValue: 'env-value',
  EnvScope: '_env-scope',
  JsonPrefix: 'json.',
  VariableTemplate: '{{variable}}',
  CustomHeader: 'custom-header',
  SetEnvVar: 'set-env-var',
  TestsTabContent: '#test-tab-content',
  TestsDataScript: '#_tests-data-script',
  PostRequestData: '#post-request-data',
  FilterSelect: '#select-post-filter',
  ScriptTab: '._tab-test',
  PostScriptTab: '._tab-post-script',
  HiddenStyle: 'display:none',
};
var postScriptEditor;
var selectedFilter;
var testTabContent = (0, domUtils.querySelector)(constants.TestsTabContent);
var testsTab = (0, domUtils.querySelector)(constants.ScriptTab);
var postScriptTab = (0, domUtils.querySelector)(constants.PostScriptTab);
var filterSelect = (0, domUtils.querySelector)(constants.FilterSelect);
function testRowHtml(e = '', t = '', n = '', o = '', i = false) {
  let a =
    e == constants.CustomHeader ||
    e == constants.JsonQuery ||
    e == constants.SetEnvVar
      ? constants.HiddenStyle
      : '';
  let l = e == constants.CustomHeader ? '' : constants.HiddenStyle;
  let c =
    e == constants.JsonQuery || e == constants.SetEnvVar
      ? ''
      : constants.HiddenStyle;
  let u = e == constants.SetEnvVar ? constants.EnvInput : '';
  let d =
    e == constants.SetEnvVar
      ? `${constants.EnvValue} ${constants.EnvScope}`
      : '';
  let p =
    e == constants.CustomHeader ? (0, commonUtils.escapeDoubleQuotes)(t) : '';
  let v =
    e == constants.JsonQuery || e == constants.SetEnvVar
      ? (0, commonUtils.escapeDoubleQuotes)(t)
      : constants.JsonPrefix;
  let f = e == constants.SetEnvVar ? '' : constants.HiddenAttribute;
  return `<div class="input-row test-row drag-row" draggable="${i}">
                                    <select style="${a}" required class="form-input test-type disable-drop" name="test-type">
                                        <option value="">select</option>
                                        <option ${e === 'res-code' ? 'selected' : ''} value="res-code">ResponseCode</option>
                                        <option ${e === 'res-body' ? 'selected' : ''} value="res-body">ResponseBody</option>
                                        <option ${e === 'res-time' ? 'selected' : ''} value="res-time">ResponseTime</option>
                                        <option ${e === 'Content-Type' ? 'selected' : ''} value="Content-Type">Content-Type</option>
                                        <option ${e === 'Content-Length' ? 'selected' : ''} value="Content-Length">Content-Length</option>
                                        <option ${e === 'Content-Encoding' ? 'selected' : ''} value="Content-Encoding">Content-Encoding</option>
                                        <option ${e === constants.CustomHeader ? 'selected' : ''} value="custom-header">Header</option>
                                        <option ${e === constants.JsonQuery ? 'selected' : ''} value="json-query">Json Query</option>
                                        <option ${e === constants.SetEnvVar ? 'selected' : ''} value="set-env-var">Set Env Variable</option>
                                    </select>
                                    <div class="autocomplete test-header-wrapper" style="${l}">
                                        <input type="text" class="form-input test-header disable-drop" placeholder="header name" value="${p}" />
                                    </div>
                                    <div class="autocomplete test-json-query-wrapper" style="${c}">
                                        <input type="text" class="form-input test-json-query disable-drop disable-drag ${u}" placeholder="json query" value="${v}" />
                                    </div>
                                    <select required class="form-input test-action disable-drop" name="test-action">
                                        <option value="">action</option>
                                        <option ${n === 'equal' ? 'selected' : ''} value="equal">equal</option>
                                        <option ${n === 'notequal' ? 'selected' : ''} value="notequal">notEqual</option>
                                        <option ${n === 'contains' ? 'selected' : ''} value="contains">contains</option>
                                        <option ${n === 'notcontains' ? 'selected' : ''} value="notcontains">notContains</option>
                                        <option ${n === 'count' ? 'selected' : ''} value="count">count</option>
                                        <option ${n === 'istype' ? 'selected' : ''} value="istype">isType</option>
                                        <option ${n === 'isjson' ? 'selected' : ''} value="isjson">isJSON</option>
                                        <option ${n === 'regex' ? 'selected' : ''} value="regex">regex</option>
                                        <option ${n === 'schema' ? 'selected' : ''} value="schema">schema</option>
                                        <option class="setto" ${f} ${n === 'setto' ? 'selected' : ''} value="setto">setTo</option>
                                        <option ${n === '<' ? 'selected' : ''} value="<"><</option>
                                        <option ${n === '<=' ? 'selected' : ''} value="<="><=</option>
                                        <option ${n === '>' ? 'selected' : ''} value=">">></option>
                                        <option ${n === '>=' ? 'selected' : ''} value=">=">>=</option>                                       
                                    </select>
                                    <div class="autocomplete fixed test-value-wrapper">
                                        <div contenteditable="plaintext-only" class="input-editable form-input disable-drop test-value ${d}" placeholder="value" title="value" type="text">${o}</div>
                                    </div>
                                    <div title="delete" class="icon-del icon-del-test disable-drop"></div>
                                </div>`;
}
function updateTabCount() {
  let e = 0;
  document
    .querySelectorAll(`${constants.TestsTabContent} ${constants.TestRow}`)
    .forEach((t) => {
      if (t.find(constants.TestType).value) {
        e++;
      }
    });
  let t = filterSelect.value ? 1 : 0;
  let n = postScriptEditor.getValue() ?? '';
  if (e == 0) {
    e = t;
    e = e > 0 ? e : n ? 1 : 0;
  }
  (0, utils.setTabCount)(testsTab, e);
  (0, utils.setTabCount)(postScriptTab, n ? 1 : 0);
}
function onInput(e) {
  var t = e.target;
  if (t.matchesSelector(constants.TestType)) {
    let e = t.closest(constants.TestRow);
    var n = t.value;
    if (n == constants.CustomHeader) {
      t.style.display = constants.None;
      e.find(
        `${constants.TestHeader}${constants.WrapperSuffix}`,
      ).style.display = constants.Block;
      e.find(constants.TestHeader).focus();
      e.find(constants.TestHeader).setSelectionRange(100, 100);
    } else if (n == constants.JsonQuery) {
      t.style.display = constants.None;
      e.find(
        `${constants.TestJsonQuery}${constants.WrapperSuffix}`,
      ).style.display = constants.Block;
      e.find(constants.TestJsonQuery).focus();
      e.find(constants.TestJsonQuery).setSelectionRange(100, 100);
    } else if (n == constants.SetEnvVar) {
      t.style.display = constants.None;
      e.find(
        `${constants.TestJsonQuery}${constants.WrapperSuffix}`,
      ).style.display = constants.Block;
      e.find(constants.TestJsonQuery).focus();
      e.find(constants.TestJsonQuery).addClass(constants.EnvInput);
      e.find(constants.TestJsonQuery).setSelectionRange(100, 100);
      e.find(constants.SetToOption).removeAttribute(constants.HiddenAttribute);
      e.find(constants.TestAction).value = constants.SetTo;
      e.find(constants.TestValue).innerText = constants.VariableTemplate;
      e.find(constants.TestValue).addClass(constants.EnvValue);
      e.find(constants.TestValue).addClass(constants.EnvScope);
    }
  }
  if (
    t.matchesSelector(constants.TestType) ||
    t.matchesSelector(constants.TestValue)
  ) {
    var o = t.closest(constants.TestRow);
    var i = o.parentNode;
    if (o === i.lastElementChild) {
      let e =
        testTabContent.getAttr(constants.DraggableAttribute) ||
        constants.FalseValue;
      o.setAttr(constants.Draggable, e);
      i.insertAdjacentHTML(constants.BeforeEnd, testRowHtml());
      updateTabCount();
    }
  }
  if (t.matchesSelector(constants.FilterSelect)) {
    selectedFilter = filterSelect.value;
    updateTabCount();
  }
}
exports.getTests = function () {
  let e = [];
  (0, domUtils.querySelectorAll)(
    `${constants.TestsTabContent} ${constants.TestRow}`,
  ).forEach((t) => {
    let n = t.find(constants.TestType).value;
    let o = t.find(constants.TestAction).value;
    let i = t.find(constants.TestValue).innerText;
    if (n && o) {
      let a = '';
      if (n == constants.CustomHeader) {
        a = t.find(constants.TestHeader).value;
      }
      if (n == constants.JsonQuery || n == constants.SetEnvVar) {
        a = t.find(constants.TestJsonQuery).value;
      }
      e.push({
        type: n,
        custom: a,
        action: o,
        value: i,
      });
    }
  });
  return e;
};
exports.getPostRequest = function () {
  let e = filterSelect.value;
  let t = postScriptEditor.getValue() || undefined;
  let n = {};
  updateTabCount();
  if (e || t) {
    n.runFilters = e ? [e] : undefined;
    n.inlineScripts = t
      ? [
          {
            script: t.split('\n'),
          },
        ]
      : undefined;
    return n;
  }
};
(0, domUtils.addEventListener)(domUtils.EventName.KeyDown, function (e) {
  var t = e.target;
  if (
    e.key == constants.Escape &&
    (t.matchesSelector(constants.TestHeader) ||
      t.matchesSelector(constants.TestJsonQuery))
  ) {
    var n = t.closest(constants.TestRow);
    n.find(constants.TestType).style.display = constants.Block;
    n.find(constants.TestType).value = '';
    n.find(constants.TestAction).value = '';
    n.find(constants.TestValue).innerText = '';
    if (t.matchesSelector(constants.TestHeader)) {
      n.find(
        `${constants.TestHeader}${constants.WrapperSuffix}`,
      ).style.display = constants.None;
      n.find(constants.TestHeader).value = '';
    }
    if (t.matchesSelector(constants.TestJsonQuery)) {
      n.find(
        `${constants.TestJsonQuery}${constants.WrapperSuffix}`,
      ).style.display = constants.None;
      n.find(constants.TestJsonQuery).value = constants.JsonPrefix;
      n.find(constants.SetToOption).setAttr(
        constants.HiddenAttribute,
        constants.TrueValue,
      );
      n.find(constants.TestValue).removeClass(constants.EnvValue);
      n.find(constants.TestValue).removeClass(constants.EnvScope);
      n.find(constants.TestJsonQuery).removeClass(constants.EnvInput);
    }
  }
});
(0, domUtils.addEventListener)(domUtils.EventName.Change, onInput);
(0, domUtils.addEventListener)(domUtils.EventName.Input, onInput);
(0, domUtils.addEventListener)(domUtils.EventName.Click, function (e) {
  var t = e.target;
  if (t.matchesSelector(constants.DeleteRowIcon)) {
    t.closest(constants.TestRow).remove();
    updateTabCount();
    document.dispatchEvent(new CustomEvent(utils.CustomEvent.RowDeleted));
  }
});
(0, autocomplete.setupAutocomplete)(constants.TestValue, utils.typeValueList);
(0, autocomplete.setupAutocomplete)(constants.TestHeader, utils.headerNameList);
(0, domUtils.addEventListener)(utils.CustomEvent.EnvUpdated, function (e) {
  let t = e.detail.fList;
  let n = filterSelect.value;
  n ||= selectedFilter;
  (0, preRequest.fillFilterDropdown)(filterSelect, t, n);
});
(function () {
  let e = (0, domUtils.querySelector)(constants.TestsDataScript);
  let t = e.innerHTML || domUtils.EmptyJson.EmptyArray;
  let n = (0, domUtils.parseJson)(t);
  e.remove();
  let o =
    testTabContent.getAttr(constants.DraggableAttribute) ===
    constants.TrueValue;
  let r = '';
  if (n) {
    n.forEach((e) => {
      r += testRowHtml(
        e.type,
        e.custom,
        e.action,
        (0, sharedConstants.escapeAngleBrackets)(e.value),
        o,
      );
    });
  }
  r += testRowHtml();
  testTabContent.innerHTML = r;
  let v = (0, domUtils.querySelector)(constants.PostRequestData);
  t = v.innerHTML || domUtils.EmptyJson.EmptyObject;
  let f = (0, domUtils.parseJson)(t);
  v.remove();
  if ((selectedFilter = f.runFilters ? f.runFilters[0] : '')) {
    (0, preRequest.fillFilterDropdown)(
      filterSelect,
      [selectedFilter],
      selectedFilter,
    );
  }
  let g = f.inlineScripts ? f.inlineScripts[0]?.script.join('\n') : '';
  postScriptEditor = ace.edit('post-script-editor');
  (0, utils.applyEditorConfig)(postScriptEditor, true);
  postScriptEditor.getSession().setUseWorker(true);
  postScriptEditor.setValue(g);
  postScriptEditor.clearSelection();
  postScriptEditor.session.on('changeMode', function (e, t) {
    if (t.getMode().$id === 'ace/mode/javascript' && t.$worker) {
      t.$worker.send('changeOptions', [
        {
          asi: true,
        },
      ]);
    }
  });
  postScriptEditor.getSession().setMode('ace/mode/javascript');
  updateTabCount();
})();
},
/* 12: collection-settings/pre-request.js */
function (module, exports, require) {
const domUtils = require(4);
const utils = require(5);
const preRequestCondition = require(13);
const commands = require(8);
let doc = document;
let constants = {
  DragEnd: 'dragend',
  TriggerDropdown: '.pre-trigger-dropdown',
  TriggerInput: '.pre-trigger-input',
  RequestDropdown: '.pre-req-dropdown',
  CollectionDropdown: '.pre-col-dropdown',
  PreRequestContent: '#pre-request-content',
  PreTab: '._tab-pre',
  PreReqRow: '.pre-req-row',
  AddButton: '#btn-pre-add',
  PreRequestDataScript: '#pre-request-data',
  BeforeEnd: 'beforeend',
  DeleteRowIcon: '.icon-del-pre',
  Legend: 'legend',
  RequestLabel: 'Request:',
  RequestIdAttribute: 'data-reqid',
  RequestButton: '#btn-request',
  VariableTemplate: '{{variable}}',
  VariableTemplateExample: '{{variable}}>5',
  FilterSelect: '#select-pre-filter',
  ClearCookiesCheckbox: '#cbox-clear-cookies',
  SkipRequestInput: '#skip-request',
  Five: '5',
  None: 'none',
  PreScriptTab: '._tab-pre-script',
};
var preScriptEditor;
var collectionList;
var requestList;
var selectedFilter;
var preRequestContent = (0, domUtils.querySelector)(
  constants.PreRequestContent,
);
var preTab = (0, domUtils.querySelector)(constants.PreTab);
var preScriptTab = (0, domUtils.querySelector)(constants.PreScriptTab);
var filterSelect = (0, domUtils.querySelector)(constants.FilterSelect);
var clearCookiesCheckbox = (0, domUtils.querySelector)(
  constants.ClearCookiesCheckbox,
);
function requestDropdownHtml(e, t) {
  let n =
    (0, domUtils.querySelector)(constants.RequestButton)?.getAttr(
      constants.RequestIdAttribute,
    ) || '';
  let i = requestList.filter((t) => t.colId == e);
  let a = '<option value="">Select Request</option>';
  i.forEach((e) => {
    if (n && e.reqId == n) {
      return;
    }
    let o = t == e.reqId ? 'selected' : '';
    a += `<option ${o} value="${e.reqId}">${e.name} </option>`;
  });
  return `<select data-col-id="" required class="form-input placeholder pre-req-dropdown disable-drop">
                        ${a} 
                    </select>`;
}
function preRequestRowHtml(
  e = '',
  t = '',
  n = preRequestCondition.PreReqCondition.RunAlways,
  o = '',
  i,
) {
  let r =
    n == preRequestCondition.PreReqCondition.RunWhenVarEmpty ||
    n == preRequestCondition.PreReqCondition.RunWhenVarHasValue ||
    n == preRequestCondition.PreReqCondition.RunEveryMinutes
      ? ''
      : 'display:none';
  return `<fieldset class="pre-req-row drag-row" draggable="true">
                        <div class="drop-highlight"></div>
                        <legend>Request${i ? `: ${i}` : ''}</legend>                       
                        <div class="form-row">
                            <label>Collection</label>
                            ${(function (e) {
                              let t =
                                '<option value="">Select Collection</option>';
                              collectionList.forEach((n) => {
                                let o = e == n.colId ? 'selected' : '';
                                t += `<option ${o} value="${n.colId}">${n.name} </option>`;
                              });
                              return `<select data-col-id="" required class="form-input placeholder pre-col-dropdown disable-drop">
                        ${t} 
                    </select>`;
                            })(e)}                                   
                        </div>
                        <div class="form-row">
                            <label>Request</label>
                            ${requestDropdownHtml(e, t)}                          
                        </div>                   
                        <div class="form-row">
                            <label>Condition</label>
                            <select name="trigger-condition" required class="form-input placeholder pre-trigger-dropdown disable-drop">
                                <option ${n === preRequestCondition.PreReqCondition.RunAlways ? 'selected' : ''} value="run-always">Run Always</option>
                                <option ${n === preRequestCondition.PreReqCondition.RunOnce ? 'selected' : ''} value="run-once">Run Only Once</option>
                                <option ${n === preRequestCondition.PreReqCondition.RunEveryMinutes ? 'selected' : ''} value="run-mins">Run Every X Mins</option>
                                <option ${n === preRequestCondition.PreReqCondition.RunWhenVarEmpty ? 'selected' : ''} value="run-var-empty">When Variable Is Empty</option>
                                <option ${n === preRequestCondition.PreReqCondition.RunWhenVarHasValue ? 'selected' : ''} value="run-var-value">When Variable Value</option>
                            </select>
                            <div style="${r}" contenteditable="plaintext-only" class="input-editable form-input pre-trigger-input disable-drop" placeholder="value" title="value" type="text">${o}</div>
                        </div>
                        <div title="delete" class="icon-del icon-del-pre disable-drop"></div>
                    </fieldset>`;
}
function updateTabCount() {
  let e = 0;
  (0, domUtils.querySelectorAll)(
    `${constants.PreRequestContent} ${constants.PreReqRow}`,
  ).forEach((t) => {
    let n = t.find(constants.RequestDropdown)?.value;
    let o = t.find(constants.CollectionDropdown)?.value;
    if (n && o) {
      e++;
    }
  });
  let t = filterSelect.value || clearCookiesCheckbox.checked ? 1 : 0;
  let n = preScriptEditor.getValue() ?? '';
  if (e == 0) {
    e = t;
    e = e > 0 ? e : n ? 1 : 0;
  }
  (0, utils.setTabCount)(preTab, e);
  (0, utils.setTabCount)(preScriptTab, n ? 1 : 0);
}
function renumberRows() {
  (0, domUtils.querySelectorAll)(
    `${constants.PreRequestContent} ${constants.PreReqRow}`,
  ).forEach((e, t) => {
    e.find(constants.Legend).innerHTML = `${constants.RequestLabel}  ${t + 1}`;
  });
}
function fillFilterDropdown(e, t, n) {
  let o = (function (e, t) {
    let n = '<option value="">Select Filter</option>';
    e.forEach((e) => {
      n += `<option ${e == t ? 'selected' : ''} value="${e}">${e}</option>`;
    });
    return n;
  })(t, n);
  e.innerHTML = o;
}
exports.getPreRequest = function () {
  let e = [];
  (0, domUtils.querySelectorAll)(
    `${constants.PreRequestContent} ${constants.PreReqRow}`,
  ).forEach((t) => {
    let n = t.find(constants.RequestDropdown).value;
    let o = t.find(constants.CollectionDropdown).value;
    let i = t.find(constants.TriggerDropdown).value;
    let a = t.find(constants.TriggerInput).innerText;
    if (n && o) {
      e.push({
        reqId: n,
        colId: o,
        triggerCondition: i,
        triggerValue: a,
      });
    }
  });
  let t = filterSelect.value;
  let n = !!clearCookiesCheckbox.checked || undefined;
  let i =
    !!(0, domUtils.querySelector)(constants.SkipRequestInput) || undefined;
  let a = preScriptEditor.getValue() || undefined;
  updateTabCount();
  if (e.length > 0 || t || n || a || i) {
    let o = {
      runFilters: t ? [t] : undefined,
      runRequests: e.length > 0 ? e : undefined,
      options:
        n || i
          ? {
              clearCookies: n,
              skipRequest: i,
            }
          : undefined,
    };
    o.inlineScripts = a
      ? [
          {
            script: a.split('\n'),
          },
        ]
      : undefined;
    return o;
  }
};
exports.handleMessage = function (e) {
  const t = e.data;
  if (t.command === commands.Commands.PreReqDropdown) {
    let e = t.data;
    collectionList = e.colList;
    requestList = e.reqList;
    (function () {
      let e = (0, domUtils.querySelector)(constants.PreRequestDataScript);
      let t = e.innerHTML || domUtils.EmptyJson.EmptyObject;
      let n = (0, domUtils.parseJson)(t);
      e.remove();
      let a = n.runRequests?.length || 0;
      let r = '';
      if (n.runRequests) {
        n.runRequests.forEach((e, t) => {
          r += preRequestRowHtml(
            e.colId,
            e.reqId,
            e.triggerCondition,
            e.triggerValue,
            t + 1,
          );
        });
      }
      if (a == 0) {
        r += preRequestRowHtml();
      }
      if ((selectedFilter = n.runFilters ? n.runFilters[0] : '')) {
        fillFilterDropdown(filterSelect, [selectedFilter], selectedFilter);
      }
      preRequestContent.innerHTML = r;
      clearCookiesCheckbox.checked = n.options?.clearCookies || false;
      let l = n.inlineScripts ? n.inlineScripts[0]?.script.join('\n') : '';
      preScriptEditor = ace.edit('pre-script-editor');
      (0, utils.applyEditorConfig)(preScriptEditor, true);
      preScriptEditor.getSession().setUseWorker(true);
      preScriptEditor.setValue(l);
      preScriptEditor.clearSelection();
      preScriptEditor.session.on('changeMode', function (e, t) {
        if (t.getMode().$id === 'ace/mode/javascript' && t.$worker) {
          t.$worker.send('changeOptions', [
            {
              asi: true,
            },
          ]);
        }
      });
      preScriptEditor.getSession().setMode('ace/mode/javascript');
      updateTabCount();
    })();
  }
};
exports.fillFilterDropdown = fillFilterDropdown;
(0, domUtils.addEventListener)(constants.DragEnd, (e) => {
  renumberRows();
});
(0, domUtils.addEventListener)(domUtils.EventName.Input, function (e) {
  let t = e.target;
  if (t.matchesSelector(constants.CollectionDropdown)) {
    let e = t.closest(constants.PreReqRow).find(constants.RequestDropdown);
    if (e) {
      let n = t.value;
      if (n) {
        let t = requestDropdownHtml(n, undefined);
        e.outerHTML = t;
      }
    }
  }
  updateTabCount();
});
(0, domUtils.addEventListener)(domUtils.EventName.Click, function (e) {
  var t = e.target;
  if (t.matchesSelector(constants.DeleteRowIcon)) {
    t.closest(constants.PreReqRow).remove();
    updateTabCount();
    renumberRows();
    doc.dispatchEvent(new CustomEvent(utils.CustomEvent.RowDeleted));
  }
  if (t.matchesSelector(constants.AddButton)) {
    preRequestContent.insertAdjacentHTML(
      constants.BeforeEnd,
      preRequestRowHtml(),
    );
    renumberRows();
    updateTabCount();
  }
});
(0, domUtils.addEventListener)(domUtils.EventName.Change, function (e) {
  var t = e.target;
  if (t.matchesSelector(constants.TriggerDropdown)) {
    var n = t.value;
    let e = t.closest(constants.PreReqRow).find(constants.TriggerInput);
    if (n == preRequestCondition.PreReqCondition.RunWhenVarEmpty) {
      e.style.display = '';
      e.innerText = constants.VariableTemplate;
    } else if (n == preRequestCondition.PreReqCondition.RunWhenVarHasValue) {
      e.style.display = '';
      e.innerText = constants.VariableTemplateExample;
    } else if (n == preRequestCondition.PreReqCondition.RunEveryMinutes) {
      e.style.display = '';
      e.innerText = constants.Five;
    } else {
      e.style.display = constants.None;
      e.innerText = '';
    }
  }
  if (t.matchesSelector(constants.FilterSelect)) {
    selectedFilter = filterSelect.value;
    updateTabCount();
  }
});
(0, domUtils.addEventListener)(utils.CustomEvent.EnvUpdated, function (e) {
  let t = e.detail.fList;
  let n = filterSelect.value;
  n ||= selectedFilter;
  fillFilterDropdown(filterSelect, t, n);
});
},
/* 13: collection-settings/pre-request-condition.js */
function (module, exports, require) {
(function (e) {
  e.RunOnce = 'run-once';
  e.RunAlways = 'run-always';
  e.RunEveryMinutes = 'run-mins';
  e.RunWhenVarEmpty = 'run-var-empty';
  e.RunWhenVarHasValue = 'run-var-value';
})((exports.PreReqCondition ||= {}));
},
/* 14: collection-settings/env-var-helpers.js */
function (module, exports, require) {
const utils = require(5);
const domUtils = require(4);
const sharedConstants = require(7);
const commands = require(8);
const envVarHtml = require(15);
const commonUtils = require(3);
const editableHistory = require(16);
var doc = document;
var variableNames = [];
var systemVariableNames = [];
var functionNames = [];
let constants = {
  ParamName: '.param-name',
  ParamValue: '.param-value',
  InputEditable: '.input-editable',
  EnvScopeAttribute: '_env-scope',
  OpenTemplate: '{{',
  CloseTemplate: '}}',
  RequestUrlInput: '#req-url',
  EnvVarList: '#env-var-list',
  SystemVariableList: '#sys-var-list',
  ContentEditable: 'contenteditable',
};
new Event(domUtils.EventName.Input, {
  bubbles: true,
});
var requestUrlInput = (0, domUtils.querySelector)(constants.RequestUrlInput);
var envVarList = (0, domUtils.querySelector)(constants.EnvVarList);
var systemVariableList = (0, domUtils.querySelector)(
  constants.SystemVariableList,
);
function highlightVariables(e, t, n) {
  let o = e.textContent ?? '';
  o = o.replace(/\n/g, ' ');
  var i = (0, sharedConstants.escapeAngleBrackets)(o);
  t.forEach((t) => {
    var n = (0, sharedConstants.getVariablePlaceholderRegex)(
      t.name,
      true,
      false,
      false,
      functionNames,
    );
    if (e.hasClass(constants.EnvScopeAttribute)) {
      n = (0, sharedConstants.getVariablePlaceholderRegex)(
        t.name,
        true,
        true,
        false,
        functionNames,
      );
    }
    let a = o.match(n);
    if (a) {
      let e = [...new Set(a)];
      for (const n of e) {
        let e = n
          .replace(constants.OpenTemplate, '')
          .replace(constants.CloseTemplate, '');
        let o = new RegExp((0, sharedConstants.escapeRegExp)(n), 'g');
        i = i.replace(o, (0, envVarHtml.getVariableSpan)(e, t));
      }
    }
  });
  n.forEach((e) => {
    let t = (0, sharedConstants.getRandomVariableRegex)(e);
    if (o && o.match(t)) {
      let n = (0, envVarHtml.getVariableSpan)(e, undefined, true);
      i = i.replace(t, n);
    }
  });
  return (0, commonUtils.escapeAmpersands)(i);
}
function refreshHighlights(e) {
  let t = e || (0, domUtils.querySelectorAll)(constants.InputEditable);
  if (t.length > 0) {
    t.forEach((e) => {
      e.innerHTML = highlightVariables(e, variableNames, systemVariableNames);
    });
  }
}
function onInput(e) {
  let t = e.target;
  if (t.matchesSelector(constants.InputEditable)) {
    let e = (0, envVarHtml.getCaretOffset)(t);
    t.innerHTML = highlightVariables(t, variableNames, systemVariableNames);
    if (e >= 0) {
      (0, envVarHtml.restoreCaret)(e, t);
    }
  }
}
function dispatchLists(e = false) {
  let t = variableNames.map((e) => e.name);
  doc.dispatchEvent(
    new CustomEvent(utils.CustomEvent.EnvUpdated, {
      detail: {
        sList: systemVariableNames,
        eList: t,
        fList: functionNames,
        loadEvent: e,
      },
    }),
  );
}
exports.handleMessage = function (e) {
  const t = e.data;
  switch (t.command) {
    case commands.Commands.UpdateEnvVarList:
      variableNames = t.varList || [];
      functionNames = t.funcList || [];
      refreshHighlights();
      dispatchLists();
      break;
    case commands.Commands.InitCustomFunctions:
      if ((functionNames = t.funcList || []).length > 0) {
        refreshHighlights();
        dispatchLists();
      }
  }
};
if (requestUrlInput) {
  (0, domUtils.addEventListener)(
    utils.CustomEvent.ReqUrlChanged,
    onInput,
    requestUrlInput,
  );
  (0, domUtils.addEventListener)(utils.CustomEvent.ParamsChanged, function () {
    var e = (0, domUtils.querySelectorAll)(constants.ParamName);
    var t = (0, domUtils.querySelectorAll)(constants.ParamValue);
    refreshHighlights(e);
    refreshHighlights(t);
  });
}
(0, domUtils.addEventListener)(domUtils.EventName.Input, onInput);
editableHistory.default.register((e) => {
  e.innerHTML = highlightVariables(e, variableNames, systemVariableNames);
});
(function () {
  try {
    let e = envVarList.innerHTML ?? domUtils.EmptyJson.EmptyArray;
    let t = systemVariableList.innerHTML ?? domUtils.EmptyJson.EmptyArray;
    envVarList.remove();
    systemVariableList.remove();
    variableNames = (0, domUtils.parseJson)(e);
    systemVariableNames = (0, domUtils.parseJson)(t);
    refreshHighlights();
    dispatchLists(true);
  } catch (e) {}
})();
},
/* 15: collection-settings/env-var-html.js */
function (module, exports, require) {
const sharedConstants = require(7);
var win = window;
exports.getVariableSpan = function (e, t, n = false) {
  if (n) {
    return "<span class='env-var'>$1</span>";
  } else {
    return `<span class='env-var' title='${((i = t?.value), i ? i.replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/'/g, '&#39;').replace(/\$/g, '&#36;') : '')} &#013;(Env: ${t?.envName || ''})'>{{${(0, sharedConstants.escapeAngleBrackets)(e)}}}</span>`;
  }
  var i;
};
exports.getCaretOffset = function (e) {
  try {
    const t = win.getSelection().getRangeAt(0);
    const n = t.cloneRange();
    n.selectNodeContents(e);
    n.setEnd(t.endContainer, t.endOffset);
    return n.toString().length;
  } catch (e) {
    return -1;
  }
};
exports.restoreCaret = function e(t, n) {
  let o = n.childNodes;
  for (const n of o) {
    if (n.nodeType == Node.TEXT_NODE) {
      if (n.length >= t) {
        const e = document.createRange();
        const o = window.getSelection();
        e.setStart(n, t);
        e.collapse(true);
        o.removeAllRanges();
        o.addRange(e);
        return -1;
      }
      t -= n.length;
    } else if ((t = e(t, n)) < 0) {
      return t;
    }
  }
  return t;
};
},
/* 16: collection-settings/editable-history.js */
function (module, exports, require) {
const envVarHtml = require(15);
const domUtils = require(4);
const InputEvent = new Event(domUtils.EventName.Input, {
  bubbles: true,
});
class EditableHistory {
  static insertText(e) {
    if (!e) {
      return;
    }
    const t = document.getSelection()?.getRangeAt(0);
    t?.deleteContents();
    const n = document.createTextNode(e);
    t?.insertNode(n);
    t?.selectNodeContents(n);
    t?.collapse(false);
    const o = window.getSelection();
    o?.removeAllRanges();
    if (t) {
      o?.addRange(t);
    }
  }
  static getClipboardText(e) {
    return (e.originalEvent || e).clipboardData
      .getData('text/plain')
      .replace(/\r/g, '')
      .replace(/\n/g, ' ')
      .replace(/\s\s+/g, ' ')
      .trim();
  }
  static onPaste(e, t) {
    let n = e.target;
    if (
      (0, domUtils.matchesSelector)(n, domUtils.EditorConstants.InputEditable)
    ) {
      e.preventDefault();
      let l = this.getClipboardText(e);
      if (!l) {
        return;
      }
      EditableHistory.saveState(n, n.innerHTML);
      this.insertText(l);
      let c = (0, envVarHtml.getCaretOffset)(n);
      t(n);
      if (c >= 0) {
        (0, envVarHtml.restoreCaret)(c, n);
      }
      if (
        (0, domUtils.matchesSelector)(n, domUtils.EditorConstants.InputEditable)
      ) {
        n.dispatchEvent(InputEvent);
      }
    }
  }
  static onKeyDown(e) {
    let t = e.target;
    if (
      (!e.ctrlKey && !e.metaKey) ||
      (e.code !== domUtils.EditorConstants.KeyZ &&
        e.code !== domUtils.EditorConstants.KeyY) ||
      e.shiftKey
    ) {
      if (
        (!e.ctrlKey && !e.metaKey) ||
        (e.code !== domUtils.EditorConstants.KeyZ &&
          e.code !== domUtils.EditorConstants.KeyY) ||
        !e.shiftKey
      ) {
        if (!e.ctrlKey && !e.metaKey) {
          if (t.matchesSelector(domUtils.EditorConstants.InputEditable)) {
            EditableHistory.saveState(t, t.innerHTML);
          }
        }
      } else {
        e.preventDefault();
        e.stopPropagation();
        n = EditableHistory.redo(t);
        if (
          (0, domUtils.matchesSelector)(
            t,
            domUtils.EditorConstants.InputEditable,
          ) &&
          n
        ) {
          t.dispatchEvent(InputEvent);
        }
      }
    } else {
      e.preventDefault();
      e.stopPropagation();
      var n = EditableHistory.undo(t);
      if (
        (0, domUtils.matchesSelector)(
          t,
          domUtils.EditorConstants.InputEditable,
        ) &&
        n
      ) {
        t.dispatchEvent(InputEvent);
      }
    }
  }
  static register(e) {
    (0, domUtils.addEventListener)(domUtils.EventName.KeyDown, this.onKeyDown);
    (0, domUtils.addEventListener)(
      domUtils.EditorConstants.Paste,
      (t) => {
        this.onPaste(t, e);
      },
      window,
    );
  }
  static saveState(e, t) {
    let n = this.entries.find((t) => t.element === e);
    if (n) {
      n.state.undoStack.push(t);
    } else {
      let n = {
        element: e,
        state: {
          undoStack: [t],
          redoStack: [],
        },
      };
      this.entries.push(n);
    }
  }
  static undo(e) {
    let t = this.entries.find((t) => t.element === e);
    if (t) {
      let n = t.state;
      if (n.undoStack.length > 0) {
        n.redoStack.push(e.innerHTML);
        let t = n.undoStack.pop();
        e.innerHTML = t ?? '';
        this.moveCursorToEnd(e);
        e.focus();
        return true;
      }
    }
    return false;
  }
  static redo(e) {
    let t = this.entries.find((t) => t.element === e);
    if (t) {
      let n = t.state;
      if (n.redoStack.length > 0) {
        n.undoStack.push(e.innerHTML);
        let t = n.redoStack.pop();
        e.innerHTML = t ?? '';
        this.moveCursorToEnd(e);
        e.focus();
        return true;
      }
    }
    return false;
  }
  static moveCursorToEnd(e) {
    const t = document.createRange();
    const n = window.getSelection();
    t.setStart(e, e.childNodes.length);
    t.collapse(true);
    n?.removeAllRanges();
    n?.addRange(t);
  }
}
exports.default = EditableHistory;
EditableHistory.entries = [];
},
/* 17: collection-settings/docs.js */
function (module, exports, require) {
const utils = require(5);
const domUtils = require(4);
const commands = require(8);
exports.Docs = {
  DocsPreview: '#docs-preview',
  EditDocsButton: '#btn-edit-docs',
  DoneDocsButton: '#btn-done-docs',
  DocsTextarea: '#textarea-docs',
  ResDocsTab: '._tab-res-docs',
  NoDocsMessage: 'No documentation available',
  New: 'New',
};
var editDocsButton = (0, domUtils.querySelector)(exports.Docs.EditDocsButton);
var doneDocsButton = (0, domUtils.querySelector)(exports.Docs.DoneDocsButton);
var docsTab = (0, domUtils.querySelector)(exports.Docs.ResDocsTab);
var docsPreview = (0, domUtils.querySelector)(exports.Docs.DocsPreview);
var docsTextarea = (0, domUtils.querySelector)(exports.Docs.DocsTextarea);
exports.getDocs = function () {
  if (docsTextarea.value) {
    (0, utils.setTabCount)(docsTab, 1);
  } else {
    (0, utils.setTabCount)(docsTab, 0);
  }
  return docsTextarea.value || undefined;
};
exports.handleMessage = function (e) {
  const t = e.data;
  if (t.command === commands.Commands.MarkdownToHtml) {
    docsPreview.innerHTML = t.htmlText;
    docsTextarea.hide();
    docsPreview.show();
  }
};
(0, domUtils.addEventListener)(domUtils.EventName.Click, function (e) {
  let n = e.target;
  if ((0, domUtils.matchesSelector)(n, exports.Docs.EditDocsButton)) {
    docsTextarea.show();
    docsPreview.hide();
    editDocsButton.hide();
    doneDocsButton.show();
  }
  if ((0, domUtils.matchesSelector)(n, exports.Docs.DoneDocsButton)) {
    if (docsTextarea.value) {
      (0, domUtils.postMessage)({
        command: commands.Commands.MarkdownToHtml,
        docs: docsTextarea.value,
      });
    } else {
      docsPreview.innerHTML = '';
      docsPreview.innerHTML = exports.Docs.NoDocsMessage;
      docsTextarea.hide();
      docsPreview.show();
    }
    editDocsButton.show();
    doneDocsButton.hide();
  }
});
if (docsTextarea.value) {
  (0, domUtils.postMessage)({
    command: commands.Commands.MarkdownToHtml,
    docs: docsTextarea.value,
  });
  (0, utils.setTabCount)(docsTab, 1);
} else {
  docsPreview.innerHTML = exports.Docs.NoDocsMessage;
  (0, utils.setTabCount)(docsTab, 0);
}
},
/* 18: collection-settings/options.js */
function (module, exports, require) {
var baseUrlInput = (0, require(4).querySelector)(
  '#input-options-baseurl',
);
exports.getOptions = function () {
  if (!baseUrlInput.innerText) {
    return;
  }
  let e = {
    baseUrl: baseUrlInput.innerText,
  };
  return e;
};
},
/* 19: collection-settings/scripts.js */
function (module, exports, require) {
const utils = require(5);
const fileName = require(20);
const commonUtils = require(3);
const domUtils = require(4);
let ScriptFileSelector = '.script-file';
let ScriptValueSelector = '.script-value';
let ScriptFilesData = '#_script-files-json';
let ScriptRowSelector = '.script-row';
let DeleteScriptIcon = '.icon-del-script';
let BeforeEnd = 'beforeend';
let ScriptTabContentSelector = '#script-tab-content';
let ScriptTabSelector = '._tab-script';
let TitleAttribute = 'title';
let ReadonlyInput = 'input[readonly]';
var selectedFileInput;
var scriptTabContent = (0, domUtils.querySelector)(ScriptTabContentSelector);
var scriptTab = (0, domUtils.querySelector)(ScriptTabSelector);
function scriptRowHtml(e = '') {
  return `<div class="input-row file-item script-row">
                            <input type="file" class="script-file form-input " name="filename" value="">
                            <input type="text" class="script-value form-input " title="${e}" readonly placeholder="Select file" value="${(0, fileName.getFileName)(e)}" />
                            <div title="delete" class="icon-del icon-del-script" ></div>
                        </div>`;
}
function updateTabCount() {
  let e = 0;
  (0, domUtils.querySelectorAll)(
    `${ScriptTabContentSelector} ${ScriptRowSelector}`,
  ).forEach((t) => {
    if (t.find(ScriptValueSelector).getAttr(TitleAttribute)) {
      e++;
    }
  });
  (0, utils.setTabCount)(scriptTab, e);
}
exports.getScripts = function () {
  let e = (function () {
    let e = [];
    (0, domUtils.querySelectorAll)(
      `${ScriptTabContentSelector} ${ScriptRowSelector}`,
    ).forEach((t) => {
      let n = t.find(ScriptValueSelector).getAttr(TitleAttribute);
      if (n) {
        e.push(n);
      }
    });
    return e;
  })();
  updateTabCount();
  if (e.length == 0) {
    return undefined;
  } else {
    return e;
  }
};
exports.handleMessage = function (e) {
  const t = e.data;
  switch (t.command) {
    case commonUtils.ViewCommands.OpenFileDialog: {
      let e = t.path;
      if (e && selectedFileInput) {
        var n = selectedFileInput.closest(ScriptRowSelector);
        let t = n.find(ReadonlyInput);
        let o = e;
        let a = (0, fileName.getFileName)(o);
        t.value = a;
        t.setAttr(TitleAttribute, o);
        let r = n.parentNode;
        if (n === r.lastElementChild) {
          r.insertAdjacentHTML(BeforeEnd, scriptRowHtml());
        }
        updateTabCount();
      }
      break;
    }
  }
};
(0, domUtils.addEventListener)(domUtils.EventName.Click, function (e) {
  let t = e.target;
  if (t.matchesSelector(DeleteScriptIcon)) {
    var n = t.closest(ScriptRowSelector);
    n?.remove();
    updateTabCount();
  }
  if ((0, domUtils.matchesSelector)(t, ScriptFileSelector)) {
    e.preventDefault();
    selectedFileInput = t;
    (0, domUtils.postMessage)({
      command: commonUtils.ViewCommands.OpenFileDialog,
    });
  }
});
(function () {
  let e = (0, domUtils.querySelector)(ScriptFilesData);
  let t = e.innerHTML || domUtils.EmptyJson.EmptyArray;
  let n = (0, domUtils.parseJson)(t);
  e.remove();
  (function (e) {
    let t = '';
    if (e && e.length > 0) {
      e.forEach((e) => {
        t += scriptRowHtml(e);
      });
    }
    t += scriptRowHtml();
    scriptTabContent.innerHTML = t;
    updateTabCount();
  })(n);
})();
},
/* 20: collection-settings/file-name.js */
function (module, exports, require) {
exports.getFileName = function (e) {
  if (e) {
    return (e.includes('/') ? e.split('/').pop() : e.split('\\').pop()) ?? '';
  } else {
    return '';
  }
};
},
/* 21: collection-settings/drag-drop.js */
function (module, exports, require) {
const domUtils = require(4);
let dragElement;
let doc = document;
let DropAbove = 'dp-2';
let DropBelow = 'dp-3';
let DragRow = 'drag-row';
let Draggable = 'draggable';
let FalseValue = 'false';
let DisableDrag = '.disable-drag';
function isDragAllowed(e) {
  let t = e.target;
  return (
    !!t.matchesSelector(`.${DragRow}`) || !!t.matchesSelector('.disable-drop')
  );
}
(0, domUtils.addEventListener)('drop', (e) => {
  e.preventDefault();
  if (isDragAllowed(e)) {
    var t = e.target.closest(`.${DragRow}`);
    if (dragElement != t && t.getAttr(Draggable) != FalseValue) {
      if (t.hasClass(DropBelow)) {
        t.removeClass(DropBelow);
        t.parentNode.insertBefore(dragElement, t.nextSibling);
      } else {
        t.removeClass(DropAbove);
        t.parentNode.insertBefore(dragElement, t);
      }
    }
  }
});
(0, domUtils.addEventListener)('dragover', (e) => {
  e.preventDefault();
  if (isDragAllowed(e)) {
    var t = e.target.closest(`.${DragRow}`);
    if (dragElement != t && t.getAttr(Draggable) != FalseValue) {
      var n = t.getBoundingClientRect();
      var o = n.y + n.height / 2;
      if (e.clientY - o > 0) {
        t.addClass(DropBelow);
        t.removeClass(DropAbove);
      } else {
        t.removeClass(DropBelow);
        t.addClass(DropAbove);
      }
    }
  }
});
(0, domUtils.addEventListener)('dragleave', function (e) {
  if (isDragAllowed(e)) {
    var t = e.target.closest(`.${DragRow}`);
    t.removeClass(DropAbove);
    t.removeClass(DropBelow);
  }
});
(0, domUtils.addEventListener)('dragstart', (e) => {
  let t = e.target;
  if (e.dataTransfer) {
    e.dataTransfer.effectAllowed = 'move';
  }
  if (t.hasClass(DragRow)) {
    dragElement = t;
  }
});
(0, domUtils.addEventListener)(
  'blur',
  function (e) {
    let t = e.target;
    if ((0, domUtils.matchesSelector)(t, DisableDrag)) {
      t.closest(`.${DragRow}`)?.setAttr(Draggable, 'true');
    }
  },
  doc,
  true,
);
(0, domUtils.addEventListener)(
  'focus',
  function (e) {
    let t = e.target;
    if ((0, domUtils.matchesSelector)(t, DisableDrag)) {
      t.closest(`.${DragRow}`)?.setAttr(Draggable, FalseValue);
    }
  },
  doc,
  true,
);
},
/* 22: collection-settings/collection-settings.js */
function (module, exports, require) {
const auth = require(6);
const docs = require(17);
const envVarHelpers = require(14);
const headers = require(9);
const utils = require(5);
const preRequest = require(12);
const tests = require(11);
const commonUtils = require(3);
const domUtils = require(4);
const options = require(18);
const scripts = require(19);
const themeSync = require(2);
var win = window;
var doc = document;
let CollectionIdAttribute = 'data-col-id';
let SuccessClass = 'success';
let ErrorClass = 'error';
var saveButton = (0, domUtils.querySelector)('#btn-action');
var actionResult = (0, domUtils.querySelector)('#action-result');
var envSelect = (0, domUtils.querySelector)('#select-env');
var envTab = (0, domUtils.querySelector)('._tab-env');
var doneDocsButton = (0, domUtils.querySelector)('#btn-done-docs');
function updateEnvTabCount() {
  if (envSelect) {
    if (envSelect.value !== '') {
      (0, utils.setTabCount)(envTab, 1);
    } else {
      (0, utils.setTabCount)(envTab, 0);
    }
  }
}
function saveSettings(e) {
  let t = (0, headers.getHeaders)();
  let n = (0, tests.getTests)();
  let a = (0, auth.getAuth)();
  let l = saveButton.getAttr(CollectionIdAttribute);
  let u = saveButton.getAttr('data-folder-id');
  let f = envSelect.value;
  const m = (0, docs.getDocs)();
  let h = (0, options.getOptions)();
  const g = (0, preRequest.getPreRequest)();
  const $ = (0, tests.getPostRequest)();
  const y = (0, scripts.getScripts)();
  let k = {
    headers: t.length > 0 ? t : undefined,
    auth: a,
    tests: n.length > 0 ? n : undefined,
    docs: m,
    options: h,
    preReq: g,
    scripts: y,
    postReq: $,
  };
  if (f) {
    k.envId = f;
  }
  if (
    (function (e) {
      if (!e) {
        return true;
      }
      if (Object.keys(e).length === 0) {
        return true;
      }
      for (var t in e) {
        if (e[t]) {
          return false;
        }
      }
      return true;
    })(k)
  ) {
    k = undefined;
  }
  let q = {
    command: 'update-settings',
    settings: k,
    colId: l,
    folderId: u ?? '',
  };
  (0, domUtils.postMessage)(q);
}
if (envSelect) {
  (0, domUtils.addEventListener)(
    domUtils.EventName.Change,
    updateEnvTabCount,
    envSelect,
  );
}
doc.addEventListener(
  'blur',
  function (e) {
    let t = e.target;
    if ((0, domUtils.matchesSelector)(t, '.input-editable')) {
      t.scrollLeft = 0;
    }
  },
  true,
);
(0, domUtils.addEventListener)(domUtils.EventName.KeyDown, function (e) {
  if ((!!e.ctrlKey || !!e.metaKey) && e.code == 'KeyS' && !e.shiftKey) {
    e.preventDefault();
    saveButton.click();
  }
});
(0, domUtils.addEventListener)(
  domUtils.EventName.Message,
  function (e) {
    const t = e.data;
    try {
      switch (t.command) {
        case 'success':
          actionResult.show();
          actionResult.removeClass(ErrorClass);
          actionResult.innerText = 'Saved successfully';
          actionResult.addClass(SuccessClass);
          setTimeout(() => {
            actionResult.hide();
          }, 2000);
          break;
        case 'failed':
          actionResult.show();
          actionResult.removeClass(SuccessClass);
          actionResult.innerText = 'Update Failed';
          actionResult.addClass(ErrorClass);
          break;
        case 'save':
          saveButton.click();
      }
    } catch (e) {}
    (0, envVarHelpers.handleMessage)(e);
    (0, preRequest.handleMessage)(e);
    (0, docs.handleMessage)(e);
    (0, auth.handleMessage)(e);
    (0, scripts.handleMessage)(e);
    (0, themeSync.handleMessage)(e);
  },
  win,
);
(0, domUtils.addEventListener)(
  domUtils.EventName.Click,
  saveSettings,
  saveButton,
);
(0, domUtils.addEventListener)(
  domUtils.EventName.Click,
  saveSettings,
  doneDocsButton,
);
(0, domUtils.addEventListener)(domUtils.EventName.Input, function (e) {
  actionResult.innerText = '';
});
(function () {
  let e = saveButton.getAttr(CollectionIdAttribute);
  (0, domUtils.postMessage)({
    command: commonUtils.ViewCommands.ViewLoaded,
    colId: e,
  });
  updateEnvTabCount();
  (0, commonUtils.addMacOsBodyClass)();
})();
}
];
var cache = {};
function loadModule(id) {
  var cached = cache[id];
  if (cached !== undefined) {
    return cached.exports;
  }
  var module = (cache[id] = { exports: {} });
  modules[id].call(module.exports, module, module.exports, loadModule);
  return module.exports;
}
loadModule(0);
