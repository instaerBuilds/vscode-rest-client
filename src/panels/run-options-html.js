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
exports.getRunOptionsHtml = undefined;
const r = __importDefault(require('../core/user-preferences.js'));
exports.getRunOptionsHtml = function (e) {
  let t = e?.iterations ?? 1;
  let n = e?.delay ?? 0;
  let i = e?.dataFilePath ?? '';
  let a = `Auto Scroll ( ${process.platform == 'darwin' ? '⌘' : 'Ctrl'}+L )`;
  let s = r.default.autoScrollEnabled;
  let o = e?.stopOnFail ? 'checked="true"' : '';
  let c = e?.runType == 'parallel' ? 'selected' : '';
  let u = e?.runType == 'parallel' ? 'hide' : '';
  let l = e?.runType == 'parallel' ? '' : 'hide';
  return `<div class="adv-section">\n                            <div class="input-row">\n                                <label for="select-runtype">Run Type</label>\n                                <select id="select-runtype" class="form-input">\n                                    <option value="sequential">Sequential</option>\n                                    <option ${c} value="parallel">Parallel</option>\n                                </select>\n                                 <label class="${l}" id="label-concurrent" for="input-concurrent" title="Number of concurrent requests">Concurrent</label>\n                                <input class="form-input ${l}" type="number" id="input-concurrent" title="Number of concurrent requests" value="${e?.concurrent ?? 5}" min="1" /> \n                                <label for="input-iterations">Iterations</label>\n                                <input class="form-input" type="number" id="input-iterations" value="${t}" min="1" />  \n                                <label class="${u}" id="label-delay" for="input-deplay" title="delay in milliseconds">Delay(ms)</label>\n                                <input class="form-input ${u}" type="number" id="input-delay" title="delay in milliseconds" value="${n}" min="0"  />  \n                                <label for="filename" title="Data File">Data</label> \n                                <div class="flex file-wrapper" style="flex:1">\n                                    <input type="file" class="input-file form-input" name="filename" value="">\n                                    <input type="text" id="input-datafile" class="input-file-value form-input" title="${i}" readonly placeholder="select json or csv file" value="" />\n                                    <div title="delete file" class="icon-del delete-file" ></div>\n                                </div>\n                            </div>\n                            <div class="flex slider-wrapper">\n                                <div class="slider-title">Processing Iteration: 0</div>\n                                <div class="request-summary"></div>\n                            </div>\n                            <input type="range" class="slider" min="1" max="1" step="1" value="1">\n                            <div class="flex summary-group">\n                                <div class="input-stop-group">\n                                    <label for="input-stop" title="Stop run collection if any request failed" class="label-stop">Stop on Fail</label>\n                                    <input class="form-input" ${o} title="Stop collection if request failed" type="checkbox" id="input-stop" /> \n                                </div>\n                                <div data-default="${a}" data-scroll="${s}" class="result-summary">${a}</div>\n                            </div>\n                    </div>`;
};
