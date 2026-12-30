Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.captureRequestHeaders = undefined;
exports.captureRequestHeaders = function (e, t) {
  if (e.headers) {
    for (var n in e.headers) {
      t[n] = e.headers[n] || '';
    }
  }
};
