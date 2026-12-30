const commonUtils = require('./common-utils.js');
const domUtils = require('./dom-utils.js');
const utils = require('./utils.js');
var doc = document;
var themeId = '';
exports.handleMessage = function (e) {
  const t = e.data;
  switch (t.command) {
    case commonUtils.ViewCommands.ThemeData: {
      let e = t.theme;
      if (e) {
        n = e;
        (0, domUtils.querySelector)(
          utils.ThemeSelectors.themeElementSelector,
        ).innerText = n;
      }
      break;
    }
  }
  var n;
};
(function () {
  themeId = doc.body.getAttr(utils.ThemeSelectors.themeIdAttribute);
  let e = {
    command: commonUtils.ViewCommands.ThemeData,
    themeId: themeId,
  };
  var t;
  (0, domUtils.postMessage)(e);
  t = doc.body;
  new MutationObserver(function (e) {
    let t = doc.body.getAttr(utils.ThemeSelectors.themeIdAttribute);
    if (t != themeId) {
      let e = {
        command: commonUtils.ViewCommands.ThemeData,
        themeId: t,
      };
      (0, domUtils.postMessage)(e);
      themeId = t;
    }
  }).observe(t, {
    attributes: true,
    attributeFilter: ['class'],
    childList: false,
    characterData: false,
  });
})();
