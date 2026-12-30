Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.CsvReportProvider = undefined;
exports.CsvReportProvider = class {
  constructor() {
    this.reportFormat = 'csv';
  }
  generateReport(e) {
    let t = [];
    t.push('Client, VSCode REST Client');
    t.push(`CollectionName, ${e.collectionName}`);
    t.push(`FolderName, ${e.folderName}`);
    t.push(`EnvironmentName, ${e.environmentName}`);
    t.push(`DateExported, ${e.dateExported}`);
    t.push(`Avg Response Time, ${e.avgResponseTime}ms`);
    t.push(`Total Duration, ${e.totalDuration}ms`);
    t.push(`Total Iterations, ${e.totalIterations}`);
    t.push(`Total Passed, ${e.totalPassed}`);
    t.push(`Total Failed, ${e.totalFailed}`);
    t.push(`Failed Iterations Numbers, ${e.failedIterations?.join(',')}`);
    for (const n of e.iterations) {
      t.push('\nIteration, ' + n.iteration);
      t.push('Method, Name, Url, Status, Time, Passed, Total, Result');
      for (const e of n.requests) {
        let n = [];
        n.push(e.method);
        n.push(e.name);
        n.push(e.url);
        n.push(e.resCode);
        n.push(e.resTimeText);
        n.push(e.passed);
        n.push(e.total);
        let i = 'N/A';
        if (e.total > 0) {
          i = e.total == e.passed ? 'Pass' : 'Fail';
        }
        if (e.error) {
          i = 'Error';
        }
        n.push(i);
        t.push(n.join(', '));
      }
    }
    return t.join('\n');
  }
  generateCombinedReport(e) {
    return `${e.map((e) => this.generateReport(e)).join('\n\n\n')}`;
  }
};
