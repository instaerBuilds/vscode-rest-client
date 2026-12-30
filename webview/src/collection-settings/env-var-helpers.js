const utils = require('./utils.js');
const domUtils = require('./dom-utils.js');
const sharedConstants = require('./shared-constants.js');
const commands = require('./commands.js');
const envVarHtml = require('./env-var-html.js');
const commonUtils = require('./common-utils.js');
const editableHistory = require('./editable-history.js');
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
