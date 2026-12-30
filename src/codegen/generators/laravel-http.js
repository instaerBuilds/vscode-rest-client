Object.defineProperty(exports, '__esModule', {
  value: true
});
const i = require('../code-models.js');
exports.default = class {
  constructor() {
    this.displayName = 'PHP-Laravel HTTP';
    this.lang = 'php';
    this.id = 'laravel-http';
  }
  getCode(e) {
    let t = new i.CodeResultModel(this.lang);
    let n = [];
    let r = this.getParams(e);
    let a = e.body;
    let s = e.method.toLowerCase();
    n.push('<?php\n');
    n.push('use Illuminate\\Support\\Facades\\Http;\n');
    if (a && a.type == 'formencoded') {
      n.push('$response = Http::asForm()');
    } else if (a && a.type == 'formdata') {
      let e = [];
      a.form?.forEach((t) => {
        e.push(`attach('${t.name}','${t.value}')`);
      });
      a.files?.forEach((t) => {
        e.push(`attach('attachment', file_get_contents('${t.value}'), '${t.name}')`);
      });
      let t = e.length > 0 ? e.join('\n    ->') : 'asForm()';
      n.push(`$response = Http::${t}`);
    } else if (a && a.binary) {
      n.push(`$response = Http::attach('file', file_get_contents('${a.binary}'))`);
      n = [...n];
      n.push('    )');
    } else if (a && a.raw) {
      n.push('$response = Http::withBody(');
      n = [...n, ...this.getRawContent(e)];
      n.push('    )');
    }
    n = [...n, ...this.getHeaders(e)];
    if (r.length != 0 || this.isForm(e)) {
      n.push(`    ->${s}('${e.url}',[`);
      n = [...n, ...r];
      n.push('    ]);');
    } else {
      n.push(`    ->${s}('${e.url}');`);
    }
    n.push('\necho $response->body();');
    t.code = n.join(' \n');
    return t;
  }
  isForm(e) {
    let t = e.body;
    return t && t.type == 'formencoded';
  }
  getHeaders(e) {
    let t = [];
    if (e.body) {
      t.push('    ->withHeaders([');
    } else {
      t.push('$response = Http::withHeaders([');
    }
    e.headers.forEach((e) => {
      t.push(`        '${e.name}'=> '${e.value}',`);
    });
    t.push('    ])');
    return t;
  }
  getParams(e) {
    let t = e.body;
    let n = [];
    if (t && this.isForm(e)) {
      t.form?.forEach((e) => {
        n.push(`        '${e.name}'=>'${e.value}',`);
      });
    }
    return n;
  }
  getRawContent(e) {
    let t = e.body;
    let n = [];
    if (t) {
      if (t.raw || t.binary) {
        n.push(`        '${t.raw}', '${t.type}'`);
      } else if (t.graphql) {
        let e = t.graphql.variables;
        let i = e ? JSON.parse(e.replace(/\n/g, ' ')) : '{}';
        let r = {
          query: t.graphql.query,
          variables: i
        };
        n.push(`        '${JSON.stringify(r)}', 'text/json'`);
      }
    }
    return n;
  }
};
