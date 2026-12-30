Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.TokenScopes =
  exports.Messages =
  exports.ImportTypes =
  exports.WebviewCommands =
  exports.WebviewMessages =
  exports.CollectionRunMessages =
  exports.GeneralConstants =
  exports.Views =
  exports.Commands =
  exports.ThemeColorScopes =
  exports.NEWLINE_PATTERN =
  exports.PLUGIN_MANAGER_PATH =
    undefined;
const n = 'vscode-rest-client.';
exports.PLUGIN_MANAGER_PATH = 'dist/node_modules';
exports.NEWLINE_PATTERN = '\r?\n';
exports.ThemeColorScopes = {
  Comment: ['comment'],
  JsonKey: ['string.key.json'],
  JsonValue: ['string.value.json'],
  NumericConstant: ['number', 'constant'],
  Boolean: ['keyword.json'],
  EscapeChar: ['constant.character.escape', 'constant'],
  Bracket: ['delimiter.bracket.json'],
  TagName: ['entity.name.tag.localname.xml', 'entity.name.tag', 'tag', 'metatag.xml'],
  XmlDelimiter: ['delimiter.xml', 'punctuation.definition.tag', 'meta.tag'],
  AttributeName: ['attribute.name'],
  AttributeValue: ['string.quoted.double.html', 'attribute.value.xml', 'attribute.value.html'],
  Operator: ['meta.tag', 'variable.argument', 'variable.other'],
  Keyword: ['storage', 'storage.type', 'keyword.other', 'keyword', 'variable.predefined', 'variable'],
  String: ['string', 'string.quoted'],
  SupportType: ['support.type', 'support'],
  VariableName: ['entity.name.variable']
};
exports.Commands = {
  RUN_COLLECTION_PANEL: `${n}run-collection-panel`,
  reloadSidebar: `${n}reload-sidebar`,
  RELOAD_WINDOW: 'workbench.action.reloadWindow',
  addToCollection: `${n}addto-collection-panel`,
  ENVIRONMENT_PANEL: `${n}environment-panel`,
  CLOSE_ENV_PANEL: `${n}close-env-panel`,
  NEW_REQUEST: `${n}new-request`,
  RUN_LAST_REQUEST: `${n}run-last-request`,
  COLLECTION_SETTINGS_PANEL: `${n}col-settings-panel`,
  UPDATE_ENV_DATA: `${n}update-envdata`,
  HIGHLIGHT_SIDEBAR_REQUEST: `${n}highlight-sidebar-req`,
  HIGHLIGHT_SIDEBAR_ENV: `${n}highlight-sidebar-env`,
  UPDATE_PANEL_TITLE: `${n}update-panel-title`,
  CLOSE_REQUEST_VIEW: `${n}close-request-view`,
  UPDATE_ENV_STATUSBAR: `${n}update-env-statusbar`,
  CHANGE_ENV: `${n}change-env`,
  IMPORT_CURL: `${n}import-curl`,
  OPEN_SETTINGS: `${n}open-settings`,
  RELOAD_COMMON_DB: `${n}reload-commondb`,
  showLogs: `${n}show-logs`,
  COOKIE_MANAGER: `${n}cookies`,
  openReleaseNotes: `${n}release-notes`,
  detachRootPanel: `${n}detach-root-panel`,
  CONVERT_TO_POSTMAN: `${n}convert-postman`,
  VSCODE_OPEN: 'vscode.open',
  VSCODE_OPEN_SETTINGS: 'workbench.action.openSettings',
  SIDEBAR_STYLE: `${n}sidebar-style`,
  SIDEBAR_LOADED: `${n}sidebar-loaded`,
  changeMultiWorkspace: `${n}change-multi-workspace`
};
exports.Views = {
  VIEW_ID_SIDEBAR: 'vscode-rest-client-sidebar',
  TITLE_RUNNING_COLLECTION: 'Running Collection',
  TITLE_NEW_REQUEST: 'New Request',
  TITLE_RUN_COLLECTION: 'Run Collection',
  TITLE_ENVIRONMENT_VARIABLES: 'Environment Variables',
  TITLE_COOKIE_MANAGER: 'Cookie Manager',
  TITLE_COLLECTION_SETTINGS: 'Collection Settings',
  VIEW_ID_REQUEST: 'vrc.request-view',
  VIEW_ID_RUN_COLLECTION: 'vrc.runcol-view',
  VIEW_ID_ENV: 'vrc.env-view',
  VIEW_ID_COOKIES: 'vrc.cookies-view',
  VIEW_ID_MARKDOWN: 'vrc.markdown-view',
  VIEW_ID_COLLECTION_SETTINGS: 'vrc.col-settings-view',
  VIEW_ID_ADD_TO_COLLECTION: 'vrc.addtocol-view',
  TITLE_ADD_TO_COLLECTION: 'Add To Collection',
  SIDEBAR_LAYOUT_TOP_BOTTOM: 'Top/Bottom',
  FILE_ICON_LIGHT: 'images/file-icon-light.svg',
  FILE_ICON_DARK: 'images/file-icon-dark.svg'
};
exports.GeneralConstants = {
  FAILED_TO_EXPORT: 'Failed to Export',
  FAILED_TO_ADD_TO_COLLECTION: 'Failed to add to collection',
  ALL_COOKIES_REMOVED: 'Removed All Cookies..',
  ACTIVE_ENVIRONMENT: 'Active Environment',
  COLLECTION_ENVIRONMENT: 'Collection Environment',
  CHANGE_ACTIVE_ENVIRONMENT: 'Change Active Environment',
  JSON: 'json',
  XML: 'xml',
  HTML: 'html',
  EXTENSION_NAME: 'VSCode REST Client',
  CUSTOM_METHODS_SETTINGS_TITLE: 'VSCode REST Client Custom Methods',
  SAVE_TO_WORKSPACE_TITLE: 'VSCode REST Client Save To Workspace',
  CURRENT_ENV_STATUSBAR_TEXT: '$(arrow-swap) Current Env:',
  CHANGELOG_FILE: 'CHANGELOG.md',
  CONVERTED_SUCCESSFULLY: 'Converted Sucessfully',
  DB_SETTINGS_CHANGED_NOTICE: 'VSCode REST Client detected database setting changes. Please reload VS Code to see updated data',
  REQUEST_DATA_CHANGED_NOTICE: 'VSCode REST Client detected request data file changes. Please reload VS Code to see updated data',
  RELOAD_WINDOW: 'Reload Window',
  FS_CHANGE: 'change',
  FS_ADD: 'add',
  FS_UNLINK: 'unlink',
  ERROR_CACHE_LABEL: 'Error Cache:',
  URL_HISTORY_KEY: 'vrc.urlhistory'
};
exports.CollectionRunMessages = {
  RUN_COLLECTION_FAILED: 'Error unable to run collection',
  PROCESSING_PLEASE_WAIT_MSG: 'Processing please wait..',
  UPDATE_FAILED: 'Update Failed',
  SAVED_SUCCESSFULLY: 'Saved successfully',
  RUN_ERROR_PREFIX: 'Error running collection: '
};
exports.WebviewMessages = {
  responseResult: 'response',
  REQUEST_SAVED: 'req-saved',
  SAVE: 'save',
  SUCCESS: 'success',
  FAILED: 'failed'
};
exports.WebviewCommands = {
  updateSettings: 'update-settings',
  addToCollection: 'addToCollection'
};
exports.ImportTypes = {
  importCollection: 'Import Collection',
  importEnv: 'Import Env'
};
exports.Messages = {
  FAILED_TO_EXPORT: 'Failed to Export',
  FAILED_TO_IMPORT: 'Failed to Import',
  FAILED_TO_IMPORT_ENV: 'Failed to Import Env',
  OPENAPI_IMPORT_NOT_SUPPORTED: 'OpenAPI import is not supported in the free version',
  CLEAR_ALL_ACTIVITY_PROMPT: 'Clear All Activity?',
  DELETE_ENVIRONMENT: 'Delete Environment',
  DELETE_CONFIRM_PROMPT: 'Are you sure you want to DELETE',
  ENVIRONMENT_NAME: 'Environment Name',
  GLOBAL_ENV_SUFFIX: '(Global Env)',
  GLOBAL_ENV_EXISTS: 'Global Env already exists',
  LOCAL_ENV_SUFFIX: '(Local Env)',
  LOCAL_ENV_EXISTS: 'Local Env already exists',
  DELETE_FOLDER_LABEL: 'Delete Folder:',
  DELETE_COLLECTION_LABEL: 'Delete Collection:',
  COLLECTION_NAME: 'Collection Name',
  FOLDER_NAME: 'Folder Name',
  REQUEST_NAME: 'Request Name',
  ENTER_NEW_NAME: 'Enter New Name',
  ENTER_RAW_VALUES: 'Enter values e.g key1=val1&key2=val2',
  METHOD_GET: 'get',
  YES_OPTION: 'YES',
  NO_OPTION: 'NO',
  SUPPORTED_IMPORTS_INFO: 'The following imports of Collections and Envs are supported - Postman 2.1.0, Insomnia v4 json, Open API v3 json or yaml files, VSCode REST Client',
  ANNOUNCEMENT: 'Announcement',
  INVALID_URL_ERROR: 'Error - Invalid URL',
  INVALID_FILE_TYPE_JSON_YAML: 'Invalid file type, the file should be json or yaml',
  INVALID_FILE_TYPE_JSON: 'Invalid file type, the file should be json',
  ENTER_FULL_URL: 'Enter Full URL',
  DEFAULT_JSON_FILENAME: 'file.json',
  DEFAULT_YAML_FILENAME: 'file.yaml',
  YAML: 'yaml',
  JSON: 'json',
  TEXT_PLAIN: 'text/plain',
  OPENAPI: 'openapi',
  PROCESSING_PLEASE_WAIT: 'Processing please wait..',
  ENTER_CURL_TEXT: 'Enter cURL Text or URL',
  FAILED_TO_IMPORT_CURL: 'Failed to Import cURL',
  COLLECTIONS_TAB: 'Collections',
  ENV_TAB: 'Env',
  defaultTab: 'default-tab',
  FORMAT_PLACEHOLDER: '{0}',
  RESERVED_ENV_NAMES: 'global and local environment names are reserved for internal use',
  MIGRATE_DB_ERROR: 'Error in Migrate Database:',
  SIDEBAR_LAYOUT_COMPACT: 'compact',
  SELECT_DATA_FOLDER: 'Select a folder to save or load VSCode REST Client data',
  DATA_LOADED_FROM: 'Data loaded from the path - ',
  SETTINGS_DATA_LABEL: '\nSettings Data:',
  MULTI_ROOT_FOLDER_NOT_FOUND: 'Error: Multi root workspace folder not found - {0}, Please update vscode setting - vscode-rest-client.multiRootWorkspaceName'
};
exports.TokenScopes = {
  Punctuation: ['punctuation'],
  GraphqlNumber: ['constant.numeric.float.graphql', 'meta.arguments.graphql', 'constant.numeric', 'constant'],
  GraphqlString: [
    'punctuation.definition.string.end.graphql',
    'string.quoted.double.graphql',
    'meta.arguments.graphql',
    'punctuation.definition.string'
  ],
  OperationPunctuation: ['punctuation.operation.graphql', 'punctuation'],
  GraphqlVariable: ['variable.graphql', 'meta.selectionset.graphql', 'variable'],
  FunctionName: ['entity.name.function.graphql', 'entity.name.function', 'entity'],
  OperationKeyword: ['keyword.operation.graphql', 'source.graphql', 'keyword'],
  JsonNumber: [
    'constant.numeric',
    'constant.language.json',
    'constant',
    'meta.structure.dictionary.value.json',
    'meta.structure.dictionary.json'
  ],
  LanguageConstant: [
    'meta.structure.dictionary.json meta.structure.dictionary.value constant.language',
    'constant.language.json',
    'constant.language',
    'constant',
    'meta.structure.dictionary.value.json',
    'meta.structure.dictionary.json'
  ],
  JsonStringValue: [
    'meta.structure.dictionary.value.json string.quoted.double',
    'string',
    'string.json',
    'string.quoted',
    'source.json'
  ],
  JsonPropertyKey: [
    'support.type.property-name.json',
    'source.json support',
    'support.type.property-name',
    'support.type',
    'string.json',
    'source.json',
    'support'
  ],
  QuotedString: ['string.quoted', 'string'],
  TagDelimiter: ['punctuation.definition.tag', 'punctuation', 'punctuation.definition.tag.begin'],
  HtmlTagName: ['entity.name.tag.html', 'entity.name.tag'],
  XmlTagName: ['entity.name.tag.xml', 'entity.name.tag'],
  XmlLocalTagName: ['entity.name.tag.xml', 'entity.name.tag.localname.xml', 'entity.name.tag'],
  AttributeTokenName: ['entity.other.attribute-name', 'entity'],
  VariableDeclaration: ['meta.var.expr', 'storage.type', 'keyword', 'variable', 'support.function'],
  OtherConstant: ['variable.other.constant'],
  Number: ['constant.numeric'],
  TypeName: ['entity.name.type'],
  ImportKeyword: ['keyword.control.import', 'keyword']
};
