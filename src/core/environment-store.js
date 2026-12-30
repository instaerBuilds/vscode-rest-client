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
exports.EnvironmentStore = undefined;
const o = require('../utils/file-util.js');
const c = require('../engine/filter-applier.js');
const u = require('../engine/script-service.js');
const l = __importDefault(require('../io/dotenv-importer.js'));
const p = require('../utils/common-util.js');
const d = require('./app-constants.js');
const h = require('../models/environment-model.js');
const f = require('../utils/data-file-util.js');
const m = require('./local-environment-store.js');
const v = require('../utils/shared-constants.js');
const b = require('./logger.js');
var y = require('json-bigint');
const g = __importStar(require('path'));
class w {
  static setDirectoryPath(e) {
    this.environmentsDir = (0, g.join)(e, d.MiscConstants.environmentsDir);
  }
  static async initStore(e) {
    this.itemList = [];
    this.environmentsDir = (0, g.join)(e, d.MiscConstants.environmentsDir);
    let t = [];
    if (o.FileUtil.fileExists(this.environmentsDir)) {
      t = await o.FileUtil.readDirectory(this.environmentsDir);
    }
    for (const e of t) {
      if (e.startsWith(d.MiscConstants.EnvFilePrefix)) {
        let t = (0, g.join)(this.environmentsDir, e);
        var n = await o.FileUtil.readJsonFile(t);
        if (n) {
          this.itemList.push({
            envModel: n,
            storeFilePath: t
          });
        }
      }
    }
  }
  static getAll() {
    var e = (this.itemList ?? []).map((e) => e.envModel);
    let t = p.CommonUtil.deepClone(e);
    let n = t.find((e) => e.global && !e.local);
    if (n?.sortNum == -1) {
      n.sortNum = -3;
    }
    return t.sort((e, t) => e.sortNum - t.sortNum);
  }
  static getItemCount() {
    return this.itemList?.length ?? 0;
  }
  static getById(e) {
    let t = this.itemList.find((t) => t.envModel._id === e);
    if (t && t.envModel) {
      return p.CommonUtil.deepClone(t.envModel);
    }
  }
  static findByName(e) {
    let t = this.itemList.find((t) => t.envModel.name.toLowerCase() === e.toLowerCase());
    if (t) {
      return p.CommonUtil.deepClone(t.envModel);
    }
  }
  static getEnvironmentByIdOrDefault(e) {
    if (e) {
      return this.getById(e);
    } else {
      return this.getDefaultEnvironment();
    }
  }
  static getDefaultEnvironment() {
    let e = this.itemList.find((e) => e.envModel.default === true);
    if (e && e.envModel) {
      return p.CommonUtil.deepClone(e.envModel);
    }
  }
  static getGlobalEnvironment() {
    if (this.itemList.length === 0) {
      return;
    }
    var e = this.itemList.find((e) => e.envModel.global == 1 && !e.envModel.local);
    if (!e) {
      return;
    }
    return p.CommonUtil.deepClone(e.envModel);
  }
  static async createEnvironment(e, t) {
    let n = new h.EnvironmentModel(e);
    n.sortNum = t;
    if (!this.getDefaultEnvironment()) {
      n.default = true;
    }
    await this.addItem(n);
    return n;
  }
  static hasGlobalEnvironment() {
    return !!this.getGlobalEnvironment();
  }
  static async createGlobalEnvironment(e) {
    let t = new h.EnvironmentModel(e);
    t.sortNum = -2;
    t.global = true;
    await this.addItem(t, d.EnvVarConstants.GlobalEnvName);
    return t;
  }
  static getLocalEnvironment() {
    let e = this.itemList.find((e) => e.envModel.local === true);
    if (e) {
      return p.CommonUtil.deepClone(e.envModel);
    }
  }
  static hasLocalEnvironment() {
    return !!this.getLocalEnvironment();
  }
  static buildFileName(e) {
    let t = this.itemList.map((e) => g.default.basename(e.storeFilePath));
    let n = f.DataFileUtil.getUniqueFileName(e, t);
    return `${d.MiscConstants.EnvFilePrefix}_${n}.json`;
  }
  static async createLocalEnvironment(e) {
    let t = new h.EnvironmentModel(e);
    t.sortNum = -1;
    t.global = true;
    t.local = true;
    await this.addItem(t, d.EnvVarConstants.LocalEnvName);
    return t;
  }
  static async updateEnvironmentData(e, t, n) {
    var i = this.getById(e);
    if (!i) {
      return;
    }
    let r = false;
    if (JSON.stringify(t || []) !== JSON.stringify(i.data || [])) {
      r = true;
    }
    n &&= p.CommonUtil.getProjectRelativePath(n);
    if (i.envFile !== n) {
      r = true;
    }
    if (r) {
      i.data = t || [];
      i.envFile = n;
      await this.refresh(e, i);
    }
  }
  static async renameEnvironment(e, t) {
    let n = this.itemList.find((t) => t.envModel._id === e);
    if (!n || !n.envModel) {
      return;
    }
    if (n.envModel.name === t) {
      return;
    }
    let i = n.storeFilePath;
    n.envModel.name = t;
    let r = this.buildFileName(t);
    let a = (0, g.join)(this.environmentsDir, r);
    await this.saveToFile(e);
    await f.DataFileUtil.renameFile(i, a);
    n.storeFilePath = a;
  }
  static async removeById(e) {
    var t = this.itemList.find((t) => t.envModel._id == e);
    if (t) {
      await f.DataFileUtil.removeIfExists(t.storeFilePath);
      this.itemList = this.itemList.filter((t) => t.envModel._id !== e);
    }
  }
  static async duplicateEnvironment(e, t) {
    var n = this.getById(e);
    let i = `${n.name} Copy`;
    let r = new h.EnvironmentModel(i);
    r.data = n.data;
    r.sortNum = t || 0;
    await this.addItem(r);
    return r;
  }
  static markDefaultEnvironment(e) {
    var t = this.itemList;
    for (const n of t) {
      if (n.envModel._id === e) {
        n.envModel.default = true;
      } else {
        n.envModel.default &&= false;
      }
    }
  }
  static async setDefaultEnvironment(e) {
    var t = this.itemList;
    let n = '';
    for (const i of t) {
      if (i.envModel._id === e) {
        i.envModel.default = true;
      } else if (i.envModel.default) {
        i.envModel.default = false;
        n = i.envModel._id;
      }
    }
    await this.saveToFile(e);
    await this.saveToFile(n);
  }
  static async updateEnvironmentSortNum(e, t) {
    var n = this.getById(e);
    if (n) {
      n.sortNum = t || 0;
      await this.refresh(e, n);
    }
  }
  static mergeVariables(e, t, n) {
    if (e) {
      e.forEach((e) => {
        let i = t.find((t) => t.name === e.name);
        if (i) {
          i.value = e.value;
          i.envName = n;
        } else {
          t.push({
            envName: n,
            ...e
          });
        }
      });
    }
  }
  static getEnvironmentLabel(e) {
    var t = this.getAll();
    let n = '';
    let i = t.find((e) => e.default === true);
    if (i) {
      n = `${i.name} (Active)`;
    }
    if (e && e !== i?._id) {
      let i = t.find((t) => t._id === e);
      if (i) {
        n = `${i.name} (Collection Attached)`;
      }
    }
    return n;
  }
  static logEnvironmentUsed(e) {
    var t = this.getAll();
    let n = '';
    let i = t.find((e) => e.default === true);
    if (i) {
      n = `Environment Used: ${i.name} (Active)`;
    }
    if (e && e !== i?._id) {
      let i = t.find((t) => t._id === e);
      if (i) {
        n = `Environment Used: ${i.name} (Collection Attached)`;
      }
    }
    if (n) {
      b.Logger.logLine(n);
    }
  }
  static async collectActiveVariables(e, t, n) {
    let i = [];
    var r = this.getAll();
    this.mergeVariables(
      [
        {
          name: '@',
          value: ''
        }
      ],
      i,
      ''
    );
    var a = p.CommonUtil.objectToNameValueArray(process.env);
    this.mergeVariables(a, i, d.EnvVarConstants.OsEnvironmentLabel);
    this.mergeVariables(n, i, '');
    var s = r.find((e) => e.global === true && !e.local);
    if (s?.envFile) {
      let e = await this.readEnvFileVariables(s.envFile);
      this.mergeVariables(e?.variables, i, d.EnvVarConstants.GlobalEnvDotenvFileLabel);
    }
    this.mergeVariables(s?.data, i, d.EnvVarConstants.GLOBAL_ENV);
    var o = r.find((e) => e.local === true);
    if (o) {
      let e = m.LocalEnvironmentStore.getById(o._id);
      if (e?.envFile) {
        let t = await this.readEnvFileVariables(e.envFile);
        this.mergeVariables(t?.variables, i, d.EnvVarConstants.LocalEnvDotenvFileLabel);
      }
      this.mergeVariables(e?.data, i, d.EnvVarConstants.LOCAL_ENV);
    }
    let c = r.find((e) => e.default === true);
    if (c?.envFile) {
      let e = await this.readEnvFileVariables(c.envFile);
      this.mergeVariables(e?.variables, i, `${c.name} ${d.EnvVarConstants.DotenvFileSuffix}`);
    }
    this.mergeVariables(c?.data, i, c?.name || '');
    if (e && e !== c?._id) {
      let t = r.find((t) => t._id === e);
      if (t?.envFile) {
        let e = await this.readEnvFileVariables(t.envFile);
        this.mergeVariables(e?.variables, i, `${t.name} ${d.EnvVarConstants.DotenvFileSuffix}`);
      }
      this.mergeVariables(t?.data, i, t?.name || '');
    }
    this.mergeVariables(t, i, '');
    return i;
  }
  static async readEnvFileVariables(e) {
    let t = p.CommonUtil.getProjectAbsolutePath(e);
    let n = await o.FileUtil.readTextFile(t);
    if (!n) {
      return;
    }
    let i = this.ImportEnvFile.importEnvFile(n, d.EnvVarConstants.DotenvEnvName);
    if (i && i.length > 0) {
      return i[0];
    } else {
      return undefined;
    }
  }
  static getScriptScopeVars() {
    var e = [];
    e.push({
      name: d.EnvVarConstants.RequestNameVar,
      value: ''
    });
    e.push({
      name: d.EnvVarConstants.CollectionNameVar,
      value: ''
    });
    e.push({
      name: d.EnvVarConstants.FolderNameVar,
      value: ''
    });
    return e;
  }
  static async getVariablesForScriptEditor(e) {
    let t = this.getScriptScopeVars();
    let n = await this.getResolvedVariables(e, [], t);
    n.forEach((e) => {
      e.value = (0, v.escapeAngleBrackets)(e.value);
    });
    return n;
  }
  static async getResolvedVariables(e, t, n) {
    try {
      var i = await this.collectActiveVariables(e, t, n);
      if (!i || i.length <= 0) {
        return [];
      }
      let r = p.CommonUtil.deepClone(i);
      r.forEach((e) => {
        let t = this.replaceVariablePlaceholders(e.value, r);
        if (t == null) {
          t = '';
        }
        t = typeof t === d.TestRunConstants.ObjectType ? y.stringify(t) : t.toString();
        e.value = t.toString();
      });
      return r;
    } catch (e) {
      return [];
    }
  }
  static replaceVariablePlaceholders(e, t) {
    if (!e) {
      return e;
    }
    try {
      t.forEach((t) => {
        var n = `{{${t.name}}}`;
        var i = new RegExp(n, 'g');
        e = e?.toString().replace(i, t.value);
      });
      var n = t.map((e) => e.name);
      let i = new RegExp(`{{(?:${n.join('|')})+}}`, 'g');
      if (e.toString().match(i)) {
        e = this.replaceVariablePlaceholders(e, t);
      }
    } catch (e) {}
    return e;
  }
  static async resolveRequestVariables(e, t, n) {
    let i = await this.getResolvedVariables(n);
    return await this.replaceVariablesInRequest(e, i, t);
  }
  static async replaceVariablesInRequest(e, t, n) {
    try {
      if (!t || t.length <= 0) {
        return e;
      }
      if (!e) {
        return e;
      }
      var i = JSON.stringify(e);
      i = p.CommonUtil.normalizeSpaces(i);
      let o = await u.ScriptService.getCollectionScripts(e.colId);
      let l = o?.scripts?.funcList || [];
      for (const s of t) {
        if (!i.includes(`${d.EnvVarConstants.VarOpenTag}${s.name}`)) {
          continue;
        }
        var r = (0, v.getVariablePlaceholderRegex)(s.name, true, false, true, l);
        let o = i.match(r);
        if (!o) {
          continue;
        }
        let u = [...new Set(o)];
        for (var a of u) {
          try {
            let r = a.indexOf('|');
            let o = r > -1 ? a.substring(r + 1, a.length) : undefined;
            o = o?.replace(d.EnvVarConstants.VarCloseTag, '');
            let u = new RegExp((0, v.escapeRegExp)(a), 'g');
            let l = s.value;
            l = await c.FilterApplier.applyFilters(l, o, t, n, e);
            l = this.valueToString(l);
            l = l.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, '\\\\n');
            let p = l.toString();
            i = i.replace(u, function () {
              return p;
            });
          } catch (e) {
            b.Logger.logError(`${d.EnvVarConstants.EnvVarError} ${a} - ${e.message}`);
          }
        }
      }
      var s = JSON.parse(i);
      (e.tests || []).forEach((e, t) => {
        if (e.type === d.EnvVarConstants.SetEnvVarTestType && s && s.tests) {
          s.tests[t].value = e.value;
        }
      });
      return s;
    } catch (e) {
      b.Logger.logError(d.EnvVarConstants.UpdateEnvVarsError, e.message);
    }
    return e;
  }
  static valueToString(e) {
    if (e == null) {
      e = '';
    }
    return (e = typeof e === d.TestRunConstants.ObjectType ? y.stringify(e) : e.toString());
  }
  static getLastSortNum() {
    var e = this.getAll();
    let t = 0;
    if (e && e.length > 0) {
      t = e[e.length - 1].sortNum || 0;
    }
    return t;
  }
  static async refresh(e, t) {
    let n = p.CommonUtil.deepClone(t);
    let i = this.itemList.find((t) => t.envModel._id === e);
    if (i) {
      i.envModel = n;
      await this.saveToFile(e);
    }
  }
  static async addItem(e, t = '') {
    let n = p.CommonUtil.deepClone(e);
    let i = '';
    i = t ? this.buildFileName(t) : this.buildFileName(n.name);
    let r = (0, g.join)(this.environmentsDir, i);
    this.itemList.push({
      envModel: n,
      storeFilePath: r
    });
    await this.saveToFile(n._id);
  }
  static async addItems(e, t = false) {
    let n = p.CommonUtil.deepClone(e);
    for (const e of n) {
      if (e.local) {
        await this.addItem(e, d.EnvVarConstants.LocalEnvName);
      } else if (e.global && !e.local) {
        await this.addItem(e, d.EnvVarConstants.GlobalEnvName);
      } else {
        await this.addItem(e);
      }
    }
  }
  static async saveToFile(e) {
    var t = this.itemList.find((t) => t.envModel._id == e);
    if (t) {
      f.DataFileUtil.markWritingToDisk();
      await o.FileUtil.writeJsonFile(t.storeFilePath, t.envModel);
    }
  }
}
exports.EnvironmentStore = w;
w.ImportEnvFile = new l.default();
w.itemList = [];
w.environmentsDir = '';
