Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.ScriptPackageManager = exports.SCRIPT_LOG_PREFIX = undefined;
const i = require('./live-plugin-manager.js');
const r = require('../core/logger.js');
const a = require('../utils/common-util.js');
const s = require('../core/cache-file-store.js');
const o = require('../core/app-settings.js');
const c = require('../utils/file-util.js');
var u = require('path');
var l = require('events');
var p = require('util');
var d = require('url');
var h = require('crypto');
var f = require('http');
var m = require('fs');
var v = require('buffer');
var b = require('stream');
var y = require('assert');
exports.SCRIPT_LOG_PREFIX = 'Script Log:';
const g = 'Error loading node package:';
const w = 'path';
const k = 'url';
const j = 'crypto';
const x = 'http';
const E = 'util';
const S = 'events';
const T = 'buffer';
const O = 'stream';
const _ = 'fs';
const D = '__dirname';
const C = 'assert';
class N {
  static initPackageManager(e) {
    this.pluginsDirectory = e;
    this.ensurePluginManager();
  }
  static ensurePluginManager() {
    if (!this.pluginManager) {
      const e = this.pluginsDirectory;
      this.pluginManager = new i.PluginManager({
        pluginsPath: e,
        staticDependencies: {
          [w]: u,
          [S]: l,
          [E]: p,
          [k]: d,
          [j]: h,
          [x]: f,
          [T]: v,
          [O]: b,
          [_]: m,
          [D]: __dirname,
          [C]: y
        }
      });
    }
  }
  static async loadPackage(e, n) {
    try {
      let t = this.pluginManager?.alreadyInstalled(e, n);
      if (!t) {
        let t;
        let i = this.findInstalledPlugin(e, n);
        if (i) {
          t = await this.pluginManager?.installFromPath(i.path);
        }
        if (!t) {
          t = await this.pluginManager?.install(e, n);
          if (t) {
            await this.saveData(t, n);
          }
        }
      }
      const i = this.pluginManager?.require(e);
      return i;
    } catch (n) {
      r.Logger.logError(exports.SCRIPT_LOG_PREFIX, `${g} ${e} - ${n.message}`);
    }
  }
  static async saveData(e, t) {
    let n = {
      name: e.name,
      version: t || '',
      path: e.location,
      lastUpdated: new Date().toISOString()
    };
    this.installedPlugins = this.installedPlugins.filter((e) => e.name != n.name);
    this.installedPlugins.push(n);
    if (o.AppSettings.isVscodeExtension) {
      await s.CacheFileStore.saveExtPlugins(this.installedPlugins);
    } else {
      await s.CacheFileStore.saveCliPlugins(this.installedPlugins);
    }
  }
  static findInstalledPlugin(e, t) {
    let n = t || '';
    let i = this.installedPlugins.find((t) => t.name == e && t.version == n);
    if (!i) {
      return;
    }
    if (!c.FileUtil.fileExists(i.path)) {
      return;
    }
    if (!i.path.includes(this.pluginsDirectory)) {
      return;
    }
    let r = new Date(i.lastUpdated);
    let s = new Date();
    if (a.CommonUtil.getDateDiffInDays(s, r) > 30) {
      return undefined;
    } else {
      return i;
    }
  }
}
exports.ScriptPackageManager = N;
N.installedPlugins = [];
N.pluginsDirectory = '';
