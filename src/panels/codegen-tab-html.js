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
exports.getCodegenTabsHtml = undefined;
const r = __importDefault(require('../codegen/default-type-languages.js'));
const a = __importDefault(require('../core/user-preferences.js'));
exports.getCodegenTabsHtml = function (e, t) {
  return `<li class="tabs-container nested-tabs">\n                                    <ul class="tabs-header">\n                                        <li  class="${e} nested-tab-codegen">Code Snippet</li>\n                                        <li  class="${t} nested-tab-types">Generate Types</li>\n                                    </ul>\n                                    <ul class="tabs">\n                                        <li class="tab">\n                                            <div class="result-code">\n                                                <div class="tab-heading codegen-heading">Code\n                                                    <div class="flex">\n                                                        <select name="codegen" id="select-codegen">\n                                                        </select>\n                                                        <select id="select-codelist">\n                                                        </select>\n                                                        <button id="btn-copycode" class="link-button clear-button" title="Copy Code">Copy</button>\n                                                    </div>\n                                                </div>\n                                                <div id="codegen-editor"></div>\n                                            </div>\n                                        </li>\n                                        <li class="tab">\n                                            <div class="result-code">\n                                                <div class="tab-heading codegen-heading">Types\n                                                    <div class="flex">\n                                                        <select name="types" id="select-types">\n                                                            ${(function () {
    let e = '';
    let t = a.default.typesLanguage;
    r.default.getCodegenList().forEach((n) => {
      let i = n.id == t ? 'selected' : '';
      e += `<option value="${n.id}" ${i}>${n.name}</option>`;
    });
    return e;
  })()}\n                                                        </select>\n                                                        <button id="btn-copytypes" class="link-button clear-button" title="Copy Code">Copy</button>\n                                                    </div>\n                                                </div>\n                                                <div id="types-editor"></div>\n                                            </div>\n                                        </li>\n                                    </ul>\n                            </li>`;
};
