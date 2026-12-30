Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.DefaultDateTimeRecognizer = undefined;
const n = /^(\d\d\d\d)-(\d\d)-(\d\d)$/;
const i = [0, 31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
const r = /^(\d\d):(\d\d):(\d\d)(\.\d+)?(z|[+-]\d\d:\d\d)?$/i;
const a = /t|\s/i;
exports.DefaultDateTimeRecognizer = class {
  isDate(e) {
    const t = e.match(n);
    if (t === null) {
      return false;
    }
    const r = +t[2];
    const a = +t[3];
    return r >= 1 && r <= 12 && a >= 1 && a <= i[r];
  }
  isTime(e) {
    const t = e.match(r);
    if (t === null) {
      return false;
    }
    const n = +t[1];
    const i = +t[2];
    const a = +t[3];
    return n <= 23 && i <= 59 && a <= 59;
  }
  isDateTime(e) {
    const t = e.split(a);
    return t.length === 2 && this.isDate(t[0]) && this.isTime(t[1]);
  }
};
