exports.ViewCommands = {
  ViewLoaded: 'view-loaded',
  OpenFileDialog: 'open-fd',
  EnvQuickPick: 'env-qpick',
  ThemeData: 'th-data',
};
var n = {
  MacOs: 'mac-os',
  Mac: 'mac',
  Ipad: 'ipad',
};
function r() {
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
exports.isMacPlatform = r;
exports.addMacOsBodyClass = function () {
  if (r()) {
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
