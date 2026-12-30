const utils = require('./utils.js');
const domUtils = require('./dom-utils.js');
const commands = require('./commands.js');
exports.Docs = {
  DocsPreview: '#docs-preview',
  EditDocsButton: '#btn-edit-docs',
  DoneDocsButton: '#btn-done-docs',
  DocsTextarea: '#textarea-docs',
  ResDocsTab: '._tab-res-docs',
  NoDocsMessage: 'No documentation available',
  New: 'New',
};
var editDocsButton = (0, domUtils.querySelector)(exports.Docs.EditDocsButton);
var doneDocsButton = (0, domUtils.querySelector)(exports.Docs.DoneDocsButton);
var docsTab = (0, domUtils.querySelector)(exports.Docs.ResDocsTab);
var docsPreview = (0, domUtils.querySelector)(exports.Docs.DocsPreview);
var docsTextarea = (0, domUtils.querySelector)(exports.Docs.DocsTextarea);
exports.getDocs = function () {
  if (docsTextarea.value) {
    (0, utils.setTabCount)(docsTab, 1);
  } else {
    (0, utils.setTabCount)(docsTab, 0);
  }
  return docsTextarea.value || undefined;
};
exports.handleMessage = function (e) {
  const t = e.data;
  if (t.command === commands.Commands.MarkdownToHtml) {
    docsPreview.innerHTML = t.htmlText;
    docsTextarea.hide();
    docsPreview.show();
  }
};
(0, domUtils.addEventListener)(domUtils.EventName.Click, function (e) {
  let n = e.target;
  if ((0, domUtils.matchesSelector)(n, exports.Docs.EditDocsButton)) {
    docsTextarea.show();
    docsPreview.hide();
    editDocsButton.hide();
    doneDocsButton.show();
  }
  if ((0, domUtils.matchesSelector)(n, exports.Docs.DoneDocsButton)) {
    if (docsTextarea.value) {
      (0, domUtils.postMessage)({
        command: commands.Commands.MarkdownToHtml,
        docs: docsTextarea.value,
      });
    } else {
      docsPreview.innerHTML = '';
      docsPreview.innerHTML = exports.Docs.NoDocsMessage;
      docsTextarea.hide();
      docsPreview.show();
    }
    editDocsButton.show();
    doneDocsButton.hide();
  }
});
if (docsTextarea.value) {
  (0, domUtils.postMessage)({
    command: commands.Commands.MarkdownToHtml,
    docs: docsTextarea.value,
  });
  (0, utils.setTabCount)(docsTab, 1);
} else {
  docsPreview.innerHTML = exports.Docs.NoDocsMessage;
  (0, utils.setTabCount)(docsTab, 0);
}
