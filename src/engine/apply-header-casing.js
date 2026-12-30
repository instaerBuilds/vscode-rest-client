Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.default = function (e, t = {}) {
  if (e.headers) {
    for (var n in t) {
      let t;
      let i = n.toLowerCase();
      if (i !== n) {
        for (let n in e.headers) {
          if (i == n.toLowerCase()) {
            t = n;
          }
        }
        if (t) {
          if (t == n) {
            continue;
          }
          e.headers[n] = e.headers[t];
          delete e.headers[t];
        }
      }
    }
  }
};
