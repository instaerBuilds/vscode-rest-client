Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.languageNamed = exports.all = undefined;
const i = require('collection-utils');
const r = require('./CSharp.js');
const a = require('./Golang.js');
const s = require('./Java.js');
const o = require('./TypeScriptFlow.js');
const c = require('./Swift.js');
const u = require('./Kotlin.js');
const l = require('./Dart.js');
const p = require('./Python.js');
exports.all = [
  new r.NewtonsoftCSharpTargetLanguage(),
  new a.GoTargetLanguage(),
  new s.JavaTargetLanguage(),
  new o.TypeScriptTargetLanguage(),
  new o.FlowTargetLanguage(),
  new c.SwiftTargetLanguage(),
  new u.KotlinTargetLanguage(),
  new l.DartTargetLanguage(),
  new p.PythonTargetLanguage('Python', ['python', 'py'], 'py')
];
exports.languageNamed = function (e, n = exports.all) {
  const r = (0, i.iterableFind)(n, (t) => t.names.indexOf(e) >= 0 || t.displayName === e);
  if (r !== undefined) {
    return r;
  } else {
    return (0, i.iterableFind)(n, (t) => t.extension === e);
  }
};
