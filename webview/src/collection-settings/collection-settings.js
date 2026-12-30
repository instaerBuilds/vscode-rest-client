const auth = require('./auth.js');
const docs = require('./docs.js');
const envVarHelpers = require('./env-var-helpers.js');
const headers = require('./headers.js');
const utils = require('./utils.js');
const preRequest = require('./pre-request.js');
const tests = require('./tests.js');
const commonUtils = require('./common-utils.js');
const domUtils = require('./dom-utils.js');
const options = require('./options.js');
const scripts = require('./scripts.js');
const themeSync = require('./theme-sync.js');
var win = window;
var doc = document;
let CollectionIdAttribute = 'data-col-id';
let SuccessClass = 'success';
let ErrorClass = 'error';
var saveButton = (0, domUtils.querySelector)('#btn-action');
var actionResult = (0, domUtils.querySelector)('#action-result');
var envSelect = (0, domUtils.querySelector)('#select-env');
var envTab = (0, domUtils.querySelector)('._tab-env');
var doneDocsButton = (0, domUtils.querySelector)('#btn-done-docs');
function updateEnvTabCount() {
  if (envSelect) {
    if (envSelect.value !== '') {
      (0, utils.setTabCount)(envTab, 1);
    } else {
      (0, utils.setTabCount)(envTab, 0);
    }
  }
}
function saveSettings(e) {
  let t = (0, headers.getHeaders)();
  let n = (0, tests.getTests)();
  let a = (0, auth.getAuth)();
  let l = saveButton.getAttr(CollectionIdAttribute);
  let u = saveButton.getAttr('data-folder-id');
  let f = envSelect.value;
  const m = (0, docs.getDocs)();
  let h = (0, options.getOptions)();
  const g = (0, preRequest.getPreRequest)();
  const $ = (0, tests.getPostRequest)();
  const y = (0, scripts.getScripts)();
  let k = {
    headers: t.length > 0 ? t : undefined,
    auth: a,
    tests: n.length > 0 ? n : undefined,
    docs: m,
    options: h,
    preReq: g,
    scripts: y,
    postReq: $,
  };
  if (f) {
    k.envId = f;
  }
  if (
    (function (e) {
      if (!e) {
        return true;
      }
      if (Object.keys(e).length === 0) {
        return true;
      }
      for (var t in e) {
        if (e[t]) {
          return false;
        }
      }
      return true;
    })(k)
  ) {
    k = undefined;
  }
  let q = {
    command: 'update-settings',
    settings: k,
    colId: l,
    folderId: u ?? '',
  };
  (0, domUtils.postMessage)(q);
}
if (envSelect) {
  (0, domUtils.addEventListener)(
    domUtils.EventName.Change,
    updateEnvTabCount,
    envSelect,
  );
}
doc.addEventListener(
  'blur',
  function (e) {
    let t = e.target;
    if ((0, domUtils.matchesSelector)(t, '.input-editable')) {
      t.scrollLeft = 0;
    }
  },
  true,
);
(0, domUtils.addEventListener)(domUtils.EventName.KeyDown, function (e) {
  if ((!!e.ctrlKey || !!e.metaKey) && e.code == 'KeyS' && !e.shiftKey) {
    e.preventDefault();
    saveButton.click();
  }
});
(0, domUtils.addEventListener)(
  domUtils.EventName.Message,
  function (e) {
    const t = e.data;
    try {
      switch (t.command) {
        case 'success':
          actionResult.show();
          actionResult.removeClass(ErrorClass);
          actionResult.innerText = 'Saved successfully';
          actionResult.addClass(SuccessClass);
          setTimeout(() => {
            actionResult.hide();
          }, 2000);
          break;
        case 'failed':
          actionResult.show();
          actionResult.removeClass(SuccessClass);
          actionResult.innerText = 'Update Failed';
          actionResult.addClass(ErrorClass);
          break;
        case 'save':
          saveButton.click();
      }
    } catch (e) {}
    (0, envVarHelpers.handleMessage)(e);
    (0, preRequest.handleMessage)(e);
    (0, docs.handleMessage)(e);
    (0, auth.handleMessage)(e);
    (0, scripts.handleMessage)(e);
    (0, themeSync.handleMessage)(e);
  },
  win,
);
(0, domUtils.addEventListener)(
  domUtils.EventName.Click,
  saveSettings,
  saveButton,
);
(0, domUtils.addEventListener)(
  domUtils.EventName.Click,
  saveSettings,
  doneDocsButton,
);
(0, domUtils.addEventListener)(domUtils.EventName.Input, function (e) {
  actionResult.innerText = '';
});
(function () {
  let e = saveButton.getAttr(CollectionIdAttribute);
  (0, domUtils.postMessage)({
    command: commonUtils.ViewCommands.ViewLoaded,
    colId: e,
  });
  updateEnvTabCount();
  (0, commonUtils.addMacOsBodyClass)();
})();
