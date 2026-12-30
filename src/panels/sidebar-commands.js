Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.getTimeAgoText = exports.SidebarMessages = exports.SidebarCommands = undefined;
exports.SidebarCommands = {
  SIDEBAR_DELETE_REQUEST: 'delete-request',
  SIDEBAR_SAVE_TO_COLLECTION: 'saveto-col',
  SIDEBAR_NEW_REQUEST: 'newrequest',
  renameRequest: 'rename-request',
  SIDEBAR_DUPLICATE_REQUEST: 'dup-request',
  SIDEBAR_IMPORT_CURL: 'import-curl',
  clearActivity: 'clear-activity',
  SIDEBAR_DELETE_ENVIRONMENT: 'delete-env',
  SIDEBAR_SET_DEFAULT_ENVIRONMENT: 'set-default-env',
  SIDEBAR_EXPORT_ENVIRONMENT: 'export-env',
  updateEnvironmentData: 'update-env',
  importEnv: 'import-env',
  importEnvironmentFromUrl: 'import-env-url',
  SIDEBAR_ADD_ENVIRONMENT: 'new-env',
  renameEnvironment: 'rename-env',
  GLOBAL_ENV: 'gbl-env',
  LOCAL_ENV: 'local-env',
  duplicateEnvironment: 'dup-env',
  SIDEBAR_SORT_COLLECTION: 'dd-1',
  SIDEBAR_MOVE_REQUEST: 'dd-2',
  SIDEBAR_MOVE_FOLDER: 'dd-3',
  SIDEBAR_SORT_ENVIRONMENT: 'dd-4',
  SIDEBAR_NEW_COLLECTION: 'new-col',
  SIDEBAR_OPEN_COLLECTION_SETTINGS: 'settings-col',
  SIDEBAR_ADD_FOLDER: 'add-folder-col',
  SIDEBAR_ADD_REQUEST: 'add-req-col',
  SIDEBAR_IMPORT_COLLECTION: 'import-col',
  importCollectionFromUrl: 'import-col-url',
  SIDEBAR_DUPLICATE_COLLECTION: 'dup-col',
  SIDEBAR_DELETE_COLLECTION: 'delete-col',
  SIDEBAR_RENAME_COLLECTION: 'rename-col',
  SIDEBAR_RUN_COLLECTION: 'run-col',
  SIDEBAR_EXPORT_COLLECTION: 'export-col'
};
exports.SidebarMessages = {
  SIDEBAR_ADD_ENVIRONMENT: 'em-1',
  SIDEBAR_SET_DEFAULT_ENVIRONMENT: 'em-2',
  SIDEBAR_DELETE_ENVIRONMENT: 'em-3',
  renameEnvironment: 'em-4',
  SIDEBAR_MSG_HIGHLIGHT_ENVIRONMENT: 'em-5',
  SIDEBAR_NEW_COLLECTION: 'cm-4',
  SIDEBAR_RENAME_COLLECTION: 'cm-6',
  SIDEBAR_DELETE_COLLECTION: 'cm-5',
  SIDEBAR_MSG_UPDATE_COLLECTION_SORT: 'cm-3',
  SIDEBAR_MSG_ADD_REQUEST: 'cm-2',
  SIDEBAR_MSG_ADD_FOLDER: 'cm-1',
  SIDEBAR_DUPLICATE_REQUEST: 'cm-8',
  SIDEBAR_MSG_DUPLICATE_COLLECTION: 'cm-9',
  SIDEBAR_MSG_HIGHLIGHT_REQUEST: 'cm-10',
  SIDEBAR_MSG_RENAME_REQUEST: 'cm-7',
  clearActivity: 'hm-3',
  addRequestToActivityList: 'hm-2',
  SIDEBAR_MSG_REFRESH_TIMES: 'hm-1',
  SIDEBAR_MSG_INIT_DATA: 'sd-1',
  SIDEBAR_MSG_UPDATE_STYLES: 'sd-2'
};
let n = 'ago';
let i = 'just now';
let r = 'min';
let a = 'hour';
let s = 'day';
let o = 'month';
let c = 'year';
function u(e) {
  return Math.round(e);
}
exports.getTimeAgoText = function (e, t) {
  var l = 60000;
  var p = 3600000;
  var d = 86400000;
  var h = 2592000000;
  var f = 31536000000;
  var m = e.getTime() - t.getTime();
  if (m < l) {
    return i;
  }
  if (m < p) {
    var v = u(m / l);
    if (v > 1) {
      return `${v} ${r}s ${n}`;
    } else {
      return `${v} ${r} ${n}`;
    }
  }
  if (m < d) {
    var b = u(m / p);
    if (b > 1) {
      return `${b} ${a}s ${n}`;
    } else {
      return `${b} ${a} ${n}`;
    }
  }
  if (m < h) {
    var y = u(m / d);
    if (y > 1) {
      return `${y} ${s}s ${n}`;
    } else {
      return `${y} ${s} ${n}`;
    }
  }
  if (m < f) {
    let e = u(m / h);
    if (e > 1) {
      return `${e} ${o}s ${n}`;
    } else {
      return `${e} ${o} ${n}`;
    }
  }
  {
    let e = u(m / f);
    return `${e} ${e > 1 ? c + 's' : c} ${n}`;
  }
};
