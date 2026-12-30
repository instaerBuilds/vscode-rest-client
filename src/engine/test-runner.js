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
exports.TestRunner = undefined;
const r = require('../core/app-constants.js');
var a = require('json-bigint');
const s = __importDefault(require('ajv-formats'));
const o = require('./filter-applier.js');
const c = require('../core/local-environment-store.js');
const u = require('../utils/common-util.js');
const l = require('../models/response-model.js');
const p = require('../utils/shared-constants.js');
const d = require('../core/logger.js');
const h = require('../core/environment-store.js');
var f = undefined;
exports.TestRunner = class {
  static async runTests(e, t, n, i, r) {
    f = undefined;
    var a = e.tests;
    if (a && a.length != 0) {
      t.testResults = [];
      for (const s of a) {
        await this.runSingleTest(s, e, t, n, i, r);
      }
    }
  }
  static async runSingleTest(e, t, n, i, a, s) {
    let c;
    let u = r.TestSourceLabel.Test;
    let p = n.headers.find((e) => e.name == r.TestRunConstants.ContentTypeHeader);
    let d = p?.value?.toLowerCase();
    if (e.action != r.TestActionType.Schema || (e.value != r.TestRunConstants.UndefinedKeyword && e.value != r.TestRunConstants.NullKeyword)) {
      try {
        switch (e.type) {
          case r.TestSourceType.ResponseCode:
            c = n.status;
            u = r.TestSourceLabel.ResponseCode;
            break;
          case r.TestSourceType.ResponseBody:
            c = n.responseText;
            u = r.TestSourceLabel.ResponseBody;
            break;
          case r.TestSourceType.ResponseTime:
            c = n.responseTime;
            u = r.TestSourceLabel.ResponseTime;
            break;
          case r.TestSourceType.ContentLength:
            c = n.responseSize;
            u = r.TestSourceLabel.ContentLength;
            break;
          case r.TestSourceType.ContentTypeHeader:
          case r.TestSourceType.ContentEncoding:
          case r.TestSourceType.CustomHeader:
            let p = e.type != r.TestSourceType.CustomHeader ? e.type : e.custom;
            if (!p) {
              return;
            }
            let h = this.splitQueryAndFilter(p);
            let f = h.filterString;
            p = h.customInput;
            u = `Header ${p}`;
            let m = n.headers.find((e) => e.name.toLowerCase() == p.toLowerCase());
            c = m?.value || '';
            c = await o.FilterApplier.applyFilters(c, f, a, s, t, n);
            break;
          case r.TestSourceType.JsonQueryType:
            u = `Query: ${e.custom}`;
            if (!this.isJson(n.responseText, d) && e.custom?.startsWith(r.TestRunConstants.JSON) && !this.isXmlContentType(d)) {
              n.testResults.push({
                message: `${r.TestRunConstants.JsonQueryUnsupportedContentType} ${d}`,
                result: l.TestStatus.TestFailed
              });
              return;
            }
            c = await this.resolveTestSourceValue(t, n, e.custom, d, a, s);
            break;
          case r.TestSourceType.SetEnvVarType:
            {
              if (!this.isJson(n.responseText, d) && e.custom?.startsWith(r.TestRunConstants.JSON) && !this.isXmlContentType(d)) {
                n.testResults.push({
                  message: `${r.TestRunConstants.SetEnvVarJsonQueryUnsupported}`,
                  result: l.TestStatus.TestFailed
                });
                return;
              }
              c = await this.resolveTestSourceValue(t, n, e.custom, d, a, s);
              let o = await this.setEnvVariable(c, e, i);
              if (o.resultStatus === l.TestStatus.TestFailed) {
                n.testResults.push({
                  message: `${r.TestRunConstants.SetEnvFailed} ${o.actualValueOrError}`,
                  result: l.TestStatus.TestFailed
                });
              }
            }
            return;
        }
        let p = this.evaluateAssertion(c, e.action, e.value, d);
        let h = p.resultStatus == l.TestStatus.TestFailed ? ` => Actual: ${c}` : '';
        if (p.actualValueOrError) {
          h = `=> Actual: ${p.actualValueOrError}`;
        }
        h = this.shortenActualValue(h);
        let f = p.expectedValue;
        n.testResults.push({
          message: `${u} ${p.actionPhrase} ${f} ${h}`,
          result: p.resultStatus,
          error: p.errorDetails
        });
      } catch (t) {
        n.testResults.push({
          message: `${u} ${e.action} ${e.value} => Actual: Error Occurred `,
          result: l.TestStatus.TestFailed
        });
      }
    }
  }
  static evaluateAssertion(e, t, i, o) {
    var c = {
      resultStatus: l.TestStatus.TestFailed,
      actualValueOrError: undefined,
      actionPhrase: t,
      expectedValue: i
    };
    try {
      switch (t) {
        case r.TestActionType.Equal:
          c.actionPhrase = r.TestResultPhrase.EqualTo;
          if (typeof e === r.TestRunConstants.Boolean || typeof e === r.TestRunConstants.Number) {
            e = e.toString();
          }
          if (typeof e === r.TestRunConstants.ObjectType) {
            e = a.stringify(e);
          }
          if (typeof e == r.TestRunConstants.String && ((e = e.trim()), this.isJson(e))) {
            var u = a.parse(e);
            e = a.stringify(u);
          }
          if (!i) {
            c.actionPhrase = r.TestRunConstants.EqualToNull;
          }
          if (i == r.TestRunConstants.UndefinedKeyword) {
            i = undefined;
          }
          c.resultStatus = e == i ? l.TestStatus.TestPassed : l.TestStatus.TestFailed;
          if (c.resultStatus == l.TestStatus.TestFailed) {
            c.actualValueOrError = e;
          }
          break;
        case r.TestActionType.NotEqual:
          if (typeof e === r.TestRunConstants.Boolean) {
            e = e.toString();
          }
          if (i == r.TestRunConstants.UndefinedKeyword) {
            i = undefined;
          }
          c.actionPhrase = r.TestResultPhrase.NotEqualTo;
          if (i == r.TestRunConstants.NullKeyword || i == '') {
            c.actionPhrase = r.TestResultPhrase.NotEqualToNull;
          }
          if (i != r.TestRunConstants.NullKeyword && i) {
            c.resultStatus = e != i ? l.TestStatus.TestPassed : l.TestStatus.TestFailed;
          } else {
            c.resultStatus = e ? l.TestStatus.TestPassed : l.TestStatus.TestFailed;
          }
          break;
        case r.TestActionType.Contains:
          if (typeof e === r.TestRunConstants.String || Array.isArray(e)) {
            if (e && i) {
              if (Array.isArray(e)) {
                let t = e.some((e) => e.includes(i));
                c.resultStatus = t ? l.TestStatus.TestPassed : l.TestStatus.TestFailed;
              } else {
                c.resultStatus = e.includes(i) ? l.TestStatus.TestPassed : l.TestStatus.TestFailed;
              }
            }
          } else {
            c.actualValueOrError = r.TestRunConstants.ContainsOnNonStringError;
          }
          break;
        case r.TestActionType.NotContains:
          c.actionPhrase = r.TestResultPhrase.NotContains;
          if (typeof e !== r.TestRunConstants.String) {
            c.actualValueOrError = r.TestRunConstants.ContainsOnNonStringError;
          } else if (e && i) {
            c.resultStatus = e.includes(i) ? l.TestStatus.TestFailed : l.TestStatus.TestPassed;
          }
          break;
        case r.TestActionType.IsType:
          c.actionPhrase = r.TestResultPhrase.TypeIs;
          let t = typeof e;
          if (t === r.TestRunConstants.String && i === r.TestRunConstants.ArrayType) {
            try {
              e = JSON.parse(e);
            } catch (e) {}
          }
          if (Array.isArray(e)) {
            c.resultStatus = r.TestRunConstants.ArrayType == i ? l.TestStatus.TestPassed : l.TestStatus.TestFailed;
          } else {
            c.resultStatus = t == i ? l.TestStatus.TestPassed : l.TestStatus.TestFailed;
          }
          if (c.resultStatus == l.TestStatus.TestFailed) {
            c.actualValueOrError = `${r.TestResultPhrase.TypeIsActual} ${typeof e}`;
          }
          break;
        case r.TestActionType.IsJson:
          c.actionPhrase = r.TestResultPhrase.IsValidJson;
          try {
            c.resultStatus = l.TestStatus.TestFailed;
            if (typeof e === r.TestRunConstants.String) {
              JSON.parse(e);
              c.resultStatus = l.TestStatus.TestPassed;
            } else if (e && e.constructor === Object) {
              c.resultStatus = l.TestStatus.TestPassed;
            }
          } catch (e) {
            c.resultStatus = l.TestStatus.TestFailed;
            c.actualValueOrError = r.TestRunConstants.InvalidJsonResultError;
          }
          if (i == r.TestRunConstants.FalseKeyword) {
            c.expectedValue = '';
            c.actualValueOrError = '';
            c.actionPhrase = r.TestResultPhrase.IsNotJson;
            if (c.resultStatus == l.TestStatus.TestPassed) {
              c.resultStatus = l.TestStatus.TestFailed;
            } else {
              c.resultStatus = l.TestStatus.TestPassed;
            }
          }
          break;
        case r.TestActionType.Regex:
          c.expectedValue = 'expression';
          c.actionPhrase = r.TestResultPhrase.MatchedRegex;
          if (!i) {
            c.resultStatus = l.TestStatus.TestFailed;
            c.actualValueOrError = r.TestRunConstants.ProvideValidRegexError;
            break;
          }
          try {
            let t;
            let n = i;
            n = n.replace(/^\//, '').replace(/\/$/, '');
            if (n.endsWith('/g')) {
              t = 'g';
              n = n.replace(/\/g$/, '');
            }
            if (n.endsWith('/i')) {
              t = 'i';
              n = n.replace(/\/i$/, '');
            }
            var p = new RegExp(n, t);
            c.resultStatus = p.test(e) ? l.TestStatus.TestPassed : l.TestStatus.TestFailed;
            if (c.resultStatus === l.TestStatus.TestFailed) {
              c.actionPhrase = r.TestResultPhrase.DidNotMatchRegex;
              c.expectedValue = i;
            }
          } catch (e) {
            c.actualValueOrError = r.TestRunConstants.RegexParseError;
            c.resultStatus = l.TestStatus.TestFailed;
          }
          break;
        case r.TestActionType.Schema:
          c.expectedValue = '';
          try {
            c.actionPhrase = r.TestResultPhrase.SchemaIsValid;
            if (!i) {
              c.resultStatus = l.TestStatus.TestFailed;
              c.actualValueOrError = r.TestRunConstants.ProvideValidSchemaError;
              break;
            }
            let t = new (require('ajv'))({
              allErrors: true
            });
            (0, s.default)(t);
            let o = i;
            if (typeof o === r.TestRunConstants.String) {
              o = JSON.parse(o);
            }
            let u = e;
            if (typeof u === r.TestRunConstants.ObjectType) {
              u = JSON.parse(a.stringify(e));
            }
            if (typeof u === r.TestRunConstants.String) {
              u = JSON.parse(e);
            }
            let p = t.validate(o, u);
            c.resultStatus = p ? l.TestStatus.TestPassed : l.TestStatus.TestFailed;
            if (t.errors) {
              c.errorDetails = JSON.stringify(t.errors, null, 2);
            }
            if (c.resultStatus == l.TestStatus.TestFailed) {
              c.actualValueOrError = r.TestRunConstants.ValidationFailed;
            }
          } catch (e) {
            c.actualValueOrError = `${r.TestRunConstants.SchemaValidationError} - ${e.message}`;
            c.resultStatus = l.TestStatus.TestFailed;
            c.errorDetails = c.actualValueOrError;
          }
          break;
        case r.TestActionType.LessThan:
          c.resultStatus = e < i ? l.TestStatus.TestPassed : l.TestStatus.TestFailed;
          break;
        case r.TestActionType.LessThanOrEqual:
          c.resultStatus = e <= i ? l.TestStatus.TestPassed : l.TestStatus.TestFailed;
          break;
        case r.TestActionType.GreaterThan:
          c.resultStatus = e > i ? l.TestStatus.TestPassed : l.TestStatus.TestFailed;
          break;
        case r.TestActionType.GreaterThanOrEqual:
          c.resultStatus = e >= i ? l.TestStatus.TestPassed : l.TestStatus.TestFailed;
          break;
        case r.TestActionType.Count:
          c.actionPhrase = r.TestResultPhrase.CountIs;
          if (o && o.includes(r.TestRunConstants.JSON)) {
            let t = typeof e == r.TestRunConstants.ObjectType ? e : JSON.parse(e);
            if (Array.isArray(t)) {
              let e = t.length;
              c.actionPhrase = r.TestResultPhrase.ArrayCountIs;
              c.resultStatus = e == i ? l.TestStatus.TestPassed : l.TestStatus.TestFailed;
              c.actualValueOrError = c.resultStatus == l.TestStatus.TestFailed ? `${r.TestResultPhrase.CountIs} ${e}` : '';
            } else if (t instanceof Object) {
              c.actionPhrase = r.TestResultPhrase.PropertyCountIs;
              let e = Object.keys(t).length;
              c.resultStatus = e == i ? l.TestStatus.TestPassed : l.TestStatus.TestFailed;
              c.actualValueOrError = c.resultStatus == l.TestStatus.TestFailed ? `${r.TestResultPhrase.CountIs} ${e}` : '';
            } else {
              c.resultStatus = l.TestStatus.TestFailed;
              c.actualValueOrError = r.TestRunConstants.NotObjectOrArrayError;
            }
          } else if (o && o.includes(r.TestRunConstants.XML)) {
            c.actualValueOrError = r.TestRunConstants.NotImplementedYet;
          } else {
            c.actualValueOrError = `${r.TestRunConstants.CountUnsupportedContentType} ${o}`;
          }
      }
    } catch (e) {
      c.actualValueOrError = r.TestRunConstants.ErrorOccurred;
    }
    return c;
  }
  static async xmlToJson(e) {
    if (e === undefined) {
      return '';
    }
    if (f) {
      return f;
    }
    let t = await u.CommonUtil.xmlToJson(e);
    f = t;
    return t;
  }
  static isJson(e, t) {
    var n = false;
    if (e && (e.startsWith('{') || e.startsWith('['))) {
      n = true;
    }
    if (t && t.includes(r.TestRunConstants.JSON)) {
      n = true;
    }
    return n;
  }
  static isXmlContentType(e) {
    var t = false;
    if (e && e.includes(r.TestRunConstants.XML)) {
      t = true;
    }
    return t;
  }
  static shortenActualValue(e) {
    if (e && e.length > 300) {
      return r.TestRunConstants.ActualValueTooBigMessage;
    } else {
      return e;
    }
  }
  static parseAndQueryJson(e, t) {
    if (e && t && (e.startsWith('{') || e.startsWith('['))) {
      try {
        var n = a.parse(e);
        return this.evaluateJsonQuery(t, n);
      } catch (e) {
        return;
      }
    }
  }
  static evaluateJsonQuery(e, t) {
    if ((e = e.trim()) == r.QueryInputKeywords.JSON || e == r.QueryInputKeywords.JsonPrefix || !e) {
      return t;
    }
    e = e.startsWith(`${r.QueryInputKeywords.JSON}[`) ? e.replace(r.QueryInputKeywords.JSON, '') : e.replace(r.QueryInputKeywords.JsonPrefix, '');
    let n = this.splitJsonPath(e);
    for (var i = 0; i < n.length; i++) {
      let e = n[i];
      if (e.includes('["') || e.includes("['")) {
        let n = e.includes('["') ? '"' : "'";
        let i = (a = e.split(`[${n}`))[1].replace(`${n}]`, '');
        t = a[0] ? t[a[0]][i] : t[i];
      } else if (e.includes('[')) {
        var a;
        let n = (a = e.split('['))[1].replace(']', '');
        if (Array.isArray(t) && a[0]) {
          t = t.flatMap((e) => e[a[0]]);
          a[0] = '';
        }
        if (u.CommonUtil.isNumeric(n)) {
          if (n.startsWith('-')) {
            let e = parseInt(n.replace('-', ''));
            t = a[0] ? t[a[0]][t[a[0]].length - e] : t[t.length - e];
          } else {
            t = a[0] ? t[a[0]][n] : t[n];
          }
        } else {
          t = n == '*' ? (a[0] ? t[a[0]] : t) : this.filterArrayByExpression(t, n, a[0]);
        }
      } else {
        t = Array.isArray(t) ? (t.length > 1 ? t.map((e) => e[n[i]]) : t[0][n[i]]) : t[n[i]];
      }
    }
    return t;
  }
  static filterArrayByExpression(e, t, n) {
    let i = (t = t.replace(/"/g, '')).split('=');
    if (t.includes(r.ScriptApiConstants.NotEqualTo)) {
      i = t.split(r.ScriptApiConstants.NotEqualTo).map((e) => e.trim());
      e = n ? e[n].filter((e) => e[i[0]] !== i[1]) : e.filter((e) => e[i[0]] !== i[1]);
    } else if (t.includes(r.ScriptApiConstants.FilterOpGreaterThanOrEqual)) {
      i = t.split(r.ScriptApiConstants.FilterOpGreaterThanOrEqual).map((e) => e.trim());
      e = n ? e[n].filter((e) => e[i[0]] >= i[1]) : e.filter((e) => e[i[0]] >= i[1]);
    } else if (t.includes(r.ScriptApiConstants.FilterOpGreaterThan)) {
      i = t.split(r.ScriptApiConstants.FilterOpGreaterThan).map((e) => e.trim());
      e = n ? e[n].filter((e) => e[i[0]] > i[1]) : e.filter((e) => e[i[0]] > i[1]);
    } else if (t.includes(r.ScriptApiConstants.FilterOpLessThanOrEqual)) {
      i = t.split(r.ScriptApiConstants.FilterOpLessThanOrEqual).map((e) => e.trim());
      e = n ? e[n].filter((e) => e[i[0]] <= i[1]) : e.filter((e) => e[i[0]] <= i[1]);
    } else if (t.includes(r.ScriptApiConstants.LessThan)) {
      i = t.split(r.ScriptApiConstants.LessThan).map((e) => e.trim());
      e = n ? e[n].filter((e) => e[i[0]] < i[1]) : e.filter((e) => e[i[0]] < i[1]);
    } else if (t.includes(r.ScriptApiConstants.Contains)) {
      i = t.split(r.ScriptApiConstants.Contains).map((e) => e.trim());
      e = n ? e[n].filter((e) => e[i[0]].includes(i[1])) : e.filter((e) => e[i[0]].includes(i[1]));
    } else if (t.includes(r.ScriptApiConstants.FilterOpStartsWith)) {
      i = t.split(r.ScriptApiConstants.FilterOpStartsWith).map((e) => e.trim());
      e = n
        ? e[n].filter((e) => e[i[0]].startsWith(i[1]))
        : e.filter((e) => e[i[0]].startsWith(i[1]));
    } else if (t.includes(r.ScriptApiConstants.FilterOpEndsWith)) {
      i = t.split(r.ScriptApiConstants.FilterOpEndsWith).map((e) => e.trim());
      e = n ? e[n].filter((e) => e[i[0]].endsWith(i[1])) : e.filter((e) => e[i[0]].endsWith(i[1]));
    } else if (t.includes(r.ScriptApiConstants.FilterOpEqual) || t.includes(r.ScriptApiConstants.FilterOpDoubleEqual)) {
      i = t.split(/==|=/).map((e) => e.trim());
      e = n ? e[n].filter((e) => e[i[0]] == i[1]) : e.filter((e) => e[i[0]] == i[1]);
    }
    return e;
  }
  static splitJsonPath(e) {
    let t = [];
    let n = (e = e.replace(/\]\[/g, '].[')).split('.');
    for (let e = 0; e < n.length; e++) {
      let i = n[e];
      if (i.includes('[') && !i.includes(']')) {
        let t = e + 1;
        while (t < n.length && ((i = i + '.' + n[t]), !n[t].includes(']'))) {
          t++;
        }
        e = t;
      }
      t.push(i);
    }
    return t;
  }
  static splitQueryAndFilter(e) {
    let t = '';
    let n = '';
    if (e.includes('|')) {
      let i = e.indexOf('|');
      let r = e.substring(0, i);
      t = e.substring(i + 1);
      n = r?.trim();
    } else {
      n = e;
    }
    return {
      customInput: n,
      filterString: t
    };
  }
  static async resolveTestSourceValue(e, t, n, i, s, c) {
    if (!n) {
      return;
    }
    let u = this.splitQueryAndFilter(n);
    let l = u.filterString;
    if ((n = u.customInput).startsWith(r.QueryInputKeywords.HeaderPrefix)) {
      let i = n.replace(r.QueryInputKeywords.HeaderPrefix, '');
      let a = t.headers.find((e) => e.name.toLowerCase() == i.toLowerCase());
      let u = a?.value;
      u = await o.FilterApplier.applyFilters(u, l, s, c, e, t);
      return u;
    }
    if (n.startsWith(r.QueryInputKeywords.CookieHeader)) {
      let i = n.replace(r.QueryInputKeywords.CookieHeader, '');
      let a = t.cookies.find((e) => e.name.toLowerCase() == i.toLowerCase());
      let u = a?.value;
      u = await o.FilterApplier.applyFilters(u, l, s, c, e, t);
      return u;
    }
    if (n == r.QueryInputKeywords.TextKeyword) {
      let n = t.responseText;
      n = await o.FilterApplier.applyFilters(n, l, s, c, e, t);
      return n;
    }
    if (n == r.QueryInputKeywords.NullKeyword) {
      return null;
    }
    if (n == r.QueryInputKeywords.DeleteKeyword) {
      return r.QueryInputKeywords.DeleteKeyword;
    }
    if (!n.startsWith(r.QueryInputKeywords.JSON)) {
      return n;
    }
    let p = t.responseText;
    if (this.isXmlContentType(i)) {
      p = await this.xmlToJson(t.responseText);
    }
    let d = this.parseAndQueryJson(p, n);
    if (l) {
      let n;
      if (typeof d != r.TestRunConstants.String && d) {
        n = a.stringify(d);
        n = JSON.parse(n);
      } else {
        n = d;
      }
      d = await o.FilterApplier.applyFilters(n, l, s, c, e, t);
    }
    return d;
  }
  static async setEnvVariable(e, t, n) {
    var i = {
      resultStatus: l.TestStatus.TestFailed,
      actualValueOrError: r.TestRunConstants.UnableToSetEnv,
      actionPhrase: 'action'
    };
    try {
      if (e == r.TestRunConstants.DoNotSetValue) {
        i.resultStatus = l.TestStatus.TestPassed;
        return i;
      }
      let a = t.value?.trim();
      if (e === undefined || !t.custom) {
        let e = t.custom ? ` - ${t.custom}` : '';
        i.actualValueOrError = r.TestRunConstants.UnableToParseInputQuery + e;
        return i;
      }
      if (!a) {
        i.actualValueOrError = r.TestRunConstants.EnterVariableNameError;
        return i;
      }
      let s;
      let o = (0, p.getVariablePlaceholderRegex)(undefined, true, true, true).exec(a);
      if (!o) {
        i.actualValueOrError = r.TestRunConstants.VariableFormatIncorrect;
        return i;
      }
      let u = o.groups ? o.groups.var : '';
      let f = o.groups ? o.groups.scope : '';
      let m = false;
      if (f) {
        switch (f) {
          case r.EnvScope.GlobalScope:
            s = h.EnvironmentStore.getGlobalEnvironment();
            break;
          case r.EnvScope.LocalScope:
            s = h.EnvironmentStore.getLocalEnvironment();
            if (s) {
              let e = c.LocalEnvironmentStore.getById(s._id);
              if (e) {
                s = e;
              }
            }
            m = true;
            break;
          case r.EnvScope.ACTIVE:
            s = h.EnvironmentStore.getDefaultEnvironment();
            break;
          case r.EnvScope.CollectionScope:
            if (n) {
              s = h.EnvironmentStore.getById(n);
            }
        }
      } else {
        s = h.EnvironmentStore.getEnvironmentByIdOrDefault(n);
      }
      if (!s) {
        i.actualValueOrError = f ? r.TestRunConstants.EnableEnvironmentFirstError.replace('###', f) : r.TestRunConstants.CreateEnvironmentFirstError;
        d.Logger.logError(`\n${i.actualValueOrError}\n`);
        return i;
      }
      s.data = s.data || [];
      e = h.EnvironmentStore.valueToString(e);
      let v = s.data.findIndex((e) => e.name == u);
      if (e === r.QueryInputKeywords.DeleteKeyword) {
        if (v >= 0) {
          s.data.splice(v, 1);
        }
      } else if (v > -1) {
        s.data[v].value = e;
      } else {
        s.data.push({
          name: u,
          value: e
        });
      }
      if (m) {
        await c.LocalEnvironmentStore.syncEnvironmentVariables(s._id, s.name, s.data, s.envFile);
      } else {
        await h.EnvironmentStore.updateEnvironmentData(s._id, s.data, s.envFile);
      }
      i.resultStatus = l.TestStatus.TestPassed;
      return i;
    } catch (e) {
      d.Logger.logError(`${r.TestRunConstants.SetEnvError} ${e.message}`);
      i.actualValueOrError = r.TestRunConstants.ErrorOccurred;
      return i;
    }
  }
};
