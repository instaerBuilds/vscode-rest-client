/* eslint-disable */
// GENERATED from webview/src by webview/build.cjs - do not edit.
var modules = [
/* 0: environment/index.js */
function (module, exports, require) {
require(1);
require(3);
},
/* 1: environment/drag-drop.js */
function (module, exports, require) {
const domUtils = require(2);
let dragElement;
let doc = document;
let dragLeave = 'dragleave';
let dragOver = 'dragover';
let drop = 'drop';
let dragStart = 'dragstart';
let DropAbove = 'dp-2';
let DropBelow = 'dp-3';
let DragRow = 'drag-row';
let Draggable = 'draggable';
let FalseValue = 'false';
let TrueValue = 'true';
let DisableDrop = '.disable-drop';
let DisableDrag = '.disable-drag';
let MoveEffect = 'move';
let FocusEvent = 'focus';
let BlurEvent = 'blur';
function isDragAllowed(e) {
  let t = e.target;
  return !!t.matchesSelector(`.${DragRow}`) || !!t.matchesSelector(DisableDrop);
}
(0, domUtils.addEventListener)(drop, (e) => {
  e.preventDefault();
  if (!isDragAllowed(e)) {
    return;
  }
  var t = e.target.closest(`.${DragRow}`);
  if (dragElement != t && t.getAttr(Draggable) != FalseValue) {
    if (t.hasClass(DropBelow)) {
      t.removeClass(DropBelow);
      t.parentNode.insertBefore(dragElement, t.nextSibling);
    } else {
      t.removeClass(DropAbove);
      t.parentNode.insertBefore(dragElement, t);
    }
  }
});
(0, domUtils.addEventListener)(dragOver, (e) => {
  e.preventDefault();
  if (!isDragAllowed(e)) {
    return;
  }
  var t = e.target.closest(`.${DragRow}`);
  if (dragElement != t && t.getAttr(Draggable) != FalseValue) {
    var n = t.getBoundingClientRect();
    var i = n.y + n.height / 2;
    if (e.clientY - i > 0) {
      t.addClass(DropBelow);
      t.removeClass(DropAbove);
    } else {
      t.removeClass(DropBelow);
      t.addClass(DropAbove);
    }
  }
});
(0, domUtils.addEventListener)(dragLeave, function (e) {
  if (isDragAllowed(e)) {
    var t = e.target.closest(`.${DragRow}`);
    t.removeClass(DropAbove);
    t.removeClass(DropBelow);
  }
});
(0, domUtils.addEventListener)(dragStart, (e) => {
  let t = e.target;
  if (e.dataTransfer) {
    e.dataTransfer.effectAllowed = MoveEffect;
  }
  if (t.hasClass(DragRow)) {
    dragElement = t;
  }
});
(0, domUtils.addEventListener)(
  BlurEvent,
  function (e) {
    let t = e.target;
    if ((0, domUtils.matchesSelector)(t, DisableDrag)) {
      t.closest(`.${DragRow}`)?.setAttr(Draggable, TrueValue);
    }
  },
  doc,
  true,
);
(0, domUtils.addEventListener)(
  FocusEvent,
  function (e) {
    let t = e.target;
    if ((0, domUtils.matchesSelector)(t, DisableDrag)) {
      t.closest(`.${DragRow}`)?.setAttr(Draggable, FalseValue);
    }
  },
  doc,
  true,
);
},
/* 2: environment/dom-utils.js */
function (module, exports, require) {
let elementClass = Element;
let doc = document;
exports.EventName = {
  KeyUp: 'keyup',
  KeyDown: 'keydown',
  Message: 'message',
  Click: 'click',
  Input: 'input',
  Change: 'change',
  Resize: 'resize',
  DomContentLoaded: 'DOMContentLoaded',
};
exports.EditorConstants = {
  InputEditable: '.input-editable',
  Paste: 'paste',
  KeyZ: 'KeyZ',
  KeyY: 'KeyY',
};
exports.postMessage = function (e) {
  vscode.postMessage(e);
};
exports.parseJson = function (e) {
  return JSON.parse(e);
};
exports.EmptyJson = {
  EmptyArray: '[]',
  EmptyObject: '{}',
};
exports.querySelector = function (e) {
  return doc.querySelector(e);
};
exports.querySelectorAll = function (e) {
  return doc.querySelectorAll(e);
};
elementClass.prototype.addClass = function (e) {
  this.classList.add(e);
};
elementClass.prototype.find = function (e) {
  return this.querySelector(e);
};
elementClass.prototype.getAttr = function (e) {
  return this.getAttribute(e);
};
elementClass.prototype.setAttr = function (e, t) {
  return this.setAttribute(e, t);
};
elementClass.prototype.matchesSelector = function (e) {
  return this.matches(e);
};
elementClass.prototype.hide = function () {
  this.style.display = 'none';
};
elementClass.prototype.show = function () {
  this.style.display = '';
};
exports.applyClassMethods = function (e, t = '') {
  e.addClass(t);
  e.removeClass(t);
  e.hasClass(t);
  e.toggleClass(t);
  e.matchesSelector(t);
};
elementClass.prototype.hasClass = function (e) {
  return this.classList.contains(e);
};
elementClass.prototype.toggleClass = function (e) {
  this.classList.toggle(e);
};
elementClass.prototype.removeClass = function (e) {
  this.classList.remove(e);
};
exports.matchesSelector = function (e, t) {
  return e.matches(t);
};
exports.addEventListener = function (e, t, n = doc, a) {
  n.addEventListener(e, t, a);
};
},
/* 3: environment/environment.js */
function (module, exports, require) {
const commands = require(4);
const commonUtils = require(5);
const domUtils = require(2);
const sharedConstants = require(6);
const envVarHelpers = require(7);
const editableHistory = require(8);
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
},
/* 4: environment/commands.js */
function (module, exports, require) {
exports.Commands = {
  UpdateEnvData: 'update-env-data',
  GetClr: 'get-clr',
};
},
/* 5: environment/common-utils.js */
function (module, exports, require) {
exports.ViewCommands = {
  ViewLoaded: 'view-loaded',
  OpenFileDialog: 'open-fd',
  EnvQuickPick: 'env-qpick',
  ThemeData: 'th-data',
};
var platformNames = {
  MacOs: 'mac-os',
  Mac: 'mac',
  Ipad: 'ipad',
};
function i() {
  try {
    let e = navigator.userAgent.toLowerCase();
    if (navigator.platform) {
      let e = navigator.platform.toLowerCase();
      if (e.includes(platformNames.Mac) || e.includes(platformNames.Ipad)) {
        return true;
      }
    } else if (
      e.includes(platformNames.Mac) ||
      e.includes(platformNames.Ipad)
    ) {
      return true;
    }
  } catch (e) {}
  return false;
}
exports.escapeDoubleQuotes = function (e) {
  if (e) {
    return e.replace(/"/g, '&quot;');
  } else {
    return e;
  }
};
exports.isMacPlatform = i;
exports.addMacOsBodyClass = function () {
  if (i()) {
    document.body.classList.add(platformNames.MacOs);
  }
};
exports.escapeAmpersands = function (e) {
  if (e) {
    return e.replace(/&(?!(lt;|gt;|#))/g, '&amp;');
  } else {
    return '';
  }
};
},
/* 6: environment/shared-constants.js */
function (module, exports, require) {
exports.BEARER_PREFIX = 'Bearer';
exports.NO_PREFIX = 'NONE';
exports.DEFAULT_TOKEN_NAME = 'access_token';
exports.EmptyString = '';
exports.CODEGEN_TAB = 'codegen-tab';
exports.TYPES_TAB = 'types-tab';
exports.FilterNames = {
  Replace: 'replace',
  Split: 'split',
  First: 'first',
  Last: 'last',
  Map: 'map',
  Join: 'join',
  Btoa: 'btoa',
  Atob: 'atob',
  Length: 'length',
  Substring: 'substring',
  Upper: 'upper',
  Lower: 'lower',
  RemoveQuotes: 'removeQuotes',
  RemoveSpaces: 'removeSpaces',
  Abs: 'abs',
  Slice: 'slice',
  Hash: 'hash',
  Exec: 'exec',
  Stringify: 'stringify',
  Hmac: 'hmac',
  Multiply: 'multiply',
  Add: 'add',
  Subtract: 'subtract',
  AtIndex: 'at',
  Format: 'format',
  Filter: 'filter',
  IsEmail: 'isEmail',
  IsUrl: 'isUrl',
  SetIfValue: 'setIfValue',
  SetNull: 'setNull',
  Prop: 'prop',
  UrlEncode: 'urlEncode',
  Unique: 'unique',
  UrlDecode: 'urlDecode',
  ReadFile: 'readFile',
  ParseJson: 'parseJSON',
};
exports.RandomVariableTag = {
  Number: 'number',
  RandomNumber: 'randomNumber',
  Date: 'date',
  DateISO: 'dateISO',
  Enum: 'enum',
  EnvVar: 'env-var',
};
exports.getVariablePlaceholderRegex = function (
  e,
  n = false,
  i = false,
  a = false,
  r = [],
) {
  let _ = a ? '<filter>' : ':';
  let o = a ? '<scope>' : ':';
  let l = a ? '<var>' : ':';
  let s = e ? `(?:${e})` : '(?:[^#,{{}}|])+';
  let u = (function () {
    let e = [];
    for (const n in exports.FilterNames) {
      e.push(exports.FilterNames[n]);
    }
    return e;
  })().join('|');
  let c = '';
  if (r && r.length > 0) {
    c = '|';
    c += r.join('|');
  }
  return new RegExp(
    `{{(?${l}${s})${i ? '' : `(?${_}(?: ?\| ?(?:${u}${c})(\((?:[^()])+\))?)*)`}${i ? `(?:, ?(?${o}(?:global|local|active|collection)))?` : ''}}}`,
    n ? 'g' : '',
  );
};
exports.escapeAngleBrackets = function (e) {
  if (e) {
    return e.replace(/</g, '&lt;').replace(/>/g, '&gt;');
  } else {
    return '';
  }
};
(function (e) {
  e.AuthorizationCode = 'authorization_code';
  e.AuthorizationCodeWithPkce = 'authorization_code_with_pkce';
  e.ClientCredentials = 'client_credentials';
  e.Password = 'password';
  e.Implicit = 'implicit';
})((exports.grantTypeEnum ||= {}));
exports.getRandomVariableRegex = function (e, n = false) {
  if (
    e == exports.RandomVariableTag.RandomNumber ||
    e == exports.RandomVariableTag.Number
  ) {
    return new RegExp(`({{#${e}(?:, ?(?:[0-9])+ ?)*}})`, 'g');
  }
  if (e == exports.RandomVariableTag.Enum) {
    return new RegExp(`({{#${e}(?:, ?(?:[^}}])+ ?)*}})`, 'g');
  }
  if (
    e == exports.RandomVariableTag.Date ||
    e == exports.RandomVariableTag.DateISO
  ) {
    let i = n ? '<format>' : ':';
    let a = n ? '<modify>' : ':';
    let r = n ? '' : 'g';
    let _ =
      e == exports.RandomVariableTag.DateISO
        ? ''
        : `(?${i}, ?'(?:[^a-zA-Z0-9]|X|Y|M|D|h|m|s|f)+' ?)?`;
    return new RegExp(
      `({{#${e}${_}(?${a}, ?{ ?(?:(?:[^a-zA-Z0-9]|year|mon|day|hour|min|sec) ?: ?-?[0-9]+,? ?)+} ?)?}})`,
      r,
    );
  }
  return new RegExp(`({{#${e}}})`, 'g');
};
exports.bytesToMb = function (e) {
  return e / 1048576;
};
exports.getSelectWidth = function (e) {
  return 1.5 + e.length * 1 + 'rem';
};
exports.fixJsonString = function (e) {
  let t = false;
  try {
    JSON.parse(e);
    t = true;
  } catch (e) {}
  if (t) {
    return e;
  } else {
    return e
      .replace(/([\$w]+)\s*:/g, function (e, t) {
        return '"' + t + '":';
      })
      .replace(/'([^']+)'/g, function (e, t) {
        return '"' + t + '"';
      });
  }
};
exports.escapeRegExp = function (e) {
  return e.replace(/[-/\^$*+?.()|[]{}]/g, '$&');
};
},
/* 7: environment/env-var-helpers.js */
function (module, exports, require) {
const sharedConstants = require(6);
var win = window;
exports.getVariableSpan = function (e, t, n = false) {
  if (n) {
    return "<span class='env-var'>$1</span>";
  } else {
    return `<span class='env-var' title='${((a = t?.value), a ? a.replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/'/g, '&#39;').replace(/\$/g, '&#36;') : '')} &#013;(Env: ${t?.envName || ''})'>{{${(0, sharedConstants.escapeAngleBrackets)(e)}}}</span>`;
  }
  var a;
};
exports.getCaretOffset = function (e) {
  try {
    const t = win.getSelection().getRangeAt(0);
    const n = t.cloneRange();
    n.selectNodeContents(e);
    n.setEnd(t.endContainer, t.endOffset);
    return n.toString().length;
  } catch (e) {
    return -1;
  }
};
exports.restoreCaret = function e(t, n) {
  let i = n.childNodes;
  for (const n of i) {
    if (n.nodeType == Node.TEXT_NODE) {
      if (n.length >= t) {
        const e = document.createRange();
        const i = window.getSelection();
        e.setStart(n, t);
        e.collapse(true);
        i.removeAllRanges();
        i.addRange(e);
        return -1;
      }
      t -= n.length;
    } else if ((t = e(t, n)) < 0) {
      return t;
    }
  }
  return t;
};
},
/* 8: environment/editable-history.js */
function (module, exports, require) {
const envVarHelpers = require(7);
const domUtils = require(2);
const inputEvent = new Event(domUtils.EventName.Input, {
  bubbles: true,
});
class EditableHistory {
  static insertText(e) {
    if (!e) {
      return;
    }
    const t = document.getSelection()?.getRangeAt(0);
    t?.deleteContents();
    const n = document.createTextNode(e);
    t?.insertNode(n);
    t?.selectNodeContents(n);
    t?.collapse(false);
    const i = window.getSelection();
    i?.removeAllRanges();
    if (t) {
      i?.addRange(t);
    }
  }
  static getClipboardText(e) {
    return (e.originalEvent || e).clipboardData
      .getData('text/plain')
      .replace(/\r/g, '')
      .replace(/\n/g, ' ')
      .replace(/\s\s+/g, ' ')
      .trim();
  }
  static onPaste(e, t) {
    let n = e.target;
    if (
      (0, domUtils.matchesSelector)(n, domUtils.EditorConstants.InputEditable)
    ) {
      e.preventDefault();
      let o = this.getClipboardText(e);
      if (!o) {
        return;
      }
      EditableHistory.saveState(n, n.innerHTML);
      this.insertText(o);
      let l = (0, envVarHelpers.getCaretOffset)(n);
      t(n);
      if (l >= 0) {
        (0, envVarHelpers.restoreCaret)(l, n);
      }
      if (
        (0, domUtils.matchesSelector)(n, domUtils.EditorConstants.InputEditable)
      ) {
        n.dispatchEvent(inputEvent);
      }
    }
  }
  static onKeyDown(e) {
    let t = e.target;
    if (
      (!e.ctrlKey && !e.metaKey) ||
      (e.code !== domUtils.EditorConstants.KeyZ &&
        e.code !== domUtils.EditorConstants.KeyY) ||
      e.shiftKey
    ) {
      if (
        (!e.ctrlKey && !e.metaKey) ||
        (e.code !== domUtils.EditorConstants.KeyZ &&
          e.code !== domUtils.EditorConstants.KeyY) ||
        !e.shiftKey
      ) {
        if (!e.ctrlKey && !e.metaKey) {
          if (t.matchesSelector(domUtils.EditorConstants.InputEditable)) {
            EditableHistory.saveState(t, t.innerHTML);
          }
        }
      } else {
        e.preventDefault();
        e.stopPropagation();
        n = EditableHistory.redo(t);
        if (
          (0, domUtils.matchesSelector)(
            t,
            domUtils.EditorConstants.InputEditable,
          ) &&
          n
        ) {
          t.dispatchEvent(inputEvent);
        }
      }
    } else {
      e.preventDefault();
      e.stopPropagation();
      var n = EditableHistory.undo(t);
      if (
        (0, domUtils.matchesSelector)(
          t,
          domUtils.EditorConstants.InputEditable,
        ) &&
        n
      ) {
        t.dispatchEvent(inputEvent);
      }
    }
  }
  static register(e) {
    (0, domUtils.addEventListener)(domUtils.EventName.KeyDown, this.onKeyDown);
    (0, domUtils.addEventListener)(
      domUtils.EditorConstants.Paste,
      (t) => {
        this.onPaste(t, e);
      },
      window,
    );
  }
  static saveState(e, t) {
    let n = this.entries.find((t) => t.element === e);
    if (n) {
      n.state.undoStack.push(t);
    } else {
      let n = {
        element: e,
        state: {
          undoStack: [t],
          redoStack: [],
        },
      };
      this.entries.push(n);
    }
  }
  static undo(e) {
    let t = this.entries.find((t) => t.element === e);
    if (t) {
      let n = t.state;
      if (n.undoStack.length > 0) {
        n.redoStack.push(e.innerHTML);
        let t = n.undoStack.pop();
        e.innerHTML = t ?? '';
        this.moveCursorToEnd(e);
        e.focus();
        return true;
      }
    }
    return false;
  }
  static redo(e) {
    let t = this.entries.find((t) => t.element === e);
    if (t) {
      let n = t.state;
      if (n.redoStack.length > 0) {
        n.undoStack.push(e.innerHTML);
        let t = n.redoStack.pop();
        e.innerHTML = t ?? '';
        this.moveCursorToEnd(e);
        e.focus();
        return true;
      }
    }
    return false;
  }
  static moveCursorToEnd(e) {
    const t = document.createRange();
    const n = window.getSelection();
    t.setStart(e, e.childNodes.length);
    t.collapse(true);
    n?.removeAllRanges();
    n?.addRange(t);
  }
}
exports.default = EditableHistory;
EditableHistory.entries = [];
}
];
var cache = {};
function loadModule(id) {
  var cached = cache[id];
  if (cached !== undefined) {
    return cached.exports;
  }
  var module = (cache[id] = { exports: {} });
  modules[id].call(module.exports, module, module.exports, loadModule);
  return module.exports;
}
loadModule(0);
