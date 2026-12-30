var n;
Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.ResponseModel = exports.ResType = exports.TestStatus = undefined;
(function (e) {
  e.TestPassed = 'Pass';
  e.TestFailed = 'Fail';
})((exports.TestStatus ||= {}));
(function (e) {
  e.Text = 'text';
  e.Json = 'json';
  e.Javascript = 'javascript';
  e.Html = 'html';
  e.Xml = 'xml';
  e.Image = 'image';
  e.File = 'file';
  e.LargeBody = 'largebody';
  e.SSE = 'sse';
})((n = exports.ResType ||= {}));
exports.ResponseModel = class {
  constructor() {
    this.responseText = '';
    this.filePath = '';
    this.type = n.Text;
    this.headers = [];
    this.cookies = [];
    this.testResults = [];
    this.url = '';
    this.status = 0;
    this.statusText = '';
    this.contentType = '';
    this.contentLength = '';
    this.responseTimeText = '0 ms';
    this.responseTime = 0;
    this.responseSize = 0;
  }
};
