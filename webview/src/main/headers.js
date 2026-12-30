const autocomplete = require('./autocomplete.js');
const constants = require('./constants.js');
const domUtils = require('./dom-utils.js');
const utils = require('./utils.js');
const commands = require('./commands.js');
const commonUtils = require('./common-utils.js');
let c = {
  HeaderName: '.hd-name',
  HeaderValue: '.hd-value',
  HeaderCheckbox: '.hd-checkbox',
  HeadersScript: '#_headers-script',
  None: 'none',
  HeaderItem: '.header-item',
  DeleteIcon: '.icon-del-hd',
  InsertPosition: 'beforeend',
  HeaderTabContent: '#header-tab-content',
  RawHeadersCheckbox: '#cbox-raw-hd',
  HeadersTab: '._tab-headers',
  RawHeadersInput: '#input-raw-headers',
  RequestMessageClick: '._req-msg-clk',
  DataMessage: 'data-msg',
  DisabledPrefix: '~',
};
var d = (0, domUtils.querySelector)(c.HeaderTabContent);
var u = (0, domUtils.querySelector)(c.RawHeadersCheckbox);
var p = (0, domUtils.querySelector)(c.HeadersTab);
var f = (0, domUtils.querySelector)(c.RawHeadersInput);
function v(e = '', t = '', n = false) {
  return `<div class="input-row header-item drag-row" draggable="true">
                                <input tabindex="-1" type="checkbox" ${n ? '' : 'checked="true"'} class="input-cbox hd-checkbox disable-drop">
                                <div class="autocomplete fixed">
                                    <div contenteditable="plaintext-only" class="input-editable form-input input-name hd-name disable-drop disable-drag" placeholder="header" title="header name" type="text">${e}</div>
                                </div>
                                <div class="autocomplete fixed">
                                    <div contenteditable="plaintext-only" class="input-editable form-input input-value hd-value disable-drop" placeholder="value" title="value" type="text">${(0, commonUtils.escapeAmpersand)(t)}</div>
                                </div>
                                <div title="delete" class="icon-del icon-del-hd disable-drop" ></div>
                            </div>`;
}
function m() {
  let e = [];
  (0, domUtils.querySelectorAll)(
    `${c.HeaderTabContent} ${c.HeaderItem}`,
  ).forEach((t) => {
    let n = t.find(c.HeaderCheckbox).checked;
    let i = t.find(c.HeaderName).innerText;
    let o = t.find(c.HeaderValue).innerText;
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
function h(e) {
  let t = '';
  if (e && e.length > 0) {
    e.forEach((e) => {
      t += v(e.name, (0, utils.escapeHtml)(e.value), e.isDisabled);
    });
  }
  t += v();
  d.innerHTML = t;
  g();
}
function b() {
  var e = f.value;
  if (!e) {
    return;
  }
  let t = [];
  e.split('\n').forEach((e) => {
    if (e) {
      let n = e.indexOf(':');
      let i = n > -1 ? e.substring(0, n) : e;
      let o = n > -1 ? e.substring(n + 1) : '';
      let a = {};
      if (i.startsWith(c.DisabledPrefix)) {
        i = i.substring(1);
        a.isDisabled = true;
      }
      a.name = i.trim();
      a.value = o.trim();
      t.push(a);
    }
  });
  h(t);
}
function g() {
  let e = 0;
  (0, domUtils.querySelectorAll)(
    `${c.HeaderTabContent} ${c.HeaderItem}`,
  ).forEach((t) => {
    let n = t.find(c.HeaderCheckbox).checked;
    if (t.find(c.HeaderName).innerText && n) {
      e++;
    }
  });
  (0, constants.setTabCount)(p, e);
}
exports.getHeaders = function () {
  if (u?.checked) {
    b();
  }
  let e = m();
  g();
  return e;
};
if (u) {
  (0, domUtils.addEventListener)(
    domUtils.EventName.Change,
    function (e) {
      if (e.target.checked) {
        f.show();
        d.hide();
        (function () {
          var e = m();
          let t = '';
          e.forEach((e) => {
            let n = e.isDisabled ? c.DisabledPrefix : '';
            t += `${n}${e.name}: ${e.value}
`;
          });
          f.value = t;
        })();
      } else {
        f.hide();
        d.show();
        b();
      }
    },
    u,
  );
}
(0, domUtils.addEventListener)(domUtils.EventName.Input, function (e) {
  let t = e.target;
  if (t.matchesSelector(c.HeaderName) || t.matchesSelector(c.HeaderValue)) {
    var n = t.closest(c.HeaderItem);
    var i = n?.parentNode;
    if (n === i.lastElementChild) {
      i.insertAdjacentHTML(c.InsertPosition, v());
    }
    g();
  }
});
(0, domUtils.addEventListener)(domUtils.EventName.Click, function (e) {
  let t = e.target;
  if ((0, domUtils.matchesSelector)(t, c.DeleteIcon)) {
    var n = t.closest(c.HeaderItem);
    n?.remove();
    g();
    document.dispatchEvent(new CustomEvent(constants.CustomEvent.RowDeleted));
  }
  if ((0, domUtils.matchesSelector)(t, c.HeaderCheckbox)) {
    g();
  }
  if ((0, domUtils.matchesSelector)(t, c.RequestMessageClick)) {
    let e = t.getAttr(c.DataMessage);
    (0, domUtils.postMessage)({
      command: commands.Commands.TrackLinkClick,
      linkMsg: e,
    });
  }
});
(0, autocomplete.setupAutocomplete)(c.HeaderName, constants.headerNameList);
(0, autocomplete.setupAutocomplete)(c.HeaderValue, constants.contentTypeList);
(function () {
  let e = (0, domUtils.querySelector)(c.HeadersScript);
  var t = e.innerHTML;
  t = t || domUtils.EmptyJson.Array;
  let n = (0, domUtils.parseJson)(t);
  e.remove();
  h(n);
})();
