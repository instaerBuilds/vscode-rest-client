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
const o = __importStar(require('vscode'));
const c = require('./import-models.js');
const u = require('./export-models.js');
const l = require('../constants.js');
const p = __importDefault(require('./insomnia-importer.js'));
const d = __importDefault(require('path'));
const h = __importDefault(require('./openapi-importer.js'));
const f = require('../core/index.js');
const m = require('../panels/webview-common.js');
const y = {
  'All files': ['*']
};
class g {
  static registerImportProcessors() {
    this.importProcessor.registerImporter(new p.default());
    this.importProcessor.registerImporter(new h.default());
  }
  static async OpenFile() {
    const e = {
      canSelectMany: true,
      openLabel: 'Open',
      filters: y
    };
    let t = await m.vscodeWindow.showOpenDialog(e);
    if (t && t.length != 0) {
      return t;
    }
  }
  static toExportModelCol(e) {
    var t = new u.CollectionExportModel();
    t.collectionName = e.colName;
    t.requests = e.requests || [];
    t.folders = e.folders || [];
    t.settings = e.settings;
    return t;
  }
  static async exportCollectionToFile(e) {
    try {
      var t = f.CollectionStore.getById(e);
      var n = this.toExportModelCol(t);
      var i = `rest-client-collection_${t.colName}.json`;
      var r = await m.vscodeWindow.showSaveDialog({
        defaultUri: o.Uri.file(i),
        filters: y
      });
      if (r?.fsPath) {
        await f.FileUtil.writeJsonFile(r.fsPath, n);
      }
      return true;
    } catch (e) {
      return false;
    }
  }
  static async importCollection(e) {
    var t = new u.ImportResult();
    try {
      if (!e) {
        return;
      }
      let i = e.fsPath;
      var n = await f.FileUtil.readTextFile(i);
      if (!n) {
        t.isFailed = true;
        return t;
      }
      let r = d.default.basename(i);
      return await this.importParsedCollection(n, r);
    } catch (e) {
      t.isFailed = true;
      return t;
    }
  }
  static async importParsedCollection(e, t) {
    var n = new u.ImportResult();
    try {
      var i = g.importProcessor.importCollection(e, t);
      if (!i || i.length == 0) {
        n.isFailed = true;
        return n;
      }
      let a = 1;
      let s = f.CollectionStore.getMaxSortNum();
      for (const e of i) {
        let t = await f.CollectionStore.createCollection(e.name, s + f.CommonUtil.sortNumStep * a);
        await f.CollectionStore.importCollectionData(t._id, e);
        n.importedIds.push(t._id);
        n.failureCount += e.errorCount;
        a++;
      }
      n.importTypeLabel = `${l.ImportTypes.importCollection} ${i[0].dataProviderName}`;
      return n;
    } catch (e) {
      n.isFailed = true;
      return n;
    }
  }
  static toExportModelEnv(e) {
    var t = new u.EnvironmentExportModel();
    t.environmentName = e.name;
    t.variables = e.data;
    t.envFile = e.envFile;
    if (e.local === true) {
      let n = f.LocalEnvironmentStore.getById(e._id);
      if (n) {
        t.variables = n.data;
        t.envFile = n.envFile;
      }
    }
    t.global = e.global;
    t.local = e.local;
    return t;
  }
  static async exportEnvironmentToFile(e) {
    try {
      var t = f.EnvironmentStore.getById(e);
      if (!t) {
        return false;
      }
      var n = this.toExportModelEnv(t);
      var i = `rest-client-environment_${t.name}.json`;
      var r = await m.vscodeWindow.showSaveDialog({
        defaultUri: o.Uri.file(i),
        filters: y
      });
      if (r?.fsPath) {
        await f.FileUtil.writeJsonFile(r.fsPath, n);
      }
      return true;
    } catch (e) {
      return false;
    }
  }
  static async importEnvFile(e) {
    let t = new u.ImportResult();
    t.importTypeLabel = l.ImportTypes.importEnv;
    try {
      if (!e) {
        return;
      }
      let n = e.fsPath;
      let i = await f.FileUtil.readTextFile(n);
      if (!i) {
        t.isFailed = true;
        return t;
      }
      let r = d.default.basename(n);
      return await this.importParsedEnvironment(i, r);
    } catch (e) {
      t.isFailed = true;
      return t;
    }
  }
  static async importParsedEnvironment(e, t) {
    let n = new u.ImportResult();
    n.importTypeLabel = l.ImportTypes.importEnv;
    try {
      let r = g.importProcessor.importEnvironment(e, t);
      if (r && r.length > 0) {
        n.importTypeLabel = `${l.ImportTypes.importEnv} ${r[0].dataProviderName}`;
      }
      if (!r || r.length == 0) {
        n.isFailed = true;
        return n;
      }
      let a = 1;
      let s = f.EnvironmentStore.getLastSortNum();
      for (const e of r) {
        let t;
        if (e.local) {
          let n = f.EnvironmentStore.getLocalEnvironment();
          let r = e.envFile;
          if (n) {
            t = n;
            var i = f.LocalEnvironmentStore.getById(n._id);
            if (i && i.data && i.data.length > 0) {
              e.variables.unshift(...i.data);
              if (i.envFile) {
                r = i.envFile;
              }
            }
          } else {
            t = await f.EnvironmentStore.createLocalEnvironment(l.Messages.LOCAL_ENV_SUFFIX);
          }
          await f.LocalEnvironmentStore.syncEnvironmentVariables(t._id, l.Messages.LOCAL_ENV_SUFFIX, e.variables, r);
        } else if (e.global) {
          let n = f.EnvironmentStore.getGlobalEnvironment();
          if (n) {
            t = n;
            if (n.data && n.data.length > 0) {
              e.variables.unshift(...n.data);
            }
          } else {
            t = await f.EnvironmentStore.createGlobalEnvironment(l.Messages.GLOBAL_ENV_SUFFIX);
          }
          let i = n?.envFile || e.envFile;
          await f.EnvironmentStore.updateEnvironmentData(t._id, e.variables, i);
        } else {
          t = await f.EnvironmentStore.createEnvironment(e.name, s + f.CommonUtil.sortNumStep * a);
          await f.EnvironmentStore.updateEnvironmentData(t._id, e.variables, e.envFile);
        }
        n.importedIds.push(t._id);
        a++;
      }
      return n;
    } catch (e) {
      n.isFailed = true;
      return n;
    }
  }
}
exports.default = g;
g.importProcessor = new c.ImportProcessor();
g.openApiImportNotSupported = false;
