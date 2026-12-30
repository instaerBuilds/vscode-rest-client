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
exports.CurlParser = undefined;
const r = __importDefault(require('yargs-parser'));
const a = require('../models/request-model.js');
const s = require('../utils/common-util.js');
const o = require('../utils/format-util.js');
const c = 'content-type';
const u = 'multipart/form-data';
const l = 'content-length';
exports.CurlParser = class {
  static importCurl(e) {
    e = this.normalizeCurlWhitespace(e);
    e = this.normalizeCurlMethodFlags(e);
    let t = (0, r.default)(e);
    return this.buildRequestFromCurlArgs(t);
  }
  static buildRequestFromCurlArgs(e) {
    let t = e._[1];
    t ||= e.g || e.location || e.url || '';
    t = this.RemoveQuotes(t.toString());
    let n = e.request || e.X;
    let i = this.buildRequestHeaders(e);
    let r = this.buildRequestBody(e, i);
    n ||= r ? 'POST' : 'GET';
    let o = new a.RequestModel(t, n);
    this.removeContentTypeAndLengthHeaders(i);
    o.headers = i;
    o.body = r;
    return o;
  }
  static removeContentTypeAndLengthHeaders(e) {
    var t = e.find((e) => e.name?.toLowerCase() == c);
    if (t) {
      var n = t.value?.toLowerCase();
      if (n?.startsWith(u)) {
        e.splice(e.indexOf(t), 1);
      }
    }
    var i = e.find((e) => e.name?.toLowerCase() == l);
    if (i) {
      e.splice(e.indexOf(i), 1);
    }
  }
  static buildRequestHeaders(e) {
    let t = [];
    let n = e.header || e.H;
    if (n) {
      n = this.ensureArrayArg(n);
      n.forEach((e) => {
        let n = e.indexOf(':');
        let i = n > -1 ? e.substring(0, n).trim() : e.trim();
        let r = n > -1 ? e.substring(n + 1).trim() : '';
        r = this.RemoveQuotes(r);
        if (i.endsWith(';')) {
          i = i.slice(0, -1);
        }
        t.push({
          name: i,
          value: r
        });
      });
    }
    return t;
  }
  static buildRequestBody(e, t) {
    let n;
    if (e.form || e.dataUrlencode) {
      n = {};
      let t = this.ensureArrayArg(e.form || e.dataUrlencode);
      this.parseFormFields(t, n);
      if (e.form) {
        n.type = 'formdata';
      } else {
        n.type = 'formencoded';
      }
    } else if (e.dataRaw || e.data || e.d) {
      n = {};
      n.type = this.getBodyTypeFromContentType(t);
      let r = e.dataRaw || e.data || e.d;
      if (n.type == 'formdata' || n.type == 'formencoded') {
        let e = Array.isArray(r) ? r : r.split('&');
        this.parseFormFields(e, n);
      } else {
        var i = r;
        if (i.startsWith('$')) {
          n.raw = i.slice(2, i.length - 1);
        } else {
          n.raw = i;
        }
        if (n.type === 'json') {
          n.raw = o.FormatUtil.formatResponseText(n.raw, n.type);
        }
      }
    }
    return n;
  }
  static parseFormFields(e, t) {
    t.form = [];
    t.files = [];
    for (const n of e) {
      let e = n.indexOf('=');
      let i = e > -1 ? n.substring(0, e).trim() : n.trim();
      let r = e > -1 ? n.substring(e + 1).trim() : '';
      if (r.startsWith('@')) {
        r = this.RemoveQuotes(r.substring(1));
        t.files.push({
          name: i,
          value: r
        });
      } else {
        r = this.RemoveQuotes(r);
        t.form.push({
          name: i,
          value: r
        });
      }
    }
  }
  static normalizeCurlMethodFlags(e) {
    return (e = e
      .replace(/ -XGET/, ' -X GET')
      .replace(/ -XPOST/, ' -X POST')
      .replace(/ -XPUT/, ' -X PUT')
      .replace(/ -XPATCH/, ' -X PATCH')
      .replace(/ -XOPTIONS/, ' -X OPTIONS')
      .replace(/ -XDELETE/, ' -X DELETE')
      .replace(/(-I|--head)(?=\s+)/, '-X HEAD'));
  }
  static normalizeCurlWhitespace(e) {
    return (e = (e = (e = e.trim()).replace(/\\n/g, '')).replace(/\\/gi, '')).replace(
      / +(?= )/g,
      ''
    );
  }
  static ensureArrayArg(e) {
    if (!Array.isArray(e)) {
      e = [e];
    }
    return e;
  }
  static RemoveQuotes(e) {
    if (e) {
      if (e.startsWith("'") || e.startsWith('"')) {
        e = e.slice(1, -1);
      }
      return e;
    } else {
      return e;
    }
  }
  static getBodyTypeFromContentType(e) {
    let t = 'text';
    var n = e.find((e) => e.name?.toLowerCase() == 'content-type');
    if (!n) {
      return t;
    }
    var i = n.value?.toLowerCase();
    if (i.includes('text/plain')) {
      t = 'text';
    } else if (i.includes('x-www-form-urlencoded')) {
      t = 'formencoded';
    } else if (i.includes('multipart')) {
      t = 'formdata';
    } else if (i.includes('xml')) {
      t = 'xml';
    } else if (i.includes('json')) {
      t = 'json';
    }
    return t;
  }
};
