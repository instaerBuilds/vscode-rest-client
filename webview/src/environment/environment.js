const commands = require('./commands.js');
const commonUtils = require('./common-utils.js');
const domUtils = require('./dom-utils.js');
const sharedConstants = require('./shared-constants.js');
const envVarHelpers = require('./env-var-helpers.js');
const editableHistory = require('./editable-history.js');
var doc = document;
var win = window;
var variableNames = [];
let constants = {
  Success: 'success',
  Failed: 'failed',
  InputEnvName: 'input-env-name',
  InputEnvValue: 'input-env-value',
  DeleteEnvIcon: 'icon-del-env',
  LockIcon: '.icon-lock',
  HidePassword: 'hide-pd',
  EnvRow: '.env-row',
  IdAttribute: 'data-id',
  LinkCheckbox: '#cbox-link',
  InputFile: '.input-file',
  InputFileValue: '.input-file-value',
  FileRow: '.file-row',
  ActionButton: '#btn-action',
  FilterInput: '#filter-var',
  BeforeEnd: 'beforeend',
  EnvData: '#_env-data',
  SystemVariableList: '#sys-var-list',
  SuccessClass: 'success',
  ErrorClass: 'error',
  SavedSuccessfully: 'Saved successfully',
  UpdateFailed: 'Update Failed',
  None: 'none',
  ActionResult: '#action-result',
  EnvironmentTableRows: '.table-env tbody',
  EnvironmentList: '.list-env',
  Draggable: 'draggable',
  True: true,
  DragDropHelp: '.dd-help',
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
var actionButton = (0, domUtils.querySelector)(constants.ActionButton);
var envList = (0, domUtils.querySelector)(constants.EnvironmentList);
var dragDropHelp = (0, domUtils.querySelector)(constants.DragDropHelp);
var fileRow = (0, domUtils.querySelector)(constants.FileRow);
var linkCheckbox = (0, domUtils.querySelector)(constants.LinkCheckbox);
var filterInput = (0, domUtils.querySelector)(constants.FilterInput);
var fileInputValue = (0, domUtils.querySelector)(constants.InputFileValue);
var systemVariableList = (0, domUtils.querySelector)(
  constants.SystemVariableList,
);
function envRowHtml(e = '', t = '', n = false, i = false) {
  t = t ? (0, commonUtils.escapeDoubleQuotes)(t.toString()) : t;
  let a = n ? constants.Password : '';
  return `<div class="input-row env-row drag-row ${n ? 'hide-pd' : ''}" draggable="${i}">
                                <div class="icon-move" title="reorder"></div>
                                <div class="content-part">
                                    <input class="form-input disable-drag disable-drop ${constants.InputEnvName}" placeholder="variable" title="variable name" type="text" value="${e}" />
                                    <div contenteditable="plaintext-only" class="input-editable form-input ${constants.InputEnvValue} disable-drag disable-drop ${a}" placeholder="value" title="value" type="text">${t}</div>
                                    <div class="icon-lock" title="hide/show"></div>                    
                                </div>
                                <div title="delete variable" class="icon-del ${constants.DeleteEnvIcon}" ></div>
                            </div>`;
}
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
    const t = e.data;
    switch (t.command) {
      case commonUtils.ViewCommands.OpenFileDialog:
        fileInputValue.value = t.path;
        break;
      case constants.Success:
        actionResult.show();
        actionResult.removeClass(constants.ErrorClass);
        actionResult.innerText = constants.SavedSuccessfully;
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
        break;
      case commands.Commands.GetClr:
        let e = window.getComputedStyle(actionButton).backgroundColor;
        (0, domUtils.postMessage)({
          command: commands.Commands.GetClr,
          clr: e,
        });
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
(0, domUtils.addEventListener)(domUtils.EventName.KeyDown, function (e) {
  if ((!!e.ctrlKey || !!e.metaKey) && e.code == constants.KeyS && !e.shiftKey) {
    e.preventDefault();
    actionButton.click();
  }
});
(0, domUtils.addEventListener)(
  domUtils.EventName.DomContentLoaded,
  function () {
    let e = (0, domUtils.querySelector)(constants.EnvData);
    var t = e.innerHTML;
    e.remove();
    let n = '';
    if (t) {
      let e = (0, domUtils.parseJson)(t);
      if (e) {
        e.forEach((e) => {
          n += envRowHtml(e.name, e.value, e.secret, constants.True);
        });
        if (e.length < 4) {
          dragDropHelp.hide();
        }
      }
    }
    n += envRowHtml();
    envList.innerHTML = n;
    (0, commonUtils.addMacOsBodyClass)();
    try {
      let e = systemVariableList.innerHTML ?? domUtils.EmptyJson.EmptyArray;
      systemVariableList.remove();
      variableNames = (0, domUtils.parseJson)(e);
      (function (e) {
        let t = e || (0, domUtils.querySelectorAll)(constants.InputEditable);
        if (t.length > 0) {
          t.forEach((e) => {
            e.innerHTML = highlightVariables(e, 0, variableNames);
          });
        }
      })();
    } catch (e) {}
  },
);
(0, domUtils.addEventListener)(domUtils.EventName.Input, function (e) {
  let t = e.target;
  if (
    (0, domUtils.matchesSelector)(t, `.${constants.InputEnvName}`) ||
    (0, domUtils.matchesSelector)(t, `.${constants.InputEnvValue}`)
  ) {
    actionResult.innerText = '';
    var n = t.closest(constants.EnvRow);
    var i = n.parentNode;
    if (n === i.lastElementChild) {
      n.setAttr(constants.Draggable, `${constants.True}`);
      i.insertAdjacentHTML(constants.BeforeEnd, envRowHtml());
    }
  }
  if ((0, domUtils.matchesSelector)(t, constants.FilterInput)) {
    var a = filterInput.value;
    a &&= a.toLowerCase();
    doc.querySelectorAll(constants.EnvRow).forEach((e) => {
      let t = e.find(`.${constants.InputEnvName}`).value;
      let n = e.find(`.${constants.InputEnvValue}`).textContent ?? '';
      if (t) {
        if (
          a &&
          t.toLowerCase().indexOf(a) === -1 &&
          n.toLowerCase().indexOf(a) === -1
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
  if ((0, domUtils.matchesSelector)(t, `.${constants.DeleteEnvIcon} `)) {
    actionResult.innerText = '';
    t.closest(constants.EnvRow).remove();
  }
  if ((0, domUtils.matchesSelector)(t, constants.ActionButton)) {
    (function () {
      actionResult.removeClass(constants.ErrorClass);
      actionResult.removeClass(constants.SuccessClass);
      actionResult.innerText = '';
      var e = actionButton.getAttr(constants.IdAttribute);
      let t;
      let n = [];
      doc.querySelectorAll(constants.EnvRow).forEach((e) => {
        let t = e.find(`.${constants.InputEnvName}`).value;
        let i = e.find(`.${constants.InputEnvValue}`);
        let a = i.textContent ?? '';
        if (t) {
          let e = !!i.hasClass(constants.Password) || undefined;
          n.push({
            name: t,
            value: a,
            secret: e,
          });
        }
      });
      if (linkCheckbox.checked) {
        t = fileInputValue.value;
      }
      (0, domUtils.postMessage)({
        command: commands.Commands.UpdateEnvData,
        envData: n,
        envId: e,
        envFile: t,
      });
    })();
  }
  if ((0, domUtils.matchesSelector)(t, constants.InputFile)) {
    e.preventDefault();
    (0, domUtils.postMessage)({
      command: commonUtils.ViewCommands.OpenFileDialog,
    });
  }
  if ((0, domUtils.matchesSelector)(t, constants.LockIcon)) {
    let e = t.closest(constants.EnvRow);
    e?.toggleClass(constants.HidePassword);
    if (e?.hasClass(constants.HidePassword)) {
      e?.find(`.${constants.InputEnvValue}`).addClass(constants.Password);
    } else {
      e?.find(`.${constants.InputEnvValue}`).removeClass(constants.Password);
    }
  }
});
(0, domUtils.addEventListener)(domUtils.EventName.Change, function (e) {
  let t = e.target;
  if ((0, domUtils.matchesSelector)(t, constants.LinkCheckbox)) {
    if (linkCheckbox.checked) {
      fileRow.show();
    } else {
      fileRow.hide();
    }
  }
});
editableHistory.default.register((e) => {
  e.innerHTML = highlightVariables(e, 0, variableNames);
});
