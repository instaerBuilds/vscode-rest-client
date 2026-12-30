const constants = require('./constants.js');
const domUtils = require('./dom-utils.js');
const utils = require('./utils.js');
const commands = require('./commands.js');
const envVarHelpers = require('./env-var-helpers.js');
const commonUtils = require('./common-utils.js');
const editableHistory = require('./editable-history.js');
var u = document;
var p = [];
var f = [];
var v = [];
let m = {
  ParamName: '.param-name',
  ParamValue: '.param-value',
  InputEditable: '.input-editable',
  EnvScopeAttr: '_env-scope',
  VariableStart: '{{',
  VariableEnd: '}}',
  ReqUrl: '#req-url',
  EnvVarList: '#env-var-list',
  SysVarList: '#sys-var-list',
  ContentEditable: 'contenteditable',
};
new Event(domUtils.EventName.Input, {
  bubbles: true,
});
var h = (0, domUtils.querySelector)(m.ReqUrl);
var b = (0, domUtils.querySelector)(m.EnvVarList);
var g = (0, domUtils.querySelector)(m.SysVarList);
function $(e, t, n) {
  let i = e.textContent ?? '';
  i = i.replace(/\n/g, ' ');
  var o = (0, utils.escapeHtml)(i);
  t.forEach((t) => {
    var n = (0, utils.createVariableRegex)(t.name, true, false, false, v);
    if (e.hasClass(m.EnvScopeAttr)) {
      n = (0, utils.createVariableRegex)(t.name, true, true, false, v);
    }
    let a = i.match(n);
    if (a) {
      let e = [...new Set(a)];
      for (const n of e) {
        let e = n.replace(m.VariableStart, '').replace(m.VariableEnd, '');
        let i = new RegExp((0, utils.escapeRegExp)(n), 'g');
        o = o.replace(i, (0, envVarHelpers.getVariableSpan)(e, t));
      }
    }
  });
  n.forEach((e) => {
    let t = (0, utils.getDynamicVariableRegex)(e);
    if (i && i.match(t)) {
      let n = (0, envVarHelpers.getVariableSpan)(e, undefined, true);
      o = o.replace(t, n);
    }
  });
  return (0, commonUtils.escapeAmpersand)(o);
}
function w(e) {
  let t = e || (0, domUtils.querySelectorAll)(m.InputEditable);
  if (t.length > 0) {
    t.forEach((e) => {
      e.innerHTML = $(e, p, f);
    });
  }
}
function y(e) {
  let t = e.target;
  if (t.matchesSelector(m.InputEditable)) {
    let e = (0, envVarHelpers.getCaretOffset)(t);
    t.innerHTML = $(t, p, f);
    if (e >= 0) {
      (0, envVarHelpers.restoreCaret)(e, t);
    }
  }
}
function x(e = false) {
  let t = p.map((e) => e.name);
  u.dispatchEvent(
    new CustomEvent(constants.CustomEvent.EnvUpdated, {
      detail: {
        sList: f,
        eList: t,
        fList: v,
        loadEvent: e,
      },
    }),
  );
}
exports.handleMessage = function (e) {
  const t = e.data;
  switch (t.command) {
    case commands.Commands.UpdateEnvVarList:
      p = t.varList || [];
      v = t.funcList || [];
      w();
      x();
      break;
    case commands.Commands.InitCustomFunctions:
      if ((v = t.funcList || []).length > 0) {
        w();
        x();
      }
  }
};
if (h) {
  (0, domUtils.addEventListener)(constants.CustomEvent.ReqUrlChanged, y, h);
  (0, domUtils.addEventListener)(
    constants.CustomEvent.ParamsChanged,
    function () {
      var e = (0, domUtils.querySelectorAll)(m.ParamName);
      var t = (0, domUtils.querySelectorAll)(m.ParamValue);
      w(e);
      w(t);
    },
  );
}
(0, domUtils.addEventListener)(domUtils.EventName.Input, y);
editableHistory.default.register((e) => {
  e.innerHTML = $(e, p, f);
});
(function () {
  try {
    let e = b.innerHTML ?? domUtils.EmptyJson.Array;
    let t = g.innerHTML ?? domUtils.EmptyJson.Array;
    b.remove();
    g.remove();
    p = (0, domUtils.parseJson)(e);
    f = (0, domUtils.parseJson)(t);
    w();
    x(true);
  } catch (e) {}
})();
