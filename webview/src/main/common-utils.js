exports.ViewCommands = {
  ViewLoaded: 'view-loaded',
  OpenFileDialog: 'open-fd',
  EnvQuickPick: 'env-qpick',
  ThemeData: 'th-data',
};
var n = 'mac-os';
var i = 'mac';
var o = 'ipad';
function a() {
  try {
    let e = navigator.userAgent.toLowerCase();
    if (navigator.platform) {
      let e = navigator.platform.toLowerCase();
      if (e.includes(i) || e.includes(o)) {
        return true;
      }
    } else if (e.includes(i) || e.includes(o)) {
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
exports.isMac = a;
exports.addMacBodyClass = function () {
  if (a()) {
    document.body.classList.add(n);
  }
};
exports.escapeAmpersand = function (e) {
  if (e) {
    return e.replace(/&(?!(lt;|gt;|#))/g, '&amp;');
  } else {
    return '';
  }
};
