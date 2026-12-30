Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.getHeadersTabHtml = undefined;
exports.getHeadersTabHtml = function () {
  return '<li class="tab">\n                            <div>\n                                <div class="right-heading header-raw">\n                                    <input tabindex="-1" type="checkbox" id="cbox-raw-hd" class="input-cbox custom-cbox" value="">\n                                    <div class="right-name">Raw</div>\n                                </div>\n                                <div class="tab-heading">HTTP Headers</div>\n                            </div>                      \n                            <div class="tab-content" id="header-tab-content" >\n                            </div>\n                            <textarea id="input-raw-headers" class="textarea" placeholder="Name: Value" style="display:none"></textarea>\n                        </li>';
};
