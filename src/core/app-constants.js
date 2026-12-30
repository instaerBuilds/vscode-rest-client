Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.RandomVariableType =
  exports.ContentTypeHeader =
  exports.TestActionType =
  exports.imageContentTypes =
  exports.fileExtensionMap =
  exports.EnvScope =
  exports.ScriptApiConstants =
  exports.TestSourceLabel =
  exports.QueryInputKeywords =
  exports.TestResultStatus =
  exports.TestResultPhrase =
  exports.TestRunConstants =
  exports.StorageKeys =
  exports.ReportConstants =
  exports.SettingKeys =
  exports.RunRequestLog =
  exports.EnvVarConstants =
  exports.MiscConstants =
  exports.TestSourceType =
  exports.scriptModuleExportsRegex =
    undefined;
exports.scriptModuleExportsRegex = /(?:^(?!\/\/)\s*module\.exports *= *\[(?<funcList>(.|\n|\r\n)*)\])/m;
exports.TestSourceType = {
  ResponseCode: 'res-code',
  ResponseBody: 'res-body',
  ResponseTime: 'res-time',
  ContentTypeHeader: 'Content-Type',
  ContentLength: 'Content-Length',
  ContentEncoding: 'Content-Encoding',
  CustomHeader: 'custom-header',
  JsonQueryType: 'json-query',
  SetEnvVarType: 'set-env-var'
};
exports.MiscConstants = {
  EnvFilePrefix: 'vrc_env',
  ColFilePrefix: 'vrc_col',
  ColorGreen: '#00FF00',
  ColorRed: '#FF0000',
  SkippedClass: 'skipped',
  MIGRATE_DB_ERROR: 'Error in Migrate Database:',
  CollectionsDir: 'collections',
  environmentsDir: 'environments',
  DbBackupDir: '_db-backup',
  RequestNotFoundFromScriptError: 'Error: Request not found from script for reqId - ',
  RunRequestNotAllowedError: 'Error: Run Request is allowed only from Pre or Post Req Script',
  PreReqConditionCheckError: 'Error while checking Pre Request condition for When Variable Value ',
  ResponseNotDisplayedMessage: 'Response not displayed for this request. Default response size limit is 100Kb. You can increase the limit using HtmlReportResponseLimit setting. The response is displayed only for the first 10 iterations.'
};
exports.EnvVarConstants = {
  OsEnvironmentLabel: 'OS Environment',
  GlobalEnvDotenvFileLabel: 'Global Env .env file',
  GLOBAL_ENV: 'Global Env',
  LocalEnvDotenvFileLabel: 'Local Env .env file',
  LOCAL_ENV: 'Local Env',
  RequestScopeVar: 'request_scope_var',
  DotenvFileSuffix: '.env file',
  SetEnvVarTestType: 'set-env-var',
  DotenvEnvName: 'dotenv',
  FilterGroupName: 'filter',
  ScopeGroupName: 'scope',
  VarGroupName: 'var',
  VarOpenTag: '{{',
  VarCloseTag: '}}',
  GlobalEnvName: 'global',
  LocalEnvName: 'local',
  EnvVarError: 'Error in Environment variable:',
  UpdateEnvVarsError: 'Error in updating Env Variables: ',
  RequestNameVar: 'request_name',
  CollectionNameVar: 'collection_name',
  FolderNameVar: 'folder_name'
};
exports.RunRequestLog = {
  UnableToRunPreRequestsError: 'ERROR - Unable to Run Pre Requests for ',
  CircularDependencyError: 'Circular Dependency detected in Pre Requests, Please fix it.',
  PreRequestUrlError: 'ERROR while executing pre-request url:',
  PreRequestTestFailedMessage: 'One of the pre-request tests has failed',
  LogSeparator: '----------------',
  RunningPreRequest: 'Running Pre-Request:',
  RunningRequest: 'Running Request:',
  CustomFilter: 'Custom Filter',
  ScriptLabel: 'Script',
  PreRequestScript: 'Pre Request Script'
};
exports.SettingKeys = {
  extensionConfigSection: 'vscode-rest-client',
  httpConfigSection: 'http',
  loadFromProject: 'loadFromProject',
  saveToWorkspace: 'saveToWorkspace',
  workspaceRelativePath: 'workspaceRelativePath',
  followRedirects: 'followRedirects',
  excludeProxyHostList: 'excludeProxyHostList',
  customLocation: 'customLocation',
  proxyStrictSSL: 'proxyStrictSSL',
  proxySetting: 'proxy',
  homePathPlaceholder: '$HOME',
  workspaceDataDir: 'rest-client-tests',
  certificates: 'certificates',
  httpVersionSetting: 'httpVersion',
  requestTimeout: 'requestTimeout',
  saveRequestOnSend: 'saveRequestOnSend',
  responseLimit: 'responseLimit',
  editorFontSize: 'editorFontSize',
  indentSize: 'indentSize',
  requestLayout: 'requestLayout',
  httpLibrary: 'httpLibrary',
  legacyShowActivityFromCollection: 'showActivityFromCollection',
  showActivityFromCollection: 'sidebar.showActivityFromCollection',
  sidebarTreeIndentation: 'sidebar.treeIndentation',
  sidebarLayout: 'sidebar.layout',
  defaultTab: 'sidebar.defaultTab',
  saveTokenPerEnvironment: 'saveTokenPerEnvironment',
  customMethods: 'customMethods',
  legacyDefaultUrl: 'defaultUrl',
  defaultURL: 'defaultURL',
  ContentTypeHeader: 'contentType',
  previewFeatures: 'previewFeatures',
  autoRunCurl: 'autoRunCurl',
  testValueColumnWidth: 'testValueColumnWidth',
  globalPathSetting: 'globalPath',
  multiRootWorkspaceName: 'multiRootWorkspaceName',
  htmlReportResponseLimit: 'htmlReportResponseLimit',
  editorVariableHighlight: 'editorVariableHighlight'
};
exports.ReportConstants = {
  FolderItemClass: 'folder-item',
  CollectionRootClass: 'col-root',
  SetEnvVarType: 'set-env-var',
  FolderLabel: 'Folder:',
  CollectionLabel: 'Collection:',
  RunTypeParallel: 'parallel'
};
exports.StorageKeys = {
  InstallDirectoryKey: 'installDirectory',
  ExtPluginsKey: 'extPlugins',
  CliPluginsKey: 'cliPlugins',
  GlobalPathKey: 'globalPath',
  TempDataKey: 'tempData',
  LatestKey: 'latest',
  TokenStateKey: 'tokenState',
  TokensFileName: 'rest-client-tokens.json',
  CacheFileName: 'rest-client-cache.json',
  CookiesFileName: 'rest-client-cookies.json',
  ClientDirName: '.vscode-rest-client'
};
exports.TestRunConstants = {
  EnvVarRegex: '^ *{{[^#,{{}}]+(?:, ?(?:global|local|active|collection))?}} *$',
  ContentTypeHeader: 'content-type',
  ErrorParsingJsonQuery: 'Error parsing json query',
  ActualValueTooBigMessage: '=> Actual value is too big to display',
  JSON: 'json',
  TextKeyword: 'text',
  XML: 'xml',
  NullKeyword: 'null',
  UndefinedKeyword: 'undefined',
  ArrayType: 'array',
  ObjectType: 'object',
  Boolean: 'boolean',
  Number: 'number',
  String: 'string',
  FalseKeyword: 'false',
  EqualTo: 'equal to',
  EqualToNull: 'equal to null',
  ContainsOnNonStringError: 'Error - Cannot perform contains on non-string value',
  InvalidJsonResultError: 'Error: Result is not valid json',
  NotObjectOrArrayError: 'Error - Value is not object or array',
  ProvideValidRegexError: 'Please provide valid Regex',
  RegexParseError: 'error parsing regex',
  SchemaValidationErrors: 'Schema Validation Errors:',
  ProvideValidSchemaError: 'Please provide valid schema',
  ValidationFailed: 'validation failed',
  SchemaValidationError: 'error occurred while validating schema',
  ErrorOccurred: 'Error Occurred',
  JsonQueryUnsupportedContentType: 'Json Query not supported for Content-type:',
  SetEnvVarJsonQueryUnsupported: 'Set Env Var with Json Query is supported for only Json or Xml response',
  NotImplementedYet: 'Not Implemented Yet',
  CountUnsupportedContentType: 'Error - cannot perform count on content-type:',
  SetEnvFailed: 'Set Env Failed:',
  UnableToSetEnv: 'Unable to set env',
  UnableToParseInputQuery: 'Unable to parse left input query',
  EnterVariableNameError: 'Please enter variable name in the right input',
  VariableFormatIncorrect: 'Varaiable format is incorrect',
  CreateEnvironmentFirstError: 'Error: Please create environment first from Env tab',
  EnableEnvironmentFirstError: 'Error: Please enable ### environment first from Env tab',
  DoNotSetValue: '--doNotSetValue--',
  SetEnvError: 'Error in Set Env:'
};
exports.TestResultPhrase = {
  EqualTo: 'equal to',
  NotEqualTo: 'not equal to',
  NotEqualToNull: 'not equal to null',
  TypeIs: 'type is',
  NotContains: 'not contains',
  IsValidJson: 'is JSON',
  IsNotJson: 'is not JSON',
  CountIs: 'count is',
  MatchedRegex: 'matched regex',
  SchemaIsValid: 'schema is valid',
  DidNotMatchRegex: 'did not match regex',
  PropertyCountIs: 'property count is',
  ArrayCountIs: 'array count is',
  CountIsUnused: 'count is',
  TypeIsActual: 'Type is'
};
exports.TestResultStatus = {
  Pass: 'Pass',
  Fail: 'Fail'
};
exports.QueryInputKeywords = {
  HeaderPrefix: 'header.',
  CookieHeader: 'cookie.',
  TextKeyword: 'text',
  NullKeyword: 'null',
  DeleteKeyword: 'delete',
  JSON: 'json',
  JsonPrefix: 'json.'
};
exports.TestSourceLabel = {
  Test: 'Test',
  ResponseCode: 'Response Code',
  ResponseBody: 'Response Body',
  ResponseTime: 'Response Time',
  ContentLength: 'Response Content Length'
};
exports.ScriptApiConstants = {
  Base64Encoding: 'base64',
  String: 'string',
  Sha256: 'SHA256',
  Sha512Algorithm: 'SHA512',
  Md5Algorithm: 'MD5',
  Sha1Algorithm: 'SHA1',
  HexEncoding: 'HEX',
  ExitCommand: 'exit',
  FilterOpEqual: '=',
  FilterOpDoubleEqual: '==',
  NotEqualTo: '!=',
  FilterOpGreaterThan: '>',
  LessThan: '<',
  FilterOpGreaterThanOrEqual: '>=',
  FilterOpLessThanOrEqual: '<=',
  Contains: '*=',
  FilterOpStartsWith: '^=',
  FilterOpEndsWith: '$=',
  FilterError: 'Error in Filter:',
  FileNotFoundError: 'Error: File not found'
};
(function (e) {
  e.GlobalScope = 'global';
  e.LocalScope = 'local';
  e.ACTIVE = 'active';
  e.RequestScope = 'request';
  e.CollectionScope = 'collection';
})((exports.EnvScope ||= {}));
exports.fileExtensionMap = [
  {
    key: 'aac',
    value: 'audio/aac'
  },
  {
    key: 'abw',
    value: 'application/x-abiword'
  },
  {
    key: 'ai',
    value: 'application/postscript'
  },
  {
    key: 'arc',
    value: 'application/octet-stream'
  },
  {
    key: 'avi',
    value: 'video/x-msvideo'
  },
  {
    key: 'azw',
    value: 'application/vnd.amazon.ebook'
  },
  {
    key: 'exe',
    value: 'application/octet-stream'
  },
  {
    key: 'bz',
    value: 'application/x-bzip'
  },
  {
    key: 'bz2',
    value: 'application/x-bzip2'
  },
  {
    key: 'csh',
    value: 'application/x-csh'
  },
  {
    key: 'css',
    value: 'text/css'
  },
  {
    key: 'csv',
    value: 'text/csv'
  },
  {
    key: 'doc',
    value: 'application/msword'
  },
  {
    key: 'dll',
    value: 'application/octet-stream'
  },
  {
    key: 'eot',
    value: 'application/vnd.ms-fontobject'
  },
  {
    key: 'epub',
    value: 'application/epub+zip'
  },
  {
    key: 'gif',
    value: 'image/gif'
  },
  {
    key: 'heic',
    value: 'image/heic'
  },
  {
    key: 'heif',
    value: 'image/heif'
  },
  {
    key: 'html',
    value: 'text/html'
  },
  {
    key: 'htm',
    value: 'text/html'
  },
  {
    key: 'ico',
    value: 'image/x-icon'
  },
  {
    key: 'ics',
    value: 'text/calendar'
  },
  {
    key: 'jar',
    value: 'application/java-archive'
  },
  {
    key: 'jpeg',
    value: 'image/jpeg'
  },
  {
    key: 'jpg',
    value: 'image/jpeg'
  },
  {
    key: 'js',
    value: 'application/javascript'
  },
  {
    key: 'js',
    value: 'application/x-javascript'
  },
  {
    key: 'json',
    value: 'application/json'
  },
  {
    key: 'mid',
    value: 'audio/midi'
  },
  {
    key: 'midi',
    value: 'audio/midi'
  },
  {
    key: 'mp3',
    value: 'audio/mpeg'
  },
  {
    key: 'mp2',
    value: 'audio/mpeg'
  },
  {
    key: 'mp3',
    value: 'audio/mp3'
  },
  {
    key: 'mp4',
    value: 'video/mp4'
  },
  {
    key: 'mpa',
    value: 'video/mpeg'
  },
  {
    key: 'mpe',
    value: 'video/mpeg'
  },
  {
    key: 'mpeg',
    value: 'video/mpeg'
  },
  {
    key: 'mpkg',
    value: 'application/vnd.apple.installer+xml'
  },
  {
    key: 'pkg',
    value: 'application/vnd.apple.installer+xml'
  },
  {
    key: 'dmg',
    value: 'application/x-apple-diskimage'
  },
  {
    key: 'odp',
    value: 'application/vnd.oasis.opendocument.presentation'
  },
  {
    key: 'ods',
    value: 'application/vnd.oasis.opendocument.spreadsheet'
  },
  {
    key: 'odt',
    value: 'application/vnd.oasis.opendocument.text'
  },
  {
    key: 'oga',
    value: 'audio/ogg'
  },
  {
    key: 'ogv',
    value: 'video/ogg'
  },
  {
    key: 'ogx',
    value: 'application/ogg'
  },
  {
    key: 'otf',
    value: 'font/otf'
  },
  {
    key: 'png',
    value: 'image/png'
  },
  {
    key: 'pdf',
    value: 'application/pdf'
  },
  {
    key: 'ppt',
    value: 'application/vnd.ms-powerpoint'
  },
  {
    key: 'rar',
    value: 'application/x-rar-compressed'
  },
  {
    key: 'rtf',
    value: 'application/rtf'
  },
  {
    key: 'sh',
    value: 'application/x-sh'
  },
  {
    key: 'svg',
    value: 'image/svg+xml'
  },
  {
    key: 'swf',
    value: 'application/x-shockwave-flash'
  },
  {
    key: 'tar',
    value: 'application/x-tar'
  },
  {
    key: 'tif',
    value: 'image/tiff'
  },
  {
    key: 'tiff',
    value: 'image/tiff'
  },
  {
    key: 'ts',
    value: 'application/typescript'
  },
  {
    key: 'ttf',
    value: 'font/ttf'
  },
  {
    key: 'txt',
    value: 'text/plain'
  },
  {
    key: 'vsd',
    value: 'application/vnd.visio'
  },
  {
    key: 'wav',
    value: 'audio/wav'
  },
  {
    key: 'wav',
    value: 'audio/x-wav'
  },
  {
    key: 'weba',
    value: 'audio/webm'
  },
  {
    key: 'webm',
    value: 'video/webm'
  },
  {
    key: 'webp',
    value: 'image/webp'
  },
  {
    key: 'woff',
    value: 'font/woff'
  },
  {
    key: 'woff2',
    value: 'font/woff2'
  },
  {
    key: 'xhtml',
    value: 'application/xhtml+xml'
  },
  {
    key: 'xls',
    value: 'application/vnd.ms-excel'
  },
  {
    key: 'xlsx',
    value: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
  },
  {
    key: 'xml',
    value: 'application/xml'
  },
  {
    key: 'xul',
    value: 'application/vnd.mozilla.xul+xml'
  },
  {
    key: 'zip',
    value: 'application/zip'
  },
  {
    key: 'zip',
    value: 'application/x-zip-compressed'
  },
  {
    key: '3gp',
    value: 'video/3gpp'
  },
  {
    key: '3gp2',
    value: 'video/3gpp2'
  },
  {
    key: '7z',
    value: 'application/x-7z-compressed'
  },
  {
    key: 'c',
    value: 'lang/c'
  },
  {
    key: 'clj',
    value: 'lang/clojure'
  },
  {
    key: 'cs',
    value: 'lang/csharp'
  },
  {
    key: 'dart',
    value: 'lang/dart'
  },
  {
    key: 'go',
    value: 'lang/go'
  },
  {
    key: 'go',
    value: 'lang/golang'
  },
  {
    key: 'js',
    value: 'lang/javascript'
  },
  {
    key: 'ts',
    value: 'lang/typescript'
  },
  {
    key: 'java',
    value: 'lang/java'
  },
  {
    key: 'js',
    value: 'lang/node'
  },
  {
    key: 'kt',
    value: 'lang/kotlin'
  },
  {
    key: 'm',
    value: 'lang/objc'
  },
  {
    key: 'm',
    value: 'lang/objectivec'
  },
  {
    key: 'm',
    value: 'lang/objective-c'
  },
  {
    key: 'ml',
    value: 'lang/ocaml'
  },
  {
    key: 'php',
    value: 'lang/php'
  },
  {
    key: 'ps1',
    value: 'lang/powershell'
  },
  {
    key: 'py',
    value: 'lang/python'
  },
  {
    key: 'r',
    value: 'lang/r'
  },
  {
    key: 'rb',
    value: 'lang/ruby'
  },
  {
    key: 'sh',
    value: 'lang/shell'
  },
  {
    key: 'swift',
    value: 'lang/swift'
  },
  {
    key: 'txt',
    value: 'lang/http'
  },
  {
    key: 'txt',
    value: 'lang/curl'
  }
];
exports.imageContentTypes = [
  'image/png',
  'image/jpeg',
  'image/gif',
  'image/webp',
  'image/bmp',
  'image/svg',
  'image/x-icon'
];
exports.TestActionType = {
  Equal: 'equal',
  NotEqual: 'notequal',
  Contains: 'contains',
  NotContains: 'notcontains',
  IsType: 'istype',
  IsJson: 'isjson',
  Count: 'count',
  Regex: 'regex',
  Schema: 'schema',
  LessThan: '<',
  LessThanOrEqual: '<=',
  GreaterThan: '>',
  GreaterThanOrEqual: '>='
};
exports.ContentTypeHeader = {
  ApplicationJson: 'application/json',
  ApplicationXml: 'application/xml',
  FormUrlEncoded: 'application/x-www-form-urlencoded',
  MultipartFormData: 'multipart/form-data',
  TextPlain: 'text/plain',
  ApplicationGraphQL: 'application/graphql',
  ApplicationOctetStream: 'application/octet-stream'
};
exports.RandomVariableType = {
  guid: 'guid',
  bool: 'bool',
  enum: 'enum',
  string: 'string',
  name: 'name',
  randomString: 'randomString',
  number: 'number',
  randomNumber: 'randomNumber',
  email: 'email',
  randomEmail: 'randomEmail',
  date: 'date',
  dateISO: 'dateISO'
};
