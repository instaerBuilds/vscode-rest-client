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
exports.CookieStore = undefined;
const r = require('tough-cookie-file-store').FileCookieStore;
const a = __importDefault(require('tough-cookie'));
const s = require('./cache-file-store.js');
exports.CookieStore = class {
  static initialize() {
    var e = new r(s.CacheFileStore.getCookiesFilePath());
    this.sharedCookieJar = new a.default.CookieJar(e);
    this.cookieFileStore = e;
  }
  static getCookieJar() {
    return this.sharedCookieJar;
  }
  static async getStoredCookies(e) {
    if (e) {
      return (await this.sharedCookieJar.getCookies(e)).map((e) => {
        e.expires = e.expires?.toISOString();
        e.creation = e.creation?.toISOString();
        e.lastAccessed = e.lastAccessed?.toISOString();
        return e;
      });
    }
    return (await this.sharedCookieJar.serialize()).cookies;
  }
  static async removeCookies(e, t) {
    if (!e) {
      await this.sharedCookieJar.removeAllCookies();
      return;
    }
    const n = await this.getCookieJar().getCookies(e);
    if (t) {
      var i = n.find((e) => e.key === t);
      if (i) {
        i.expires = new Date(0);
        await this.sharedCookieJar.setCookie(i, e, {
          ignoreError: true
        });
      }
    } else {
      for (const t of n) {
        t.expires = new Date(0);
        await this.sharedCookieJar.setCookie(t, e, {
          ignoreError: true
        });
      }
    }
  }
  static async deleteCookie(e, t) {
    var n = (await this.getStoredCookies()).find((n) => n.key === t && n.domain === e);
    if (n) {
      this.cookieFileStore.removeCookie(e, n.path ?? '/', t, (e) => {});
    }
  }
  static async SetCookieHeader(e, t, n) {
    var i = new a.default.Cookie({
      key: t,
      value: n
    });
    await this.sharedCookieJar.setCookie(i, e, {
      ignoreError: true
    });
  }
  static async setParsedCookie(e, t) {
    await this.sharedCookieJar.setCookie(e, t, {
      ignoreError: true
    });
  }
  static async reloadSidebar() {
    this.sharedCookieJar = new a.default.CookieJar(new r(s.CacheFileStore.getCookiesFilePath()));
  }
};
