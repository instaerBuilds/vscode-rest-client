Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.RequestExecutor = undefined;
const i = require('../core/collection-store.js');
const r = require('../core/environment-store.js');
const a = require('../core/response-store.js');
const s = require('../core/app-constants.js');
const o = require('./filter-helper.js');
const c = require('./pre-request-runner.js');
const u = require('./run-result-helper.js');
const l = require('../models/response-data-model.js');
const p = require('../models/response-model.js');
const d = require('./run-source.js');
const h = require('../core/cookie-store.js');
const f = require('./filter-applier.js');
const m = require('./request-helper.js');
const v = require('../core/logger.js');
const b = require('./random-variable-generator.js');
const g = require('./test-runner.js');
class w {
  static async runPreRequestList(e, t, n, i = d.RunSource.Request) {
    let r = false;
    for (const o of e) {
      if (!(await c.PreRequestRunner.shouldRunPreRequest(o))) {
        continue;
      }
      if (i !== d.RunSource.CliRunCollection && i !== d.RunSource.CliRequest) {
        v.Logger.logLine(`\n${s.RunRequestLog.LogSeparator} ${s.RunRequestLog.RunningPreRequest} ${o.request.name} ${s.RunRequestLog.LogSeparator}`);
      }
      let e = {
        totalTests: 0,
        passed: 0,
        reqId: o.request._id,
        skipped: false
      };
      let p = await this.executeRequest(o.request, t, false, n, i);
      u.RunResultHelper.applyResponseToRunResult(e, p.response, undefined);
      if (p.response) {
        let e = p.response.errorMessage;
        if (e) {
          v.Logger.logLine(`${s.RunRequestLog.PreRequestUrlError}: ${o.request.url}`);
          v.Logger.logLine(e);
        }
        let t = new l.ResponseDataModel(o.request._id, o.request.colId, p.response, p.requestInfo);
        await a.ResponseStore.addItem(t);
      }
      if (r == 0) {
        r = u.RunResultHelper.hasRunResultErrors(e);
      }
    }
    return r;
  }
  static async runPreRequests(e, t, n, r = d.RunSource.Request) {
    let a = i.CollectionStore.getById(e.colId);
    let o = await i.CollectionStore.applyInheritedRunRequests(e, a);
    let u = false;
    let l = c.PreRequestRunner.buildPreRunList(o);
    if (l.isCircularError) {
      if (r !== d.RunSource.CliRunCollection) {
        v.Logger.logLine(s.RunRequestLog.UnableToRunPreRequestsError + o.url);
        v.Logger.logLine(s.RunRequestLog.CircularDependencyError);
      }
    } else {
      u = await w.runPreRequestList(l.preRunList, t, n, r);
    }
    return u;
  }
  static async runPreRequestFilters(e, t, n, i, r) {
    if (t && t.length > 0) {
      for (const a of t) {
        let t = await f.FilterApplier.runScript(a, undefined, n, i, r, e);
        if (t.isError) {
          return t;
        }
      }
    }
  }
  static async runPostResponseFilters(e, t, n, i, r, a) {
    if (t && t.length > 0) {
      for (const s of t) {
        await f.FilterApplier.runScript(s, undefined, n, i, r, e, a);
      }
    }
  }
  static async runPostResponseInlineScripts(e, t, n, i, r, a) {
    if (t && t.length > 0) {
      for (const s of t) {
        await f.FilterApplier.runScript('', s, n, i, r, e, a);
      }
    }
  }
  static async runPreRequestInlineScripts(e, t, n, i, r) {
    if (t && t.length > 0) {
      for (const a of t) {
        let t = await f.FilterApplier.runScript('', a, n, i, r, e);
        if (t.isError) {
          return t;
        }
      }
    }
  }
  static async sendRequestWithPreRequests(e, t, n, i = d.RunSource.Request) {
    return await w.executeRequest(e, t, true, n, i);
  }
  static async executeRequest(e, t, n, a, u = d.RunSource.Request) {
    let l = i.CollectionStore.getById(e.colId);
    let f = l.settings?.envId;
    let k = c.PreRequestRunner.cloneRequestForRun(e);
    k = await i.CollectionStore.resolveRequest(k, l);
    let j = o.FilterHelper.getScriptScopeVars(e._id, e.colId);
    let x = await r.EnvironmentStore.getResolvedVariables(f, a, j);
    let E = await this.runPreRequestFilters(k, k.preReq?.runFilters, t, x, u);
    let S = k.preReq?.inlineScripts ? k.preReq.inlineScripts : [];
    let T = await this.runPreRequestInlineScripts(k, S, t, x, u);
    if ((E && E.isError) || (T && T.isError)) {
      let e = E?.message ?? T?.message ?? '';
      let t = {
        responseResult: new p.ResponseModel()
      };
      t.responseResult.errorMessage = e.replace(s.RunRequestLog.ScriptLabel, s.RunRequestLog.PreRequestScript).replace(s.RunRequestLog.CustomFilter, s.RunRequestLog.PreRequestScript);
      let n = {
        reqUrl: k.url
      };
      return {
        refreshResult: undefined,
        updatedRequest: k,
        response: t.responseResult,
        requestInfo: n
      };
    }
    if (k.preReq?.options?.clearCookies) {
      let e = k.url;
      e = await w.resolveUrlWithBaseUrl(e, x, k.colId, u);
      await h.CookieStore.removeCookies(e);
      if (u !== d.RunSource.CliRunCollection) {
        v.Logger.logLabeledMessage(m.HttpConstants.ClearedCookiesForDomainMessage, e);
      }
    }
    let O = false;
    if (n) {
      O = await w.runPreRequests(e, t, a, u);
    }
    if ((u == d.RunSource.Request || u == d.RunSource.RunCollection) && !!n) {
      v.Logger.logLine('');
      v.Logger.logLine(`${s.RunRequestLog.LogSeparator} ${s.RunRequestLog.RunningRequest} ${s.RunRequestLog.LogSeparator}`);
    }
    if (u == d.RunSource.Request) {
      r.EnvironmentStore.logEnvironmentUsed(f);
    }
    if (n) {
      let e = x.filter((e) => e.envName === s.EnvVarConstants.RequestScopeVar);
      x = await r.EnvironmentStore.getResolvedVariables(f, a, j);
      r.EnvironmentStore.mergeVariables(e, x, s.EnvVarConstants.RequestScopeVar);
    }
    k = await r.EnvironmentStore.replaceVariablesInRequest(k, x, u);
    k.url = await i.CollectionStore.applyBaseUrl(k.url, l, x, u);
    k = b.RandomVariableGenerator.resolveRandomVariables(k);
    k = c.PreRequestRunner.prepareRequestForSend(k);
    let _ = await c.PreRequestRunner.refreshOauth2AccessToken(k, u);
    let D = await t.sendRequest(k, u);
    await g.TestRunner.runTests(k, D.responseResult, f, x, u);
    if (O) {
      D.responseResult.testResults.push({
        message: s.RunRequestLog.PreRequestTestFailedMessage,
        result: p.TestStatus.TestFailed
      });
    }
    await this.runPostResponseFilters(k, k.postReq?.runFilters, t, x, u, D.responseResult);
    let C = k.postReq?.inlineScripts ? k.postReq.inlineScripts : [];
    await this.runPostResponseInlineScripts(k, C, t, x, u, D.responseResult);
    return {
      refreshResult: _,
      updatedRequest: k,
      response: D.responseResult,
      requestInfo: D.sentRequestInfo
    };
  }
  static async sendRequestById(e, t, n) {
    let r = i.CollectionStore.getRequestById(e);
    if (r) {
      return (await w.sendRequestWithPreRequests(r, t, undefined, n)).response;
    }
    v.Logger.logError(s.MiscConstants.RequestNotFoundFromScriptError + e);
  }
  static async sendRequestDirect(e, t) {
    let n = d.RunSource.CliRequest;
    let i = c.PreRequestRunner.cloneRequestForRun(e);
    let r = await t.sendRequest(i, n);
    return {
      refreshResult: undefined,
      updatedRequest: i,
      response: r.responseResult,
      requestInfo: r.sentRequestInfo
    };
  }
  static async resolveUrlWithBaseUrl(e, t, n, a) {
    let s = i.CollectionStore.getById(n);
    e = await r.EnvironmentStore.replaceVariablesInRequest(e, t, a);
    return (e = await i.CollectionStore.applyBaseUrl(e, s, t, a));
  }
}
exports.RequestExecutor = w;
