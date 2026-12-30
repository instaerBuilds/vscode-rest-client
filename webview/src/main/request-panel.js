const constants = require('./constants.js');
const queryParams = require('./query-params.js');
const auth = require('./auth.js');
const requestBody = require('./request-body.js');
const headers = require('./headers.js');
const tests = require('./tests.js');
const domUtils = require('./dom-utils.js');
const utils = require('./utils.js');
const commonUtils = require('./common-utils.js');
const docs = require('./docs.js');
const preRequest = require('./pre-request.js');
const themeSync = require('./theme-sync.js');
const envVars = require('./env-vars.js');
const responseModel = require('./response-model.js');
const commands = require('./commands.js');
const autocomplete = require('./autocomplete.js');
var $ = document;
var w = window;
let y = {
  FullScreen: 'fullScreen',
  CancelButton: '.btn-cancel',
  ManageCookieButton: '#btn-manage-cookie',
  HtmlPreviewButton: '#btn-html-preview',
  CopyCodeButton: '#btn-copycode',
  CopyTypesButton: '#btn-copytypes',
  CopyResponseButton: '#btn-copyres',
  FullScreenContainer: '#full-screen',
  FullScreenImage: '.img-full-screen',
  SendButton: '#btn-request',
  SaveFileLink: '.save-file',
  OpenFileLink: '.open-file',
  WordWrap: '.word-wrap',
  XmlToJsonClass: '.xml-to-json',
  ResponseTab: '._tab-res',
  NestedTab: '._n-tab',
  TypesTab: '._t-tab',
  ReqUrl: '#req-url',
  ResponseScript: '#response-script',
  HtmlType: 'html',
  DataAutorun: 'data-autorun',
  DataLang: 'data-lang',
  InputEditable: '.input-editable',
  RequestMethod: '#req-method',
  AceTextInput: '.ace_text-input',
  SelectCodegen: '#select-codegen',
  SelectCodeList: '#select-codelist',
  SelectTypes: '#select-types',
  SelectTabsDropdown: '#select-tabs-dd',
  TabCodegen: '.tab-codegen',
  NestedTabCodegen: '.nested-tab-codegen',
  NestedTabTypes: '.nested-tab-types',
  ResListMenu: '#res-list-menu',
  MouseMove: 'mousemove',
  DataColId: 'data-colid',
  DataRequestId: 'data-reqid',
  DataIteration: 'data-ite',
  GutterHorizontal: 'gutter-horizontal',
  GutterWideH: 'gutter-wide-h',
  GutterWideV: 'gutter-wide-v',
  DataFile: 'data-file',
  DataType: 'data-type',
  DataMode: 'data-mode',
  DataNonce: 'data-nonce',
  ActiveClass: 'active',
  Lang: 'lang',
  RequestUrl: '.request-url',
  UrlHistory: '#url-history',
  DisplayNotSupported: 'display not supported',
  CodegenEditor: 'codegen-editor',
  TypesEditor: 'types-editor',
  Code: 'code',
  EnableGitClass: '.enable-git',
  Wrap: 'wrap',
  NoWrap: 'no-wrap',
  WordWrapOn: 'Word Wrap: ON',
  WordWrapOff: 'Word Wrap: OFF',
  Copy: 'Copy',
  Copied: 'Copied',
  Preview: 'Preview',
  RawHtml: 'Raw Html',
  CopyResponse: 'copy-response',
  DataView: 'data-view',
  KeyU: 'KeyU',
  KeyE: 'KeyE',
  KeyZ: 'KeyZ',
  KeyS: 'KeyS',
  Enter: 'Enter',
  Escape: 'Escape',
  TestError: '.test-error',
  ToggleTestError: '.toggle-test-error',
  TableRow: '.table-row',
  Show: 'show',
  Hide: 'hide',
  Blur: 'blur',
  ResultText: '#result-text',
  CodeContainer: '#code',
};
var codeLangList;
var k = (0, domUtils.querySelector)('#req-left');
var q = (0, domUtils.querySelector)(y.SelectTabsDropdown);
var j = (0, domUtils.querySelector)('#res-header');
var _ = (0, domUtils.querySelector)('#result-body');
var C = (0, domUtils.querySelector)(y.CodeContainer);
var E = (0, domUtils.querySelector)(y.ResultText);
var O = (0, domUtils.querySelector)('#result-headers');
var R = (0, domUtils.querySelector)('#result-cookies ._cookie-name');
let A = (0, domUtils.querySelector)('.result-url-section');
var S = (0, domUtils.querySelector)('#result-cookies .cookie-content');
var I = (0, domUtils.querySelector)('#result-tests');
var T = (0, domUtils.querySelector)(y.SendButton);
// Sending or generating code needs the pre-request editor and dropdown data,
// which arrive asynchronously in response to ViewLoaded.
let preRequestReady = false;
T.disabled = true;
var M = (0, domUtils.querySelector)(y.FullScreenContainer);
var N = (0, domUtils.querySelector)(y.ReqUrl);
var P = (0, domUtils.querySelector)('._tab-res-headers');
var z = (0, domUtils.querySelector)('._tab-res-cookies');
var D = (0, domUtils.querySelector)('._tab-res-tests');
var F = (0, domUtils.querySelector)(y.HtmlPreviewButton);
var U = (0, domUtils.querySelector)(y.SelectCodegen);
var lastSelectedEnv = (0, domUtils.querySelector)(y.SelectCodeList);
var V = (0, domUtils.querySelector)(y.SelectTypes);
var W = (0, domUtils.querySelector)(y.TabCodegen);
var J = (0, domUtils.querySelector)(y.NestedTabCodegen);
var K = (0, domUtils.querySelector)(y.NestedTabTypes);
var B = (0, domUtils.querySelector)('#saved-msg');
var H = (0, domUtils.querySelector)(y.CopyResponseButton);
var X = (0, domUtils.querySelector)(y.ResListMenu);
var Y = (0, domUtils.querySelector)(y.WordWrap);
var Z = (0, domUtils.querySelector)(y.RequestMethod);
var responseEditor;
var codegenEditor;
var typesEditor;
var contentType = '';
var responseType = responseModel.ResType.Text;
var htmlText = '';
var lastMethod = '';
function ae(e = 'Header', t = 'Value') {
  return `<div class="table-row th"> <div>${e}</div> <div>${t}</div> </div>`;
}
function re() {
  const e = N.innerText;
  const t = T.getAttr(y.DataRequestId) || '';
  const n = T.getAttr(y.DataColId) || '';
  const i = (0, domUtils.querySelector)(y.RequestMethod).value;
  const d = (0, headers.getHeaders)();
  const u = (0, requestBody.getBody)();
  const v = (0, auth.getAuth)();
  const m = (0, tests.getTests)();
  return {
    url: e,
    method: i,
    params: (0, queryParams.getQueryParams)(),
    headers: d,
    reqId: t,
    colId: n,
    body: u,
    auth: v,
    tests: m,
    command: '',
    saveOnly: undefined,
    docs: (0, docs.getDocs)(),
    preReq: (0, preRequest.getPreRequest)(),
    postReq: (0, tests.getPostRequest)(),
  };
}
function le(e) {
  if (!preRequestReady) return;
  if (!e) {
    j.innerHTML = '<span>Processing, Please Wait...</span>';
    (0, constants.setTabCount)(P, 0);
    (0, constants.setTabCount)(z, 0);
    (0, constants.setTabCount)(D, 0);
    we();
    E.innerHTML =
      '<div class="code" id="code">\n                                    <div class="res-loading">\n                                        <div class="loading-top">\n                                                <div class="loader"></div>    \n                                                <div class="text">Processing...</div>\n                                        </div>\n                                        <button class="link-button btn-cancel" title="Cancel Request">\n                                            Cancel Request\n                                        </button>\n                                    </div >\n                                </div >';
    T.disabled = true;
    M.removeClass('expand');
    F.hide();
    H.removeClass(y.CopyResponse);
  }
  let t = re();
  t.command = commands.Commands.SendRequest;
  t.saveOnly = e;
  (0, domUtils.postMessage)(t);
}
function se() {
  M.toggleClass(y.FullScreen);
  (0, domUtils.querySelector)('#code').toggleClass(y.FullScreen);
  (0, domUtils.querySelector)('body').toggleClass(y.FullScreen);
  if (responseEditor) {
    responseEditor.resize();
  }
  if (M.hasClass(y.FullScreen)) {
    (0, domUtils.postMessage)({
      command: commands.Commands.TrackFullscreen,
    });
  }
}
function ce(e, t = true) {
  we();
  var n = e.headers || {};
  var o = e.cookies || {};
  var a = Object.keys(n).length;
  var r = Object.keys(o).length;
  var l = e.testResults || [];
  var s = e.status >= 300 ? 'error' : '';
  if (e.errorMessage) {
    j.innerHTML =
      '<div>Status: <b class="error">ERROR</b></div>\n                                          <div>Size: <b class="error">0 B</b></div>\n                                          <div>Time: <b class="error">0 ms</b></div>';
  } else {
    j.innerHTML = `<div>Status: <b class="${s}">${e.status} ${e.statusText}</b></div>
                                          <div>Size: <b>${e.contentLength}</b></div>
                                          <div>Time: <b>${e.responseTimeText}</b></div>`;
  }
  let c = '<div class="tab-heading">Response Headers</div>';
  if (a > 0) {
    c += ae();
    for (const e of n) {
      c += `<div class="table-row">
                                        <div>${e.name}</div>
                                        <div>${(0, utils.escapeHtml)((0, commonUtils.escapeAmpersand)(e.value))}</div>
                                    </div>`;
    }
  }
  O.innerHTML = c;
  let p = `<div class="tab-heading">Request Url</div>
                                <div class="res-show-url">${e.url}</div>`;
  A.innerHTML = p;
  if (r > 0) {
    var f = '';
    R.innerText = 'Response Cookies';
    f += ae('Name');
    for (const e of o) {
      f += `<div class="table-row">
                                            <div>${e.name}</div>
                                            <div>${(0, utils.escapeHtml)((0, commonUtils.escapeAmpersand)(e.value))}</div>
                                        </div>`;
    }
    S.innerHTML = f;
  } else {
    R.innerText = 'No Cookies Available';
    S.innerHTML = '';
  }
  let v = false;
  if (l.length > 0) {
    var m = l.filter((e) => e.result == 'Pass').length;
    var h = `<div class="tab-heading">Test Results (${m}/${l.length})</div>`;
    h += ae('Test', 'Result');
    l.forEach((e) => {
      let t = e.error ? '' : y.Hide;
      h += `<div class="table-row">
                                            <div>
                                                <div>${(0, utils.escapeHtml)(e.message)} <a class="toggle-test-error ${t}">View errors</a></div>
                                                <pre class="test-error">${e.error}</pre>
                                            </div>
                                            <div><div class="test-${e.result}">${e.result}</div></div>
                                        </div>`;
    });
    I.innerHTML = h;
    v = m != l.length;
  } else {
    I.innerHTML = '<div class="tab-heading">No Test Results Available</div>';
  }
  (0, constants.setTabCount)(P, Object.keys(n).length);
  (0, constants.setTabCount)(z, r);
  (0, constants.setTabCount)(D, l.length, v);
  X.setAttr(y.DataFile, e.filePath ?? '');
  X.setAttr(y.DataType, e.contentType ?? '');
  X.setAttr(y.DataMode, e.type ?? '');
  if (e.errorMessage) {
    E.innerHTML = `<div class="res-center res-error">
                                            ${e.errorMessage}
                                        </div>`;
  } else {
    M.addClass('expand');
    contentType = e.contentType;
    responseType = e.type;
    if (e.responseSize && (0, utils.bytesToMb)(e.responseSize) > 2) {
      E.innerHTML =
        '<div class="res-center">\n                                                <div>loading response...</div>\n                                            </div>';
    }
    if (t) {
      de(e.responseText);
    }
  }
}
function de(e) {
  let t = responseType;
  if (e?.includes(y.DisplayNotSupported)) {
    ue(e);
  } else if (t === responseModel.ResType.Html) {
    htmlText = e;
    F.show();
    let n = F.getAttr(y.DataView);
    F.innerText = n.includes(y.Preview) ? y.RawHtml : y.Preview;
    me(t, e);
    if (n.includes(y.Preview)) {
      we();
      pe(htmlText);
    } else {
      ye();
    }
  } else if (t === responseModel.ResType.Image) {
    (function (e, t) {
      E.innerHTML = `<div class="res-image">
                                        <img src="data:${e};base64,${t}">
                                    </div>`;
    })(contentType, e);
  } else if (t === responseModel.ResType.File) {
    ue(e);
  } else {
    me(t, e);
    H.addClass(y.CopyResponse);
  }
  _.className = '';
  _.addClass(t.toString());
}
function ue(e = 'The response is binary file, display not supported') {
  E.innerHTML = `<div class="res-center">
                                                <div>${e}</div>
                                                <div class="flex file-actions">
                                                    <a class="save-file">Save File</a>
                                                    <a class="open-file" title="Open in VS Code Tab">Open in Code</a>
                                                </div>                                              
                                            </div>`;
}
function pe(e) {
  let t = `document.addEventListener('keydown', e => {                          
                            if (e.code === 'Escape') {
                                parent.postMessage({command:'${commands.Commands.EscapeKey}'}, "*");
                            }
                        })`;
  let n = T.getAttr(y.DataNonce);
  let i = `<head><base href='${N.innerText}'>`;
  let o = e ?? '';
  let a = o.includes('<base') ? o : o?.replace(/<head>/, i);
  a = a.replace(/<script/g, `<script nonce='${n}'`);
  a = a.replace(/<\/head>/, `<script nonce='${n}'>${t}<\/script></head>`);
  a = a.replace(/\&/g, '&amp;').replace(/"/g, '&quot;');
  E.innerHTML = `<iframe sandbox="allow-forms allow-scripts allow-same-origin" srcdoc="${a}">
                                     </iframe>`;
}
function fe(e) {
  if (!codegenEditor) {
    codegenEditor = ace.edit(y.CodegenEditor);
    (0, constants.applyEditorConfig)(codegenEditor);
    codegenEditor.setReadOnly(true);
    codegenEditor.getSession().setUseWrapMode(true);
  }
  if (e) {
    var t = `ace/mode/${e.codeHightlightLang}`;
    codegenEditor.getSession().setMode(t);
    codegenEditor.setValue(e.codeResult.code);
    codegenEditor.clearSelection();
    J.setAttr(y.DataMode, e.codeResult.lang);
  }
}
function ve(e) {
  if (!typesEditor) {
    typesEditor = ace.edit(y.TypesEditor);
    (0, constants.applyEditorConfig)(typesEditor);
    typesEditor.setReadOnly(true);
    typesEditor.getSession().setUseWrapMode(true);
  }
  if (e) {
    var t = `ace/mode/${e.codeHightlightLang}`;
    typesEditor.getSession().setMode(t);
    typesEditor.setValue(e.codeResult.code);
    typesEditor.clearSelection();
    K.setAttr(y.DataMode, e.codeResult.lang);
  }
}
function me(e, t) {
  ye();
  if (!responseEditor) {
    responseEditor = ace.edit(y.Code);
    (0, constants.applyEditorConfig)(responseEditor);
    responseEditor.setReadOnly(true);
  }
  var n = `ace/mode/${e}`;
  if (e !== responseModel.ResType.Text) {
    responseEditor.session.setMode(n);
  }
  responseEditor.session.setValue(t);
  responseEditor.clearSelection();
  let o = Y.hasClass(y.NoWrap);
  responseEditor.getSession().setUseWrapMode(!o);
}
function he(e = true, t = false) {
  if (e) {
    be(t);
  }
  const n = T.getAttr(y.DataRequestId) || '';
  (0, domUtils.postMessage)({
    command: commands.Commands.ContentChanged,
    reqId: n,
  });
}
function be(e = false) {
  if (!preRequestReady) return;
  if (!J.hasClass(y.ActiveClass) || !W.hasClass(y.ActiveClass)) {
    return;
  }
  var t = U.value;
  var n = lastSelectedEnv.value;
  let i = re();
  i.command = commands.Commands.Codegen;
  i.langKey = t;
  i.subLangKey = n;
  i.tkcode = e;
  (0, domUtils.postMessage)(i);
}
function ge(e = false) {
  let t = responseEditor?.getValue();
  if (!t) {
    typesEditor.setValue('Please execute the request to generate types');
    typesEditor.clearSelection();
    return;
  }
  let n = _.className;
  if (!n?.includes('json')) {
    typesEditor.setValue('Types can be generated only for json response type');
    typesEditor.clearSelection();
    return;
  }
  var i = V.value;
  let o = {
    command: commands.Commands.GenerateTypes,
    langKey: i,
    tkcode: e,
    jsonBody: t,
  };
  (0, domUtils.postMessage)(o);
}
function $e(e) {
  if (responseEditor) {
    responseEditor.resize();
  }
  if (codegenEditor) {
    codegenEditor.resize();
  }
  if (typesEditor) {
    typesEditor.resize();
  }
}
function we() {
  C.hide();
  E.show();
}
function ye() {
  C.show();
  E.hide();
}
function xe() {
  let e = U.value;
  if (codeLangList) {
    let t = codeLangList.find((t) => t.key == e);
    let n = '';
    t?.clients.forEach((e) => {
      n += `<option value="${e.key}">${e.title}</option>`;
    });
    lastSelectedEnv.innerHTML = '';
    lastSelectedEnv.insertAdjacentHTML('beforeend', n);
    lastSelectedEnv.value = t.default;
    lastSelectedEnv.show();
  }
}
(function () {
  let e = (0, domUtils.querySelector)(y.UrlHistory);
  var t = e.innerHTML || domUtils.EmptyJson.Array;
  let n = (0, domUtils.parseJson)(t);
  (0, autocomplete.setupAutocomplete)(y.RequestUrl, n);
  e.remove();
})();
(0, domUtils.addEventListener)(y.MouseMove, function (e) {
  var t = (0, domUtils.querySelector)('.gutter');
  if (t) {
    var n = k.getBoundingClientRect();
    if (t.hasClass(y.GutterHorizontal)) {
      if (e.clientX > n.right - 4 && e.clientX < n.right + 4) {
        t.addClass(y.GutterWideH);
      } else {
        t.removeClass(y.GutterWideH);
      }
    } else if (e.clientY > n.bottom - 4 && e.clientY < n.bottom + 4) {
      t.addClass(y.GutterWideV);
    } else {
      t.removeClass(y.GutterWideV);
    }
  }
});
(0, domUtils.addEventListener)(domUtils.EventName.KeyDown, function (e) {
  if (e.code === y.Escape && M.hasClass(y.FullScreen)) {
    e.preventDefault();
    se();
  }
  if ((e.ctrlKey || e.metaKey) && e.key == y.Enter) {
    e.preventDefault();
    T.click();
    return;
  }
  let t = e.target;
  if ((0, domUtils.matchesSelector)(t, y.ReqUrl) && e.key == y.Enter) {
    e.preventDefault();
    T.click();
    return;
  }
  if ((!!e.ctrlKey || !!e.metaKey) && e.code == y.KeyS && !e.shiftKey) {
    e.preventDefault();
    le(true);
  }
  if (e.altKey && e.code == y.KeyZ && !e.shiftKey) {
    e.preventDefault();
    Y.click();
  }
});
$.addEventListener(
  y.Blur,
  function (e) {
    let t = e.target;
    if ((0, domUtils.matchesSelector)(t, y.InputEditable)) {
      t.scrollLeft = 0;
    }
  },
  true,
);
(0, domUtils.addEventListener)(
  domUtils.EventName.Message,
  function (e) {
    const t = e.data;
    try {
      switch (t.command) {
        case commands.Commands.Response:
          T.disabled = false;
          ce(t.result);
          break;
        case commands.Commands.UpdateBody: {
          let e = t.responseText;
          if (!e) {
            break;
          }
          de(e);
          break;
        }
        case commands.Commands.RequestSaved:
          B.show();
          setTimeout(() => {
            B.hide();
          }, 2000);
          break;
        case commands.Commands.EscapeKey:
          if (M.hasClass(y.FullScreen)) {
            se();
          }
          break;
        case commands.Commands.Codegen:
          fe(t.codeResult);
          break;
        case commands.Commands.GenerateTypes:
          ve(t.codeResult);
          break;
        case commands.Commands.InitCodegen:
          let e = t.codeList;
          if (e) {
            (function (e, t) {
              codeLangList = e;
              let n;
              let i = '';
              e.forEach((e) => {
                i += `<option value="${e.key}">${e.title}</option>`;
              });
              U.insertAdjacentHTML('beforeend', i);
              if (t) {
                let e = t.split('==')[0];
                n = t.split('==')[1];
                U.value = e;
              }
              xe();
              if (n) {
                lastSelectedEnv.value = n;
              }
            })(e, t.langPreference);
          }
          break;
        case commands.Commands.Save:
          le(true);
      }
    } catch (e) {}
    (0, envVars.handleMessage)(e);
    (0, themeSync.handleMessage)(e);
    (0, preRequest.handleMessage)(e);
    (0, docs.handleMessage)(e);
    (0, requestBody.handleMessage)(e);
    (0, auth.handleMessage)(e);
    if (t.command === commands.Commands.PreReqDropdown && !preRequestReady) {
      preRequestReady = true;
      T.disabled = false;
      if (T.getAttr(y.DataAutorun) === 'true') {
        T.setAttr(y.DataAutorun, 'false');
        T.click();
      }
    }
  },
  w,
);
(0, domUtils.addEventListener)(
  constants.CustomEvent.ReqUrlChanged,
  () => he(),
  N,
);
(0, domUtils.addEventListener)(constants.CustomEvent.AceChanged, () => he());
(0, domUtils.addEventListener)(constants.CustomEvent.RowDeleted, () => {
  he();
});
(0, domUtils.addEventListener)(domUtils.EventName.Click, function (e) {
  let t = e.target;
  if ((0, domUtils.matchesSelector)(t, y.SendButton)) {
    le(false);
    he(false);
  }
  if ((0, domUtils.matchesSelector)(t, y.FullScreenImage)) {
    se();
  }
  if ((0, domUtils.matchesSelector)(t, y.CancelButton)) {
    (0, domUtils.postMessage)({
      command: commands.Commands.CancelRequest,
    });
  }
  if ((0, domUtils.matchesSelector)(t, y.ManageCookieButton)) {
    (0, domUtils.postMessage)({
      command: commands.Commands.ManageCookie,
    });
  }
  if ((0, domUtils.matchesSelector)(t, y.EnableGitClass)) {
    (0, domUtils.postMessage)({
      command: commands.Commands.EnableGit,
    });
  }
  if ((0, domUtils.matchesSelector)(t, y.HtmlPreviewButton)) {
    if (F.innerText.includes(y.Preview)) {
      we();
      F.innerText = y.RawHtml;
      pe(htmlText);
      H.removeClass(y.CopyResponse);
      F.setAttr(y.DataView, y.Preview);
      (0, domUtils.postMessage)({
        command: commands.Commands.SaveHtmlView,
        htmlView: y.Preview,
      });
    } else {
      ye();
      F.innerText = y.Preview;
      me(responseType, htmlText);
      H.addClass(y.CopyResponse);
      F.setAttr(y.DataView, y.RawHtml);
      (0, domUtils.postMessage)({
        command: commands.Commands.SaveHtmlView,
        htmlView: y.RawHtml,
      });
    }
  }
  if ((0, domUtils.matchesSelector)(t, y.NestedTab) && e.clientX > 0) {
    he();
  }
  if ((0, domUtils.matchesSelector)(t, y.TabCodegen)) {
    if (J.hasClass(y.ActiveClass)) {
      be(true);
    } else {
      ge(true);
    }
  }
  if ((0, domUtils.matchesSelector)(t, y.NestedTabCodegen)) {
    be(true);
  }
  if ((0, domUtils.matchesSelector)(t, y.NestedTabTypes)) {
    ge(true);
  }
  if (
    (0, domUtils.matchesSelector)(t, y.CopyCodeButton) ||
    (0, domUtils.matchesSelector)(t, y.CopyTypesButton) ||
    (0, domUtils.matchesSelector)(t, y.CopyResponseButton)
  ) {
    let e = '';
    if ((0, domUtils.matchesSelector)(t, y.CopyCodeButton)) {
      e = codegenEditor.getValue();
    } else if ((0, domUtils.matchesSelector)(t, y.CopyResponseButton)) {
      e = responseEditor?.getValue();
    } else if ((0, domUtils.matchesSelector)(t, y.CopyTypesButton)) {
      e = typesEditor.getValue();
    }
    if (!e) {
      return;
    }
    navigator.clipboard
      .writeText(e)
      .then(function () {
        t.innerText = y.Copied;
        setTimeout(() => {
          t.innerText = y.Copy;
        }, 2000);
      })
      .catch(function () {});
  }
  if (
    (0, domUtils.matchesSelector)(t, y.SaveFileLink) ||
    (0, domUtils.matchesSelector)(t, y.OpenFileLink)
  ) {
    let e = W.hasClass(y.ActiveClass);
    let n = J.hasClass(y.ActiveClass);
    let i = K.hasClass(y.ActiveClass);
    let o = (0, domUtils.matchesSelector)(t, y.OpenFileLink)
      ? commands.Commands.OpenInCode
      : commands.Commands.DownloadFile;
    if (n && e) {
      let e = J.getAttr(y.DataMode);
      let t = `${y.Lang}/${e}`;
      (0, domUtils.postMessage)({
        command: o,
        textData: codegenEditor?.getValue(),
        type: t,
        mode: e,
      });
    } else if (i && e) {
      let e = K.getAttr(y.DataMode);
      let t = `${y.Lang}/${e}`;
      (0, domUtils.postMessage)({
        command: o,
        textData: typesEditor?.getValue(),
        type: t,
        mode: e,
      });
    } else {
      let e = X.getAttr(y.DataFile);
      let t = X.getAttr(y.DataType);
      let n = X.getAttr(y.DataMode);
      if (e) {
        (0, domUtils.postMessage)({
          command: o,
          filePath: e,
        });
      } else {
        (0, domUtils.postMessage)({
          command: o,
          textData: responseEditor?.getValue(),
          type: t,
          mode: n,
        });
      }
    }
  }
  if ((0, domUtils.matchesSelector)(t, y.XmlToJsonClass)) {
    let e = responseEditor?.getValue();
    (0, domUtils.postMessage)({
      command: commands.Commands.XmlToJson,
      xmlBody: e,
    });
  }
  if ((0, domUtils.matchesSelector)(t, y.WordWrap)) {
    if (Y.hasClass(y.NoWrap)) {
      responseEditor?.setOption(y.Wrap, true);
      Y.innerText = y.WordWrapOn;
    } else {
      responseEditor?.setOption(y.Wrap, false);
      Y.innerText = y.WordWrapOff;
    }
    Y.toggleClass(y.NoWrap);
  }
  if ((0, domUtils.matchesSelector)(t, docs.Docs.DoneDocsButton)) {
    le(true);
  }
  if ((0, domUtils.matchesSelector)(t, y.ResponseTab)) {
    let e = t.getAttr('data-name') ?? '';
    q.value = e;
  }
  if ((0, domUtils.matchesSelector)(t, y.ToggleTestError)) {
    var n = t.closest(y.TableRow);
    n?.querySelector(y.TestError)?.toggleClass(y.Show);
  }
});
(0, domUtils.addEventListener)(constants.CustomEvent.PanelResized, $e);
(0, domUtils.addEventListener)(domUtils.EventName.Resize, $e, w);
(0, domUtils.addEventListener)(domUtils.EventName.Input, function (e) {
  let t = e.target;
  if (!(0, domUtils.matchesSelector)(t, y.AceTextInput)) {
    if ((0, domUtils.matchesSelector)(t, y.SelectCodegen)) {
      xe();
    }
    he(true, (0, domUtils.matchesSelector)(t, y.SelectCodegen));
  }
});
(0, domUtils.addEventListener)(domUtils.EventName.Change, function (e) {
  let t = e.target;
  if ((0, domUtils.matchesSelector)(t, y.SelectTypes)) {
    ge(true);
  }
  if ((0, domUtils.matchesSelector)(t, y.SelectTabsDropdown)) {
    let e = `._tab-res-${t.value}`;
    let n = (0, domUtils.querySelector)(e);
    if (n) {
      n.click();
    }
  }
  if ((0, domUtils.matchesSelector)(t, y.RequestMethod)) {
    let e = t.value;
    if (e == 'custom') {
      t.value = lastMethod;
      (0, domUtils.postMessage)({
        command: commands.Commands.OpenSetMarkdown,
      });
      return;
    }
    lastMethod = e;
    let n = (0, utils.getMethodWidth)(e);
    t.style.width = n;
    t.blur();
  }
});
(function () {
  lastMethod = Z.value;
  try {
    let t = (0, domUtils.querySelector)(y.ResponseScript);
    let n = t.innerHTML;
    t.remove();
    if (n) {
      var e = (0, domUtils.parseJson)(n);
      if (e.response?.type === y.HtmlType) {
        e.response.responseText = e.response.responseText.replace(/\\\//g, '/');
      }
      if (e.response) {
        ce(e.response, false);
      }
    }
  } catch (e) {}
  const t = T.getAttr(y.DataColId) || '';
  const n = T.getAttr(y.DataRequestId) || '';
  const i = T.getAttr(y.DataIteration) || '';
  (0, domUtils.postMessage)({
    command: commonUtils.ViewCommands.ViewLoaded,
    colId: t,
    reqId: n,
    iteration: i,
  });
  fe();
  ve();
  (0, commonUtils.addMacBodyClass)();
})();
