const commonUtils = require('./common-utils.js');
const domUtils = require('./dom-utils.js');
const constants = require('./constants.js');
var r = document;
var l = '';
exports.handleMessage = function (e) {
  const t = e.data;
  switch (t.command) {
    case commonUtils.ViewCommands.ThemeData: {
      let e = t.theme;
      if (e) {
        n = e;
        (0, domUtils.querySelector)(
          constants.ThemeSelectors.themeElementSelector,
        ).innerText = n;
      }
      break;
    }
  }
  var n;
};
(function () {
  l = r.body.getAttr(constants.ThemeSelectors.themeIdAttribute);
  let e = {
    command: commonUtils.ViewCommands.ThemeData,
    themeId: l,
  };
  var t;
  (0, domUtils.postMessage)(e);
  t = r.body;
  new MutationObserver(function (e) {
    let t = r.body.getAttr(constants.ThemeSelectors.themeIdAttribute);
    if (t != l) {
      let e = {
        command: commonUtils.ViewCommands.ThemeData,
        themeId: t,
      };
      (0, domUtils.postMessage)(e);
      l = t;
    }
  }).observe(t, {
    attributes: true,
    attributeFilter: ['class'],
    childList: false,
    characterData: false,
  });
})();
