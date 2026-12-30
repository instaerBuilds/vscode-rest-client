var __createBinding =
  (this && this.__createBinding) ||
  (Object.create
    ? function (e, t, n, i = n) {
        var r = Object.getOwnPropertyDescriptor(t, n);
        if (!r || !!('get' in r ? !t.__esModule : r.writable || r.configurable)) {
          r = {
            enumerable: true,
            get: function () {
              return t[n];
            }
          };
        }
        Object.defineProperty(e, i, r);
      }
    : function (e, t, n, i = n) {
        e[i] = t[n];
      });
var __setModuleDefault =
  (this && this.__setModuleDefault) ||
  (Object.create
    ? function (e, t) {
        Object.defineProperty(e, 'default', {
          enumerable: true,
          value: t
        });
      }
    : function (e, t) {
        e.default = t;
      });
var __importStar =
  (this && this.__importStar) ||
  function (e) {
    if (e && e.__esModule) {
      return e;
    }
    var t = {};
    if (e != null) {
      for (var n in e) {
        if (n !== 'default' && Object.prototype.hasOwnProperty.call(e, n)) {
          __createBinding(t, e, n);
        }
      }
    }
    __setModuleDefault(t, e);
    return t;
  };
Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.ACTIVITY_BAR_ICON_SVG = exports.getThemeData = undefined;
const s = __importStar(require('jsonc-parser'));
const o = __importStar(require('path'));
const c = require('./webview-common.js');
const u = require('../core/index.js');
const l = require('./cli-theme-helper.js');
exports.getThemeData = async function (e, t) {
  try {
    let i = (0, c.resolveThemeName)(e);
    const r = (0, c.findThemeExtension)(i);
    if (!r) {
      return;
    }
    const a = r.packageJSON.contributes.themes.find((e) => e.label === i || e.id === i);
    let d = (0, o.join)(r.extensionPath, a.path);
    let h = await u.FileUtil.readTextFile(d);
    if (!h) {
      return;
    }
    let f;
    let m = s.parse(h);
    if (m.include) {
      let e = o.default.dirname(a.path);
      let t = (0, o.join)(r.extensionPath, e, m.include);
      var n = await u.FileUtil.readTextFile(t);
      if (n) {
        f = s.parse(n);
      }
    }
    let v = (function (e, t) {
      if (!t) {
        return e;
      }
      t.colors = t.colors ?? {};
      e.colors = e.colors ?? {};
      e.tokenColors = e.tokenColors ?? [];
      t.tokenColors = t.tokenColors ?? [];
      for (const n in e.colors) {
        const i = e.colors[n];
        t.colors[n] = i;
      }
      e.colors = t.colors;
      e.semanticTokenColors ||= t.semanticTokenColors;
      for (const n of t.tokenColors) {
        e.tokenColors.push(n);
      }
      return e;
    })(m, f);
    let b = (function (e) {
      const t = [];
      const n = {
        inherit: false,
        base: c.ThemeConstants.VsDark,
        colors: {},
        rules: t,
        encodedTokensColors: []
      };
      if (e.colors) {
        const t = Object.keys(e.colors);
        for (const i of t) {
          n.colors[i] = (0, c.normalizeColor)(e.colors[i], i);
        }
      }
      e.tokenColors.forEach((e) => {
        if (typeof e.scope == 'string') {
          const i = e.scope.split(',');
          if (i.length > 1) {
            e.scope = i;
            n();
            return;
          }
          let r = Object.assign({}, e.settings, {
            token: e.scope.trim()
          });
          r = p(r);
          t.push(r);
          return;
        }
        function n() {
          if (e.scope) {
            e.scope.map((n) => {
              let i = Object.assign({}, e.settings, {
                token: n.trim()
              });
              i = p(i);
              t.push(i);
            });
          }
        }
        n();
      });
      return n;
    })(v);
    (0, c.applyThemeFallbacks)(b, i);
    if (t === c.ThemeConstants.Cli) {
      return l.CliThemeHelper.getThemeData(b);
    } else {
      return (0, c.buildEditorThemeCss)(b);
    }
  } catch (e) {
    return;
  }
};
const p = (e) => {
  e.foreground &&= (0, c.normalizeColor)(e.foreground);
  e.background &&= (0, c.normalizeColor)(e.background);
  if (e.foreground === '') {
    delete e.foreground;
  }
  if (e.background === '') {
    delete e.background;
  }
  return e;
};
exports.ACTIVITY_BAR_ICON_SVG =
  '<?xml version = "1.0" encoding = "UTF-8" ?>\n                <svg width="270px" height="270px" viewBox="0 0 270 270" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:\n                    xlink="http://www.w3.org/1999/xlink">\n                    <!--Generator: Sketch 63.1(92452) - https://sketch.com -->\n                    <title>vscode-rest-client - file - icon </title>\n                    <g id="vscode-rest-client-file-icon" stroke="none" stroke - width="1" fill="none" fill - rule="evenodd">\n                        <g id="Group" transform="translate(16.000000, 16.000000)">\n                            <circle id="Oval" stroke="currentColor" stroke - width="27.07" cx="119.466667" cy="119.466667"\n                                r="119.466667">\n                            </circle>\n                            <g id="flash-(4)" transform="translate(55.466667, 23.893333)" fill="currentColor" fill - rule="nonzero">\n                                <path\n                                    d="M9.98050682,111.781676 L45.2476257,111.781676 L37.965848,180.615236 C37.9339103,180.82283 37.9259259,181.43763 37.9259259,181.645224 C37.9259259,187.14648 42.4051774,191.625731 47.9064327,191.625731 C51.0363197,191.625731 54.0224873,190.124663 56.0026199,187.465856 L125.754386,87.82846 C127.039875,86.1118129 127.750487,83.987961 127.750487,81.8401559 C127.750487,76.3389006 123.271236,71.8596491 117.769981,71.8596491 L74.6062846,71.8596491 L81.7922495,11.1542144 C81.8162027,10.9226667 81.8321715,10.2120546 81.8321715,9.98050682 C81.8401559,4.47925146 77.3609045,2.12747299e-14 71.8596491,2.12747299e-14 C68.7297622,2.12747299e-14 65.7435945,1.50106823 63.6995867,4.2397193 L1.99610136,95.8128655 C0.710612086,97.5295127 1.06373649e-14,99.6533645 1.06373649e-14,101.80117 C1.06373649e-14,107.302425 4.47925146,111.781676 9.98050682,111.781676 L9.98050682,111.781676 Z"\n                                    id="Path"></path>\n                            </g>\n                        </g>\n                    </g>\n                </svg>';
