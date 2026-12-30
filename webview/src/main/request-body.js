const constants = require('./constants.js');
const domUtils = require('./dom-utils.js');
const utils = require('./utils.js');
const fileName = require('./file-name.js');
const commands = require('./commands.js');
const commonUtils = require('./common-utils.js');
var fileInputTrigger;
var lastImportType;
var u = document;
let p = {
  FormatJsonButton: '#format-json',
  FormatXmlButton: '#format-xml',
  FormatGqlButton: '#format-gql',
  FormatGqlVariablesButton: '#format-gqlvar',
  ReqRight: '#req-right',
  DataHighlight: 'data-highlight',
  KeyF: 'KeyF',
  DataSize: 'data-size',
  DataIndent: 'data-indent',
  BinaryFile: '.binary-file',
  InputFile: '.input-file',
  InputRow: '.input-row',
  Title: 'title',
  ReadonlyInput: 'input[readonly]',
  GraphqlVariables: 'graphql-variables',
  GraphqlQuery: 'graphql-query',
  XmlBody: 'xml-body',
  JsonBody: 'json-body',
  InsertPosition: 'beforeend',
  BadString: 'Bad string',
  Change: 'change',
  JsonBodyScript: '#_json-body-script',
  XmlBodyScript: '#_xml-body-script',
  FormEncodedScript: '#_form-encoded-script',
  FormDataScript: '#_form-data-script',
  FormFilesScript: '#_form-files-script',
  GraphQueryScript: '#_graph-query-script',
  GraphVarScript: '#_graph-var-script',
  RawFormEncodedButton: '#btn-raw-form-encoded',
  RawFormButton: '#btn-raw-form',
  FormEncodedTab: '#formencoded-tab',
  JsonErrorMessage: 'Error Invalid Json - Line:',
  FormData: 'formdata',
  FormEncoded: 'formencoded',
  DisabledPrefix: '~',
  BodyTabs: '#body-tabs',
  False: 'false',
  True: 'true',
};
var jsonEditor;
var xmlEditor;
var gqlEditor;
var gqlVarEditor;
var b = (0, domUtils.querySelector)('._tab-body');
var g = (0, domUtils.querySelector)(p.FormatJsonButton);
var $ = (0, domUtils.querySelector)(p.FormatXmlButton);
var w = (0, domUtils.querySelector)(p.FormatGqlButton);
var y = (0, domUtils.querySelector)(p.FormatGqlVariablesButton);
var x = (0, domUtils.querySelector)('#json-error-msg');
var k = (0, domUtils.querySelector)('#cbox-file');
var q = (0, domUtils.querySelector)('#formdata-tab');
var j = (0, domUtils.querySelector)('#files-tab');
var _ = (0, domUtils.querySelector)('#files-section');
var C = false;
var E = [];
var O = [];
function R(e = '', t = '', n = false) {
  return `<div class="input-row form-item drag-row" draggable="true">
                                <input tabindex="-1" type="checkbox" ${n ? '' : 'checked="true"'} class="input-cbox form-checkbox disable-drop">
                                <div contenteditable="plaintext-only" class="input-editable form-input input-name form-name disable-drag disable-drop" placeholder="field name" title="field name" type="text">${e}</div>
                                <div contenteditable="plaintext-only" class="input-editable form-input input-value form-value disable-drop" placeholder="value" title="value" type="text">${t}</div>
                                <div title="delete" class="icon-del icon-del-form disable-drop" ></div>
                            </div>`;
}
function A(e = '', t = '', n = false) {
  return `<div class="input-row form-e-item drag-row" draggable="true">
                                <input tabindex="-1" type="checkbox" ${n ? '' : 'checked="true"'} class="input-cbox form-e-checkbox disable-drop">
                                <div contenteditable="plaintext-only" class="input-editable form-input input-name form-e-name disable-drag disable-drop" placeholder="name" title="field name" type="text">${e}</div>
                                <div contenteditable="plaintext-only" class="input-editable form-input input-value form-e-value disable-drop" placeholder="value" title="value" type="text">${t}</div>
                                <div title="delete" class="icon-del icon-del-form-e disable-drop" ></div>
                            </div>`;
}
function S(e = '', t = '', n = false) {
  return `<div class="input-row file-item file-row drag-row" draggable="true">
                            <input tabindex="-1" type="checkbox" ${n ? '' : 'checked="true"'} class="input-cbox form-file-checkbox disable-drop">
                            <input type="text" class="form-input input-file-name disable-drag disable-drop" placeholder="field name" value="${e}" />
                            <input type="file" class="input-file form-input disable-drop" name="filename" value="">
                            <input type="text" class="input-file-value form-input disable-drop" title="${t}" readonly placeholder="Select file" value="${(0, fileName.getFileName)(t)}" />
                            <div title="delete" class="icon-del icon-del-file disable-drop" ></div>
                        </div>`;
}
function I() {
  let e = [];
  (0, domUtils.querySelectorAll)(`${p.FormEncodedTab} .form-e-item`).forEach(
    (t) => {
      let n = t.find('.input-cbox').checked;
      let i = t.find('.input-name').innerText;
      let o = t.find('.input-value').innerText;
      if (i) {
        let t = !n || undefined;
        e.push({
          name: i,
          value: o,
          isDisabled: t,
        });
      }
    },
  );
  return e;
}
function T() {
  let e = [];
  (0, domUtils.querySelectorAll)('#formdata-tab .form-item').forEach((t) => {
    let n = t.find('.input-cbox').checked;
    let i = t.find('.input-name').innerText;
    let o = t.find('.input-value').innerText;
    if (i) {
      let t = !n || undefined;
      e.push({
        name: i,
        value: o,
        isDisabled: t,
      });
    }
  });
  return e;
}
function M(e) {
  var t = (0, domUtils.querySelector)(p.FormEncodedTab);
  var n = '';
  if (e) {
    e.forEach((e) => {
      n += A(e.name, (0, utils.escapeHtml)(e.value), e.isDisabled);
    });
  }
  n += A();
  t.innerHTML = n;
}
function N(e) {
  var t = '';
  if (e) {
    e.forEach((e) => {
      t += R(e.name, (0, utils.escapeHtml)(e.value), e.isDisabled);
    });
  }
  t += R();
  q.innerHTML = t;
}
function P(e = 0) {
  setTimeout(() => {
    let e = jsonEditor.getSession().getAnnotations();
    if (e && e.length > 0) {
      let t = e[0].row || 1;
      x.innerText = `${p.JsonErrorMessage} ${t}`;
    } else {
      x.innerText = '';
    }
  }, e);
}
function z(e) {
  e.getSession().on(p.Change, function () {
    u.dispatchEvent(new Event(constants.CustomEvent.AceChanged));
  });
}
function D(e, t, n) {
  var i = (function (e, t) {
    let n = e.join('|');
    return (0, utils.createVariableRegex)(n, false, false, false, t).source;
  })(e, n);
  var o = (function (e, t = false) {
    return `{{${t ? '#' : ''}(?:${e.join('|')})+}}`;
  })(t, true);
  F(jsonEditor, i, o);
  F(xmlEditor, i, o);
  F(gqlVarEditor, i, o);
  F(gqlEditor, i, o);
}
function F(e, t, n) {
  try {
    var i = e.getSession();
    i.getMode().$id;
    var o = i.$mode.$highlightRules.getRules();
    let s = (0, utils.getDynamicVariableRegex)(utils.VariableTypes.Number);
    let c = (0, utils.getDynamicVariableRegex)(utils.VariableTypes.Date);
    let d = (0, utils.getDynamicVariableRegex)(utils.VariableTypes.DateIso);
    let u = utils.VariableTypes.EnvVar;
    for (var r in o) {
      if (Object.prototype.hasOwnProperty.call(o, r)) {
        var l = o[r].find((e) => e.token === u);
        if (l) {
          l.token = u;
          l.regex = `${t}|${n}|${s.source}|${c.source}|${d.source}`;
        } else {
          o[r].unshift({
            token: u,
            regex: `${t}|${n}|${s.source}|${c.source}|${d.source}`,
          });
        }
      }
    }
    i.$mode.$tokenizer = null;
    i.bgTokenizer.setTokenizer(i.getMode().getTokenizer());
    i.bgTokenizer.start(0);
  } catch (e) {}
}
function U(e) {
  jsonEditor.resize();
  xmlEditor.resize();
}
function L(e, t) {
  e.sort();
  t.sort();
  const n = Array.from(new Set(e));
  const i = Array.from(new Set(t));
  if (n.length !== i.length) {
    return false;
  }
  for (let e = 0; e < n.length; e++) {
    if (n[e] !== i[e]) {
      return false;
    }
  }
  return true;
}
exports.getBody = function () {
  var e = '';
  let t;
  var n;
  var a;
  var r = [];
  var l = (0, domUtils.querySelector)('#body-tabs li.active').getAttr(
    'data-type',
  );
  if (l === 'json') {
    e = jsonEditor.getValue();
  } else if (l == 'xml') {
    e = xmlEditor.getValue();
  } else if (l == 'binary') {
    let e = (0, domUtils.querySelector)('.binary-value').getAttr('title');
    if (e) {
      t = e;
    }
  } else if (l === 'graphql') {
    let e = gqlEditor.getValue();
    let t = gqlVarEditor.getValue();
    if (e) {
      a = t
        ? {
            query: e,
            variables: t,
          }
        : {
            query: e,
          };
    }
  } else if (l === 'text') {
    e = (0, domUtils.querySelector)('#text-body').value;
  } else if (l == 'formdata') {
    r = T();
    if (k.checked) {
      let e = [];
      (0, domUtils.querySelectorAll)('#files-tab .file-row').forEach((t) => {
        let n = t.find('.input-cbox').checked;
        let i = t.find('.input-file-name').value;
        let o = t.find('.input-file-value').getAttr('title');
        if (o) {
          let t = !n || undefined;
          e.push({
            name: i,
            value: o,
            isDisabled: t,
          });
        }
      });
      n = e;
    }
  } else if (l == 'formencoded') {
    r = I();
  }
  if (t || e || a || (r && r.length != 0) || (n && n.length != 0)) {
    (0, constants.setTabCount)(b, 1);
    return {
      type: l,
      raw: e,
      form: r,
      files: n,
      graphql: a,
      binary: t,
    };
  }
  (0, constants.setTabCount)(b, 0);
};
exports.handleMessage = function (e) {
  const t = e.data;
  switch (t.command) {
    case commands.Commands.FormatJson:
      if (C) {
        if (t.jsonBody) {
          gqlVarEditor.setValue(t.jsonBody);
          gqlVarEditor.clearSelection();
        }
        C = false;
      } else if (t.jsonBody) {
        jsonEditor.setValue(t.jsonBody);
        jsonEditor.clearSelection();
      }
      break;
    case commands.Commands.FormatXml:
      if (t.xmlBody) {
        xmlEditor.setValue(t.xmlBody);
        xmlEditor.clearSelection();
      }
      break;
    case commands.Commands.FormatGql:
      if (t.gqlBody) {
        gqlEditor.setValue(t.gqlBody);
        gqlEditor.clearSelection();
      }
      break;
    case commands.Commands.ImportRawValues:
      if (t.rawInput) {
        let e = t.rawInput;
        let n = [];
        if (e) {
          e.split('&').forEach((e) => {
            let t = e.split('=');
            let i = t.length > 1 ? t[1] : '';
            let o = t[0];
            let a = {};
            if (o.startsWith(p.DisabledPrefix)) {
              o = o.substring(1);
              a.isDisabled = true;
            }
            a.name = o;
            a.value = i;
            n.push(a);
          });
          if (lastImportType === p.FormData) {
            N(n);
          } else {
            M(n);
          }
        }
      }
      break;
    case commonUtils.ViewCommands.OpenFileDialog: {
      let e = t.path;
      if (e && fileInputTrigger) {
        var n = fileInputTrigger.closest(p.InputRow);
        let t = n.find(p.ReadonlyInput);
        let o = e;
        let a = (0, fileName.getFileName)(o);
        t.value = a;
        t.setAttr(p.Title, o);
        let l = n.parentNode;
        if (n === l.lastElementChild) {
          l.insertAdjacentHTML(p.InsertPosition, S());
        }
        u.dispatchEvent(new CustomEvent(constants.CustomEvent.RowDeleted));
      }
      break;
    }
  }
};
(0, domUtils.addEventListener)(constants.CustomEvent.EnvUpdated, function (e) {
  var t = e.detail;
  if (
    (0, domUtils.querySelector)(p.BodyTabs).getAttr(p.DataHighlight) === p.True
  ) {
    if (E.length == 0) {
      E = t.eList;
      O = t.fList;
    } else {
      if (L(E, t.eList) && L(O, t.fList)) {
        return;
      }
      E = t.eList;
      O = t.fList;
    }
    if (t.loadEvent) {
      setTimeout(() => {
        D(t.eList, t.sList, t.fList);
      }, 100);
    } else {
      D(t.eList, t.sList, t.fList);
    }
  }
});
(0, domUtils.addEventListener)(
  domUtils.EventName.Change,
  function (e) {
    if (e.target.checked) {
      _.show();
    } else {
      _.hide();
    }
  },
  k,
);
(0, domUtils.addEventListener)(domUtils.EventName.KeyDown, function (e) {
  let t = e.target;
  if (
    e.altKey &&
    e.shiftKey &&
    e.code == p.KeyF &&
    (0, domUtils.matchesSelector)(t, '.ace_text-input')
  ) {
    e.preventDefault();
    e.stopPropagation();
    let n = t.parentElement?.id;
    if (n == p.JsonBody) {
      g.click();
      return;
    }
    if (n == p.XmlBody) {
      $.click();
      return;
    }
    if (n == p.GraphqlQuery) {
      w.click();
    }
    if (n == p.GraphqlVariables) {
      y.click();
    }
  }
});
(0, domUtils.addEventListener)(constants.CustomEvent.PanelResized, U);
(0, domUtils.addEventListener)(domUtils.EventName.Resize, U);
(0, domUtils.addEventListener)(domUtils.EventName.Input, function (e) {
  let t = e.target;
  if (
    (0, domUtils.matchesSelector)(t, '.form-name') ||
    (0, domUtils.matchesSelector)(t, '.form-value')
  ) {
    let e = t.closest('.form-item');
    let n = e.parentNode;
    if (e === n.lastElementChild) {
      n.insertAdjacentHTML(p.InsertPosition, R());
    }
  }
  if (
    (0, domUtils.matchesSelector)(t, '.form-e-name') ||
    (0, domUtils.matchesSelector)(t, '.form-e-value')
  ) {
    let e = t.closest('.form-e-item');
    let n = e.parentNode;
    if (e === n.lastElementChild) {
      n.insertAdjacentHTML(p.InsertPosition, A());
    }
  }
  if (
    (0, domUtils.matchesSelector)(t, '.input-file') ||
    (0, domUtils.matchesSelector)(t, '.input-file-name')
  ) {
    let e = t.closest('.file-row');
    let n = e.parentNode;
    if (e === n.lastElementChild) {
      n.insertAdjacentHTML(p.InsertPosition, S());
    }
  }
});
(0, domUtils.addEventListener)(domUtils.EventName.Click, function (e) {
  let t = e.target;
  if ((0, domUtils.matchesSelector)(t, '.icon-del-form')) {
    t.closest('.form-item').remove();
    u.dispatchEvent(new CustomEvent(constants.CustomEvent.RowDeleted));
  }
  if ((0, domUtils.matchesSelector)(t, '.icon-del-form-e')) {
    t.closest('.form-e-item').remove();
    u.dispatchEvent(new CustomEvent(constants.CustomEvent.RowDeleted));
  }
  if ((0, domUtils.matchesSelector)(t, '.icon-del-file')) {
    t.closest('.file-row').remove();
    u.dispatchEvent(new CustomEvent(constants.CustomEvent.RowDeleted));
  }
  if (
    (0, domUtils.matchesSelector)(t, p.InputFile) ||
    (0, domUtils.matchesSelector)(t, p.BinaryFile)
  ) {
    e.preventDefault();
    fileInputTrigger = t;
    (0, domUtils.postMessage)({
      command: commonUtils.ViewCommands.OpenFileDialog,
    });
  }
  if ((0, domUtils.matchesSelector)(t, p.FormatJsonButton)) {
    (function () {
      try {
        x.innerText = '';
        let e = jsonEditor.getValue();
        if (!e) {
          return;
        }
        let t = {
          command: commands.Commands.FormatJson,
          jsonBody: e,
        };
        (0, domUtils.postMessage)(t);
      } catch (e) {
        P();
      }
    })();
  }
  if ((0, domUtils.matchesSelector)(t, p.FormatXmlButton)) {
    let e = xmlEditor.getValue();
    if (e) {
      (0, domUtils.postMessage)({
        command: commands.Commands.FormatXml,
        xmlBody: e,
      });
    }
  }
  if ((0, domUtils.matchesSelector)(t, p.FormatGqlButton)) {
    let e = gqlEditor.getValue();
    if (e) {
      let t = {
        command: commands.Commands.FormatGql,
        gqlBody: e,
      };
      (0, domUtils.postMessage)(t);
    }
  }
  if ((0, domUtils.matchesSelector)(t, p.FormatGqlVariablesButton)) {
    try {
      C = true;
      let e = {
        command: commands.Commands.FormatJson,
        jsonBody: gqlVarEditor.getValue(),
      };
      (0, domUtils.postMessage)(e);
    } catch (e) {}
  }
  if ((0, domUtils.matchesSelector)(t, p.RawFormEncodedButton)) {
    let e = I()
      .map((e) => `${e.isDisabled ? p.DisabledPrefix : ''}${e.name}=${e.value}`)
      .join('&');
    (0, domUtils.postMessage)({
      command: commands.Commands.ImportRawValues,
      rawInput: e,
    });
    lastImportType = p.FormEncoded;
  }
  if ((0, domUtils.matchesSelector)(t, p.RawFormButton)) {
    let e = T()
      .map((e) => `${e.isDisabled ? p.DisabledPrefix : ''}${e.name}=${e.value}`)
      .join('&');
    (0, domUtils.postMessage)({
      command: commands.Commands.ImportRawValues,
      rawInput: e,
    });
    lastImportType = p.FormData;
  }
});
(function () {
  jsonEditor = ace.edit('json-body');
  (0, constants.applyEditorConfig)(jsonEditor, true);
  jsonEditor.getSession().setMode('ace/mode/json');
  jsonEditor.getSession().setUseWorker(true);
  let e = (0, domUtils.querySelector)(p.JsonBodyScript);
  jsonEditor.setValue(e.innerHTML);
  jsonEditor.clearSelection();
  e.remove();
  jsonEditor.getSession().on('change', () => {
    P(300);
  });
  P(1000);
  xmlEditor = ace.edit('xml-body');
  (0, constants.applyEditorConfig)(xmlEditor);
  xmlEditor.getSession().setMode('ace/mode/xml');
  let t = (0, domUtils.querySelector)(p.XmlBodyScript);
  xmlEditor.setValue(t.innerHTML);
  xmlEditor.clearSelection();
  t.remove();
  gqlEditor = ace.edit('graphql-query');
  (0, constants.applyEditorConfig)(gqlEditor);
  gqlEditor.getSession().setMode('ace/mode/graphqlschema');
  gqlVarEditor = ace.edit('graphql-variables');
  (0, constants.applyEditorConfig)(gqlVarEditor, true);
  gqlVarEditor.getSession().setMode('ace/mode/json');
  let n = (0, domUtils.querySelector)(p.GraphQueryScript);
  gqlEditor.setValue(n.innerHTML);
  gqlEditor.clearSelection();
  n.remove();
  let a = (0, domUtils.querySelector)(p.GraphVarScript);
  gqlVarEditor.getSession().setUseWorker(true);
  gqlVarEditor.setValue(a.innerHTML);
  gqlVarEditor.clearSelection();
  a.remove();
  z(jsonEditor);
  z(xmlEditor);
  z(gqlEditor);
  z(gqlVarEditor);
})();
(function () {
  var e = (0, domUtils.querySelector)('#body-tabs');
  var t = e.getAttr('data-type');
  var n = e.find(`li[data-type=${t}]`);
  if (n) {
    n.click();
    if (t && t !== 'none') {
      (0, constants.setTabCount)(b, 1);
    }
  }
  (function () {
    var e = (0, domUtils.querySelector)(p.FormDataScript);
    let t = (0, domUtils.querySelector)(p.FormFilesScript);
    var n = '';
    try {
      let i = (0, domUtils.parseJson)(e.innerHTML);
      let r = (0, domUtils.parseJson)(t.innerHTML);
      e.remove();
      t.remove();
      N(i);
      if (r && r.length > 0) {
        k.checked = true;
        _.show();
        r.forEach((e) => {
          n += S(e.name, (0, utils.escapeHtml)(e.value), e.isDisabled);
        });
      }
    } catch (e) {}
    n += S();
    j.innerHTML = n;
  })();
  (function () {
    let e = (0, domUtils.querySelector)(p.FormEncodedScript);
    var t = e.innerHTML;
    e.remove();
    try {
      M((0, domUtils.parseJson)(t));
    } catch (e) {}
  })();
})();
