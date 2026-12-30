exports.BEARER_PREFIX = 'Bearer';
exports.NO_PREFIX = 'NONE';
exports.DEFAULT_TOKEN_NAME = 'access_token';
exports.CODEGEN_TAB = 'codegen-tab';
exports.TYPES_TAB = 'types-tab';
exports.HelperNames = {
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
  At: 'hmac',
  Multiply: 'multiply',
  Add: 'add',
  Subtract: 'subtract',
  Hmac: 'at',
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
exports.VariableTypes = {
  Number: 'number',
  RandomNumber: 'randomNumber',
  Date: 'date',
  DateIso: 'dateISO',
  Enum: 'enum',
  EnvVar: 'env-var',
};
exports.createVariableRegex = function (
  e,
  n = false,
  i = false,
  o = false,
  a = [],
) {
  let r = o ? '<filter>' : ':';
  let l = o ? '<scope>' : ':';
  let s = o ? '<var>' : ':';
  let c = e ? `(?:${e})` : '(?:[^#,{{}}\\|])+';
  let d = (function () {
    let e = [];
    for (const n in exports.HelperNames) {
      e.push(exports.HelperNames[n]);
    }
    return e;
  })().join('|');
  let u = '';
  if (a && a.length > 0) {
    u = '|';
    u += a.join('|');
  }
  return new RegExp(
    `{{(?${s}${c})${i ? '' : `(?${r}(?: ?\\| ?(?:${d}${u})(\\((?:[^()])+\\))?)*)`}${i ? `(?:, ?(?${l}(?:global|local|active|collection)))?` : ''}}}`,
    n ? 'g' : '',
  );
};
exports.escapeHtml = function (e) {
  if (e) {
    return e.replace(/\</g, '&lt;').replace(/\>/g, '&gt;');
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
exports.getDynamicVariableRegex = function (e, n = false) {
  if (
    e == exports.VariableTypes.RandomNumber ||
    e == exports.VariableTypes.Number
  ) {
    return new RegExp(`({{#${e}(?:, ?(?:[0-9])+ ?)*}})`, 'g');
  }
  if (e == exports.VariableTypes.Enum) {
    return new RegExp(`({{#${e}(?:, ?(?:[^}}])+ ?)*}})`, 'g');
  }
  if (e == exports.VariableTypes.Date || e == exports.VariableTypes.DateIso) {
    let i = n ? '<format>' : ':';
    let o = n ? '<modify>' : ':';
    let a = n ? '' : 'g';
    let r =
      e == exports.VariableTypes.DateIso
        ? ''
        : `(?${i}, ?'(?:[^a-zA-Z0-9]|X|Y|M|D|h|m|s|f)+' ?)?`;
    return new RegExp(
      `({{#${e}${r}(?${o}, ?{ ?(?:(?:[^a-zA-Z0-9]|year|mon|day|hour|min|sec) ?: ?-?[0-9]+,? ?)+} ?)?}})`,
      a,
    );
  }
  return new RegExp(`({{#${e}}})`, 'g');
};
exports.bytesToMb = function (e) {
  return e / 1048576;
};
exports.getMethodWidth = function (e) {
  return 1.5 + e.length * 1 + 'rem';
};
exports.normalizeJson = function (e) {
  let t = false;
  try {
    JSON.parse(e);
    t = true;
  } catch (e) {}
  if (t) {
    return e;
  } else {
    return e
      .replace(/([\$\w]+)\s*:/g, function (e, t) {
        return '"' + t + '":';
      })
      .replace(/'([^']+)'/g, function (e, t) {
        return '"' + t + '"';
      });
  }
};
exports.escapeRegExp = function (e) {
  return e.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
};
