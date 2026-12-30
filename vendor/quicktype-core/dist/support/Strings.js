Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.makeNameStyle =
  exports.addPrefixIfNecessary =
  exports.combineWords =
  exports.allLowerWordStyle =
  exports.originalWord =
  exports.allUpperWordStyle =
  exports.firstUpperWordStyle =
  exports.splitIntoWords =
  exports.fastIsUpperCase =
  exports.startWithLetter =
  exports.snakeCase =
  exports.camelCase =
  exports.pascalCase =
  exports.decapitalize =
  exports.capitalize =
  exports.trimEnd =
  exports.isWordCharacter =
  exports.isLetterOrUnderscoreOrDigit =
  exports.isLetterOrUnderscore =
  exports.isLetterOrDigit =
  exports.isNumeric =
  exports.isDigit =
  exports.isLetter =
  exports.isAscii =
  exports.isPrintable =
  exports.stringEscape =
  exports.utf16StringEscape =
  exports.escapeNonPrintableMapper =
  exports.standardUnicodeHexEscape =
  exports.intToHex =
  exports.repeatString =
  exports.legalizeCharacters =
  exports.utf16LegalizeCharacters =
  exports.utf32ConcatMap =
  exports.utf16ConcatMap =
    undefined;
const i = require('./Support.js');
const r = require('./Acronyms.js');
const a = require('../Messages.js');
const s = require('unicode-properties');
function o(e) {
  const t = [];
  const n = [];
  for (let i = 0; i < 128; i++) {
    let r = 0;
    const a = e(i);
    if (a === String.fromCharCode(i)) {
      r = 1;
    }
    t.push(a);
    n.push(r);
  }
  return {
    charStringMap: t,
    charNoEscapeMap: n
  };
}
function c(e) {
  const t = [];
  for (let n = 0; n < 128; n++) {
    t.push(e(n));
  }
  return function (n) {
    if (n < 128) {
      return t[n];
    } else {
      return e(n);
    }
  };
}
function u(e) {
  const { charStringMap: t, charNoEscapeMap: n } = o(e);
  return function (i) {
    let r = null;
    let a = 0;
    let s = 0;
    while (s < i.length) {
      const o = i.charCodeAt(s);
      if (n[o] !== 1) {
        if (r === null) {
          r = [];
        }
        r.push(i.substring(a, s));
        const n = t[o];
        if (n === undefined) {
          r.push(e(i.charCodeAt(s)));
        } else {
          r.push(n);
        }
        a = s + 1;
      }
      s++;
    }
    if (r === null) {
      return i;
    } else {
      r.push(i.substring(a, s));
      return r.join('');
    }
  };
}
function l(e) {
  return e >= 55296 && e <= 56319;
}
function p(e) {
  return e >= 56320 && e <= 57343;
}
function d(e) {
  const { charStringMap: t, charNoEscapeMap: n } = o(e);
  return function (i) {
    let r = null;
    let s = 0;
    let o = 0;
    while (o < i.length) {
      let c = i.charCodeAt(o);
      if (n[c] !== 1) {
        if (r === null) {
          r = [];
        }
        r.push(i.substring(s, o));
        if (l(c)) {
          const e = c;
          o++;
          const t = i.charCodeAt(o);
          (0, a.messageAssert)(p(t), 'MiscUnicodeHighSurrogateWithoutLowSurrogate', {});
          c = 65536 + (t - 56320) + ((e - 55296) << 10);
        }
        const n = t[c];
        if (n === undefined) {
          r.push(e(c));
        } else {
          r.push(n);
        }
        s = o + 1;
      }
      o++;
    }
    if (r === null) {
      return i;
    } else {
      r.push(i.substring(s, o));
      return r.join('');
    }
  };
}
function h(e, t) {
  (0, i.assert)(t >= 0, 'Cannot repeat a string a negative number of times');
  if (t === 0) {
    return '';
  }
  let n = '';
  do {
    if (t % 2 != 0) {
      n += e;
    }
    if ((t = Math.floor(t / 2)) > 0) {
      e += e;
    }
  } while (t > 0);
  return n;
}
function f(e, t) {
  let n = e.toString(16);
  if (n.length >= t) {
    return n;
  } else {
    return h('0', t - n.length) + n;
  }
}
function m(e) {
  if (e <= 65535) {
    return '\\u' + f(e, 4);
  } else {
    return '\\U' + f(e, 8);
  }
}
function v(e, t) {
  return function (n) {
    switch (n) {
      case 92:
        return '\\\\';
      case 34:
        return '\\"';
      case 10:
        return '\\n';
      case 9:
        return '\\t';
      default:
        if (e(n)) {
          return String.fromCharCode(n);
        } else {
          return t(n);
        }
    }
  };
}
function b(e) {
  if (e > 65535) {
    return false;
  }
  const t = s.getCategory(e);
  return (
    [
      'Mc',
      'No',
      'Sk',
      'Me',
      'Nd',
      'Po',
      'Lt',
      'Pc',
      'Sm',
      'Zs',
      'Lu',
      'Pd',
      'So',
      'Pe',
      'Pf',
      'Ps',
      'Sc',
      'Ll',
      'Lm',
      'Pi',
      'Nl',
      'Mn',
      'Lo'
    ].indexOf(t) >= 0
  );
}
function y(e) {
  const t = s.getCategory(e);
  return ['Lu', 'Ll', 'Lt', 'Lo'].indexOf(t) >= 0;
}
function g(e) {
  const t = s.getCategory(e);
  return ['Nd'].indexOf(t) >= 0;
}
function w(e) {
  return y(e) || e === 95;
}
function k(e) {
  return y(e) || g(e);
}
function j(e, t) {
  if (t === '') {
    return t;
  } else {
    return e(t[0]) + t.slice(1);
  }
}
function x(e) {
  return j((e) => e.toUpperCase(), e);
}
function E(e) {
  return j((e) => e.toLowerCase(), e);
}
exports.utf16ConcatMap = u;
exports.utf32ConcatMap = d;
exports.utf16LegalizeCharacters = function (e) {
  return u((t) => (e(t) ? String.fromCharCode(t) : ''));
};
exports.legalizeCharacters = function (e) {
  return d((t) => (t <= 65535 && e(t) ? String.fromCharCode(t) : ''));
};
exports.repeatString = h;
exports.intToHex = f;
exports.standardUnicodeHexEscape = m;
exports.escapeNonPrintableMapper = v;
exports.utf16StringEscape = u(v(b, m));
exports.stringEscape = d(v(b, m));
exports.isPrintable = b;
exports.isAscii = function (e) {
  return e < 128;
};
exports.isLetter = y;
exports.isDigit = g;
exports.isNumeric = function (e) {
  const t = s.getCategory(e);
  return ['No', 'Nd', 'Nl'].indexOf(t) >= 0;
};
exports.isLetterOrDigit = function (e) {
  return y(e) || g(e);
};
exports.isLetterOrUnderscore = w;
exports.isLetterOrUnderscoreOrDigit = function (e) {
  return w(e) || g(e);
};
exports.isWordCharacter = k;
exports.trimEnd = function (e) {
  const t = e.length;
  let n = t;
  for (let i = t - 1; i >= 0 && s.isWhiteSpace(e.charCodeAt(i)); i--) {
    n = i;
  }
  if (n === t) {
    return e;
  } else {
    return e.substr(0, n);
  }
};
exports.capitalize = x;
exports.decapitalize = E;
const S = /[-_. ]+/;
function T(e) {
  return e.split(S).map(x).join('');
}
exports.pascalCase = T;
exports.camelCase = function (e) {
  return E(T(e));
};
exports.snakeCase = function (e) {
  return R(e)
    .map(({ word: e }) => e.toLowerCase())
    .join('_');
};
exports.startWithLetter = function (e, t, n) {
  const i = t ? x : E;
  if (n === '') {
    return i('empty');
  } else if (e(n.charCodeAt(0))) {
    return i(n);
  } else {
    return i('the' + n);
  }
};
const O = new Set(r.acronyms);
const _ = c(k);
const D = c((e) => !k(e));
const C = c((e) => s.isLowerCase(e));
exports.fastIsUpperCase = c((e) => s.isUpperCase(e));
const N = c((e) => !s.isLowerCase(e) && !s.isUpperCase(e));
const A = c(g);
function R(e) {
  const n = [];
  let r;
  const a = e.length;
  let s;
  let o = 0;
  function c() {
    return o >= a;
  }
  function u() {
    return (0, i.defined)(e.codePointAt(o));
  }
  function l(e) {
    while (!c()) {
      const t = u();
      if (!e(t)) {
        break;
      }
      if (C(t)) {
        s = o;
      }
      o++;
    }
  }
  function d() {
    l(C);
  }
  function h() {
    l(A);
  }
  function f() {
    if (r === undefined) {
      return (0, i.panic)('Tried to commit interval without starting one');
    }
    (0, i.assert)(o > r, 'Interval must be non-empty');
    if (!c() && p(u())) {
      o += 1;
    }
    const e = s === undefined || s < r;
    n.push([r, o, e]);
    r = undefined;
  }
  while ((l(D), !c())) {
    (0, i.assert)(r === undefined, 'Interval started before last one was committed');
    r = o;
    if (C(u())) {
      d();
      h();
      f();
    } else if ((0, exports.fastIsUpperCase)(u())) {
      l(exports.fastIsUpperCase);
      if (c()) {
        f();
      } else if (
        (r === undefined
          ? (0, i.panic)('Tried to get interval length without starting one')
          : o - r) === 1
      ) {
        d();
        h();
        f();
      } else if (g(u())) {
        h();
        f();
      } else {
        if (_(u())) {
          o -= 1;
        }
        f();
      }
    } else {
      l(N);
      f();
    }
  }
  const m = [];
  for (const [t, i, r] of n) {
    const n = e.slice(t, i);
    const a = (s !== undefined && r) || O.has(n.toLowerCase());
    m.push({
      word: n,
      isAcronym: a
    });
  }
  return m;
}
function F(e) {
  (0, i.assert)(e.length > 0, 'Cannot style an empty string');
  return e[0].toUpperCase() + e.slice(1).toLowerCase();
}
function I(e) {
  return e.toUpperCase();
}
function P(e) {
  return e.toLowerCase();
}
function M(e, t) {
  (0, i.assert)(t.length > 0, 'Tried to style an empty word');
  const n = e(t);
  (0, i.assert)(n.length > 0, 'Word style must not make word empty');
  return n;
}
function L(e, t, n, r, a, s, o, c) {
  const u = [];
  for (const n of e) {
    const e = t(n.word);
    if (e.length !== 0) {
      u.push({
        word: e,
        isAcronym: n.isAcronym
      });
    }
  }
  if (u.length === 0) {
    const e = t('empty');
    (0, i.assert)(e.length > 0, 'Word "empty" is invalid in target language');
    u.push({
      word: e,
      isAcronym: false
    });
  }
  const l = [];
  const p = u[0];
  const d = M(p.isAcronym ? a : n, p.word);
  let h;
  if (c((0, i.defined)(d.codePointAt(0)))) {
    l.push(d);
    h = u.slice(1);
  } else {
    const e = t('the');
    (0, i.assert)(e.length > 0, 'Word "the" is invalid in the target language');
    const r = M(n, e);
    (0, i.assert)(
      c((0, i.defined)(r.codePointAt(0))),
      'The first character of styling "the" is not a start character'
    );
    l.push(r);
    h = u;
  }
  for (const e of h) {
    const t = e.isAcronym ? s : r;
    l.push(M(t, e.word));
  }
  return l.join(o);
}
function q(e, t) {
  if (t.startsWith(e)) {
    return t;
  } else {
    return e + t;
  }
}
exports.splitIntoWords = R;
exports.firstUpperWordStyle = F;
exports.allUpperWordStyle = I;
exports.originalWord = function (e) {
  return e;
};
exports.allLowerWordStyle = P;
exports.combineWords = L;
exports.addPrefixIfNecessary = q;
exports.makeNameStyle = function (e, t, n) {
  let r;
  let a;
  let s;
  let o;
  let c;
  if (
    e === 'pascal' ||
    e === 'camel' ||
    e === 'pascal-upper-acronyms' ||
    e === 'camel-upper-acronyms'
  ) {
    r = '';
    if (e === 'pascal-upper-acronyms' || e === 'camel-upper-acronyms') {
      s = F;
      c = I;
    } else {
      s = c = F;
    }
  } else {
    r = '_';
  }
  switch (e) {
    case 'pascal':
    case 'pascal-upper-acronyms':
      a = o = F;
      break;
    case 'camel':
    case 'camel-upper-acronyms':
      a = o = P;
      break;
    case 'underscore':
      a = s = o = c = P;
      break;
    case 'upper-underscore':
      a = s = o = c = I;
      break;
    default:
      return (0, i.assertNever)(e);
  }
  return (e) => {
    const i = L(R(e), t, a, s, o, c, r, w);
    if (n !== undefined) {
      return q(n, i);
    } else {
      return i;
    }
  };
};
