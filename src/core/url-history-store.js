Object.defineProperty(exports, '__esModule', {
  value: true
});
const i = require('./index.js');
const r = require('../constants.js');
class a {
  static async init(e) {
    this.extensionContext = e;
    var t = await this.getStoredState();
    this.urlHistory = t;
  }
  static async getStoredState() {
    let e = this.extensionContext.workspaceState.get(this.urlHistoryStateKey) || [];
    if (e.length === 0) {
      return this.buildUrlHistoryFromRequests();
    } else {
      return e;
    }
  }
  static async saveStoredState(e) {
    await this.extensionContext.workspaceState.update(this.urlHistoryStateKey, e);
  }
  static async addUrlToHistory(e) {
    if (e) {
      this.urlHistory = this.urlHistory.filter((t) => t !== e);
      this.urlHistory.unshift(e);
      this.urlHistory = this.urlHistory.slice(0, 100);
      await this.saveStoredState(this.urlHistory);
    }
  }
  static async clearUrlHistory(e) {
    this.extensionContext = e;
    this.urlHistory = [];
    await this.saveStoredState(this.urlHistory);
  }
  static buildUrlHistoryFromRequests() {
    let e = i.CollectionStore.getAllRequests();
    let t = i.ActivityStore.getAll();
    let n = [];
    e.push(...t);
    n = e
      .sort(function (e, t) {
        return new Date(t.modified).getTime() - new Date(e.modified).getTime();
      })
      .map((e) => e.url);
    return [...new Set(n)].slice(0, 100);
  }
}
exports.default = a;
a.urlHistoryStateKey = r.GeneralConstants.URL_HISTORY_KEY;
a.urlHistory = [];
