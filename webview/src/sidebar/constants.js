exports.Commands = {
  DeleteRequest: 'delete-request',
  SaveToCollection: 'saveto-col',
  NewRequest: 'newrequest',
  RenameRequest: 'rename-request',
  DuplicateRequest: 'dup-request',
  ImportCurl: 'import-curl',
  ClearActivity: 'clear-activity',
  DeleteEnv: 'delete-env',
  SetDefaultEnv: 'set-default-env',
  ExportEnv: 'export-env',
  UpdateEnv: 'update-env',
  ImportEnv: 'import-env',
  ImportEnvUrl: 'import-env-url',
  NewEnv: 'new-env',
  RenameEnv: 'rename-env',
  GlobalEnv: 'gbl-env',
  LocalEnv: 'local-env',
  DuplicateEnv: 'dup-env',
  SortCollection: 'dd-1',
  MoveRequest: 'dd-2',
  MoveFolder: 'dd-3',
  SortEnv: 'dd-4',
  NewCollection: 'new-col',
  CollectionSettings: 'settings-col',
  AddFolder: 'add-folder-col',
  AddRequestToCollection: 'add-req-col',
  ImportCollection: 'import-col',
  ImportCollectionUrl: 'import-col-url',
  DuplicateCollection: 'dup-col',
  DeleteCollection: 'delete-col',
  RenameCollection: 'rename-col',
  RunCollection: 'run-col',
  ExportCollection: 'export-col',
};
exports.ReceivedCommands = {
  NewEnv: 'em-1',
  SetDefaultEnv: 'em-2',
  DeleteEnv: 'em-3',
  RenameEnv: 'em-4',
  HighlightEnvironment: 'em-5',
  NewCollection: 'cm-4',
  RenameCollection: 'cm-6',
  DeleteCollection: 'cm-5',
  RequestSortUpdated: 'cm-3',
  RequestAdded: 'cm-2',
  FolderAdded: 'cm-1',
  DuplicateRequest: 'cm-8',
  CollectionDuplicated: 'cm-9',
  HighlightRequest: 'cm-10',
  RequestRenamed: 'cm-7',
  ClearActivity: 'hm-3',
  AddRequestToActivityList: 'hm-2',
  RefreshTimes: 'hm-1',
  InitData: 'sd-1',
  SetCustomStyles: 'sd-2',
};
let n = 'ago';
let o = 'just now';
let a = 'min';
let r = 'hour';
let _ = 'day';
let i = 'month';
let l = 'year';
function c(e) {
  return Math.round(e);
}
exports.timeAgo = function (e, t) {
  var d = 60000;
  var s = 3600000;
  var u = 86400000;
  var $ = 2592000000;
  var f = 31536000000;
  var m = e.getTime() - t.getTime();
  if (m < d) {
    return o;
  }
  if (m < s) {
    var v = c(m / d);
    if (v > 1) {
      return `${v} ${a}s ${n}`;
    } else {
      return `${v} ${a} ${n}`;
    }
  }
  if (m < u) {
    var p = c(m / s);
    if (p > 1) {
      return `${p} ${r}s ${n}`;
    } else {
      return `${p} ${r} ${n}`;
    }
  }
  if (m < $) {
    var b = c(m / u);
    if (b > 1) {
      return `${b} ${_}s ${n}`;
    } else {
      return `${b} ${_} ${n}`;
    }
  }
  if (m < f) {
    let e = c(m / $);
    if (e > 1) {
      return `${e} ${i}s ${n}`;
    } else {
      return `${e} ${i} ${n}`;
    }
  }
  {
    let e = c(m / f);
    return `${e} ${e > 1 ? l + 's' : l} ${n}`;
  }
};
