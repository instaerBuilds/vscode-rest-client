Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.getScriptFilesTabHtml = undefined;
exports.getScriptFilesTabHtml = function (e, t = '') {
  return `<li class="tab" style="${t}">\n                            <div class="tab-heading">Script Files</div>\n                            <script id="_script-files-json" type="application/json">${JSON.stringify(e?.scripts ?? [])}<\/script>\n                            <div class="tab-content" id="script-tab-content">\n                            </div>\n                            <div class="info-msg scipt-msg">Attach Custom Filters javascript files here, see example</div>\n                        </li>`;
};
