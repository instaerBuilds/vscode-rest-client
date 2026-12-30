exports.ViewCommands = {
  ViewLoaded: 'view-loaded',
  OpenFileDialog: 'open-fd',
  EnvQuickPick: 'env-qpick',
  ThemeData: 'th-data',
};
var n = {
  MacClass: 'mac-os',
  Mac: 'mac',
  Ipad: 'ipad',
};
function o() {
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
exports.escapeQuotes = function (e) {
  if (e) {
    return e.replace(/"/g, '&quot;');
  } else {
    return e;
  }
};
exports.isMac = o;
exports.addMacBodyClass = function () {
  if (o()) {
    document.body.classList.add(n.MacClass);
  }
};
exports.escapeAmpersand = function (e) {
  if (e) {
    return e.replace(/&(?!(lt;|gt;|#))/g, '&amp;');
  } else {
    return '';
  }
};
