const domUtils = require('./dom-utils.js');
const utils = require('./utils.js');
const preRequestCondition = require('./pre-request-condition.js');
const commands = require('./commands.js');
let doc = document;
let constants = {
  DragEnd: 'dragend',
  TriggerDropdown: '.pre-trigger-dropdown',
  TriggerInput: '.pre-trigger-input',
  RequestDropdown: '.pre-req-dropdown',
  CollectionDropdown: '.pre-col-dropdown',
  PreRequestContent: '#pre-request-content',
  PreTab: '._tab-pre',
  PreReqRow: '.pre-req-row',
  AddButton: '#btn-pre-add',
  PreRequestDataScript: '#pre-request-data',
  BeforeEnd: 'beforeend',
  DeleteRowIcon: '.icon-del-pre',
  Legend: 'legend',
  RequestLabel: 'Request:',
  RequestIdAttribute: 'data-reqid',
  RequestButton: '#btn-request',
  VariableTemplate: '{{variable}}',
  VariableTemplateExample: '{{variable}}>5',
  FilterSelect: '#select-pre-filter',
  ClearCookiesCheckbox: '#cbox-clear-cookies',
  SkipRequestInput: '#skip-request',
  Five: '5',
  None: 'none',
  PreScriptTab: '._tab-pre-script',
};
var preScriptEditor;
var collectionList;
var requestList;
var selectedFilter;
var preRequestContent = (0, domUtils.querySelector)(
  constants.PreRequestContent,
);
var preTab = (0, domUtils.querySelector)(constants.PreTab);
var preScriptTab = (0, domUtils.querySelector)(constants.PreScriptTab);
var filterSelect = (0, domUtils.querySelector)(constants.FilterSelect);
var clearCookiesCheckbox = (0, domUtils.querySelector)(
  constants.ClearCookiesCheckbox,
);
function requestDropdownHtml(e, t) {
  let n =
    (0, domUtils.querySelector)(constants.RequestButton)?.getAttr(
      constants.RequestIdAttribute,
    ) || '';
  let i = requestList.filter((t) => t.colId == e);
  let a = '<option value="">Select Request</option>';
  i.forEach((e) => {
    if (n && e.reqId == n) {
      return;
    }
    let o = t == e.reqId ? 'selected' : '';
    a += `<option ${o} value="${e.reqId}">${e.name} </option>`;
  });
  return `<select data-col-id="" required class="form-input placeholder pre-req-dropdown disable-drop">
                        ${a} 
                    </select>`;
}
function preRequestRowHtml(
  e = '',
  t = '',
  n = preRequestCondition.PreReqCondition.RunAlways,
  o = '',
  i,
) {
  let r =
    n == preRequestCondition.PreReqCondition.RunWhenVarEmpty ||
    n == preRequestCondition.PreReqCondition.RunWhenVarHasValue ||
    n == preRequestCondition.PreReqCondition.RunEveryMinutes
      ? ''
      : 'display:none';
  return `<fieldset class="pre-req-row drag-row" draggable="true">
                        <div class="drop-highlight"></div>
                        <legend>Request${i ? `: ${i}` : ''}</legend>                       
                        <div class="form-row">
                            <label>Collection</label>
                            ${(function (e) {
                              let t =
                                '<option value="">Select Collection</option>';
                              collectionList.forEach((n) => {
                                let o = e == n.colId ? 'selected' : '';
                                t += `<option ${o} value="${n.colId}">${n.name} </option>`;
                              });
                              return `<select data-col-id="" required class="form-input placeholder pre-col-dropdown disable-drop">
                        ${t} 
                    </select>`;
                            })(e)}                                   
                        </div>
                        <div class="form-row">
                            <label>Request</label>
                            ${requestDropdownHtml(e, t)}                          
                        </div>                   
                        <div class="form-row">
                            <label>Condition</label>
                            <select name="trigger-condition" required class="form-input placeholder pre-trigger-dropdown disable-drop">
                                <option ${n === preRequestCondition.PreReqCondition.RunAlways ? 'selected' : ''} value="run-always">Run Always</option>
                                <option ${n === preRequestCondition.PreReqCondition.RunOnce ? 'selected' : ''} value="run-once">Run Only Once</option>
                                <option ${n === preRequestCondition.PreReqCondition.RunEveryMinutes ? 'selected' : ''} value="run-mins">Run Every X Mins</option>
                                <option ${n === preRequestCondition.PreReqCondition.RunWhenVarEmpty ? 'selected' : ''} value="run-var-empty">When Variable Is Empty</option>
                                <option ${n === preRequestCondition.PreReqCondition.RunWhenVarHasValue ? 'selected' : ''} value="run-var-value">When Variable Value</option>
                            </select>
                            <div style="${r}" contenteditable="plaintext-only" class="input-editable form-input pre-trigger-input disable-drop" placeholder="value" title="value" type="text">${o}</div>
                        </div>
                        <div title="delete" class="icon-del icon-del-pre disable-drop"></div>
                    </fieldset>`;
}
function updateTabCount() {
  let e = 0;
  (0, domUtils.querySelectorAll)(
    `${constants.PreRequestContent} ${constants.PreReqRow}`,
  ).forEach((t) => {
    let n = t.find(constants.RequestDropdown)?.value;
    let o = t.find(constants.CollectionDropdown)?.value;
    if (n && o) {
      e++;
    }
  });
  let t = filterSelect.value || clearCookiesCheckbox.checked ? 1 : 0;
  let n = preScriptEditor.getValue() ?? '';
  if (e == 0) {
    e = t;
    e = e > 0 ? e : n ? 1 : 0;
  }
  (0, utils.setTabCount)(preTab, e);
  (0, utils.setTabCount)(preScriptTab, n ? 1 : 0);
}
function renumberRows() {
  (0, domUtils.querySelectorAll)(
    `${constants.PreRequestContent} ${constants.PreReqRow}`,
  ).forEach((e, t) => {
    e.find(constants.Legend).innerHTML = `${constants.RequestLabel}  ${t + 1}`;
  });
}
function fillFilterDropdown(e, t, n) {
  let o = (function (e, t) {
    let n = '<option value="">Select Filter</option>';
    e.forEach((e) => {
      n += `<option ${e == t ? 'selected' : ''} value="${e}">${e}</option>`;
    });
    return n;
  })(t, n);
  e.innerHTML = o;
}
exports.getPreRequest = function () {
  let e = [];
  (0, domUtils.querySelectorAll)(
    `${constants.PreRequestContent} ${constants.PreReqRow}`,
  ).forEach((t) => {
    let n = t.find(constants.RequestDropdown).value;
    let o = t.find(constants.CollectionDropdown).value;
    let i = t.find(constants.TriggerDropdown).value;
    let a = t.find(constants.TriggerInput).innerText;
    if (n && o) {
      e.push({
        reqId: n,
        colId: o,
        triggerCondition: i,
        triggerValue: a,
      });
    }
  });
  let t = filterSelect.value;
  let n = !!clearCookiesCheckbox.checked || undefined;
  let i =
    !!(0, domUtils.querySelector)(constants.SkipRequestInput) || undefined;
  let a = preScriptEditor.getValue() || undefined;
  updateTabCount();
  if (e.length > 0 || t || n || a || i) {
    let o = {
      runFilters: t ? [t] : undefined,
      runRequests: e.length > 0 ? e : undefined,
      options:
        n || i
          ? {
              clearCookies: n,
              skipRequest: i,
            }
          : undefined,
    };
    o.inlineScripts = a
      ? [
          {
            script: a.split('\n'),
          },
        ]
      : undefined;
    return o;
  }
};
exports.handleMessage = function (e) {
  const t = e.data;
  if (t.command === commands.Commands.PreReqDropdown) {
    let e = t.data;
    collectionList = e.colList;
    requestList = e.reqList;
    (function () {
      let e = (0, domUtils.querySelector)(constants.PreRequestDataScript);
      let t = e.innerHTML || domUtils.EmptyJson.EmptyObject;
      let n = (0, domUtils.parseJson)(t);
      e.remove();
      let a = n.runRequests?.length || 0;
      let r = '';
      if (n.runRequests) {
        n.runRequests.forEach((e, t) => {
          r += preRequestRowHtml(
            e.colId,
            e.reqId,
            e.triggerCondition,
            e.triggerValue,
            t + 1,
          );
        });
      }
      if (a == 0) {
        r += preRequestRowHtml();
      }
      if ((selectedFilter = n.runFilters ? n.runFilters[0] : '')) {
        fillFilterDropdown(filterSelect, [selectedFilter], selectedFilter);
      }
      preRequestContent.innerHTML = r;
      clearCookiesCheckbox.checked = n.options?.clearCookies || false;
      let l = n.inlineScripts ? n.inlineScripts[0]?.script.join('\n') : '';
      preScriptEditor = ace.edit('pre-script-editor');
      (0, utils.applyEditorConfig)(preScriptEditor, true);
      preScriptEditor.getSession().setUseWorker(true);
      preScriptEditor.setValue(l);
      preScriptEditor.clearSelection();
      preScriptEditor.session.on('changeMode', function (e, t) {
        if (t.getMode().$id === 'ace/mode/javascript' && t.$worker) {
          t.$worker.send('changeOptions', [
            {
              asi: true,
            },
          ]);
        }
      });
      preScriptEditor.getSession().setMode('ace/mode/javascript');
      updateTabCount();
    })();
  }
};
exports.fillFilterDropdown = fillFilterDropdown;
(0, domUtils.addEventListener)(constants.DragEnd, (e) => {
  renumberRows();
});
(0, domUtils.addEventListener)(domUtils.EventName.Input, function (e) {
  let t = e.target;
  if (t.matchesSelector(constants.CollectionDropdown)) {
    let e = t.closest(constants.PreReqRow).find(constants.RequestDropdown);
    if (e) {
      let n = t.value;
      if (n) {
        let t = requestDropdownHtml(n, undefined);
        e.outerHTML = t;
      }
    }
  }
  updateTabCount();
});
(0, domUtils.addEventListener)(domUtils.EventName.Click, function (e) {
  var t = e.target;
  if (t.matchesSelector(constants.DeleteRowIcon)) {
    t.closest(constants.PreReqRow).remove();
    updateTabCount();
    renumberRows();
    doc.dispatchEvent(new CustomEvent(utils.CustomEvent.RowDeleted));
  }
  if (t.matchesSelector(constants.AddButton)) {
    preRequestContent.insertAdjacentHTML(
      constants.BeforeEnd,
      preRequestRowHtml(),
    );
    renumberRows();
    updateTabCount();
  }
});
(0, domUtils.addEventListener)(domUtils.EventName.Change, function (e) {
  var t = e.target;
  if (t.matchesSelector(constants.TriggerDropdown)) {
    var n = t.value;
    let e = t.closest(constants.PreReqRow).find(constants.TriggerInput);
    if (n == preRequestCondition.PreReqCondition.RunWhenVarEmpty) {
      e.style.display = '';
      e.innerText = constants.VariableTemplate;
    } else if (n == preRequestCondition.PreReqCondition.RunWhenVarHasValue) {
      e.style.display = '';
      e.innerText = constants.VariableTemplateExample;
    } else if (n == preRequestCondition.PreReqCondition.RunEveryMinutes) {
      e.style.display = '';
      e.innerText = constants.Five;
    } else {
      e.style.display = constants.None;
      e.innerText = '';
    }
  }
  if (t.matchesSelector(constants.FilterSelect)) {
    selectedFilter = filterSelect.value;
    updateTabCount();
  }
});
(0, domUtils.addEventListener)(utils.CustomEvent.EnvUpdated, function (e) {
  let t = e.detail.fList;
  let n = filterSelect.value;
  n ||= selectedFilter;
  fillFilterDropdown(filterSelect, t, n);
});
