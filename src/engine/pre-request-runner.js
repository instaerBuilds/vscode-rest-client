Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.PreRequestRunner = undefined;
const i = require('../core/activity-store.js');
const r = require('../core/collection-store.js');
const a = require('../core/response-store.js');
const s = require('../core/oauth-token-store.js');
const o = require('./pre-request-condition.js');
const c = require('../models/request-model.js');
const u = require('./oauth-helper.js');
const l = require('../utils/shared-constants.js');
const p = require('../utils/common-util.js');
const d = require('./run-source.js');
const h = require('../core/environment-store.js');
const f = require('../core/logger.js');
const m = require('../core/app-constants.js');
class v {
  static async shouldRunPreRequest(e) {
    if (e.condition == o.PreReqCondition.RunAlways) {
      return true;
    }
    if (e.condition == o.PreReqCondition.RunOnce) {
      return !a.ResponseStore.getById(e.request._id);
    }
    if (e.condition == o.PreReqCondition.RunEveryMinutes) {
      let t = parseInt(e.conditionValue || '5');
      let n = this.preRequestRunHistory.find((t) => t.req_id == e.request._id);
      if (n) {
        let e = n.last_run;
        let i = new Date().getTime();
        return (
          p.CommonUtil.getTimeDiffInSeconds(e, i) + 10 > n.expires_in * 60 &&
          ((n.last_run = new Date().getTime()), (n.expires_in = t), true)
        );
      }
      this.preRequestRunHistory.push({
        req_id: e.request._id,
        expires_in: t,
        last_run: new Date().getTime()
      });
      return true;
    }
    if (e.condition == o.PreReqCondition.RunWhenVarEmpty && e.conditionValue) {
      let t = r.CollectionStore.getById(e.request.colId);
      let n = await h.EnvironmentStore.getResolvedVariables(t.settings?.envId);
      let i = e.conditionValue.trim();
      let a = n.find((e) => i == `{{${e.name}}}`);
      return !a || !a.value;
    }
    if (e.condition == o.PreReqCondition.RunWhenVarHasValue && e.conditionValue) {
      try {
        let n = r.CollectionStore.getById(e.request.colId);
        let i = await h.EnvironmentStore.getResolvedVariables(n.settings?.envId);
        var t = e.conditionValue.trim().split('}}');
        let a = t[0].replace('{{', '').trim();
        let s = i.find((e) => a == e.name);
        if (!s || t.length < 2) {
          return false;
        }
        let o = t[1].trim();
        return this.evaluateConditionValue(s.value, o);
      } catch (e) {
        f.Logger.logError(`${m.MiscConstants.PreReqConditionCheckError} - ${e.message}`);
        return false;
      }
    }
    return true;
  }
  static evaluateConditionValue(e, t) {
    if ((t = t.replace(/"/g, '')).includes(m.ScriptApiConstants.NotEqualTo)) {
      let [n, i] = t.split(m.ScriptApiConstants.NotEqualTo).map((e) => e.trim());
      return e != i;
    }
    if (t.includes(m.ScriptApiConstants.FilterOpGreaterThanOrEqual)) {
      let [n, i] = t.split(m.ScriptApiConstants.FilterOpGreaterThanOrEqual).map((e) => e.trim());
      return e >= i;
    }
    if (t.includes(m.ScriptApiConstants.FilterOpGreaterThan)) {
      let [n, i] = t.split(m.ScriptApiConstants.FilterOpGreaterThan).map((e) => e.trim());
      return e > i;
    }
    if (t.includes(m.ScriptApiConstants.FilterOpLessThanOrEqual)) {
      let [n, i] = t.split(m.ScriptApiConstants.FilterOpLessThanOrEqual).map((e) => e.trim());
      return e <= i;
    }
    if (t.includes(m.ScriptApiConstants.LessThan)) {
      let [n, i] = t.split(m.ScriptApiConstants.LessThan).map((e) => e.trim());
      return e < i;
    }
    if (t.includes(m.ScriptApiConstants.Contains)) {
      let [n, i] = t.split(m.ScriptApiConstants.Contains).map((e) => e.trim());
      return e.includes(i);
    }
    if (t.includes(m.ScriptApiConstants.FilterOpStartsWith)) {
      let [n, i] = t.split(m.ScriptApiConstants.FilterOpStartsWith).map((e) => e.trim());
      return e.startsWith(i);
    }
    if (t.includes(m.ScriptApiConstants.FilterOpEndsWith)) {
      let [n, i] = t.split(m.ScriptApiConstants.FilterOpEndsWith).map((e) => e.trim());
      return e.endsWith(i);
    }
    if (t.includes(m.ScriptApiConstants.FilterOpEqual) || t.includes(m.ScriptApiConstants.FilterOpDoubleEqual)) {
      let [n, i] = t.split(/=|==/).map((e) => e.trim());
      return e == i;
    }
    return false;
  }
  static collectPreRunRequests(e, t, n, a) {
    if (!t.preReq) {
      return;
    }
    if (!t.preReq.runRequests) {
      return;
    }
    let s = t.preReq.runRequests;
    for (const t of s) {
      let s;
      s = t.colId == c.HISTORY_COL_ID ? i.ActivityStore.getById(t.reqId) : r.CollectionStore.getRequestById(t.reqId);
      if (s) {
        if (s._id == e._id) {
          n.isCircularError = true;
          break;
        }
        if (a.find((e) => e._id == s._id)) {
          n.isCircularError = true;
          break;
        }
        a.push(s);
        if (s.preReq?.runRequests) {
          this.collectPreRunRequests(e, s, n, a);
        }
        n.preRunList.push({
          request: s,
          condition: t.triggerCondition,
          conditionValue: t.triggerValue
        });
      }
    }
  }
  static buildPreRunList(e) {
    let t = {
      preRunList: [],
      isCircularError: false
    };
    if (!e.preReq) {
      return t;
    }
    if (!e.preReq.runRequests) {
      return t;
    }
    this.collectPreRunRequests(e, e, t, []);
    return t;
  }
  static async refreshOauth2AccessToken(e, t = d.RunSource.Request) {
    let n = {
      isRefreshed: false
    };
    let i = e.auth?.oauth2?.accessToken;
    let r = e.auth?.oauth2?.authId;
    let a = e.auth?.oauth2?.grantType;
    if (!i || !r || !a) {
      return n;
    }
    let o = s.OAuthTokenStore.getById(r);
    if (!o) {
      return n;
    }
    let c = o.last_updated;
    let h = new Date().getTime();
    let f = p.CommonUtil.getTimeDiffInSeconds(c, h);
    let m = o.expires_in;
    if (m == 0) {
      return n;
    }
    if (f + 10 > m) {
      let i;
      i =
        a == l.grantTypeEnum.AuthorizationCode || a == l.grantTypeEnum.AuthorizationCodeWithPkce
          ? await u.OAuthHelper.requestRefreshTokenGrant(e.auth?.oauth2, o.refresh_token, t)
          : a == l.grantTypeEnum.ClientCredentials
            ? await u.OAuthHelper.requestClientCredentialsToken(e?.auth?.oauth2, t)
            : await u.OAuthHelper.requestPasswordGrantToken(e?.auth?.oauth2, t);
      if (i.isError) {
        return n;
      } else {
        await this.saveRefreshedTokenDetails(i, r);
        e.auth.oauth2.accessToken = i.accessToken;
        n.isRefreshed = true;
        return n;
      }
    }
    if (i != o.access_token) {
      e.auth.oauth2.accessToken = o.access_token;
    }
    return n;
  }
  static async saveRefreshedTokenDetails(e, t) {
    if (e.tokenDetails) {
      e.tokenDetails.token_id = t;
      let n = h.EnvironmentStore.getDefaultEnvironment();
      if (n) {
        e.tokenDetails.active_env = n._id;
      }
      await s.OAuthTokenStore.saveTokenDetails(e.tokenDetails);
    }
  }
  static cloneRequestForRun(e) {
    let t = p.CommonUtil.deepClone(e);
    t.headers = p.CommonUtil.getHeadersWithDefaults(t.headers);
    return t;
  }
  static prepareRequestForSend(e) {
    e.headers &&= e.headers.filter((e) => e.isDisabled !== true);
    if (e.body) {
      if (e.body.form && e.body.form.length > 0) {
        e.body.form = e.body.form.filter((e) => e.isDisabled !== true);
      }
      if (e.body.files && e.body.files.length > 0) {
        e.body.files = e.body.files.filter((e) => e.isDisabled !== true);
      }
    }
    if (e.params) {
      e.params
        .filter((e) => e.isPath === true)
        .forEach((t) => {
          e.url = e.url?.replace(`{${t.name}}`, t.value);
        });
    }
    return e;
  }
}
exports.PreRequestRunner = v;
v.preRequestRunHistory = [];
