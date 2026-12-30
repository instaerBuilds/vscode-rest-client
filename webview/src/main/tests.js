const autocomplete = require('./autocomplete.js');
const constants = require('./constants.js');
const domUtils = require('./dom-utils.js');
const commonUtils = require('./common-utils.js');
const utils = require('./utils.js');
const preRequest = require('./pre-request.js');
let c = {
  TestValue: '.test-value',
  TestType: '.test-type',
  TestRow: '.test-row',
  TestAction: '.test-action',
  TestHeader: '.test-header',
  JsonQuery: 'json-query',
  TestJsonQuery: '.test-json-query',
  DeleteIcon: '.icon-del-test',
  Escape: 'Escape',
  WrapperSuffix: '-wrapper',
  SetToOption: '.setto',
  SetTo: 'setto',
  False: 'false',
  True: 'true',
  None: 'none',
  Block: 'block',
  Hidden: 'hidden',
  DataDraggable: 'data-draggable',
  Draggable: 'draggable',
  InsertPosition: 'beforeend',
  EnvInput: 'env-input',
  EnvValue: 'env-value',
  EnvScope: '_env-scope',
  JsonPrefix: 'json.',
  VariablePlaceholder: '{{variable}}',
  CustomHeader: 'custom-header',
  SetEnvVar: 'set-env-var',
  TestTabContent: '#test-tab-content',
  TestsDataScript: '#_tests-data-script',
  PostRequestData: '#post-request-data',
  FilterSelect: '#select-post-filter',
  TestTab: '._tab-test',
  PostScriptTab: '._tab-post-script',
  DisplayNone: 'display:none',
};
var d;
var u;
var p = (0, domUtils.querySelector)(c.TestTabContent);
var f = (0, domUtils.querySelector)(c.TestTab);
var v = (0, domUtils.querySelector)(c.PostScriptTab);
var m = (0, domUtils.querySelector)(c.FilterSelect);
function h(e = '', t = '', n = '', i = '', o = false) {
  let a =
    e == c.CustomHeader || e == c.JsonQuery || e == c.SetEnvVar
      ? c.DisplayNone
      : '';
  let l = e == c.CustomHeader ? '' : c.DisplayNone;
  let s = e == c.JsonQuery || e == c.SetEnvVar ? '' : c.DisplayNone;
  let d = e == c.SetEnvVar ? c.EnvInput : '';
  let u = e == c.SetEnvVar ? `${c.EnvValue} ${c.EnvScope}` : '';
  let p = e == c.CustomHeader ? (0, commonUtils.escapeQuotes)(t) : '';
  let f =
    e == c.JsonQuery || e == c.SetEnvVar
      ? (0, commonUtils.escapeQuotes)(t)
      : c.JsonPrefix;
  let v = e == c.SetEnvVar ? '' : c.Hidden;
  return `<div class="input-row test-row drag-row" draggable="${o}">
                                    <select style="${a}" required class="form-input test-type disable-drop" name="test-type">
                                        <option value="">select</option>
                                        <option ${e === 'res-code' ? 'selected' : ''} value="res-code">ResponseCode</option>
                                        <option ${e === 'res-body' ? 'selected' : ''} value="res-body">ResponseBody</option>
                                        <option ${e === 'res-time' ? 'selected' : ''} value="res-time">ResponseTime</option>
                                        <option ${e === 'Content-Type' ? 'selected' : ''} value="Content-Type">Content-Type</option>
                                        <option ${e === 'Content-Length' ? 'selected' : ''} value="Content-Length">Content-Length</option>
                                        <option ${e === 'Content-Encoding' ? 'selected' : ''} value="Content-Encoding">Content-Encoding</option>
                                        <option ${e === c.CustomHeader ? 'selected' : ''} value="custom-header">Header</option>
                                        <option ${e === c.JsonQuery ? 'selected' : ''} value="json-query">Json Query</option>
                                        <option ${e === c.SetEnvVar ? 'selected' : ''} value="set-env-var">Set Env Variable</option>
                                    </select>
                                    <div class="autocomplete test-header-wrapper" style="${l}">
                                        <input type="text" class="form-input test-header disable-drop" placeholder="header name" value="${p}" />
                                    </div>
                                    <div class="autocomplete test-json-query-wrapper" style="${s}">
                                        <input type="text" class="form-input test-json-query disable-drop disable-drag ${d}" placeholder="json query" value="${f}" />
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
                                        <option class="setto" ${v} ${n === 'setto' ? 'selected' : ''} value="setto">setTo</option>
                                        <option ${n === '<' ? 'selected' : ''} value="<"><</option>
                                        <option ${n === '<=' ? 'selected' : ''} value="<="><=</option>
                                        <option ${n === '>' ? 'selected' : ''} value=">">></option>
                                        <option ${n === '>=' ? 'selected' : ''} value=">=">>=</option>                                       
                                    </select>
                                    <div class="autocomplete fixed test-value-wrapper">
                                        <div contenteditable="plaintext-only" class="input-editable form-input disable-drop test-value ${u}" placeholder="value" title="value" type="text">${i}</div>
                                    </div>
                                    <div title="delete" class="icon-del icon-del-test disable-drop"></div>
                                </div>`;
}
function b() {
  let e = 0;
  document.querySelectorAll(`${c.TestTabContent} ${c.TestRow}`).forEach((t) => {
    if (t.find(c.TestType).value) {
      e++;
    }
  });
  let t = m.value ? 1 : 0;
  let n = d.getValue() ?? '';
  if (e == 0) {
    e = t;
    e = e > 0 ? e : n ? 1 : 0;
  }
  (0, constants.setTabCount)(f, e);
  (0, constants.setTabCount)(v, n ? 1 : 0);
}
function g(e) {
  var t = e.target;
  if (t.matchesSelector(c.TestType)) {
    let e = t.closest(c.TestRow);
    var n = t.value;
    if (n == c.CustomHeader) {
      t.style.display = c.None;
      e.find(`${c.TestHeader}${c.WrapperSuffix}`).style.display = c.Block;
      e.find(c.TestHeader).focus();
      e.find(c.TestHeader).setSelectionRange(100, 100);
    } else if (n == c.JsonQuery) {
      t.style.display = c.None;
      e.find(`${c.TestJsonQuery}${c.WrapperSuffix}`).style.display = c.Block;
      e.find(c.TestJsonQuery).focus();
      e.find(c.TestJsonQuery).setSelectionRange(100, 100);
    } else if (n == c.SetEnvVar) {
      t.style.display = c.None;
      e.find(`${c.TestJsonQuery}${c.WrapperSuffix}`).style.display = c.Block;
      e.find(c.TestJsonQuery).focus();
      e.find(c.TestJsonQuery).addClass(c.EnvInput);
      e.find(c.TestJsonQuery).setSelectionRange(100, 100);
      e.find(c.SetToOption).removeAttribute(c.Hidden);
      e.find(c.TestAction).value = c.SetTo;
      e.find(c.TestValue).innerText = c.VariablePlaceholder;
      e.find(c.TestValue).addClass(c.EnvValue);
      e.find(c.TestValue).addClass(c.EnvScope);
    }
  }
  if (t.matchesSelector(c.TestType) || t.matchesSelector(c.TestValue)) {
    var i = t.closest(c.TestRow);
    var o = i.parentNode;
    if (i === o.lastElementChild) {
      let e = p.getAttr(c.DataDraggable) || c.False;
      i.setAttr(c.Draggable, e);
      o.insertAdjacentHTML(c.InsertPosition, h());
      b();
    }
  }
  if (t.matchesSelector(c.FilterSelect)) {
    u = m.value;
    b();
  }
}
exports.getTests = function () {
  let e = [];
  (0, domUtils.querySelectorAll)(`${c.TestTabContent} ${c.TestRow}`).forEach(
    (t) => {
      let n = t.find(c.TestType).value;
      let i = t.find(c.TestAction).value;
      let o = t.find(c.TestValue).innerText;
      if (n && i) {
        let a = '';
        if (n == c.CustomHeader) {
          a = t.find(c.TestHeader).value;
        }
        if (n == c.JsonQuery || n == c.SetEnvVar) {
          a = t.find(c.TestJsonQuery).value;
        }
        e.push({
          type: n,
          custom: a,
          action: i,
          value: o,
        });
      }
    },
  );
  return e;
};
exports.getPostRequest = function () {
  let e = m.value;
  let t = d.getValue() || undefined;
  let n = {};
  b();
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
    e.key == c.Escape &&
    (t.matchesSelector(c.TestHeader) || t.matchesSelector(c.TestJsonQuery))
  ) {
    var n = t.closest(c.TestRow);
    n.find(c.TestType).style.display = c.Block;
    n.find(c.TestType).value = '';
    n.find(c.TestAction).value = '';
    n.find(c.TestValue).innerText = '';
    if (t.matchesSelector(c.TestHeader)) {
      n.find(`${c.TestHeader}${c.WrapperSuffix}`).style.display = c.None;
      n.find(c.TestHeader).value = '';
    }
    if (t.matchesSelector(c.TestJsonQuery)) {
      n.find(`${c.TestJsonQuery}${c.WrapperSuffix}`).style.display = c.None;
      n.find(c.TestJsonQuery).value = c.JsonPrefix;
      n.find(c.SetToOption).setAttr(c.Hidden, c.True);
      n.find(c.TestValue).removeClass(c.EnvValue);
      n.find(c.TestValue).removeClass(c.EnvScope);
      n.find(c.TestJsonQuery).removeClass(c.EnvInput);
    }
  }
});
(0, domUtils.addEventListener)(domUtils.EventName.Change, g);
(0, domUtils.addEventListener)(domUtils.EventName.Input, g);
(0, domUtils.addEventListener)(domUtils.EventName.Click, function (e) {
  var t = e.target;
  if (t.matchesSelector(c.DeleteIcon)) {
    t.closest(c.TestRow).remove();
    b();
    document.dispatchEvent(new CustomEvent(constants.CustomEvent.RowDeleted));
  }
});
(0, autocomplete.setupAutocomplete)(c.TestValue, constants.typeValueList);
(0, autocomplete.setupAutocomplete)(c.TestHeader, constants.headerNameList);
(0, domUtils.addEventListener)(constants.CustomEvent.EnvUpdated, function (e) {
  let t = e.detail.fList;
  let n = m.value;
  n ||= u;
  (0, preRequest.fillFilterDropdown)(m, t, n);
});
(function () {
  let e = (0, domUtils.querySelector)(c.TestsDataScript);
  let t = e.innerHTML || domUtils.EmptyJson.Array;
  let n = (0, domUtils.parseJson)(t);
  e.remove();
  let i = p.getAttr(c.DataDraggable) === c.True;
  let r = '';
  if (n) {
    n.forEach((e) => {
      r += h(e.type, e.custom, e.action, (0, utils.escapeHtml)(e.value), i);
    });
  }
  r += h();
  p.innerHTML = r;
  let f = (0, domUtils.querySelector)(c.PostRequestData);
  t = f.innerHTML || domUtils.EmptyJson.Object;
  let v = (0, domUtils.parseJson)(t);
  f.remove();
  if ((u = v.runFilters ? v.runFilters[0] : '')) {
    (0, preRequest.fillFilterDropdown)(m, [u], u);
  }
  let g = v.inlineScripts ? v.inlineScripts[0]?.script.join('\n') : '';
  d = ace.edit('post-script-editor');
  (0, constants.applyEditorConfig)(d, true);
  d.getSession().setUseWorker(true);
  d.setValue(g);
  d.clearSelection();
  d.session.on('changeMode', function (e, t) {
    if (t.getMode().$id === 'ace/mode/javascript' && t.$worker) {
      t.$worker.send('changeOptions', [
        {
          asi: true,
        },
      ]);
    }
  });
  d.getSession().setMode('ace/mode/javascript');
  b();
})();
