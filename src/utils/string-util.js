Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.firstLetterUpper = exports.convertFileToBase64 = undefined;
var i = require('fs');
exports.convertFileToBase64 = function (e) {
  return i.readFileSync(e, 'base64');
};
exports.firstLetterUpper = function (e) {
  e = e?.toLowerCase();
  return e.charAt(0).toUpperCase() + e.slice(1);
};
