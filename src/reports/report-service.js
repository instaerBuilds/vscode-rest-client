var i;
Object.defineProperty(exports, '__esModule', {
  value: true
});
const r = require('./csv-report-provider.js');
const a = require('./html-report-provider.js');
const s = require('./json-report-provider.js');
class o {
  static createDefaultInstances() {
    var e = [];
    e.push(new r.CsvReportProvider());
    e.push(new a.HtmlReportProvider());
    e.push(new s.JsonReportProvider());
    return e;
  }
  static findReportProvider(e) {
    for (const t of this.reportProviders) {
      if (t.reportFormat == e) {
        return t;
      }
    }
  }
  static renderReport(e, t) {
    var n = this.findReportProvider(t);
    if (n) {
      return n.generateReport(e);
    }
  }
  static renderCombinedReport(e, t) {
    var n = this.findReportProvider(t);
    if (n) {
      return n.generateCombinedReport(e);
    }
  }
}
exports.default = o;
i = o;
o.reportProviders = i.createDefaultInstances();
