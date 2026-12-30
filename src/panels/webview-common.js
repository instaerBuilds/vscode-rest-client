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
Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.createActivityPanelState =
  exports.applyThemeFallbacks =
  exports.promptOpenFile =
  exports.promptSaveFile =
  exports.isLightColorTheme =
  exports.resolveThemeName =
  exports.buildEditorThemeCss =
  exports.getTokenColor =
  exports.isVersionLower =
  exports.getScriptTagsHtml =
  exports.getStylesheetTagsHtml =
  exports.getResousePathArray =
  exports.getResousePath =
  exports.normalizeColor =
  exports.getModesFolderUri =
  exports.getExtensionResourceUri =
  exports.getDefaultIconUri =
  exports.generateNonce =
  exports.formatGraphqlQuery =
  exports.EditorToken =
  exports.unquoteTemplateVariables =
  exports.findThemeExtension =
  exports.quoteTemplateVariables =
  exports.toValidJsonString =
  exports.toExternalUri =
  exports.ThemeColorScopes =
  exports.getUiKindBodyClass =
  exports.TokenScopes =
  exports.NO_ENVIRONMENTS_HTML =
  exports.NO_COLLECTIONS_HTML =
  exports.ACTIVITY_WELCOME_HTML =
  exports.LOADING_HTML =
  exports.UPGRADING_HTML =
  exports.ThemeConstants =
  exports.vscodeWindow =
  exports.executeVscodeCommand =
    undefined;
const s = require('../core/index.js');
const o = __importStar(require('vscode'));
const c = require('vscode');
const u = require('./html-util.js');
const l = require('graphql');
const p = require('../constants.js');
const d = require('../core/app-constants.js');
function m(e, t = '') {
  t ||= 'images/file-icon.png';
  return o.Uri.joinPath(e, t);
}
function v(e, n = '') {
  try {
    if (!e) {
      return '';
    }
    if (e.startsWith(exports.ThemeConstants.Hash) && (e.length === exports.ThemeConstants.ShortHexLength || e.length === exports.ThemeConstants.ShortHexAlphaLength)) {
      const n = e.split(exports.ThemeConstants.Hash).pop()?.split('');
      let i = exports.ThemeConstants.Hash;
      n?.forEach((e) => {
        i += `${e}${e}`;
      });
      return i;
    }
    if (e.startsWith(exports.ThemeConstants.Hash) && e.length == exports.ThemeConstants.HexRgbLength) {
      return '';
    } else if (e === exports.ThemeConstants.White) {
      return exports.ThemeConstants.HexWhite;
    } else if (e === exports.ThemeConstants.Black) {
      return exports.ThemeConstants.HexBlack;
    } else if (e === exports.ThemeConstants.Inherit || e == null) {
      return '';
    } else {
      return e.replace(/\s/g, '');
    }
  } catch (e) {
    return '';
  }
}
function b(e, t, n) {
  var i = [];
  e.forEach((e) => {
    const r = o.Uri.joinPath(t, e);
    i.push(n.asWebviewUri(r));
  });
  return i;
}
function y(e, t) {
  for (const n of t) {
    let t = e.rules.find((e) => e.token == n);
    if (t) {
      return t.foreground;
    }
  }
}
function g() {
  let e = o.window.activeColorTheme.kind;
  return e == c.ColorThemeKind.Light || e == c.ColorThemeKind.HighContrastLight;
}
function w(e, t, n) {
  if (!e.rules.find((e) => e.token === t)) {
    let i;
    n.forEach((t) => {
      i ||= (function (e, t) {
        const n = e.find((e) =>
          e.token.includes(',')
            ? e.token
                .split(',')
                .map((e) => e.trim())
                .find((e) => e === t)
            : e.token === t
        );
        if (n) {
          return n.foreground;
        } else {
          return null;
        }
      })(e.rules, t);
    });
    if (i) {
      e.rules.push({
        token: t,
        foreground: v(i)
      });
    }
  }
}
exports.executeVscodeCommand = o.commands.executeCommand;
exports.vscodeWindow = o.window;
exports.ThemeConstants = {
  EditorLineHighlightBackground: 'editor.lineHighlightBackground',
  EditorInactiveSelectionBackground: 'editor.inactiveSelectionBackground',
  EditorIndentGuideBackground: 'editorIndentGuide.background',
  EditorIndentGuideActiveBackground: 'editorIndentGuide.activeBackground',
  EditorLineNumberForeground: 'editorLineNumber.foreground',
  EditorLineNumberActiveForeground: 'editorLineNumber.activeForeground',
  ListHoverBackground: 'list.hoverBackground',
  EditorCursorForeground: 'editorCursor.foreground',
  EditorSelectionBackground: 'editor.selectionBackground',
  Cli: 'cli',
  ThemeLightVisualStudio: 'Light (Visual Studio)',
  ThemeLightPlus: 'Light+ (default light)',
  ThemeDefaultLightModern: 'Default Light Modern',
  ThemeDefaultDarkModern: 'Default Dark Modern',
  ColorTheme: 'colorTheme',
  Workbench: 'workbench',
  Default: 'default',
  VsDark: 'vs-dark',
  String: 'string',
  ShortHexLength: 4,
  ShortHexAlphaLength: 5,
  HexRgbLength: 6,
  Hash: '#',
  White: 'white',
  Black: 'black',
  HexBlack: '#000000',
  HexWhite: '#ffffff',
  Inherit: 'inherit'
};
exports.UPGRADING_HTML =
  '<div class="no-content">\n                                            Upgrading database please wait...\n                                       </div>';
exports.LOADING_HTML =
  '<div class="no-content">\n                                            Loading please wait...\n                                       </div>';
exports.ACTIVITY_WELCOME_HTML =
  '<div class="no-content">\n                                            Welcome to VSCode REST Client\n                                            <br>Your activity will appear here...\n                                       </div>';
exports.NO_COLLECTIONS_HTML =
  '<div class="no-content">\n                                        No Collections Available...\n                                        <br> You can create collections here...\n                                      </div>';
exports.NO_ENVIRONMENTS_HTML =
  '<div class="no-content">\n                                        No Environments Available...\n                                        <br>Save sensitive information here...\n                                      </div>';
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
exports.getUiKindBodyClass = function () {
  let e = '';
  if (o.env.uiKind === o.UIKind.Web) {
    e = 'vscode-web';
  }
  return e;
};
exports.ThemeColorScopes = {
  Comment: ['comment'],
  JsonKey: ['string.key.json'],
  JsonValue: ['string.value.json'],
  NumericConstant: ['number.json', 'number', 'constant'],
  Boolean: ['keyword.json'],
  EscapeChar: ['constant.character.escape', 'constant'],
  Bracket: ['delimiter.bracket.json'],
  TagName: ['entity.name.tag.localname.xml', 'entity.name.tag', 'tag', 'metatag.xml'],
  XmlDelimiter: ['delimiter.xml', 'punctuation.definition.tag', 'meta.tag'],
  AttributeName: ['attribute.name'],
  AttributeValue: ['string.quoted.double.html', 'attribute.value.xml', 'attribute.value.html'],
  Operator: ['meta.tag', 'variable.argument', 'variable.other'],
  Keyword: [
    'keyword',
    'variable.language',
    'storage',
    'storage.type',
    'keyword.other',
    'variable.predefined',
    'variable'
  ],
  String: ['string', 'string.quoted'],
  SupportType: ['support.type', 'support'],
  VariableName: ['text.variable', 'entity.name.variable'],
  FunctionCall: ['meta.function-call', 'entity.name.function', 'variable']
};
exports.toExternalUri = async function (e) {
  return await o.env.asExternalUri(o.Uri.parse(e));
};
exports.toValidJsonString = function (e) {
  if (!e) {
    return '';
  }
  let t = false;
  try {
    JSON.parse(e);
    t = true;
  } catch (e) {}
  if (t) {
    return e;
  } else {
    return JSON.stringify(Function('"use strict";return (' + e + ')')());
  }
};
exports.quoteTemplateVariables = function (e) {
  if (!e) {
    return '';
  }
  if (!e.includes('{{')) {
    return e;
  }
  var t = e.split(new RegExp(p.NEWLINE_PATTERN));
  for (let e = 0; e < t.length; e++) {
    const n = t[e];
    let i = n.split('{{');
    if (i.length > 1) {
      if ((i[0].match(/"/g)?.length || 0) % 2 == 0) {
        t[e] = n.replace(/{{/g, '"#{{').replace(/}}/g, '}}#"');
      }
    }
  }
  return t.join('\n');
};
exports.findThemeExtension = function (e) {
  return o.extensions.all
    .filter((e) => {
      const t = e.packageJSON;
      return t.contributes && t.contributes.themes && t.contributes.themes.length > 0;
    })
    .find((t) => t.packageJSON.contributes.themes.find((t) => t.label === e || t.id === e));
};
exports.unquoteTemplateVariables = function (e) {
  if (!e) {
    return '';
  }
  if (!e.includes('{{')) {
    return e;
  }
  var t = e.split(new RegExp(p.NEWLINE_PATTERN));
  for (let e = 0; e < t.length; e++) {
    const n = t[e];
    if (!!n.includes('"#{{') || !n.includes('}}#"')) {
      t[e] = n.replace(/"#{{/g, '{{').replace(/}}#"/g, '}}');
    }
  }
  return t.join('\n');
};
exports.EditorToken = {
  Punctuation: 'delimiter.array.json',
  DelimiterBracketJson: 'delimiter.bracket.json',
  GraphqlNumber: 'number.gql',
  GraphqlString: 'string.quote.gql',
  OperationPunctuation: 'delimiter.curly.gql',
  DelimiterGql: 'delimiter.gql',
  GraphqlVariable: 'key.identifier.gql',
  FunctionName: 'type.identifier.gql',
  OperationKeyword: 'keyword.gql',
  JsonNumber: 'number.json',
  LanguageConstant: 'keyword.json',
  JsonStringValue: 'string.value.json',
  JsonPropertyKey: 'string.key.json',
  String: 'string',
  AttributeValueHtml: 'attribute.value.html',
  TagDelimiter: 'delimiter.html',
  HtmlTagName: 'metatag.html',
  DelimiterXml: 'delimiter.xml',
  AttributeValueXml: 'attribute.value.xml',
  XmlTagName: 'metatag.xml',
  XmlLocalTagName: 'tag',
  AttributeTokenName: 'attribute.name',
  VariableDeclaration: 'variable',
  VariablePredefined: 'variable.predefined',
  OtherConstant: 'constant',
  Number: 'number',
  TypeName: 'type',
  ImportKeyword: 'keyword'
};
exports.formatGraphqlQuery = function (e) {
  if (e) {
    return (0, l.print)((0, l.parse)(e));
  } else {
    return '';
  }
};
exports.generateNonce = function () {
  let e = '';
  const t = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  for (let n = 0; n < 32; n++) {
    e += t.charAt(Math.floor(Math.random() * 62));
  }
  return e;
};
exports.getDefaultIconUri = function (e, t = '') {
  return m(e, t);
};
exports.getExtensionResourceUri = m;
exports.getModesFolderUri = function (e, t) {
  return t.asWebviewUri(o.Uri.joinPath(e, 'dist/modes'));
};
exports.normalizeColor = v;
exports.getResousePath = function (e, t, n) {
  const i = o.Uri.joinPath(t, e);
  return n.asWebviewUri(i);
};
exports.getResousePathArray = b;
exports.getStylesheetTagsHtml = function (e, t, n) {
  let i = b(e, t, n);
  var r = '';
  i.forEach((e) => {
    r += `<link href="${e}" rel="stylesheet">`;
  });
  return r;
};
exports.getScriptTagsHtml = function (e, t, n, i) {
  let r = b(e, t, n);
  var a = '';
  r.forEach((e) => {
    a += `<script nonce="${i}" src="${e}"><\/script>`;
  });
  return a;
};
exports.isVersionLower = function (e, t) {
  if (!t) {
    return true;
  }
  if (!e) {
    return true;
  }
  try {
    return parseInt(t.replace(/\./g, '')) < parseInt(e.replace(/\./g, ''));
  } catch (e) {
    return false;
  }
};
exports.getTokenColor = y;
exports.buildEditorThemeCss = function (e) {
  let n = g();
  let i = e.colors;
  let r = i[exports.ThemeConstants.EditorLineHighlightBackground];
  let a = i[exports.ThemeConstants.EditorLineNumberForeground];
  a ||= n ? '#237893' : '#858585ab';
  let s = i[exports.ThemeConstants.EditorLineNumberActiveForeground];
  s ||= n ? '#0b216f' : '#c6c6c6ed';
  let o = i[exports.ThemeConstants.EditorCursorForeground];
  let c = i[exports.ThemeConstants.EditorIndentGuideBackground];
  let u = i[exports.ThemeConstants.EditorIndentGuideActiveBackground];
  let l = i[exports.ThemeConstants.EditorSelectionBackground];
  let p = y(e, exports.ThemeColorScopes.Comment);
  let d = y(e, exports.ThemeColorScopes.JsonKey);
  let h = y(e, exports.ThemeColorScopes.JsonValue);
  let f = y(e, exports.ThemeColorScopes.NumericConstant);
  let m = y(e, exports.ThemeColorScopes.Boolean);
  let v = y(e, exports.ThemeColorScopes.EscapeChar);
  let b = y(e, exports.ThemeColorScopes.Bracket);
  let w = y(e, exports.ThemeColorScopes.TagName);
  let k = y(e, exports.ThemeColorScopes.XmlDelimiter);
  let j = y(e, exports.ThemeColorScopes.AttributeName);
  let x = y(e, exports.ThemeColorScopes.AttributeValue);
  let E = y(e, exports.ThemeColorScopes.Operator);
  let S = y(e, exports.ThemeColorScopes.SupportType);
  let T = y(e, exports.ThemeColorScopes.Keyword);
  let O = y(e, exports.ThemeColorScopes.String);
  let _ = y(e, exports.ThemeColorScopes.FunctionCall);
  let D = y(e, exports.ThemeColorScopes.VariableName);
  let C = [];
  if (a) {
    C.push(`.ace-tm .ace_gutter { color: ${a} }`);
  }
  if (s) {
    C.push(`.ace_focus .ace_gutter-active-line.ace_gutter-cell { color: ${s} }`);
  }
  if (r) {
    C.push(
      `#code.ace_focus .ace_marker-layer .ace_active-line, #code.ace_focus .ace_gutter-active-line.ace_gutter-cell { background-color: ${r} }`
    );
  }
  if (o) {
    C.push(`.ace-tm .ace_cursor { color: ${o} }`);
  }
  if (c) {
    C.push(`#code.ace-tm .ace_indent-guide { border-right-color: ${c} }`);
  }
  if (u) {
    C.push(`#code.ace-tm .ace_indent-guide-active .ace_indent-guide { border-right-color: ${u} }`);
  }
  if (l) {
    C.push(`.ace_marker-layer .ace_selection { background: ${l} !important}`);
  }
  if (p) {
    C.push(`.ace-tm .ace_comment { color: ${p}}`);
  }
  if (d) {
    C.push(`.ace-tm .ace_variable, .graphql .ace_identifier { color: ${d} }`);
  }
  if (O) {
    C.push(`.ace-tm .ace_string { color: ${O} }`);
  }
  if (h) {
    C.push(`.json .ace-tm .ace_string { color: ${h} }`);
  }
  if (f) {
    C.push(`.ace-tm .ace_constant.ace_numeric, .graphql .ace_keyword { color: ${f} !important}`);
  }
  if (m) {
    C.push(`.ace-tm .ace_constant.ace_boolean { color: ${m} !important}`);
  }
  if (v) {
    C.push(`.ace-tm .ace_constant.ace_escape { color: ${v} !important}`);
  }
  if (b) {
    C.push(`.ace-tm .ace_paren { color: ${b}}`);
  }
  if (w) {
    C.push(
      `.ace-tm .ace_meta.ace_tag-name.ace_tag.ace_xml,.ace-tm .ace_xml-pe.ace_xml.ace_doctype, .ace_keyword.ace_instruction.ace_xml { color: ${w} !important}`
    );
  }
  if (k) {
    C.push(
      `.ace-tm .ace_meta.ace_tag.ace_xml, .ace_punctuation.ace_instruction.ace_xml, .ace_punctuation.ace_xml-decl.ace_xml { color: ${k} !important}`
    );
  }
  if (j) {
    C.push(
      `.ace_entity.ace_other.ace_attribute-name,.ace-tm .ace_xml-pe.ace_xml,.ace-tm .ace_support.ace_type { color: ${j} !important}`
    );
  }
  if (x) {
    C.push(
      `.ace-tm .ace_string.ace_attribute-value.ace_xml,.ace-tm .ace_string.ace_xml { color: ${x} !important}`
    );
  }
  if (E) {
    C.push(`.ace-tm .ace_keyword.ace_operator { color: ${E} !important}`);
  }
  if (T) {
    C.push(`.ace-tm .ace_storage, .ace-tm .ace_keyword { color: ${T} !important}`);
  }
  if (S) {
    C.push(`.ace-tm .ace_ts.ace_storage { color: ${S} !important}`);
  }
  if (_) {
    C.push(`.ace-tm .ace_function { color: ${_} !important}`);
  }
  if (D) {
    C.push(`.ace-tm .ace_identifier { color: ${D} !important}`);
  }
  return C.join(' ');
};
exports.resolveThemeName = function (e) {
  if (e && exports.ThemeConstants.Default !== e) {
    return e;
  } else {
    return c.workspace.getConfiguration(exports.ThemeConstants.Workbench).get(exports.ThemeConstants.ColorTheme);
  }
};
exports.isLightColorTheme = g;
exports.promptSaveFile = async function (e, n) {
  var i = await exports.vscodeWindow.showSaveDialog({
    defaultUri: o.Uri.file(n)
  });
  return !!i?.fsPath && !!e && (await s.FileUtil.writeTextFile(i.fsPath, e), true);
};
exports.promptOpenFile = async function (e, n) {
  const i = {
    canSelectMany: false,
    openLabel: 'Open'
  };
  if (n) {
    i.filters = n;
  }
  let r = await exports.vscodeWindow.showOpenDialog(i);
  if (r && r[0]) {
    let t = r[0].fsPath;
    if (t) {
      e.postMessage({
        command: u.WebviewCommand.OpenFile,
        path: t
      });
    }
  }
};
exports.applyThemeFallbacks = function (e, n) {
  let i = g();
  let r = e.colors;
  let a = e.rules;
  r[exports.ThemeConstants.EditorLineHighlightBackground] ||= r[exports.ThemeConstants.ListHoverBackground];
  if (!r[exports.ThemeConstants.EditorLineHighlightBackground]) {
    let e = i ? '#6464640f' : '#9696960d';
    r[exports.ThemeConstants.EditorLineHighlightBackground] = e;
  }
  if (n == exports.ThemeConstants.ThemeLightPlus || n == exports.ThemeConstants.ThemeLightVisualStudio) {
    r[exports.ThemeConstants.EditorLineHighlightBackground] = '#f6f5f7';
  }
  if (n == exports.ThemeConstants.ThemeDefaultLightModern) {
    a.push({
      token: exports.EditorToken.JsonPropertyKey,
      foreground: '#0451A5'
    });
    a.push({
      token: exports.EditorToken.JsonStringValue,
      foreground: '#A31515'
    });
    a.push({
      token: exports.EditorToken.JsonNumber,
      foreground: '#098658'
    });
  }
  if (n == exports.ThemeConstants.ThemeDefaultDarkModern) {
    a.push({
      token: exports.EditorToken.JsonPropertyKey,
      foreground: '#9CDCFE'
    });
    a.push({
      token: exports.EditorToken.JsonStringValue,
      foreground: '#CE9178'
    });
    a.push({
      token: exports.EditorToken.JsonNumber,
      foreground: '#B5CEA8'
    });
  }
  if (!r[exports.ThemeConstants.EditorInactiveSelectionBackground]) {
    let e = i ? '#6464640d' : '#64646433';
    r[exports.ThemeConstants.EditorInactiveSelectionBackground] = e;
  }
  if (!r[exports.ThemeConstants.EditorSelectionBackground]) {
    let e = i ? '#add6ff' : '#264f78';
    r[exports.ThemeConstants.EditorSelectionBackground] = e;
  }
  if (!r[exports.ThemeConstants.EditorIndentGuideBackground]) {
    let e = i ? '#D3D3D3' : '#404040';
    r[exports.ThemeConstants.EditorIndentGuideBackground] = e;
  }
  if (!r[exports.ThemeConstants.EditorIndentGuideActiveBackground]) {
    let e = i ? '#939393' : '#707070';
    r[exports.ThemeConstants.EditorIndentGuideActiveBackground] = e;
  }
  if (r[exports.ThemeConstants.EditorLineNumberForeground] == '') {
    delete r[exports.ThemeConstants.EditorLineNumberForeground];
  }
  if (r[exports.ThemeConstants.EditorLineNumberActiveForeground] == '') {
    delete r[exports.ThemeConstants.EditorLineNumberActiveForeground];
  }
  w(e, exports.EditorToken.AttributeTokenName, exports.TokenScopes.AttributeTokenName);
  w(e, exports.EditorToken.String, exports.TokenScopes.QuotedString);
  w(e, exports.EditorToken.VariableDeclaration, exports.TokenScopes.VariableDeclaration);
  w(e, exports.EditorToken.VariablePredefined, exports.TokenScopes.VariableDeclaration);
  w(e, exports.EditorToken.OtherConstant, exports.TokenScopes.OtherConstant);
  w(e, exports.EditorToken.Number, exports.TokenScopes.Number);
  w(e, exports.EditorToken.TypeName, exports.TokenScopes.TypeName);
  w(e, exports.EditorToken.ImportKeyword, exports.TokenScopes.ImportKeyword);
  w(e, exports.EditorToken.XmlLocalTagName, exports.TokenScopes.XmlLocalTagName);
  w(e, exports.EditorToken.AttributeValueXml, exports.TokenScopes.QuotedString);
  w(e, exports.EditorToken.DelimiterXml, exports.TokenScopes.TagDelimiter);
  w(e, exports.EditorToken.XmlTagName, exports.TokenScopes.XmlTagName);
  w(e, exports.EditorToken.AttributeValueHtml, exports.TokenScopes.QuotedString);
  w(e, exports.EditorToken.TagDelimiter, exports.TokenScopes.TagDelimiter);
  w(e, exports.EditorToken.HtmlTagName, exports.TokenScopes.HtmlTagName);
  w(e, exports.EditorToken.JsonPropertyKey, exports.TokenScopes.JsonPropertyKey);
  w(e, exports.EditorToken.JsonStringValue, exports.TokenScopes.JsonStringValue);
  w(e, exports.EditorToken.LanguageConstant, exports.TokenScopes.LanguageConstant);
  w(e, exports.EditorToken.JsonNumber, exports.TokenScopes.JsonNumber);
  w(e, exports.EditorToken.OperationKeyword, exports.TokenScopes.OperationKeyword);
  w(e, exports.EditorToken.FunctionName, exports.TokenScopes.FunctionName);
  w(e, exports.EditorToken.GraphqlVariable, exports.TokenScopes.GraphqlVariable);
  w(e, exports.EditorToken.DelimiterGql, exports.TokenScopes.OperationPunctuation);
  w(e, exports.EditorToken.OperationPunctuation, exports.TokenScopes.OperationPunctuation);
  w(e, exports.EditorToken.GraphqlString, exports.TokenScopes.GraphqlString);
  w(e, exports.EditorToken.GraphqlNumber, exports.TokenScopes.GraphqlNumber);
  w(e, exports.EditorToken.DelimiterBracketJson, exports.TokenScopes.Punctuation);
  w(e, exports.EditorToken.Punctuation, exports.TokenScopes.Punctuation);
};
exports.createActivityPanelState = function () {
  return {
    historyHtml: exports.UPGRADING_HTML,
    collectionHtml: exports.UPGRADING_HTML,
    envHtml: exports.UPGRADING_HTML,
    maxColSort: 0,
    maxEnvSort: 0
  };
};
