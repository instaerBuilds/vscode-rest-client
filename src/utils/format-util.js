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
exports.FormatUtil = undefined;
const r = __importDefault(require('xml-formatter-v2'));
const a = require('../core/app-settings.js');
const s = require('xml-formatter');
var o = require('json-bigint');
exports.FormatUtil = class {
  static formatResponseText(e, t) {
    if (!e) {
      return '';
    }
    try {
      if (t === 'json') {
        var n = o.parse(e);
        return o.stringify(n, null, a.AppSettings.indentSize);
      }
      if (t === 'xml') {
        return (0, r.default)(e, {
          collapseContent: true
        });
      }
      if (t === 'html') {
        return s(e);
      }
    } catch (e) {}
    return e;
  }
  static formatBytes(e, t = 2) {
    if (e === 0) {
      return '0 Bytes';
    }
    const n = t < 0 ? 0 : t;
    const i = Math.floor(Math.log(e) / Math.log(1024));
    return (
      parseFloat((e / Math.pow(1024, i)).toFixed(n)) +
      ' ' +
      ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'][i]
    );
  }
  static formatResponseTime(e) {
    if (!e) {
      return '0 ms';
    }
    let t = `${Math.floor(e)} ms`;
    var n = Math.floor(e / 1000);
    var i = Math.floor(e / 60000);
    var r = Math.floor(e / 3600000);
    n %= 60;
    i %= 60;
    if (e >= 1000 && e < 60000) {
      t = `${(e / 1000).toFixed(2)} s`;
    }
    if (e >= 60000 && e < 3600000) {
      t = `${i}m ${n}s`;
    }
    if (e >= 3600000) {
      t = `${r}h ${i}m`;
    }
    return t;
  }
};
