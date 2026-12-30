const constants = require('./constants.js');
const domUtils = require('./dom-utils.js');
const utils = require('./utils.js');
var r = document;
var l = [];
let s = {
  ReqUrl: '#req-url',
  DragEnd: 'dragend',
  ParamTabContent: '#param-tab-content',
  PathRow: 'path-row',
  DeleteParamIcon: '.icon-del-param',
  QueryItem: '.query-item',
  EncodeParam: '.encode-param',
  DecodeParam: '.decode-param',
  ParamName: '.param-name',
  ParamValue: '.param-value',
  ParamCheckbox: '.param-checkbox',
  ParamsScript: '#_params-script',
  InsertPosition: 'beforeend',
  DisabledQueryPrefix: 'ds__',
};
const c = new Event(constants.CustomEvent.ReqUrlChanged);
const d = new Event(constants.CustomEvent.ParamsChanged);
var u = (0, domUtils.querySelector)(s.ParamTabContent);
var p = (0, domUtils.querySelector)(s.ReqUrl);
function f(e = '', t = '', n = false, i = false) {
  let o = n ? '' : 'checked="true"';
  let a = i ? s.PathRow : '';
  let r = i
    ? '<div class="path-sign disable-drop" title="path parameter">P</div>'
    : '';
  let l = !i;
  1;
  100000;
  var c = Math.floor(Math.random() * 100000 + 1);
  return `<div class="input-row query-item drag-row ${a}" draggable="true">                                
                                ${r}
                                <input tabindex="-1" type="checkbox" ${o} class="input-cbox param-checkbox disable-drop">
                                <div contenteditable="${l}" class="input-editable form-input input-name param-name disable-drag disable-drop" placeholder="parameter" title="parameter name" type="text">${e}</div>
                                <div contenteditable="plaintext-only" class="input-editable form-input input-value param-value disable-drop" placeholder="value" type="text">${t}</div>                                                          
                                <div class="dropdown dropdown-right disable-drop">
                                    <div data-id="dd-param-${c}" title="encode / decode" class="icon-down dropdown-trigger"></div>
                                    <div id="dd-param-${c}" class="dropdown-content">
                                        <a class="encode-param" href="">Encode</a>
                                        <a class="decode-param" href="">Decode</a>
                                    </div>
                                </div>                                                             
                                <div title="delete" class="icon-del icon-del-param disable-drop" ></div>
                            </div>`;
}
function v(e = true) {
  let t = [];
  r.querySelectorAll(`${s.ParamTabContent} .query-item`).forEach((n) => {
    let i = n.hasClass(s.PathRow);
    if (!e && i) {
      return;
    }
    let o = n.find(s.ParamCheckbox).checked;
    let a = n.find(s.ParamName).innerText;
    let r = n.find(s.ParamValue).innerText;
    if (a) {
      let e = !o || undefined;
      t.push({
        name: a,
        value: r.replace(/\&/g, '%26'),
        isDisabled: e,
        isPath: i,
      });
    }
  });
  l = t;
  return t;
}
function m() {
  let e;
  let t = p.innerText;
  if (t) {
    e = t.split('?')[0];
  }
  let n = v(false);
  let i = [];
  n.forEach((e) => {
    if (e.isDisabled !== true) {
      let t = e.value ? `${e.name}=${e.value}` : e.name;
      i.push(t);
    }
  });
  if (e) {
    let t = i.length > 0 ? e + '?' + i.join('&') : e;
    p.innerText = t;
    p.dispatchEvent(c);
  }
}
function h() {
  let e;
  let t;
  let n = p.innerText;
  if (n) {
    let i = n.split('?');
    if (i.length > 1) {
      e = i[1];
    }
    t = i[0];
  }
  let i = '';
  try {
    let e = new RegExp('(?<!{){[^ {}]+}(?!})', 'g');
    if (t) {
      let n = v();
      let o = t.match(e);
      o?.forEach((e) => {
        let t = e.replace('{', '').replace('}', '');
        let o = n.find((e) => e.name == t && e.isPath);
        i += f(t, o?.value ?? '', false, true);
      });
    }
  } catch (e) {}
  let o = e?.split('&') ?? [];
  l.forEach((e, t) => {
    if (e.isDisabled) {
      let n = e.value
        ? `${s.DisabledQueryPrefix}${e.name}=${e.value}`
        : `${s.DisabledQueryPrefix}${e.name}`;
      o.splice(t, 0, n);
    }
  });
  o.forEach((e) => {
    let t = false;
    if (e.startsWith(s.DisabledQueryPrefix)) {
      e = e.substring(s.DisabledQueryPrefix.length);
      t = true;
    }
    let n = e.indexOf('=');
    let o = n > -1 ? e.substring(0, n) : e;
    let r = n > -1 ? e.substring(n + 1) : '';
    if (o) {
      i += f(o, (0, utils.escapeHtml)(r), t);
    }
  });
  i += f();
  u.innerHTML = i;
  r.dispatchEvent(d);
}
exports.getQueryParams = v;
(0, domUtils.addEventListener)(s.DragEnd, (e) => {
  m();
});
(0, domUtils.addEventListener)(domUtils.EventName.Input, function (e) {
  let t = e.target;
  if (
    (0, domUtils.matchesSelector)(t, s.ParamName) ||
    (0, domUtils.matchesSelector)(t, s.ParamValue)
  ) {
    var n = t.closest(s.QueryItem);
    if (n?.hasClass(s.PathRow)) {
      return;
    }
    var i = n.parentNode;
    if (n === i.lastElementChild) {
      i.insertAdjacentHTML(s.InsertPosition, f());
    }
    m();
  }
  if ((0, domUtils.matchesSelector)(t, s.ReqUrl)) {
    h();
  }
});
(0, domUtils.addEventListener)(domUtils.EventName.Click, function (e) {
  let t = e.target;
  if ((0, domUtils.matchesSelector)(t, s.DeleteParamIcon)) {
    var n = t.closest(s.QueryItem);
    n?.remove();
    m();
    r.dispatchEvent(new CustomEvent(constants.CustomEvent.RowDeleted));
  }
  if (
    (0, domUtils.matchesSelector)(t, s.EncodeParam) &&
    (n = t.closest(s.QueryItem))
  ) {
    let t = n.find(s.ParamValue);
    let i = t.innerText;
    t.innerHTML = encodeURIComponent(i);
    m();
    e.preventDefault();
    e.stopPropagation();
  }
  if (
    (0, domUtils.matchesSelector)(t, s.DecodeParam) &&
    (n = t.closest(s.QueryItem))
  ) {
    let t = n.find(s.ParamValue);
    let i = t.innerText;
    t.innerHTML = decodeURIComponent(i);
    m();
    e.preventDefault();
    e.stopPropagation();
  }
});
(0, domUtils.addEventListener)(domUtils.EventName.Change, function (e) {
  let t = e.target;
  if ((0, domUtils.matchesSelector)(t, s.ParamCheckbox)) {
    m();
  }
});
(function () {
  let e = (0, domUtils.querySelector)(s.ParamsScript);
  var t = e.innerHTML;
  t = t || domUtils.EmptyJson.Array;
  let n = (0, domUtils.parseJson)(t);
  e.remove();
  if (!n || n.length == 0) {
    h();
    return;
  }
  let i = '';
  if (n) {
    n.forEach((e) => {
      i += f(e.name, (0, utils.escapeHtml)(e.value), e.isDisabled, e.isPath);
    });
    l = n;
  }
  i += f();
  u.innerHTML = i;
})();
