const commonUtils = require('./common-utils.js');
const domUtils = require('./dom-utils.js');
const sharedConstants = require('./shared-constants.js');
const envVarHelpers = require('./env-var-helpers.js');
const editableHistory = require('./editable-history.js');
const commands = require('./commands.js');
var doc = document;
var win = window;
var variableNames = [];
let constants = {
  Success: 'success',
  Failed: 'failed',
  InputDomain: 'input-domain',
  InputName: 'input-name',
  InputValue: 'input-value',
  DeleteCookieIcon: 'icon-del-cookie',
  LockIcon: '.icon-lock',
  HidePassword: 'hide-pd',
  CookieRow: '.cookie-row',
  IdAttribute: 'data-id',
  ActionButton: '#btn-action',
  FilterInput: '#filter-var',
  BeforeEnd: 'beforeend',
  CookieData: '#_cookie-data',
  SystemVariableList: '#sys-var-list',
  SuccessClass: 'success',
  ErrorClass: 'error',
  DeletedSuccessfully: 'Deleted successfully',
  UpdateFailed: 'Update Failed',
  None: 'none',
  ActionResult: '#action-result',
  EnvironmentTableRows: '.table-env tbody',
  EnvironmentList: '.list-env',
  Draggable: 'draggable',
  True: true,
  False: false,
  KeyS: 'KeyS',
  Password: 'password',
  TypeAttribute: 'type',
  Text: 'text',
  InputEditable: '.input-editable',
  Blur: 'blur',
};
new Event(domUtils.EventName.Input, {
  bubbles: true,
});
var actionResult = (0, domUtils.querySelector)(constants.ActionResult);
var cookieList = (0, domUtils.querySelector)(constants.EnvironmentList);
var filterInput = (0, domUtils.querySelector)(constants.FilterInput);
(0, domUtils.querySelector)(constants.SystemVariableList);
function highlightVariables(e, t, n) {
  let i = e.textContent ?? '';
  i = i.replace(/\n/g, ' ');
  var a = (0, sharedConstants.escapeAngleBrackets)(i);
  n.forEach((e) => {
    let t = (0, sharedConstants.getRandomVariableRegex)(e);
    if (i && i.match(t)) {
      let n = (0, envVarHelpers.getVariableSpan)(e, undefined, true);
      a = a.replace(t, n);
    }
  });
  return (0, commonUtils.escapeAmpersands)(a);
}
(0, domUtils.addEventListener)(
  domUtils.EventName.Message,
  (e) => {
    switch (e.data.command) {
      case constants.Success:
        actionResult.show();
        actionResult.removeClass(constants.ErrorClass);
        actionResult.innerText = constants.DeletedSuccessfully;
        actionResult.addClass(constants.SuccessClass);
        setTimeout(() => {
          actionResult.hide();
        }, 2000);
        break;
      case constants.Failed:
        actionResult.show();
        actionResult.removeClass(constants.SuccessClass);
        actionResult.innerText = constants.UpdateFailed;
        actionResult.addClass(constants.ErrorClass);
    }
  },
  win,
);
doc.addEventListener(
  constants.Blur,
  function (e) {
    let t = e.target;
    if ((0, domUtils.matchesSelector)(t, constants.InputEditable)) {
      t.scrollLeft = 0;
    }
  },
  true,
);
(0, domUtils.addEventListener)(
  domUtils.EventName.DomContentLoaded,
  function () {
    let e = (0, domUtils.querySelector)(constants.CookieData);
    var t = e.innerHTML;
    e.remove();
    let n = '';
    if (t) {
      let e = (0, domUtils.parseJson)(t);
      if (e) {
        e.forEach((e) => {
          n += (function (e = '', t = '', n = '', i, a = false, _ = false) {
            n = n ? (0, commonUtils.escapeDoubleQuotes)(n.toString()) : n;
            let r = a ? constants.Password : '';
            let s = i ? `Expires: ${i}` : 'Cookie has no expiration date';
            return `<div class="input-row cookie-row drag-row ${a ? 'hide-pd' : ''}" draggable="${_}">
                                <div class="icon-move" title="reorder" style="display:none"></div>
                                <div class="content-part">
                                    <input readonly class="form-input disable-drag disable-drop ${constants.InputDomain}" placeholder="domain" title="Domain name" type="text" value="${e}" />
                                    <input readonly class="form-input disable-drag disable-drop ${constants.InputName}" placeholder="cookie name" title="Cookie name" type="text" value="${t}" />
                                    <div contenteditable="false" class="input-editable form-input ${constants.InputValue} disable-drag disable-drop ${r}" placeholder="value" title="${s}" type="text">${n}</div>
                                    <div class="icon-lock" title="hide/show" style="display:none"></div>                    
                                </div>
                                <div title="delete variable" class="icon-del ${constants.DeleteCookieIcon}" ></div>
                            </div>`;
          })(
            e.domain,
            e.key,
            e.value,
            e.expires,
            constants.False,
            constants.False,
          );
        });
      }
    }
    cookieList.innerHTML = n;
    (0, commonUtils.addMacOsBodyClass)();
  },
);
(0, domUtils.addEventListener)(domUtils.EventName.Input, function (e) {
  let t = e.target;
  if ((0, domUtils.matchesSelector)(t, constants.FilterInput)) {
    var n = filterInput.value;
    n &&= n.toLowerCase();
    doc.querySelectorAll(constants.CookieRow).forEach((e) => {
      let t = e.find(`.${constants.InputDomain}`).value;
      let i = e.find(`.${constants.InputName}`).value;
      let o = e.find(`.${constants.InputValue}`).textContent ?? '';
      if (t && i) {
        if (
          n &&
          t.toLowerCase().indexOf(n) === -1 &&
          i.toLowerCase().indexOf(n) === -1 &&
          o.toLowerCase().indexOf(n) === -1
        ) {
          e.hide();
        } else {
          e.show();
        }
      }
    });
  }
  if (t.matchesSelector(constants.InputEditable)) {
    let e = (0, envVarHelpers.getCaretOffset)(t);
    t.innerHTML = highlightVariables(t, 0, variableNames);
    if (e >= 0) {
      (0, envVarHelpers.restoreCaret)(e, t);
    }
  }
});
(0, domUtils.addEventListener)(domUtils.EventName.Click, function (e) {
  let t = e.target;
  if ((0, domUtils.matchesSelector)(t, `.${constants.DeleteCookieIcon} `)) {
    actionResult.innerText = '';
    let e = t.closest(constants.CookieRow);
    if (e) {
      let t = {
        domain: e.find(`.${constants.InputDomain}`).value,
        name: e.find(`.${constants.InputName}`).value,
        value: '',
      };
      (0, domUtils.postMessage)({
        command: commands.Commands.DeleteCookie,
        cookieItem: t,
      });
      e.remove();
    }
  }
  if ((0, domUtils.matchesSelector)(t, constants.ActionButton)) {
    doc.querySelectorAll(constants.CookieRow).forEach((e) => {
      e.remove();
    });
    (0, domUtils.postMessage)({
      command: commands.Commands.DeleteAllCookies,
    });
  }
  if ((0, domUtils.matchesSelector)(t, constants.LockIcon)) {
    let e = t.closest(constants.CookieRow);
    e?.toggleClass(constants.HidePassword);
    if (e?.hasClass(constants.HidePassword)) {
      e?.find(`.${constants.InputValue}`).addClass(constants.Password);
    } else {
      e?.find(`.${constants.InputValue}`).removeClass(constants.Password);
    }
  }
});
editableHistory.default.register((e) => {
  e.innerHTML = highlightVariables(e, 0, variableNames);
});
