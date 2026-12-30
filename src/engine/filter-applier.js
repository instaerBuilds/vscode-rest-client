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
exports.FilterApplier = undefined;
const r = require('./filter-helper.js');
const a = require('./script-service.js');
const s = __importDefault(require('crypto-js'));
const o = require('../utils/common-util.js');
const c = require('../core/app-constants.js');
const u = require('../utils/shared-constants.js');
const l = require('../core/logger.js');
require('../utils/data-file-util.js');
const d = require('../utils/file-util.js');
const { promisify: h } = require('util');
const f = h(require('child_process').exec);
var m = require('json-bigint');
exports.FilterApplier = class {
  static async applyFilters(e, t, n, i, s, o, d) {
    if (!t) {
      return e;
    }
    var h = t
      .split(/(?<!\\)\|/)
      .filter((e) => e)
      .map((e) => e.trim());
    let f = r.FilterHelper.buildScriptRequest(s);
    let m = r.FilterHelper.buildScriptResponse(o);
    for (const t of h) {
      try {
        let o = t.indexOf('(');
        let l = o > -1 ? t.substring(0, o) : t;
        let h = r.FilterHelper.parseFilterArgs(t);
        switch (l) {
          case u.FilterNames.Replace:
            e = this.Replace(e, h[0], h[1]);
            break;
          case u.FilterNames.Split:
            e = this.Split(e, h[0]);
            break;
          case u.FilterNames.First:
            e = this.First(e);
            break;
          case u.FilterNames.Last:
            e = this.Last(e);
            break;
          case u.FilterNames.Upper:
            e = this.Upper(e);
            break;
          case u.FilterNames.Lower:
            e = this.Lower(e);
            break;
          case u.FilterNames.SetIfValue:
            e = this.SetIfValue(e);
            break;
          case u.FilterNames.SetNull:
            e = this.SetNull(e);
            break;
          case u.FilterNames.RemoveQuotes:
            e = this.RemoveQuotes(e);
            break;
          case u.FilterNames.RemoveSpaces:
            e = this.RemoveSpaces(e);
            break;
          case u.FilterNames.Format:
            let t = h.slice(1);
            e = this.Format(e, h[0], n, t);
            break;
          case u.FilterNames.Abs:
            e = this.Abs(e);
            break;
          case u.FilterNames.Atob:
            e = this.applyAtob(e);
            break;
          case u.FilterNames.Btoa:
            e = this.applyBtoa(e);
            break;
          case u.FilterNames.Stringify:
            e = this.Stringify(e);
            break;
          case u.FilterNames.Hash:
            e = this.Hash(e, h[0], h[1]);
            break;
          case u.FilterNames.Hmac:
            e = this.Hmac(e, n, h[0], h[1], h[2]);
            break;
          case u.FilterNames.Length:
            e = this.Length(e);
            break;
          case u.FilterNames.IsEmail:
            e = this.IsEmail(e);
            break;
          case u.FilterNames.IsUrl:
            e = this.IsUrl(e);
            break;
          case u.FilterNames.AtIndex:
            e = this.AtIndex(e, h[0]);
            break;
          case u.FilterNames.Slice:
            e = this.Slice(e, h[0], h[1]);
            break;
          case u.FilterNames.Filter:
            e = this.Filter(e, h[0]);
            break;
          case u.FilterNames.Map:
            e = this.Map(e, h);
            break;
          case u.FilterNames.Prop:
            e = this.Prop(e, h[0]);
            break;
          case u.FilterNames.ParseJson:
            e = this.ParseJson(e);
            break;
          case u.FilterNames.Join:
            e = this.Join(e, h[0]);
            break;
          case u.FilterNames.Unique:
            e = this.applyUnique(e);
            break;
          case u.FilterNames.UrlEncode:
            e = this.UrlEncode(e);
            break;
          case u.FilterNames.UrlDecode:
            e = this.UrlDecode(e);
            break;
          case u.FilterNames.ReadFile:
            e = await this.ReadFile(e, h[0]);
            break;
          case u.FilterNames.Exec:
            {
              let t = h.slice(1);
              e = await this.Exec(e, h[0], n, t);
            }
            break;
          case u.FilterNames.Substring:
            e = this.Substring(e, h[0], h[1]);
            break;
          case u.FilterNames.Multiply:
          case u.FilterNames.Add:
          case u.FilterNames.Subtract:
            e = this.applyArithmetic(e, h[0], n, l);
            break;
          default:
            e = await a.ScriptService.applyFilters(e, l, undefined, h, n, s.colId, i, f, m, d);
        }
      } catch (e) {
        let n = `${c.ScriptApiConstants.FilterError} ${t} - ${e.message}`;
        l.Logger.logError(n);
        return n;
      }
    }
    return e;
  }
  static async runScript(e, t, n, i, s, o, c) {
    let u = r.FilterHelper.buildScriptRequest(o);
    let l = r.FilterHelper.buildScriptResponse(c);
    let p = {
      isError: false,
      message: ''
    };
    await a.ScriptService.applyFilters('', e, t, [], i, o.colId, s, u, l, n, p);
    o.headers = u.headers;
    if (c && l && l.customTests.length > 0) {
      c.testResults.push(...l.customTests);
    }
    if (c && l && l.customResponse) {
      this.applyCustomResponse(c, l.customResponse);
    }
    o.url = u.url;
    return p;
  }
  static applyCustomResponse(e, t) {
    for (const n of Object.keys(e)) {
      e[n] = t[n];
    }
  }
  static UrlEncode(e) {
    if (e) {
      return encodeURIComponent(e);
    } else {
      return e;
    }
  }
  static UrlDecode(e) {
    if (e) {
      return decodeURIComponent(e);
    } else {
      return e;
    }
  }
  static async ReadFile(e, t) {
    if (!e) {
      return e;
    }
    let n = r.FilterHelper.resolveScriptPath(e);
    if (!d.FileUtil.pathExists(n)) {
      let e = `${c.ScriptApiConstants.FileNotFoundError} - ${n}\n`;
      l.Logger.logError(e);
      return e;
    }
    if (t == c.ScriptApiConstants.Base64Encoding) {
      let e = await d.FileUtil.readBinaryFile(n);
      return e?.toString(c.ScriptApiConstants.Base64Encoding);
    }
    var i = await d.FileUtil.readTextFile(n);
    return this.Stringify(i);
  }
  static Replace(e, t, n) {
    if (t === undefined) {
      return e;
    } else {
      n = n || '';
      return e.replace(t, n);
    }
  }
  static Split(e, t) {
    if (t === undefined) {
      return e;
    } else {
      return e.toString().split(t);
    }
  }
  static applyArithmetic(e, t, n, i) {
    if (!e || !t) {
      return e;
    }
    let r = 0;
    if (o.CommonUtil.isNumeric(t)) {
      r = parseFloat(t);
    } else if (typeof t === c.ScriptApiConstants.String) {
      let i = n.find((e) => e.name == t);
      if (!i) {
        return e;
      }
      r = parseFloat(i.value);
    }
    if (i == u.FilterNames.Multiply) {
      return parseFloat(e) * r;
    } else if (i == u.FilterNames.Add) {
      return parseFloat(e) + r;
    } else {
      return parseFloat(e) - r;
    }
  }
  static SetIfValue(e) {
    if (e == null || e == null || e == '') {
      return c.TestRunConstants.DoNotSetValue;
    } else {
      return e;
    }
  }
  static SetNull(e) {
    if (e === null) {
      return c.TestRunConstants.NullKeyword;
    } else {
      return e;
    }
  }
  static Upper(e) {
    return e?.toUpperCase();
  }
  static Lower(e) {
    return e?.toLowerCase();
  }
  static RemoveQuotes(e) {
    return e?.replace(/"/g, '').replace(/'/g, '');
  }
  static RemoveSpaces(e) {
    if (e) {
      return e.replace(/\s/g, '');
    } else {
      return e;
    }
  }
  static Abs(e) {
    if (e && o.CommonUtil.isNumeric(e)) {
      return Math.abs(e);
    } else {
      return e;
    }
  }
  static applyAtob(e) {
    return o.CommonUtil.decodeBase64(e);
  }
  static Stringify(e) {
    if (!e) {
      return e;
    }
    if (typeof e == c.ScriptApiConstants.String) {
      if ((e = e.trim()).startsWith('[') || e.startsWith('{')) {
        var t = m.parse(e);
        return m.stringify(t);
      }
      return e;
    }
    return m.stringify(e);
  }
  static applyBtoa(e) {
    return o.CommonUtil.encodeBase64(e);
  }
  static Hash(e, t, n) {
    if (!e) {
      return e;
    }
    let i;
    t = t?.toUpperCase();
    n = n?.toUpperCase();
    switch (t) {
      case c.ScriptApiConstants.Sha256:
        i = s.default.SHA256(e);
        break;
      case c.ScriptApiConstants.Sha512Algorithm:
        i = s.default.SHA512(e);
        break;
      case c.ScriptApiConstants.Sha1Algorithm:
        i = s.default.SHA1(e);
        break;
      default:
        i = s.default.MD5(e);
    }
    if (n == c.ScriptApiConstants.HexEncoding) {
      return i.toString(s.default.enc.Hex);
    } else {
      return i.toString(s.default.enc.Base64);
    }
  }
  static Hmac(e, t, n, i, r) {
    if (!e) {
      return e;
    }
    i = i?.toUpperCase();
    r = r?.toUpperCase();
    let a;
    let o = t.find((e) => e.name == n);
    let u = o ? o.value : n;
    switch (i) {
      case c.ScriptApiConstants.Md5Algorithm:
        a = s.default.HmacMD5(e, u);
        break;
      case c.ScriptApiConstants.Sha512Algorithm:
        a = s.default.HmacSHA512(e, u);
        break;
      case c.ScriptApiConstants.Sha1Algorithm:
        a = s.default.HmacSHA1(e, u);
        break;
      default:
        a = s.default.HmacSHA256(e, u);
    }
    if (r === c.ScriptApiConstants.HexEncoding) {
      return a.toString(s.default.enc.Hex);
    } else {
      return a.toString(s.default.enc.Base64);
    }
  }
  static First(e) {
    if (Array.isArray(e)) {
      if (e.length > 0) {
        return e[0];
      } else {
        return '';
      }
    } else {
      return e;
    }
  }
  static Length(e) {
    return e?.length;
  }
  static IsEmail(e) {
    if (!e) {
      return false;
    }
    return /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(
      e.toLowerCase()
    );
  }
  static IsUrl(e) {
    return !!e && o.CommonUtil.isValidUrl(e);
  }
  static applyUnique(e) {
    if (e && Array.isArray(e)) {
      return Array.from(new Set(e));
    } else {
      return e;
    }
  }
  static AtIndex(e, t) {
    if (Array.isArray(e)) {
      if (t < 0) {
        t = e.length - Math.abs(t);
      }
      return e[t];
    } else {
      return e;
    }
  }
  static Format(e, t, n, i = []) {
    if (!e) {
      return e;
    }
    i ||= [];
    let r = new RegExp((0, u.escapeRegExp)('{0}'), 'g');
    t = t?.replace(r, e);
    i?.forEach((e, i) => {
      var r = n.find((t) => t.name == e)?.value ?? '';
      let a = new RegExp((0, u.escapeRegExp)(`{${i + 1}}`), 'g');
      t = t?.replace(a, r);
    });
    return t;
  }
  static Filter(e, t) {
    if (!Array.isArray(e) || !t) {
      return e;
    }
    if ((t = t.replace(/"/g, '')).includes(c.ScriptApiConstants.NotEqualTo)) {
      let [n, i] = t.split(c.ScriptApiConstants.NotEqualTo).map((e) => e.trim());
      return e.filter((e) => e[n] != i);
    }
    if (t.includes(c.ScriptApiConstants.FilterOpGreaterThanOrEqual)) {
      let [n, i] = t.split(c.ScriptApiConstants.FilterOpGreaterThanOrEqual).map((e) => e.trim());
      return e.filter((e) => e[n] >= i);
    }
    if (t.includes(c.ScriptApiConstants.FilterOpGreaterThan)) {
      let [n, i] = t.split(c.ScriptApiConstants.FilterOpGreaterThan).map((e) => e.trim());
      return e.filter((e) => e[n] > i);
    }
    if (t.includes(c.ScriptApiConstants.FilterOpLessThanOrEqual)) {
      let [n, i] = t.split(c.ScriptApiConstants.FilterOpLessThanOrEqual).map((e) => e.trim());
      return e.filter((e) => e[n] <= i);
    }
    if (t.includes(c.ScriptApiConstants.LessThan)) {
      let [n, i] = t.split(c.ScriptApiConstants.LessThan).map((e) => e.trim());
      return e.filter((e) => e[n] < i);
    }
    if (t.includes(c.ScriptApiConstants.Contains)) {
      let [n, i] = t.split(c.ScriptApiConstants.Contains).map((e) => e.trim());
      return e.filter((e) => e[n].includes(i));
    }
    if (t.includes(c.ScriptApiConstants.FilterOpStartsWith)) {
      let [n, i] = t.split(c.ScriptApiConstants.FilterOpStartsWith).map((e) => e.trim());
      return e.filter((e) => e[n].startsWith(i));
    }
    if (t.includes(c.ScriptApiConstants.FilterOpEndsWith)) {
      let [n, i] = t.split(c.ScriptApiConstants.FilterOpEndsWith).map((e) => e.trim());
      return e.filter((e) => e[n].endsWith(i));
    }
    if (t.includes(c.ScriptApiConstants.FilterOpEqual) || t.includes(c.ScriptApiConstants.FilterOpDoubleEqual)) {
      let [n, i] = t.split(/=|==/).map((e) => e.trim());
      return e.filter((e) => e[n] == i);
    }
    return e;
  }
  static Last(e) {
    if (Array.isArray(e)) {
      if (e.length > 0) {
        return e[e.length - 1];
      } else {
        return '';
      }
    } else {
      return e;
    }
  }
  static Slice(e, t, n) {
    if (Array.isArray(e)) {
      return e.slice(t, n);
    } else {
      return e;
    }
  }
  static ParseJson(e) {
    if (e && typeof e == c.ScriptApiConstants.String) {
      return JSON.parse(e);
    } else {
      return e;
    }
  }
  static Prop(e, t) {
    if (Array.isArray(e)) {
      return e.map((e) => e[t]).join(',');
    }
    return e[t];
  }
  static Join(e, t = ',') {
    if (Array.isArray(e)) {
      return e.join(t);
    } else {
      return e;
    }
  }
  static async Exec(e, t, n, i) {
    if (!t || t == c.ScriptApiConstants.ExitCommand) {
      return e;
    }
    i?.forEach((e, i) => {
      var r = n.find((t) => t.name == e)?.value ?? '';
      let a = new RegExp((0, u.escapeRegExp)(`{${i}}`), 'g');
      t = t?.replace(a, r);
    });
    t = t.replace(/\\\\\|/g, '|');
    let r = await f(t);
    return r.stdout?.trim();
  }
  static Substring(e, t, n) {
    t = t < 0 ? e.length - Math.abs(t) : t;
    n &&= n < 0 ? e.length - Math.abs(n) : n;
    return e.substring(t, n);
  }
  static Map(e, t) {
    if (!Array.isArray(e)) {
      return e;
    }
    return e.map((e) => {
      if (t.length == 1) {
        return e[t[0]];
      }
      const n = {};
      Object.keys(e).forEach((i) => {
        if (t.includes(i)) {
          n[i] = e[i];
        }
      });
      return n;
    });
  }
};
