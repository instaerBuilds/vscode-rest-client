var __createBinding =
  (this && this.__createBinding) ||
  (Object.create
    ? function (e, t, n, i = n) {
        var r = Object.getOwnPropertyDescriptor(t, n);
        if (!r || !!('get' in r ? !t.__esModule : r.writable || r.configurable)) {
          r = {
            enumerable: true,
            get: function () {
              return t[n];
            }
          };
        }
        Object.defineProperty(e, i, r);
      }
    : function (e, t, n, i = n) {
        e[i] = t[n];
      });
var __setModuleDefault =
  (this && this.__setModuleDefault) ||
  (Object.create
    ? function (e, t) {
        Object.defineProperty(e, 'default', {
          enumerable: true,
          value: t
        });
      }
    : function (e, t) {
        e.default = t;
      });
var __importStar =
  (this && this.__importStar) ||
  function (e) {
    if (e && e.__esModule) {
      return e;
    }
    var t = {};
    if (e != null) {
      for (var n in e) {
        if (n !== 'default' && Object.prototype.hasOwnProperty.call(e, n)) {
          __createBinding(t, e, n);
        }
      }
    }
    __setModuleDefault(t, e);
    return t;
  };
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
exports.CommonUtil = undefined;
const o = __importStar(require('path'));
const c = __importDefault(require('url'));
const u = require('../core/app-constants.js');
const l = require('../models/request-model.js');
const p = require('./data-file-util.js');
const d = require('../core/logger.js');
const h = require('fast-xml-parser');
const f = require('./shared-constants.js');
var m = require('json-bigint');
const v = 'base64';
const b = 'rest-client.json';
const y = 'restClientActivity.json';
const g = 'restClientCollection.json';
const w = 'restClientEnvironment.json';
const k = 'restClientResponses.json';
const j = 'restClientLocalEnvironment.json';
const x = {
  name: 'Accept',
  value: '*/*'
};
const E = {
  name: 'User-Agent',
  value: 'VSCode REST Client'
};
class S {
  static getMethodOptions(e) {
    let t = [];
    if (e) {
      t = e.split(',').map((e) => e.trim().toUpperCase());
    }
    let n = this.deepClone(this.defaultMethods);
    n.push(...t);
    n.push('CUSTOM');
    n = [...new Set(n)];
    return n;
  }
  static encodeBase64(e) {
    if (e) {
      return Buffer.from(e).toString(v);
    } else {
      return '';
    }
  }
  static decodeBase64(e) {
    if (e) {
      return Buffer.from(e, v).toString();
    } else {
      return '';
    }
  }
  static isProjectDataFile(e) {
    return !!o.default.basename(e).startsWith('vrc_') || this.projectFileNames.some((t) => e.includes(t));
  }
  static getConfigFilePath(e) {
    return (0, o.join)(e, b);
  }
  static getActivityFilePath(e) {
    return (0, o.join)(e, y);
  }
  static getCollectionFilePath(e) {
    return (0, o.join)(e, g);
  }
  static getEnvironmentFilePath(e) {
    return (0, o.join)(e, w);
  }
  static getResponsesFilePath(e) {
    return (0, o.join)(e, k);
  }
  static getLocalEnvironmentFilePath(e) {
    return (0, o.join)(e, j);
  }
  static getTempFilesDirPath(e) {
    return (0, o.join)(e, 'files');
  }
  static getResponseFilesDirPath(e) {
    return (0, o.join)(e, 'res-files');
  }
  static stripUrlProtocol(e) {
    e &&= e.replace('http://', '').replace('https://', '').replace('www.', '');
    return e;
  }
  static escapeHtml(e) {
    e = e.replace(/\&/g, '&amp;').replace(/"/g, '&quot;');
    return (0, f.escapeAngleBrackets)(e);
  }
  static escapeHtmlText(e) {
    if (e) {
      return e.replace(/\&/g, '&amp;').replace(/\</g, '&lt;');
    } else {
      return e;
    }
  }
  static escapeLessThan(e) {
    if (e) {
      return (e = e.replace(/</g, '\\<'));
    } else {
      return e;
    }
  }
  static normalizeDefaultHeaders(e, t = true) {
    if (t) {
      if (!e.headers.find((e) => e.name.toLowerCase() == 'accept')) {
        let t = x;
        e.headers.push({
          name: t.name,
          value: t.value,
          isDisabled: true
        });
      }
      if (!e.headers.find((e) => e.name.toLowerCase() == 'user-agent')) {
        let t = E;
        e.headers.push({
          name: t.name,
          value: t.value,
          isDisabled: true
        });
      }
    }
    if (e.headers) {
      e.headers = e.headers.filter(
        (e) => e.name !== 'Accept' || !!e.isDisabled || e.value !== '*/*'
      );
      e.headers = e.headers.filter(
        (e) => e.name !== 'User-Agent' || !!e.isDisabled || !e.value?.startsWith('VSCode REST Client')
      );
    }
  }
  static getHeadersWithDefaults(e) {
    if (!e) {
      return this.defaultHeaders;
    }
    let t = this.deepClone(e);
    for (let e = this.defaultHeaders.length - 1; e >= 0; e--) {
      const n = this.defaultHeaders[e];
      if (t.every((e) => e.name.toLowerCase() != n.name.toLowerCase())) {
        t.unshift(n);
      }
    }
    return t;
  }
  static normalizeSpaces(e) {
    return e.replace(/[\u202F\u00A0]/g, ' ');
  }
  static normalizeSpacesDeep(e) {
    if (!e) {
      return e;
    }
    if (typeof e == 'string') {
      let t = e;
      return this.normalizeSpaces(t);
    }
    var t = JSON.stringify(e);
    t = this.normalizeSpaces(t);
    return JSON.parse(t);
  }
  static delayMs(e) {
    return new Promise((t) => setTimeout(t, e));
  }
  static getContentTypeForExtension(e) {
    if (e) {
      e = e.toLowerCase();
      for (const t of u.fileExtensionMap) {
        if (t.key === e) {
          return t.value;
        }
      }
    }
  }
  static getExtensionForContentType(e) {
    if (!e) {
      return 'txt';
    }
    e = e.toLowerCase();
    for (const t of u.fileExtensionMap) {
      if (e.includes(t.value)) {
        return t.key;
      }
    }
    return 'txt';
  }
  static objectToNameValueArray(e) {
    let t = [];
    if (!e) {
      return t;
    }
    for (const n in e) {
      t.push({
        name: n,
        value: e[n] ?? ''
      });
    }
    return t;
  }
  static getValueIgnoreCase(e, t) {
    let n;
    if (e) {
      for (const i in e) {
        if (i.toLowerCase() === t.toLowerCase()) {
          n = e[i];
          break;
        }
      }
    }
    return n;
  }
  static getFileExtensionWithDot(e) {
    var t = e.lastIndexOf('.');
    if (t < 0) {
      return '';
    } else {
      return e.substring(t);
    }
  }
  static getDateDiffInDays(e, t) {
    const n = Math.abs(e.getTime() - t.getTime());
    return Math.round(n / 86400000);
  }
  static getDateDiffInHours(e, t) {
    const n = Math.abs(e.getTime() - t.getTime());
    return Math.round(n / 3600000);
  }
  static getDateDiffInMinutes(e, t) {
    const n = Math.abs(e.getTime() - t.getTime());
    return Math.round(n / 60000);
  }
  static getDateDiffInMs(e, t) {
    return Math.abs(e.getTime() - t.getTime());
  }
  static getTimeDiffInSeconds(e, t) {
    let n = (t - e) / 1000;
    return Math.abs(n);
  }
  static addMillisecondsToIsoDate(e, t) {
    var n = new Date(e);
    n.setMilliseconds(n.getMilliseconds() + t);
    return n.toISOString();
  }
  static isEmptyOrAllFalsy(e) {
    if (!e) {
      return true;
    }
    if (Object.keys(e).length === 0) {
      return true;
    }
    for (var t in e) {
      if (e[t]) {
        return false;
      }
    }
    return true;
  }
  static deepClone(e) {
    return JSON.parse(JSON.stringify(e));
  }
  static isValidUrl(e) {
    try {
      new c.default.URL(e.trim());
      return true;
    } catch (e) {
      return false;
    }
  }
  static isNumeric(e) {
    return !isNaN(e);
  }
  static toRelativePath(e, t) {
    if (t) {
      if (o.default.isAbsolute(t) && e) {
        return o.default.relative(e, t);
      } else {
        return t;
      }
    } else {
      return t ?? '';
    }
  }
  static toAbsolutePath(e, t) {
    if (t) {
      if (o.default.isAbsolute(t)) {
        return t;
      } else if (e) {
        return o.default.join(e, t.replace(/\\/g, '/'));
      } else {
        return t;
      }
    } else {
      return t ?? '';
    }
  }
  static getProjectRelativePath(e) {
    if (p.DataFileUtil.filePathsBaseDir) {
      return S.toRelativePath(p.DataFileUtil.filePathsBaseDir, e);
    } else {
      return e ?? '';
    }
  }
  static getProjectAbsolutePath(e) {
    if (p.DataFileUtil.filePathsBaseDir) {
      return S.toAbsolutePath(p.DataFileUtil.filePathsBaseDir, e);
    } else {
      return e ?? '';
    }
  }
  static getRequestDomId(e) {
    if (e) {
      return `req_${e}`;
    } else {
      return '';
    }
  }
  static getCollectionDomId(e) {
    return `col_${e}`;
  }
  static getFolderDomId(e, t) {
    return `fol_${e}_${t}`;
  }
  static async xmlToJson(e, t = false) {
    if (!e) {
      return '';
    }
    var n = new h.XMLParser({
      ignoreAttributes: false,
      attributeNamePrefix: '_'
    });
    var i = await n.parse(e);
    if (t) {
      d.Logger.logLine('\nXml to JSON:');
      d.Logger.logJson(i);
    }
    return m.stringify(i);
  }
}
exports.CommonUtil = S;
S.projectFileNames = [b, y, g, w];
S.globalStorageFileNames = [k, j];
S.sortNumStep = 10000;
S.macOsBodyClass = process.platform == 'darwin' ? 'mac-os' : '';
S.isWindowsPlatform = process.platform === 'win32';
S.maxHistoryEntries = 100;
S.maxSidebarNameLength = 25;
S.createNewCollectionId = 'createnew';
S.defaultMethod = l.DEFAULT_HTTP_METHOD;
S.defaultMethods = ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'HEAD', 'OPTIONS', 'PROPFIND'];
S.defaultHeaders = [x, E];
