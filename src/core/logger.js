Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.Logger = undefined;
exports.Logger = class {
  static initialize(e) {
    this.logTarget = e;
  }
  static logLine(e) {
    this.logTarget?.logLine(e);
  }
  static logScriptMessage(e, ...t) {
    this.logTarget?.logScriptMessage(e, ...t);
  }
  static logLabeledMessage(e, ...t) {
    this.logTarget?.logLabeledMessage(e, ...t);
  }
  static logJson(e) {
    this.logTarget?.logJson(e);
  }
  static logError(e, ...t) {
    this.logTarget?.logError(e, ...t);
  }
  static logException(e) {
    this.logTarget?.logException(e);
  }
};
