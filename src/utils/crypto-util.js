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
const r = require('../core/index.js');
const a = require('../core/app-constants.js');
const s = require('../panels/webview-common.js');
const o = require('../constants.js');
const d = 'hex';
exports.default = class {
  static reloadData(e = true) {
    (0, s.executeVscodeCommand)(o.Commands.reloadSidebar, e);
  }
  static logSettings() {
    r.Logger.logLine(o.Messages.DATA_LOADED_FROM + r.DataFileUtil.dataDirectoryPath);
    r.Logger.logLine(o.Messages.SETTINGS_DATA_LABEL);
    r.Logger.logLine(`${a.SettingKeys.saveToWorkspace}: ${r.AppSettings.saveToWorkspace}`);
    r.Logger.logLine(`${a.SettingKeys.workspaceRelativePath}: ${r.AppSettings.workspaceRelativePath}`);
    r.Logger.logLine(`${a.SettingKeys.multiRootWorkspaceName}: ${r.AppSettings.multiRootWorkspaceName}`);
    r.Logger.logLine(`${a.SettingKeys.customLocation}: ${r.AppSettings.customLocation}`);
  }
  static encodeHex(e) {
    if (e) {
      return Buffer.from(e).toString(d);
    } else {
      return '';
    }
  }
  static decodeHex(e) {
    if (e) {
      return Buffer.from(e, d).toString();
    } else {
      return '';
    }
  }
};
