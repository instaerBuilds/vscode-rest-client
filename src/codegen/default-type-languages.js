Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.DEFAULT_TYPE_LANG = undefined;
const i = require('../../vendor/quicktype-core/dist/index.js');
const r = require('../models/type-models.js');
exports.DEFAULT_TYPE_LANG = 'typescript';
exports.default = class {
  static getCodegenList() {
    let e = [];
    e.push(new r.TypeLangItem('C#', 'csharp'));
    e.push(new r.TypeLangItem('Dart', 'dart'));
    e.push(new r.TypeLangItem('Go', 'go'));
    e.push(new r.TypeLangItem('Java', 'java'));
    e.push(new r.TypeLangItem('Kotlin', 'kotlin'));
    e.push(new r.TypeLangItem('Python', 'python'));
    e.push(new r.TypeLangItem('Swift', 'swift'));
    e.push(new r.TypeLangItem('Typescript', 'typescript'));
    return e;
  }
  static async generateCode(e, t) {
    let n = new r.TypeResultModel(e);
    let i = [];
    let a = t;
    if (a) {
      const t = await this.quicktypeJSON(e, a);
      i.push(t.lines.join('\n'));
    }
    n.code = i.join('\n');
    return n;
  }
  static async quicktypeJSON(e, t) {
    const n = (0, i.jsonInputForTargetLanguage)(e);
    await n.addSource({
      name: 'Main',
      samples: [t]
    });
    const r = new i.InputData();
    r.addInput(n);
    const a = {
      package: 'types',
      namespace: 'Types'
    };
    if (e === 'csharp') {
      a.features = 'just-types';
    } else if (e === 'kotlin') {
      a.framework = 'just-types';
    } else {
      a['just-types'] = 'true';
    }
    return await (0, i.quicktype)({
      inputData: r,
      lang: e,
      rendererOptions: a
    });
  }
};
