Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.escapeAmpersands = exports.addMacOsBodyClass = exports.isMacPlatform = exports.escapeDoubleQuotes = exports.WebviewCommand = undefined;
exports.WebviewCommand = {
  ViewLoaded: 'view-loaded',
  OpenFile: 'open-fd',
  changeEnvironment: 'env-qpick',
  ThemeData: 'th-data'
};
var n = {
  MacOs: 'mac-os',
  Mac: 'mac',
  Ipad: 'ipad'
};
function i() {
  try {
    let e = navigator.userAgent.toLowerCase();
    if (navigator.platform) {
      let e = navigator.platform.toLowerCase();
      if (e.includes(n.Mac) || e.includes(n.Ipad)) {
        return true;
      }
    } else if (e.includes(n.Mac) || e.includes(n.Ipad)) {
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
    document.body.classList.add(n.MacOs);
  }
};
exports.escapeAmpersands = function (e) {
  if (e) {
    return e.replace(/&(?!(lt;|gt;|#))/g, '&amp;');
  } else {
    return '';
  }
};
