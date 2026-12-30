const domUtils = require('./dom-utils.js');
const constants = require('./constants.js');
const preRequestCondition = require('./pre-request-condition.js');
const commands = require('./commands.js');
let l = document;
let s = {
  DragEnd: 'dragend',
  TriggerDropdown: '.pre-trigger-dropdown',
  TriggerInput: '.pre-trigger-input',
  RequestDropdown: '.pre-req-dropdown',
  CollectionDropdown: '.pre-col-dropdown',
  PreRequestContent: '#pre-request-content',
  PreRequestTab: '._tab-pre',
  PreRequestRow: '.pre-req-row',
  AddButton: '#btn-pre-add',
  PreRequestData: '#pre-request-data',
  InsertPosition: 'beforeend',
  DeleteIcon: '.icon-del-pre',
  Legend: 'legend',
  RequestLabel: 'Request:',
  DataRequestId: 'data-reqid',
  RequestButton: '#btn-request',
  VariableText: '{{variable}}',
  VariableGreaterThanText: '{{variable}}>5',
  FilterSelect: '#select-pre-filter',
  ClearCookiesCheckbox: '#cbox-clear-cookies',
  SkipRequest: '#skip-request',
  Five: '5',
  None: 'none',
  PreScriptTab: '._tab-pre-script',
};
var c;
var d;
var u;
var p;
var f = (0, domUtils.querySelector)(s.PreRequestContent);
var v = (0, domUtils.querySelector)(s.PreRequestTab);
var m = (0, domUtils.querySelector)(s.PreScriptTab);
var h = (0, domUtils.querySelector)(s.FilterSelect);
var b = (0, domUtils.querySelector)(s.ClearCookiesCheckbox);
function g(e, t) {
  let n =
    (0, domUtils.querySelector)(s.RequestButton)?.getAttr(s.DataRequestId) ||
    '';
  let o = u.filter((t) => t.colId == e);
  let a = '<option value="">Select Request</option>';
  o.forEach((e) => {
    if (n && e.reqId == n) {
      return;
    }
    let i = t == e.reqId ? 'selected' : '';
    a += `<option ${i} value="${e.reqId}">${e.name} </option>`;
  });
  return `<select data-col-id="" required class="form-input placeholder pre-req-dropdown disable-drop">
                        ${a} 
                    </select>`;
}
function $(
  e = '',
  t = '',
  n = preRequestCondition.PreReqCondition.RunAlways,
  i = '',
  o,
) {
  let r =
    n == preRequestCondition.PreReqCondition.RunWhenVarEmpty ||
    n == preRequestCondition.PreReqCondition.RunWhenVarHasValue ||
    n == preRequestCondition.PreReqCondition.RunEveryMinutes
      ? ''
      : 'display:none';
  return `<fieldset class="pre-req-row drag-row" draggable="true">
                        <div class="drop-highlight"></div>
                        <legend>Request${o ? `: ${o}` : ''}</legend>                       
                        <div class="form-row">
                            <label>Collection</label>
                            ${(function (e) {
                              let t =
                                '<option value="">Select Collection</option>';
                              d.forEach((n) => {
                                let i = e == n.colId ? 'selected' : '';
                                t += `<option ${i} value="${n.colId}">${n.name} </option>`;
                              });
                              return `<select data-col-id="" required class="form-input placeholder pre-col-dropdown disable-drop">
                        ${t} 
                    </select>`;
                            })(e)}                                   
                        </div>
                        <div class="form-row">
                            <label>Request</label>
                            ${g(e, t)}                          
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
                            <div style="${r}" contenteditable="plaintext-only" class="input-editable form-input pre-trigger-input disable-drop" placeholder="value" title="value" type="text">${i}</div>
                        </div>
                        <div title="delete" class="icon-del icon-del-pre disable-drop"></div>
                    </fieldset>`;
}
function w() {
  let e = 0;
  (0, domUtils.querySelectorAll)(
    `${s.PreRequestContent} ${s.PreRequestRow}`,
  ).forEach((t) => {
    let n = t.find(s.RequestDropdown)?.value;
    let i = t.find(s.CollectionDropdown)?.value;
    if (n && i) {
      e++;
    }
  });
  let t = h.value || b.checked ? 1 : 0;
  let n = c.getValue() ?? '';
  if (e == 0) {
    e = t;
    e = e > 0 ? e : n ? 1 : 0;
  }
  (0, constants.setTabCount)(v, e);
  (0, constants.setTabCount)(m, n ? 1 : 0);
}
function y() {
  (0, domUtils.querySelectorAll)(
    `${s.PreRequestContent} ${s.PreRequestRow}`,
  ).forEach((e, t) => {
    e.find(s.Legend).innerHTML = `${s.RequestLabel}  ${t + 1}`;
  });
}
function x(e, t, n) {
  let i = (function (e, t) {
    let n = '<option value="">Select Filter</option>';
    e.forEach((e) => {
      n += `<option ${e == t ? 'selected' : ''} value="${e}">${e}</option>`;
    });
    return n;
  })(t, n);
  e.innerHTML = i;
}
exports.getPreRequest = function () {
  let e = [];
  (0, domUtils.querySelectorAll)(
    `${s.PreRequestContent} ${s.PreRequestRow}`,
  ).forEach((t) => {
    let n = t.find(s.RequestDropdown).value;
    let i = t.find(s.CollectionDropdown).value;
    let o = t.find(s.TriggerDropdown).value;
    let a = t.find(s.TriggerInput).innerText;
    if (n && i) {
      e.push({
        reqId: n,
        colId: i,
        triggerCondition: o,
        triggerValue: a,
      });
    }
  });
  let t = h.value;
  let n = !!b.checked || undefined;
  let o = !!(0, domUtils.querySelector)(s.SkipRequest) || undefined;
  let a = c.getValue() || undefined;
  w();
  if (e.length > 0 || t || n || a || o) {
    let i = {
      runFilters: t ? [t] : undefined,
      runRequests: e.length > 0 ? e : undefined,
      options:
        n || o
          ? {
              clearCookies: n,
              skipRequest: o,
            }
          : undefined,
    };
    i.inlineScripts = a
      ? [
          {
            script: a.split('\n'),
          },
        ]
      : undefined;
    return i;
  }
};
exports.handleMessage = function (e) {
  const t = e.data;
  if (t.command === commands.Commands.PreReqDropdown) {
    let e = t.data;
    d = e.colList;
    u = e.reqList;
    (function () {
      let e = (0, domUtils.querySelector)(s.PreRequestData);
      let t = e.innerHTML || domUtils.EmptyJson.Object;
      let n = (0, domUtils.parseJson)(t);
      e.remove();
      let a = n.runRequests?.length || 0;
      let r = '';
      if (n.runRequests) {
        n.runRequests.forEach((e, t) => {
          r += $(e.colId, e.reqId, e.triggerCondition, e.triggerValue, t + 1);
        });
      }
      if (a == 0) {
        r += $();
      }
      if ((p = n.runFilters ? n.runFilters[0] : '')) {
        x(h, [p], p);
      }
      f.innerHTML = r;
      b.checked = n.options?.clearCookies || false;
      let l = n.inlineScripts ? n.inlineScripts[0]?.script.join('\n') : '';
      c = ace.edit('pre-script-editor');
      (0, constants.applyEditorConfig)(c, true);
      c.getSession().setUseWorker(true);
      c.setValue(l);
      c.clearSelection();
      c.session.on('changeMode', function (e, t) {
        if (t.getMode().$id === 'ace/mode/javascript' && t.$worker) {
          t.$worker.send('changeOptions', [
            {
              asi: true,
            },
          ]);
        }
      });
      c.getSession().setMode('ace/mode/javascript');
      w();
    })();
  }
};
exports.fillFilterDropdown = x;
(0, domUtils.addEventListener)(s.DragEnd, (e) => {
  y();
});
(0, domUtils.addEventListener)(domUtils.EventName.Input, function (e) {
  let t = e.target;
  if (t.matchesSelector(s.CollectionDropdown)) {
    let e = t.closest(s.PreRequestRow).find(s.RequestDropdown);
    if (e) {
      let n = t.value;
      if (n) {
        let t = g(n, undefined);
        e.outerHTML = t;
      }
    }
  }
  w();
});
(0, domUtils.addEventListener)(domUtils.EventName.Click, function (e) {
  var t = e.target;
  if (t.matchesSelector(s.DeleteIcon)) {
    t.closest(s.PreRequestRow).remove();
    w();
    y();
    l.dispatchEvent(new CustomEvent(constants.CustomEvent.RowDeleted));
  }
  if (t.matchesSelector(s.AddButton)) {
    f.insertAdjacentHTML(s.InsertPosition, $());
    y();
    w();
  }
});
(0, domUtils.addEventListener)(domUtils.EventName.Change, function (e) {
  var t = e.target;
  if (t.matchesSelector(s.TriggerDropdown)) {
    var n = t.value;
    let e = t.closest(s.PreRequestRow).find(s.TriggerInput);
    if (n == preRequestCondition.PreReqCondition.RunWhenVarEmpty) {
      e.style.display = '';
      e.innerText = s.VariableText;
    } else if (n == preRequestCondition.PreReqCondition.RunWhenVarHasValue) {
      e.style.display = '';
      e.innerText = s.VariableGreaterThanText;
    } else if (n == preRequestCondition.PreReqCondition.RunEveryMinutes) {
      e.style.display = '';
      e.innerText = s.Five;
    } else {
      e.style.display = s.None;
      e.innerText = '';
    }
  }
  if (t.matchesSelector(s.FilterSelect)) {
    p = h.value;
    w();
  }
});
(0, domUtils.addEventListener)(constants.CustomEvent.EnvUpdated, function (e) {
  let t = e.detail.fList;
  let n = h.value;
  n ||= p;
  x(h, t, n);
});
