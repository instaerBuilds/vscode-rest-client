Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.getOptionsTabHtml = undefined;
const i = require('./docs-tab-html.js');
exports.getOptionsTabHtml = function (e, t = '') {
  return `<li class="tab">\n                        <div style="${t}" class="tab-heading">Options</div>\n                        <div style="${t}" class="form-row">\n                            <label>Base Url</label>\n                            <div contenteditable="plaintext-only" class="input-editable form-input" id="input-options-baseurl" placeholder="Base Url" title="value" type="text">${e?.options?.baseUrl || ''}</div>\n                        </div>\n                        <div style="${t}" class="help-text">The Base Url will prepend to the request url when you send request. e.g <code>https://api.example.com/v1</code></div>\n                        <div class="col-docs-section">\n                            ${(0, i.getDocsTabHtml)(e?.docs || '')}\n                        </div>\n                        \n                    </li>`;
};
