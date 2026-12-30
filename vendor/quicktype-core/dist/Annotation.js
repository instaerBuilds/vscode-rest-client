Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.nullTypeIssueAnnotation =
  exports.anyTypeIssueAnnotation =
  exports.IssueAnnotationData =
  exports.AnnotationData =
    undefined;
class n {}
exports.AnnotationData = n;
class i extends n {
  constructor(e) {
    super();
    this.message = e;
  }
}
exports.IssueAnnotationData = i;
exports.anyTypeIssueAnnotation = new i(
  'quicktype cannot infer this type because there is no data about it in the input.'
);
exports.nullTypeIssueAnnotation = new i(
  'The only value for this in the input is null, which means you probably need a more complete input sample.'
);
