Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.OAuthTokenStore = undefined;
const i = require('../utils/data-file-util.js');
const r = require('./environment-store.js');
class a {
  static async initTokenStore(e) {
    this.tokenStorage = e;
    this.tokenList = await this.tokenStorage.getStoredState();
  }
  static async reloadSidebar() {
    this.tokenList = (await this.tokenStorage?.getStoredState()) || [];
  }
  static getAll() {
    return this.tokenList;
  }
  static getById(e) {
    if (!e) {
      return;
    }
    let t;
    if (i.DataFileUtil.saveTokenPerEnvironment) {
      let n = r.EnvironmentStore.getDefaultEnvironment();
      if (!n) {
        return;
      }
      let i = n._id;
      t = this.tokenList.find((t) => t.token_id === e && t.active_env == i);
    } else {
      t = this.tokenList.find((t) => t.token_id === e);
    }
    return t || undefined;
  }
  static async saveAccessToken(e, t) {
    if (!e) {
      return;
    }
    let n;
    t = t || '';
    let a = r.EnvironmentStore.getDefaultEnvironment();
    if (i.DataFileUtil.saveTokenPerEnvironment && a) {
      let t = a._id;
      n = this.tokenList.find((n) => n.token_id == e && n.active_env == t);
    } else {
      n = this.tokenList.find((t) => t.token_id == e);
    }
    if (n) {
      n.access_token = t;
      n.active_env = a?._id || '';
      n.expires_in = 0;
      n.last_updated = new Date().getTime();
    } else {
      let n = {
        access_token: t,
        refresh_token: '',
        expires_in: 0,
        active_env: a?._id || '',
        last_updated: new Date().getTime(),
        token_id: e
      };
      this.tokenList.push(n);
    }
    await this.tokenStorage?.saveStoredState(this.tokenList);
  }
  static async saveTokenDetails(e) {
    if (!e) {
      return;
    }
    if (!e.token_id) {
      return;
    }
    let t;
    t = i.DataFileUtil.saveTokenPerEnvironment
      ? this.tokenList.find((t) => t.token_id == e.token_id && t.active_env == e.active_env)
      : this.tokenList.find((t) => t.token_id == e.token_id);
    if (t) {
      t.access_token = e.access_token;
      t.expires_in = e.expires_in;
      t.last_updated = e.last_updated;
      t.active_env = e.active_env;
      if (e.refresh_token) {
        t.refresh_token = e.refresh_token;
      }
    } else {
      this.tokenList.push(e);
    }
    await this.tokenStorage?.saveStoredState(this.tokenList);
  }
}
exports.OAuthTokenStore = a;
a.tokenList = [];
