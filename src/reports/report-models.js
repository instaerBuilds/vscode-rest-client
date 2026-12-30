Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.TestRequestModel = exports.TestIterationModel = exports.ReportModel = undefined;
exports.ReportModel = class {
  constructor() {
    this.client = '';
    this.collectionName = '';
    this.folderName = '';
    this.environmentName = '';
    this.collectionId = '';
    this.folderId = '';
    this.environmentId = '';
    this.dateExported = '';
    this.avgResponseTime = 0;
    this.totalDuration = 0;
    this.totalIterations = 1;
    this.totalPassed = 0;
    this.totalFailed = 0;
    this.failedIterations = [];
    this.iterations = [];
    this.client = 'VSCode REST Client';
    this.dateExported = new Date().toISOString();
  }
};
exports.TestIterationModel = class {
  constructor() {
    this.iteration = 0;
    this.duration = 0;
    this.avgResponseTime = 0;
    this.totalRequests = 0;
    this.totalPassed = 0;
    this.totalFailed = 0;
    this.totalSkipped = 0;
    this.requests = [];
  }
};
exports.TestRequestModel = class {
  constructor() {
    this.reqId = '';
    this.name = '';
    this.method = '';
    this.url = '';
    this.resCode = 0;
    this.resTime = 0;
    this.resTimeText = '';
    this.resSize = 0;
    this.passed = 0;
    this.total = 0;
    this.tests = [];
    this.requestInfo = undefined;
    this.responseInfo = undefined;
    this.skipped = false;
  }
};
