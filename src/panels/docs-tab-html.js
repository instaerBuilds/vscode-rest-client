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
exports.mdToHtml = exports.getDocsTabHtml = undefined;
const r = require('marked');
const a = __importDefault(require('xss'));
exports.getDocsTabHtml = function (e) {
  return `<div class="tab-heading flex">\n                                    <span>Documentation</span>\n                                    <button id="btn-edit-docs" class="link-button clear-button flex-right" title="Edit Docs">Edit</button>\n                                    <button id="btn-done-docs" style="display:none" class="link-button clear-button flex-right" title="Preview Docs">Done</button>\n                                </div>\n\n                                <div id="docs-preview" class="markdown-body"> </div>\n                                <textarea id="textarea-docs" class="textarea textarea-round" placeholder="documentation with markdown support" style="display:none">${e}</textarea>\n                                `;
};
exports.mdToHtml = function (e) {
  if (e) {
    let t = r.marked.parse(e);
    return (0, a.default)(t);
  }
  return e;
};
