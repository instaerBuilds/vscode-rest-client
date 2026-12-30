Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.JsonReportProvider = undefined;
const i = require('../utils/common-util.js');
exports.JsonReportProvider = class {
  constructor() {
    this.reportFormat = 'json';
  }
  generateReport(e) {
    let t = i.CommonUtil.deepClone(e);
    t.iterations.forEach((e) => {
      e.requests.forEach((e) => {
        delete e.requestInfo;
        delete e.responseInfo;
      });
    });
    return JSON.stringify(t, null, 4);
  }
  generateCombinedReport(e) {
    let t = `[${e.map((e) => this.generateReport(e)).join(',')}]`;
    return JSON.stringify(JSON.parse(t), null, 4);
  }
};
