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
exports.FileUtil = undefined;
const r = __importDefault(require('fs-extra'));
const a = __importDefault(require('strip-json-comments'));
class s {
  static async readDirectory(e) {
    return await r.default.readdir(e, {
      encoding: 'utf8'
    });
  }
  static pathExists(e) {
    return r.default.existsSync(e);
  }
  static async removeIfExists(e) {
    try {
      if (this.pathExists(e)) {
        await r.default.remove(e);
      }
    } catch (e) {}
  }
  static async copyFileTo(e, t) {
    await r.default.copyFile(e, t);
  }
  static async writeTextFile(e, t) {
    await r.default.ensureFile(e);
    await r.default.writeFile(e, t);
  }
  static async writeJsonFile(e, t, n = 4) {
    let i;
    if (n != 0) {
      i = n;
    }
    await r.default.ensureFile(e);
    await r.default.writeFile(e, JSON.stringify(t, null, i));
  }
  static async readJsonFile(e) {
    try {
      return await r.default.readJson(e);
    } catch (e) {
      return;
    }
  }
  static async readJsoncFile(e) {
    try {
      var t = await s.readTextFile(e);
      if (t) {
        return JSON.parse((0, a.default)(t));
      } else {
        return undefined;
      }
    } catch (e) {
      return;
    }
  }
  static async readTextFile(e) {
    try {
      return await r.default.readFile(e, 'utf8');
    } catch (e) {
      return;
    }
  }
  static readTextFileSync(e) {
    try {
      return r.default.readFileSync(e, 'utf8');
    } catch (e) {
      return;
    }
  }
  static async readBinaryFile(e) {
    try {
      return await r.default.readFile(e);
    } catch (e) {
      return;
    }
  }
  static async ensureDirectory(e) {
    try {
      if (!r.default.existsSync(e)) {
        await r.default.ensureDir(e);
      }
    } catch (e) {}
  }
  static async renameFile(e, t) {
    try {
      await r.default.rename(e, t);
    } catch (e) {}
  }
  static async moveFile(e, t) {
    try {
      await r.default.move(e, t, {
        overwrite: true
      });
    } catch (e) {}
  }
  static fileExists(e) {
    return r.default.existsSync(e);
  }
  static async emptyDirectory(e) {
    try {
      if (r.default.existsSync(e)) {
        await r.default.emptyDir(e);
      }
    } catch (e) {}
  }
}
exports.FileUtil = s;
