const commonUtils = require('./common-utils.js');
var a = '.tab-count';
var r = 'count-red';
var _ = 'beforeend';
var i = 'data-text';
var l = '._tab-headers';
var c = 'data-size';
var d = 'data-indent';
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
  ThemeIdAttribute: 'data-vscode-theme-id',
  ThemeElementSelector: '#vs-theme',
};
exports.applyEditorConfig = function (e, n = false) {
  e.setOptions(exports.editorOptions);
  e.renderer.setScrollMargin(0, 80, 0, 0);
  e.setDisplayIndentGuides(true);
  let a = (0, commonUtils.isMac)();
  let r = a ? 12 : 14;
  var _ = document.querySelector(l)?.getAttribute(c);
  let i = _ ? parseInt(_) : 0;
  let s = i == 0 ? r : i;
  let u = a ? 1.5 : 1.35;
  let $ = Math.round(u * s);
  if ($ < 8) {
    $ = 8;
  }
  if (s) {
    e.setFontSize(s);
  }
  if (n) {
    var f = document.querySelector(l)?.getAttribute(d);
    if (f) {
      e.setOption('tabSize', parseInt(f));
    }
  }
  let m = `${$}px`;
  e.container.style.lineHeight = m;
  e.renderer.updateFontSize();
  let v = e.commands.byName.jumptomatching;
  let p = e.commands.byName.selecttomatching;
  e.commands.removeCommand(v);
  e.commands.removeCommand(p);
};
exports.setTabCount = function (e, t, n = false) {
  if (!e) {
    return;
  }
  var o = e.querySelector(a);
  let l = e.getAttr(i);
  let c = `${t}`;
  if ((t && !(t <= 0)) || l) {
    if (t === 0 && l) {
      c = l;
    }
    if (o) {
      o.innerText = c;
    } else {
      let t = n ? r : '';
      e.insertAdjacentHTML(_, `<span class="tab-count ${t}">${c}</span>`);
    }
  } else if (o) {
    o.remove();
  }
};
exports.getVariableRegex = function (e) {
  return new RegExp(`{{${e}(?:, ?(?:global|local|active|collection))*}}`);
};
