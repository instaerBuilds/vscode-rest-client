const autocomplete = require('./autocomplete.js');
const utils = require('./utils.js');
const domUtils = require('./dom-utils.js');
const commonUtils = require('./common-utils.js');
const sharedConstants = require('./shared-constants.js');
const preRequest = require('./pre-request.js');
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
