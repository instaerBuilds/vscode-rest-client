Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.numberEnumValues =
  exports.indentationString =
  exports.inflateBase64 =
  exports.errorMessage =
  exports.repeatedCall =
  exports.repeated =
  exports.mustNotHappen =
  exports.panic =
  exports.assert =
  exports.assertNever =
  exports.nonNull =
  exports.defined =
  exports.checkArray =
  exports.checkStringMap =
  exports.checkString =
  exports.isStringMap =
    undefined;
const i = require('fflate');
const r = require('../Messages.js');
function a(e, t) {
  if (typeof e != 'object' || Array.isArray(e) || e === null) {
    return false;
  }
  if (t !== undefined) {
    for (const n of Object.getOwnPropertyNames(e)) {
      if (!t(e[n])) {
        return false;
      }
    }
  }
  return true;
}
function s(e) {
  return (0, r.messageError)('InternalError', {
    message: e
  });
}
exports.isStringMap = a;
exports.checkString = function (e) {
  return typeof e == 'string';
};
exports.checkStringMap = function (e, t) {
  if (a(e, t)) {
    return e;
  } else {
    return s(`Value must be an object, but is ${e}`);
  }
};
exports.checkArray = function (e, t) {
  if (!Array.isArray(e)) {
    return s(`Value must be an array, but is ${e}`);
  }
  if (t !== undefined) {
    for (const n of e) {
      if (!t(n)) {
        return s(`Array item does not satisfy constraint: ${n}`);
      }
    }
  }
  return e;
};
exports.defined = function (e) {
  if (e !== undefined) {
    return e;
  } else {
    return s('Defined value expected, but got undefined');
  }
};
exports.nonNull = function (e) {
  if (e !== null) {
    return e;
  } else {
    return s('Non-null value expected, but got null');
  }
};
exports.assertNever = function (e) {
  return (0, r.messageError)('InternalError', {
    message: `Unexpected object ${e}`
  });
};
exports.assert = function (e, t = 'Assertion failed') {
  if (!e) {
    return (0, r.messageError)('InternalError', {
      message: t
    });
  }
};
exports.panic = s;
exports.mustNotHappen = function () {
  return s('This must not happen');
};
exports.repeated = function (e, t) {
  const n = [];
  for (let i = 0; i < e; i++) {
    n.push(t);
  }
  return n;
};
exports.repeatedCall = function (e, t) {
  const n = [];
  for (let i = 0; i < e; i++) {
    n.push(t());
  }
  return n;
};
exports.errorMessage = function (e) {
  if (e instanceof Error) {
    return e.message;
  } else {
    return e.toString();
  }
};
exports.inflateBase64 = function (e) {
  const t = Buffer.from(e, 'base64');
  let n = new Uint8Array(t);
  return (0, i.strFromU8)((0, i.decompressSync)(n));
};
exports.indentationString = function (e) {
  return '  '.repeat(e);
};
exports.numberEnumValues = function (e) {
  const t = [];
  for (const n of Object.keys(e)) {
    const i = e[n];
    if (typeof i == 'number') {
      t.push(i);
    }
  }
  return t;
};
