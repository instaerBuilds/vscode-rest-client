exports.BEARER_PREFIX = 'Bearer';
exports.NO_PREFIX = 'NONE';
exports.DEFAULT_TOKEN_NAME = 'access_token';
exports.EmptyString = '';
exports.CODEGEN_TAB = 'codegen-tab';
exports.TYPES_TAB = 'types-tab';
exports.FilterNames = {
  Replace: 'replace',
  Split: 'split',
  First: 'first',
  Last: 'last',
  Map: 'map',
  Join: 'join',
  Btoa: 'btoa',
  Atob: 'atob',
  Length: 'length',
  Substring: 'substring',
  Upper: 'upper',
  Lower: 'lower',
  RemoveQuotes: 'removeQuotes',
  RemoveSpaces: 'removeSpaces',
  Abs: 'abs',
  Slice: 'slice',
  Hash: 'hash',
  Exec: 'exec',
  Stringify: 'stringify',
  Hmac: 'hmac',
  Multiply: 'multiply',
  Add: 'add',
  Subtract: 'subtract',
  AtIndex: 'at',
  Format: 'format',
  Filter: 'filter',
  IsEmail: 'isEmail',
  IsUrl: 'isUrl',
  SetIfValue: 'setIfValue',
  SetNull: 'setNull',
  Prop: 'prop',
  UrlEncode: 'urlEncode',
  Unique: 'unique',
  UrlDecode: 'urlDecode',
  ReadFile: 'readFile',
  ParseJson: 'parseJSON',
};
exports.RandomVariableTag = {
  Number: 'number',
  RandomNumber: 'randomNumber',
  Date: 'date',
  DateISO: 'dateISO',
  Enum: 'enum',
  EnvVar: 'env-var',
};
exports.getVariablePlaceholderRegex = function (
  e,
  r = false,
  n = false,
  s = false,
  _ = [],
) {
  let a = s ? '<filter>' : ':';
  let i = s ? '<scope>' : ':';
  let o = s ? '<var>' : ':';
  let l = e ? `(?:${e})` : '(?:[^#,{{}}|])+';
  let u = (function () {
    let e = [];
    for (const r in exports.FilterNames) {
      e.push(exports.FilterNames[r]);
    }
    return e;
  })().join('|');
  let c = '';
  if (_ && _.length > 0) {
    c = '|';
    c += _.join('|');
  }
  return new RegExp(
    `{{(?${o}${l})${n ? '' : `(?${a}(?: ?\| ?(?:${u}${c})(\((?:[^()])+\))?)*)`}${n ? `(?:, ?(?${i}(?:global|local|active|collection)))?` : ''}}}`,
    r ? 'g' : '',
  );
};
exports.escapeAngleBrackets = function (e) {
  if (e) {
    return e.replace(/</g, '&lt;').replace(/>/g, '&gt;');
  } else {
    return '';
  }
};
(function (e) {
  e.AuthorizationCode = 'authorization_code';
  e.AuthorizationCodeWithPkce = 'authorization_code_with_pkce';
  e.ClientCredentials = 'client_credentials';
  e.Password = 'password';
  e.Implicit = 'implicit';
})((exports.grantTypeEnum ||= {}));
exports.getRandomVariableRegex = function (e, r = false) {
  if (
    e == exports.RandomVariableTag.RandomNumber ||
    e == exports.RandomVariableTag.Number
  ) {
    return new RegExp(`({{#${e}(?:, ?(?:[0-9])+ ?)*}})`, 'g');
  }
  if (e == exports.RandomVariableTag.Enum) {
    return new RegExp(`({{#${e}(?:, ?(?:[^}}])+ ?)*}})`, 'g');
  }
  if (
    e == exports.RandomVariableTag.Date ||
    e == exports.RandomVariableTag.DateISO
  ) {
    let n = r ? '<format>' : ':';
    let s = r ? '<modify>' : ':';
    let _ = r ? '' : 'g';
    let a =
      e == exports.RandomVariableTag.DateISO
        ? ''
        : `(?${n}, ?'(?:[^a-zA-Z0-9]|X|Y|M|D|h|m|s|f)+' ?)?`;
    return new RegExp(
      `({{#${e}${a}(?${s}, ?{ ?(?:(?:[^a-zA-Z0-9]|year|mon|day|hour|min|sec) ?: ?-?[0-9]+,? ?)+} ?)?}})`,
      _,
    );
  }
  return new RegExp(`({{#${e}}})`, 'g');
};
exports.bytesToMb = function (e) {
  return e / 1048576;
};
exports.getSelectWidth = function (e) {
  return 1.5 + e.length * 1 + 'rem';
};
exports.fixJsonString = function (e) {
  let t = false;
  try {
    JSON.parse(e);
    t = true;
  } catch (e) {}
  if (t) {
    return e;
  } else {
    return e
      .replace(/([$w]+)s*:/g, function (e, t) {
        return '"' + t + '":';
      })
      .replace(/'([^']+)'/g, function (e, t) {
        return '"' + t + '"';
      });
  }
};
exports.escapeRegExp = function (e) {
  return e.replace(/[-/\^$*+?.()|[]{}]/g, '$&');
};
