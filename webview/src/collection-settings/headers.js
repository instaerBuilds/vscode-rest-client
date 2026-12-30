const autocomplete = require('./autocomplete.js');
const utils = require('./utils.js');
const domUtils = require('./dom-utils.js');
const sharedConstants = require('./shared-constants.js');
const commands = require('./commands.js');
const commonUtils = require('./common-utils.js');
let constants = {
  HeaderName: '.hd-name',
  HeaderValue: '.hd-value',
  HeaderCheckbox: '.hd-checkbox',
  HeadersDataScript: '#_headers-script',
  None: 'none',
  HeaderItem: '.header-item',
  DeleteRowIcon: '.icon-del-hd',
  BeforeEnd: 'beforeend',
  HeaderTabContent: '#header-tab-content',
  RawHeadersCheckbox: '#cbox-raw-hd',
  TabHeaders: '._tab-headers',
  RawHeadersInput: '#input-raw-headers',
  RequestMessageClick: '._req-msg-clk',
  DataMessageAttribute: 'data-msg',
  DisabledPrefix: '~',
};
var headerTabContent = (0, domUtils.querySelector)(constants.HeaderTabContent);
var rawHeadersCheckbox = (0, domUtils.querySelector)(
  constants.RawHeadersCheckbox,
);
var headersTab = (0, domUtils.querySelector)(constants.TabHeaders);
var rawHeadersInput = (0, domUtils.querySelector)(constants.RawHeadersInput);
function headerRowHtml(e = '', t = '', n = false) {
  return `<div class="input-row header-item drag-row" draggable="true">
                                <input tabindex="-1" type="checkbox" ${n ? '' : 'checked="true"'} class="input-cbox hd-checkbox disable-drop">
                                <div class="autocomplete fixed">
                                    <div contenteditable="plaintext-only" class="input-editable form-input input-name hd-name disable-drop disable-drag" placeholder="header" title="header name" type="text">${e}</div>
                                </div>
                                <div class="autocomplete fixed">
                                    <div contenteditable="plaintext-only" class="input-editable form-input input-value hd-value disable-drop" placeholder="value" title="value" type="text">${(0, commonUtils.escapeAmpersands)(t)}</div>
                                </div>
                                <div title="delete" class="icon-del icon-del-hd disable-drop" ></div>
                            </div>`;
}
function readHeaderRows() {
  let e = [];
  (0, domUtils.querySelectorAll)(
    `${constants.HeaderTabContent} ${constants.HeaderItem}`,
  ).forEach((t) => {
    let n = t.find(constants.HeaderCheckbox).checked;
    let o = t.find(constants.HeaderName).innerText;
    let i = t.find(constants.HeaderValue).innerText;
    if (o) {
      let t = !n || undefined;
      e.push({
        name: o,
        value: i,
        isDisabled: t,
      });
    }
  });
  return e;
}
function renderHeaders(e) {
  let t = '';
  if (e && e.length > 0) {
    e.forEach((e) => {
      t += headerRowHtml(
        e.name,
        (0, sharedConstants.escapeAngleBrackets)(e.value),
        e.isDisabled,
      );
    });
  }
  t += headerRowHtml();
  headerTabContent.innerHTML = t;
  updateHeaderCount();
}
function parseRawHeaders() {
  var e = rawHeadersInput.value;
  if (!e) {
    return;
  }
  let t = [];
  e.split('\n').forEach((e) => {
    if (e) {
      let n = e.indexOf(':');
      let o = n > -1 ? e.substring(0, n) : e;
      let i = n > -1 ? e.substring(n + 1) : '';
      let a = {};
      if (o.startsWith(constants.DisabledPrefix)) {
        o = o.substring(1);
        a.isDisabled = true;
      }
      a.name = o.trim();
      a.value = i.trim();
      t.push(a);
    }
  });
  renderHeaders(t);
}
function updateHeaderCount() {
  let e = 0;
  (0, domUtils.querySelectorAll)(
    `${constants.HeaderTabContent} ${constants.HeaderItem}`,
  ).forEach((t) => {
    let n = t.find(constants.HeaderCheckbox).checked;
    if (t.find(constants.HeaderName).innerText && n) {
      e++;
    }
  });
  (0, utils.setTabCount)(headersTab, e);
}
exports.getHeaders = function () {
  if (rawHeadersCheckbox?.checked) {
    parseRawHeaders();
  }
  let e = readHeaderRows();
  updateHeaderCount();
  return e;
};
if (rawHeadersCheckbox) {
  (0, domUtils.addEventListener)(
    domUtils.EventName.Change,
    function (e) {
      if (e.target.checked) {
        rawHeadersInput.show();
        headerTabContent.hide();
        (function () {
          var e = readHeaderRows();
          let t = '';
          e.forEach((e) => {
            let n = e.isDisabled ? constants.DisabledPrefix : '';
            t += `${n}${e.name}: ${e.value}
`;
          });
          rawHeadersInput.value = t;
        })();
      } else {
        rawHeadersInput.hide();
        headerTabContent.show();
        parseRawHeaders();
      }
    },
    rawHeadersCheckbox,
  );
}
(0, domUtils.addEventListener)(domUtils.EventName.Input, function (e) {
  let t = e.target;
  if (
    t.matchesSelector(constants.HeaderName) ||
    t.matchesSelector(constants.HeaderValue)
  ) {
    var n = t.closest(constants.HeaderItem);
    var o = n?.parentNode;
    if (n === o.lastElementChild) {
      o.insertAdjacentHTML(constants.BeforeEnd, headerRowHtml());
    }
    updateHeaderCount();
  }
});
(0, domUtils.addEventListener)(domUtils.EventName.Click, function (e) {
  let t = e.target;
  if ((0, domUtils.matchesSelector)(t, constants.DeleteRowIcon)) {
    var n = t.closest(constants.HeaderItem);
    n?.remove();
    updateHeaderCount();
    document.dispatchEvent(new CustomEvent(utils.CustomEvent.RowDeleted));
  }
  if ((0, domUtils.matchesSelector)(t, constants.HeaderCheckbox)) {
    updateHeaderCount();
  }
  if (false) {
  }
});
(0, autocomplete.setupAutocomplete)(constants.HeaderName, utils.headerNameList);
(0, autocomplete.setupAutocomplete)(
  constants.HeaderValue,
  utils.contentTypeList,
);
(function () {
  let e = (0, domUtils.querySelector)(constants.HeadersDataScript);
  var t = e.innerHTML;
  t = t || domUtils.EmptyJson.EmptyArray;
  let n = (0, domUtils.parseJson)(t);
  e.remove();
  renderHeaders(n);
})();
