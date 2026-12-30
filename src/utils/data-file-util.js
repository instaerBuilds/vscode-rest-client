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
exports.DataFileUtil = undefined;
const r = __importDefault(require('slugify'));
const a = require('uuid');
const s = require('./file-util.js');
const o = require('../core/app-settings.js');
var c = undefined;
class u {
  static markWritingToDisk() {
    u.isWritingToDisk = true;
    if (o.AppSettings.isVscodeExtension) {
      clearTimeout(c);
      c = undefined;
      c = setTimeout(() => {
        u.isWritingToDisk = false;
      }, 2000);
    }
  }
  static async renameFile(e, t) {
    u.markWritingToDisk();
    await s.FileUtil.renameFile(e, t);
  }
  static async removeIfExists(e) {
    u.markWritingToDisk();
    await s.FileUtil.removeIfExists(e);
  }
  static getUniqueFileName(e, t) {
    let n = u.slugifyName(e);
    let i = 2;
    let r = n;
    while (t.some((e) => e.includes(`${r}.json`))) {
      r = `${n}-${i}`;
      i++;
    }
    return r;
  }
  static slugifyName(e) {
    const t = {
      replacement: '-',
      remove: undefined,
      lower: true,
      strict: true,
      locale: 'en'
    };
    let n = (0, r.default)(e, t);
    if (n.length > 50) {
      n = n.substring(0, 50);
      if (n.endsWith('-')) {
        n = n.substring(0, n.length - 1);
      }
      return n;
    } else {
      n ||= (0, a.v4)().split('-')[0];
      return n;
    }
  }
}
exports.DataFileUtil = u;
u.isWritingToDisk = false;
u.filePathsBaseDir = '';
u.dataDirectoryPath = '';
u.workspaceFolderPath = '';
