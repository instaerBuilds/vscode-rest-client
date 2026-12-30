const constants = require('./constants.js');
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
var r = (0, domUtils.querySelector)(exports.Docs.EditDocsButton);
var l = (0, domUtils.querySelector)(exports.Docs.DoneDocsButton);
var s = (0, domUtils.querySelector)(exports.Docs.ResDocsTab);
var c = (0, domUtils.querySelector)(exports.Docs.DocsPreview);
var d = (0, domUtils.querySelector)(exports.Docs.DocsTextarea);
exports.getDocs = function () {
  if (d.value) {
    (0, constants.setTabCount)(s, 1);
  } else {
    (0, constants.setTabCount)(s, 0);
  }
  return d.value || undefined;
};
exports.handleMessage = function (e) {
  const t = e.data;
  if (t.command === commands.Commands.MarkdownToHtml) {
    c.innerHTML = t.htmlText;
    d.hide();
    c.show();
  }
};
(0, domUtils.addEventListener)(domUtils.EventName.Click, function (e) {
  let n = e.target;
  if ((0, domUtils.matchesSelector)(n, exports.Docs.EditDocsButton)) {
    d.show();
    c.hide();
    r.hide();
    l.show();
  }
  if ((0, domUtils.matchesSelector)(n, exports.Docs.DoneDocsButton)) {
    if (d.value) {
      (0, domUtils.postMessage)({
        command: commands.Commands.MarkdownToHtml,
        docs: d.value,
      });
    } else {
      c.innerHTML = '';
      c.innerHTML = exports.Docs.NoDocsMessage;
      d.hide();
      c.show();
    }
    r.show();
    l.hide();
  }
});
if (d.value) {
  (0, domUtils.postMessage)({
    command: commands.Commands.MarkdownToHtml,
    docs: d.value,
  });
  (0, constants.setTabCount)(s, 1);
} else {
  c.innerHTML = exports.Docs.NoDocsMessage;
  (0, constants.setTabCount)(s, 0);
}
