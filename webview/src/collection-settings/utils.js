const commonUtils = require('./common-utils.js');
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
