Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.getTestValueWrapperCss = exports.getMethodSelectHtml = exports.getShortcutsHtml = undefined;
const r = require('../core/index.js');
const a = require('../utils/shared-constants.js');
exports.getShortcutsHtml = function (e, t) {
  return `<div class="res-center welcome" style="${e}">\n                        <div class="shortcut-section">                \n                            <div class="heading">Shortcuts</div>\n                            <div class="tc-shortcuts">\n                                <dl>\n                                    <dt>Send Request</dt>\n                                    <dd>\n                                        <div class="tc-keybinding">\n                                            <span class="tc-key">${t}</span>\n                                            <span class="tc-key">Enter</span>\n                                        </div>\n                                    </dd>\n                                </dl>\n                                <dl>\n                                    <dt>Import cURL</dt>\n                                    <dd>\n                                        <div class="tc-keybinding">\n                                            <span class="tc-key">${t}</span>\n                                            <span class="tc-key">U</span>\n                                        </div>\n                                    </dd>\n                                </dl>\n                                <dl>\n                                    <dt>Change Environment</dt>\n                                    <dd>\n                                        <div class="tc-keybinding">\n                                            <span class="tc-key">${t}</span>\n                                            <span class="tc-key">E</span>\n                                        </div>\n                                    </dd>\n                                </dl>\n                            </div>\n                        </div>\n                    </div>`;
};
exports.getMethodSelectHtml = function (e, t) {
  let n = '';
  let i = r.CommonUtil.getMethodOptions(t);
  for (const t of i) {
    n += `<option ${e.toLowerCase() === t.toLowerCase() ? 'selected' : ''} value="${t.toLowerCase()}">${t.toUpperCase()}</option>`;
  }
  let s = i.find((t) => t.toLowerCase() == e.toLowerCase()) ? e : r.CommonUtil.defaultMethod;
  return `<select name="req-method" id="req-method" style="${`width: ${(0, a.getSelectWidth)(s)}`}">\n                        ${n}\n                    </select>`;
};
exports.getTestValueWrapperCss = function () {
  return `.test-row.input-row .test-value-wrapper {\n                    flex: 0 0 ${r.AppSettings.testValueColumnWidth}% !important;\n                }\n    `;
};
