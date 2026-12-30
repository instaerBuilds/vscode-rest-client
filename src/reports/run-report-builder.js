var __importDefault =
  (this && this.__importDefault) ||
  function (e) {
    if (e && e.__esModule) {
      return e;
    } else {
      return {
        default: e
      };
    }
  };
Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.RunReportBuilder = undefined;
const r = require('./report-models.js');
const a = require('../core/collection-store.js');
const s = require('../core/response-store.js');
const o = require('../models/response-model.js');
const c = __importDefault(require('./report-service.js'));
const u = require('../core/environment-store.js');
const l = require('../utils/data-file-util.js');
exports.RunReportBuilder = class {
  static registerReportProvider(e) {
    c.default.reportProviders.push(e);
  }
  static buildCollectionReport(e, t, n) {
    let i = a.CollectionStore.getNestedFolderRequests(e, t);
    return this.buildReportModel(e, t, i, n);
  }
  static buildRequestsReport(e, t, n) {
    let i = a.CollectionStore.getNestedFolderRequests(e, undefined).filter((e) => t.includes(e._id));
    return this.buildReportModel(e, undefined, i, n);
  }
  static buildReportModel(e, t, n, i) {
    let c;
    let l = i.length;
    let p = new r.ReportModel();
    let d = a.CollectionStore.getById(e);
    c = d.settings?.envId ? u.EnvironmentStore.getById(d.settings.envId) : u.EnvironmentStore.getDefaultEnvironment();
    let h = d.folders?.find((e) => e._id == t);
    let f = h ? h.name : '';
    p.collectionName = d.colName;
    p.collectionId = d._id;
    p.folderId = t;
    p.folderName = f;
    if (c) {
      p.environmentId = c._id;
      p.environmentName = c.name;
    }
    let m = [];
    for (let e = 1; e <= l; e++) {
      let t = i.find((t) => t.iteration == e);
      let a = {
        iteration: e,
        duration: t?.duration ?? 0
      };
      let c = [];
      let u = 0;
      for (const i of n) {
        let n = new r.TestRequestModel();
        let a = t?.runResults.find((e) => e.reqId == i._id);
        if (t?.skippedRequests.includes(i._id)) {
          n.skipped = true;
        }
        n.name = i.name;
        n.reqId = i._id;
        n.method = i.method;
        n.url = i.url;
        let l = i.tests?.length ?? 0;
        let p = 0;
        var v = s.ResponseStore.getById(i._id, e.toString());
        if (v && v.response) {
          n.resCode = v.response.status;
          n.resTime = Math.floor(v.response.responseTime ?? 0);
          n.resTimeText = v.response.responseTimeText;
          n.resSize = v.response.responseSize;
          n.resSizeText = v.response.contentLength;
          n.url = v.response.url;
          if (v.response.errorMessage) {
            n.error = v.response.errorMessage;
          }
          l = v.response?.testResults.length ?? 0;
          let e = v.response?.testResults.filter((e) => e.result === o.TestStatus.TestPassed);
          p = e.length ?? 0;
          v.response.testResults.forEach((e) => {
            n.tests.push({
              name: e.message,
              result: e.result,
              error: e.error
            });
          });
          n.requestInfo = v.requestInfo;
          n.responseInfo = {
            headers: v.response.headers,
            cookies: v.response.cookies,
            body: a?.responseText ?? ''
          };
        }
        n.passed = p;
        n.total = l;
        c.push(n);
        u += n.resTime ?? 0;
      }
      let l = c.filter((e) => !e.skipped).length;
      a.avgResponseTime = Math.floor(u / l);
      a.totalRequests = c.length;
      a.totalPassed = c.filter((e) => e.passed == e.total && !e.skipped && e.resCode > 0).length;
      a.totalSkipped = c.filter((e) => e.skipped).length;
      a.totalFailed = a.totalRequests - (a.totalPassed + a.totalSkipped);
      a.requests = c;
      m.push(a);
    }
    let b = m.filter((e) => e.totalFailed > 0).map((e) => e.iteration);
    let y = m.map((e) => e.avgResponseTime).reduce((e, t) => e + t, 0);
    p.avgResponseTime = Math.floor(y / m.length);
    p.totalDuration = m.reduce((e, t) => e + t.duration, 0);
    p.totalIterations = m.length;
    p.totalPassed = m.length - b.length;
    p.totalFailed = b.length;
    p.failedIterations = b;
    p.iterations = m;
    return p;
  }
  static generateReport(e, t) {
    let n = e.folderName ? `_${e.folderName}` : '';
    var i = new Date().toISOString().replace(/:/g, '-').replace(/\./g, '-');
    let r = l.DataFileUtil.getUniqueFileName(e.collectionName, []);
    if (n) {
      n = `_${l.DataFileUtil.getUniqueFileName(n, [])}`;
    }
    var a = `rest-client-report_${r}${n}_${i}.${t}`;
    return {
      result: c.default.renderReport(e, t),
      exportFileName: a
    };
  }
  static generateCombinedReport(e, t) {
    if (e.length == 0) {
      return;
    }
    let n = e[0].folderName ? `_${e[0].folderName}` : '';
    let i = l.DataFileUtil.getUniqueFileName(e[0].collectionName, []);
    if (n) {
      n = `_${l.DataFileUtil.getUniqueFileName(n, [])}`;
    }
    var r = `rest-client-report_combined_${i}${n}_${new Date().toISOString().replace(/:/g, '-').replace(/\./g, '-')}.${t}`;
    return {
      result: c.default.renderCombinedReport(e, t),
      exportFileName: r
    };
  }
};
