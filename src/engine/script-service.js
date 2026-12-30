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
exports.ScriptService = undefined;
const r = require('../core/collection-store.js');
const a = require('./test-runner.js');
const s = require('./script-package-manager.js');
const o = require('../utils/common-util.js');
const c = require('../core/app-constants.js');
const u = require('../utils/file-util.js');
const l = require('../core/logger.js');
const p = require('./filter-applier.js');
const d = require('./request-helper.js');
const h = require('../core/environment-store.js');
const f = require('./request-executor.js');
const m = require('../models/response-model.js');
const v = __importDefault(require('vm'));
const b = require('./filter-helper.js');
const y = require('../core/cookie-store.js');
var g = require('uuid');
var w = require('crypto-js');
var k = require('url');
var j = require('papaparse');
var x = require('axios');
var E = require('tough-cookie');
var S = require('http');
var T = require('https');
var O = require('assert');
var _ = require('buffer');
var D = require('stream');
var C = require('ajv');
var N = require('ajv-formats');
var A = require('fast-xml-parser');
var R = require('fs');
var F = require('chai');
var I = require('atob');
var P = require('btoa');
var M = x.create({
  httpsAgent: new T.Agent({
    rejectUnauthorized: false,
    requestCert: true
  })
});
class L {
  static async getCollectionScripts(e) {
    if (!e) {
      return;
    }
    let t = this.scriptCache.find((t) => t.colId == e);
    if (t) {
      return t;
    }
    let n = await this.loadCollectionScripts(e);
    let i = {
      colId: e,
      scripts: n
    };
    this.scriptCache.push(i);
    return i;
  }
  static async clearCollectionScripts(e) {
    let t = this.scriptCache.findIndex((t) => t.colId == e);
    if (t != -1) {
      this.scriptCache.splice(t, 1);
    }
  }
  static async applyFilters(t, n, i, r, a, h, x, q, z, B, V) {
    if (!n && !i) {
      return t;
    }
    let U = await this.getCollectionScripts(h);
    let H = b.FilterHelper.getScriptInfo(q.id, h);
    let $ = U?.scripts?.funcList || [];
    let J = U?.scripts?.data || [];
    if (($.length == 0 || J.length == 0) && !i) {
      let e = `${b.ScriptConstants.FilterNotDefinedError.replace('{0}', b.ScriptConstants.ErrorMarker1)} - ${n}`;
      l.Logger.logError(e);
      return e;
    }
    let G = {
      [b.ScriptConstants.UuidModule]: g,
      [b.ScriptConstants.CryptoJsModule]: w,
      [b.ScriptConstants.PapaparseModule]: j,
      [b.ScriptConstants.UrlModule]: k,
      [b.ScriptConstants.AxiosClient]: M,
      [b.ScriptConstants.ToughCookieModule]: E,
      [b.ScriptConstants.HttpModule]: S,
      [b.ScriptConstants.HttpsModule]: T,
      [b.ScriptConstants.AssertModule]: O,
      [b.ScriptConstants.BufferModule]: _,
      [b.ScriptConstants.StreamModule]: D,
      [b.ScriptConstants.AjvModule]: C,
      [b.ScriptConstants.AjvFormatsModule]: N,
      [b.ScriptConstants.FastXmlParserModule]: A,
      [b.ScriptConstants.FsModule]: R,
      [b.ScriptConstants.ChaiModule]: F,
      [b.ScriptConstants.Atob]: I,
      [b.ScriptConstants.Btoa]: P
    };
    let W = function (t) {
      if (!t || !t.endsWith('.js')) {
        l.Logger.logError(b.ScriptConstants.RequirePathInvalidError, t);
        return 0;
      }
      let n = b.FilterHelper.resolveScriptPath(t);
      if (!u.FileUtil.pathExists(n)) {
        l.Logger.logError(b.ScriptConstants.RequirePathNotFoundError, n);
        return 0;
      }
      let i = u.FileUtil.readTextFileSync(n);
      let r = v.default.createContext(K);
      let a = L.rewriteScriptForSandbox(i);
      new v.default.Script(a).runInContext(r, {
        timeout: 60000
      });
      return module.exports;
    };
    let K = {
      tc: {
        getModule: function (e) {
          let t = G[e];
          return t || W(e);
        },
        loadModule: async function (e, t) {
          return await s.ScriptPackageManager.loadPackage(e, t);
        },
        log: function (e, ...t) {
          (t = t || []).unshift(e);
          l.Logger.logScriptMessage(s.SCRIPT_LOG_PREFIX, ...t);
        },
        getVar: function (e) {
          let t = a.find((t) => t.name == e);
          if (t) {
            return t.value;
          } else {
            return '';
          }
        },
        setVar: function (e, t, n) {
          L.setVariableInList(a, e, t, n);
          let i = {
            key: e,
            value: t,
            scope: n
          };
          L.pendingSetVariables.push(i);
        },
        setParam: function (e, t) {
          let n;
          let i = q.url;
          try {
            n = new URL(i);
          } catch (n) {
            q.url = `${i}${i.includes('?') ? '&' : '?'}${e}=${t}`;
            return;
          }
          n.searchParams.set(e, t);
          q.url = n.toString();
        },
        readFile: async function (e, t) {
          return await p.FilterApplier.ReadFile(e, t);
        },
        exec: async function (e) {
          return await p.FilterApplier.Exec('', e, a, []);
        },
        getCookies: async function (e) {
          e &&= await f.RequestExecutor.resolveUrlWithBaseUrl(e, a, h, x);
          return await y.CookieStore.getStoredCookies(e);
        },
        clearCookies: async function (e, t) {
          e &&= await f.RequestExecutor.resolveUrlWithBaseUrl(e, a, h, x);
          await y.CookieStore.removeCookies(e, t);
          if (e) {
            t = t ?? '';
            l.Logger.logScriptMessage(s.SCRIPT_LOG_PREFIX, d.HttpConstants.ClearedCookiesForDomainMessage, e, t);
          } else {
            l.Logger.logScriptMessage(s.SCRIPT_LOG_PREFIX, d.HttpConstants.ClearedAllCookiesMessage);
          }
        },
        setCookie: async function (e, t, n) {
          e &&= await f.RequestExecutor.resolveUrlWithBaseUrl(e, a, h, x);
          await y.CookieStore.SetCookieHeader(e, t, n);
        },
        delay: async function (e) {
          return await new Promise((t) => setTimeout(t, e));
        },
        runRequest: async function (e) {
          await L.applyPendingSetVariables(h);
          if (B) {
            let t = await f.RequestExecutor.sendRequestById(e, B, x);
            if (q.id == e && z && t) {
              z.customResponse = o.CommonUtil.deepClone(t);
            }
            return b.FilterHelper.buildScriptResponse(t);
          }
          l.Logger.logError(c.MiscConstants.RunRequestNotAllowedError);
        },
        skipRequest: function (e) {
          L.skippedRequestIds.push(e);
        },
        test: function (e, t) {
          let n = true;
          try {
            if (typeof t == 'function') {
              if (t() == 0) {
                n = false;
              }
            } else {
              n = t;
            }
          } catch (t) {
            e = `${e} ${b.ScriptConstants.ErrorDetailsSeparator} ${t.message}`;
            n = false;
          }
          z?.customTests.push({
            message: e,
            result: n ? m.TestStatus.TestPassed : m.TestStatus.TestFailed
          });
        },
        info: H,
        request: q,
        response: z
      },
      expect: F.expect,
      assert: F.assert,
      atob: I,
      btoa: P,
      module: module,
      setTimeout
    };
    if (i) {
      try {
        const e = v.default.createContext(K);
        let t = i.script.join('\n');
        let n = this.rewriteScriptForSandbox(t);
        n += '\n';
        n = `(async () => { ${n} })();`;
        const r = new v.default.Script(n);
        await r.runInContext(e, {
          timeout: 60000
        });
      } catch (e) {
        let t = `${b.ScriptConstants.ErrorInScript} - ${e.message}`;
        l.Logger.logError(t);
        this.setScriptError(t, V);
        return t;
      }
    } else {
      let i = false;
      for (const a of J) {
        try {
          if (!a || !a.code || a.funcList.length == 0) {
            continue;
          }
          if (!a.funcList.find((e) => n == e)) {
            continue;
          }
          const s = v.default.createContext(K);
          new v.default.Script(a.code).runInContext(s, {
            timeout: 60000
          });
          let o = module.exports;
          for (const e of o) {
            if (n == e.name) {
              let n = r ? [t, ...r] : [t];
              t = await e.apply(undefined, n);
              i = true;
              break;
            }
          }
        } catch (e) {
          let t = `${b.ScriptConstants.ERROR_PREFIX} ${n} - ${e.message}`;
          l.Logger.logError(t);
          this.setScriptError(t, V);
          return t;
        }
      }
      if (!i) {
        let e = `${b.ScriptConstants.FilterNotDefinedError.replace('{0}', b.ScriptConstants.ErrorMarker2)} - ${n}`;
        l.Logger.logError(e);
      }
    }
    await this.applyPendingSetVariables(h);
    return t;
  }
  static async setScriptError(e, t) {
    if (t) {
      t.message = e;
      t.isError = true;
    }
  }
  static async loadCollectionScripts(e) {
    if (!e) {
      return;
    }
    let t = r.CollectionStore.getById(e);
    if (!t || !t.settings?.scripts) {
      return;
    }
    let n = t.settings.scripts;
    if (n.length != 0) {
      var i = {
        funcList: []
      };
      var a = [];
      for (const e of n) {
        let t = o.CommonUtil.getProjectAbsolutePath(e);
        let n = await u.FileUtil.readTextFile(t);
        if (!n) {
          continue;
        }
        n = this.rewriteScriptForSandbox(n);
        let r = c.scriptModuleExportsRegex.exec(n);
        let s = r?.groups ? r.groups[b.ScriptConstants.FuncListKey] : '';
        if (s) {
          let e = s.split(',').map((e) => e.trim());
          let r = {
            code: n,
            funcList: e,
            filePath: t
          };
          a.push(r);
          i.funcList.push(...e);
        }
      }
      i.data = a;
      return i;
    }
  }
  static rewriteScriptForSandbox(e) {
    if (e) {
      return (e = (e = (e = e.replace(b.ScriptConstants.RequireRegex, b.ScriptConstants.GetModuleCall)).replace(b.ScriptConstants.ConsoleLogRegex, b.ScriptConstants.LogCall)).replace(
        b.ScriptConstants.ConsoleErrorRegex,
        b.ScriptConstants.LogCall
      ));
    } else {
      return '';
    }
  }
  static async applyPendingSetVariables(e) {
    if (L.pendingSetVariables.length == 0) {
      return;
    }
    let t = r.CollectionStore.getById(e);
    let n = t?.settings?.envId;
    for (const e of L.pendingSetVariables) {
      if (e.scope !== c.EnvScope.RequestScope) {
        let t = {
          value: e.scope ? `{{${e.key}, ${e.scope}}}` : `{{${e.key}}}`,
          type: b.ScriptConstants.SetEnvVarType,
          custom: b.ScriptConstants.JsonQueryType,
          action: ''
        };
        await a.TestRunner.setEnvVariable(e.value, t, n);
      }
    }
    L.pendingSetVariables = [];
  }
  static setVariableInList(e, t, n, i) {
    n = h.EnvironmentStore.valueToString(n);
    let r = '';
    if (i == c.EnvScope.LocalScope) {
      r = c.EnvVarConstants.LOCAL_ENV;
    } else if (i == c.EnvScope.GlobalScope) {
      r = c.EnvVarConstants.GLOBAL_ENV;
    } else if (i == c.EnvScope.RequestScope) {
      r = c.EnvVarConstants.RequestScopeVar;
    }
    let a = e.find((e) => e.name == t);
    if (a) {
      if (i) {
        if (i && a.envName == r) {
          a.value = n;
        } else if (i == c.EnvScope.RequestScope) {
          a.value = n;
          a.envName = r;
        }
      } else {
        a.value = n;
      }
    } else {
      e.push({
        name: t,
        value: n,
        envName: r
      });
    }
  }
}
exports.ScriptService = L;
L.scriptCache = [];
L.pendingSetVariables = [];
L.skippedRequestIds = [];
