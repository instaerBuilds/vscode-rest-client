exports.ViewCommands = {
  ViewLoaded: 'view-loaded',
  OpenFileDialog: 'open-fd',
  EnvQuickPick: 'env-qpick',
  ThemeData: 'th-data',
};
var platformNames = {
  MacOs: 'mac-os',
  Mac: 'mac',
  Ipad: 'ipad',
};
function n() {
  try {
    let e = navigator.userAgent.toLowerCase();
    if (navigator.platform) {
      let e = navigator.platform.toLowerCase();
      if (e.includes(platformNames.Mac) || e.includes(platformNames.Ipad)) {
        return true;
      }
    } else if (
      e.includes(platformNames.Mac) ||
      e.includes(platformNames.Ipad)
    ) {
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
exports.isMacPlatform = n;
exports.addMacOsBodyClass = function () {
  if (n()) {
    document.body.classList.add(platformNames.MacOs);
  }
};
exports.escapeAmpersands = function (e) {
  if (e) {
    return e.replace(/&(?!(lt;|gt;|#))/g, '&amp;');
  } else {
    return '';
  }
};
