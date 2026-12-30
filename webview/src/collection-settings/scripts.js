const utils = require('./utils.js');
const fileName = require('./file-name.js');
const commonUtils = require('./common-utils.js');
const domUtils = require('./dom-utils.js');
let ScriptFileSelector = '.script-file';
let ScriptValueSelector = '.script-value';
let ScriptFilesData = '#_script-files-json';
let ScriptRowSelector = '.script-row';
let DeleteScriptIcon = '.icon-del-script';
let BeforeEnd = 'beforeend';
let ScriptTabContentSelector = '#script-tab-content';
let ScriptTabSelector = '._tab-script';
let TitleAttribute = 'title';
let ReadonlyInput = 'input[readonly]';
var selectedFileInput;
var scriptTabContent = (0, domUtils.querySelector)(ScriptTabContentSelector);
var scriptTab = (0, domUtils.querySelector)(ScriptTabSelector);
function scriptRowHtml(e = '') {
  return `<div class="input-row file-item script-row">
                            <input type="file" class="script-file form-input " name="filename" value="">
                            <input type="text" class="script-value form-input " title="${e}" readonly placeholder="Select file" value="${(0, fileName.getFileName)(e)}" />
                            <div title="delete" class="icon-del icon-del-script" ></div>
                        </div>`;
}
function updateTabCount() {
  let e = 0;
  (0, domUtils.querySelectorAll)(
    `${ScriptTabContentSelector} ${ScriptRowSelector}`,
  ).forEach((t) => {
    if (t.find(ScriptValueSelector).getAttr(TitleAttribute)) {
      e++;
    }
  });
  (0, utils.setTabCount)(scriptTab, e);
}
exports.getScripts = function () {
  let e = (function () {
    let e = [];
    (0, domUtils.querySelectorAll)(
      `${ScriptTabContentSelector} ${ScriptRowSelector}`,
    ).forEach((t) => {
      let n = t.find(ScriptValueSelector).getAttr(TitleAttribute);
      if (n) {
        e.push(n);
      }
    });
    return e;
  })();
  updateTabCount();
  if (e.length == 0) {
    return undefined;
  } else {
    return e;
  }
};
exports.handleMessage = function (e) {
  const t = e.data;
  switch (t.command) {
    case commonUtils.ViewCommands.OpenFileDialog: {
      let e = t.path;
      if (e && selectedFileInput) {
        var n = selectedFileInput.closest(ScriptRowSelector);
        let t = n.find(ReadonlyInput);
        let o = e;
        let a = (0, fileName.getFileName)(o);
        t.value = a;
        t.setAttr(TitleAttribute, o);
        let r = n.parentNode;
        if (n === r.lastElementChild) {
          r.insertAdjacentHTML(BeforeEnd, scriptRowHtml());
        }
        updateTabCount();
      }
      break;
    }
  }
};
(0, domUtils.addEventListener)(domUtils.EventName.Click, function (e) {
  let t = e.target;
  if (t.matchesSelector(DeleteScriptIcon)) {
    var n = t.closest(ScriptRowSelector);
    n?.remove();
    updateTabCount();
  }
  if ((0, domUtils.matchesSelector)(t, ScriptFileSelector)) {
    e.preventDefault();
    selectedFileInput = t;
    (0, domUtils.postMessage)({
      command: commonUtils.ViewCommands.OpenFileDialog,
    });
  }
});
(function () {
  let e = (0, domUtils.querySelector)(ScriptFilesData);
  let t = e.innerHTML || domUtils.EmptyJson.EmptyArray;
  let n = (0, domUtils.parseJson)(t);
  e.remove();
  (function (e) {
    let t = '';
    if (e && e.length > 0) {
      e.forEach((e) => {
        t += scriptRowHtml(e);
      });
    }
    t += scriptRowHtml();
    scriptTabContent.innerHTML = t;
    updateTabCount();
  })(n);
})();
