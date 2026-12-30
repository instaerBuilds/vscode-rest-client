Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.RunResultHelper = undefined;
const i = require('papaparse');
const r = require('../utils/common-util.js');
const a = require('../core/app-constants.js');
const s = require('../core/app-settings.js');
const o = require('../utils/file-util.js');
class c {
  static applyResponseToRunResult(e, t, n) {
    e.totalTests = t.testResults ? t.testResults.length : 0;
    e.passed = 0;
    if (t.testResults?.length > 0) {
      e.passed = t.testResults.filter((e) => e.result == 'Pass').length;
    }
    e.responseTime = t.responseTime;
    e.responseTimeText = t.responseTimeText;
    e.errorMessage = t.errorMessage;
    e.status = t.status;
    e.statusText = t.statusText;
    e.responseText = a.MiscConstants.ResponseNotDisplayedMessage;
    if (!this.isResponseSizeAboveLimit(t.responseSize) && n && n <= 10) {
      e.responseText = t.responseText;
    }
    return e;
  }
  static getAverageResponseTime(e) {
    let t = e.runResults.map((e) => e.responseTime ?? 0).reduce((e, t) => e + t, 0);
    let n = e.runResults.filter((e) => !e.skipped).length;
    return Math.floor(t / n);
  }
  static isResponseSizeAboveLimit(e) {
    if (e) {
      if (e / Math.pow(1024, 1) > s.AppSettings.htmlReportResponseLimit) {
        return true;
      }
    }
    return false;
  }
  static hasRunResultErrors(e) {
    return !!e.error || !!e.errorMessage || (e.totalTests > 0 && e.totalTests != e.passed);
  }
  static async parseRunDataFile(e) {
    let t = {
      hasError: false,
      errorMessage: ''
    };
    if (!e) {
      return t;
    }
    try {
      let n = e.toLowerCase().includes('.json');
      let a = e.toLowerCase().includes('.csv');
      if (!n && !a) {
        t.hasError = true;
        t.errorMessage = 'The file is not valid type, please use json or csv file.';
        return t;
      }
      let s = r.CommonUtil.getProjectAbsolutePath(e);
      if (s && (n || a)) {
        let e;
        let n = await o.FileUtil.readTextFile(s);
        if (!n) {
          t.hasError = true;
          t.errorMessage = 'Error: while reading input data file';
          return t;
        }
        if (a) {
          e = i.parse(n, {
            delimiter: ',',
            quoteChar: '"',
            escapeChar: '"',
            header: true
          }).data;
        } else {
          if (!n.startsWith('[')) {
            n = `[${n}]`;
          }
          e = JSON.parse(n);
        }
        let c = [];
        for (const t of e) {
          let e = r.CommonUtil.objectToNameValueArray(t);
          if (e && e.length > 0) {
            c.push(e);
          }
        }
        t.data = c;
        return t;
      }
    } catch (e) {
      t.hasError = true;
      t.errorMessage = 'Error while parsing input data file - ' + e.message;
    }
    return t;
  }
  static getDataRowForIteration(e, t) {
    if (!e || e.length === 0) {
      return;
    }
    return e[t % e.length];
  }
  static getRunSummary(e) {
    let t = e.runResults.filter((e) => e.totalTests > 0 && !e.skipped && e.totalTests !== e.passed);
    if (t.length == 0) {
      return {
        allPassed: true,
        message: 'All requests passed',
        totalIts: 1
      };
    } else {
      return {
        allPassed: false,
        message: `${t.length} requests failed`,
        totalIts: 1
      };
    }
  }
  static buildRunReportHtml(e, t, n, i, s = false) {
    let o = t || '';
    n.folders = n.folders || [];
    var c = n.folders.filter((e) => e.containerId == o);
    var u = i.filter((e) => e.containerId == o);
    let l = `<div class="${s ? a.ReportConstants.FolderItemClass : a.ReportConstants.CollectionRootClass}">`;
    if (s && (c.length > 0 || u.length > 0)) {
      l += `<div class="table-row folder">\n                                        <div class="col-name">${e}</div>\n                                        <div class="column-run"> </div>\n                                         <div class="column-code"> </div>\n                                         <div class="column-time"> </div>\n                                          <div class="column-tests"> </div>\n                                    </div>`;
    }
    l += '<div class="nested">';
    c.forEach((e) => {
      let t = this.buildRunReportHtml(e.name, e._id, n, i, true);
      l += t;
    });
    u.forEach((e) => {
      let t = this.getReportMethodLabel(e.method);
      let n = 0;
      if (e.tests && e.tests.length > 0) {
        n = e.tests.filter((e) => e.type != a.ReportConstants.SetEnvVarType).length;
      }
      var i = r.CommonUtil.stripUrlProtocol(e.name);
      i = r.CommonUtil.escapeHtml(i);
      let s = e.preReq?.options?.skipRequest ? a.MiscConstants.SkippedClass : '';
      l += `<div class="table-row request ${s}" data-id="${e._id}" id="req-${e._id}">\n                            <div class="column-req">\n                                <div class="method m-${t.toLowerCase()}">${t}</div>\n                                <div class="req-name">${i}</div>\n                                <div class="skip-text" title="Request is skipped from execution">skipped</div>\n                            </div>\n                            <div class="column-run">\n                                <div title="Skip Request" class="skip-req">Skip</div>\n                                <div title="Run Request" class="run-single">Run</div>\n                            </div>\n                            <div class="column-code"></div>\n                            <div class="column-time"></div>\n                            <div class="column-tests">\n                                <div class="test-result">0/${n}</div>\n                            </div>\n                        </div>\n                        `;
    });
    l += '';
    l += '</div>';
    l += '</div>';
    return l;
  }
  static getReportMethodLabel(e) {
    if (e == 'DELETE') {
      return 'DEL';
    } else {
      return e;
    }
  }
  static buildRunSummaryHtml(e, t, n, i, r) {
    let a = t.length == 0 ? 'hide' : '';
    if (n <= 1) {
      a = 'hide';
    }
    let s = t.slice(0, 20);
    let o = '';
    if (t.length > 20) {
      o = t
        .slice(t.length - 20)
        .map((e) => `<span class="error-iteration" data-ite="${e}">${e}</span>`)
        .join(', ');
      o = `<span class="more">${o}</span>`;
      o += ' <span class="link-more">more..</span>';
    }
    return `<div class="result-stats flex">\n                            <div class="avg-res-time">\n                              Avg Response Time: ${r}ms\n                            </div>\n                            <div class="final-summary"> \n                                <span class="success">\n                                    ${e} Iterations Passed\n                                </span> \n                                / <span class="error">\n                                    ${t.length} Iterations Failed\n                                </span>\n                            </div>\n                            <div class="final-duration">\n                              Total Duration: ${i}ms\n                            </div>\n                        </div>\n                        <div class="error-list ${a}">\n                            Failed Iterations: ${s.map((e) => `<span class="error-iteration" data-ite="${e}">${e}</span>`).join(', ')} ${o}\n                        </div>`;
  }
  static getIterationsRunSummary(e) {
    let t = e.filter((e) =>
      e.runResults.some((e) => e.totalTests > 0 && !e.skipped && e.totalTests !== e.passed)
    );
    let n = t.map((e) => e.iteration);
    let i = e.length - t.length;
    let r = e.map((e) => e.duration).reduce((e, t) => e + t, 0);
    let a = Math.floor(e.map((e) => e.avgResponseTime).reduce((e, t) => e + t, 0) / e.length);
    return {
      allPassed: n.length == 0,
      message: c.buildRunSummaryHtml(i, n, e.length, r, a),
      totalIts: e.length
    };
  }
}
exports.RunResultHelper = c;
