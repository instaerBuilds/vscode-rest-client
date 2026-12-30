Object.defineProperty(exports, '__esModule', {
  value: true
});
const i = require('../code-models.js');
const r = require('../../utils/string-util.js');
exports.default = class {
  constructor() {
    this.displayName = 'Javascript Fetch';
    this.lang = 'javascript';
    this.id = 'js-fetch';
  }
  getCode(e) {
    let t = new i.CodeResultModel(this.lang);
    let n = [];
    let a = [];
    e.headers.forEach((e) => {
      a.push(` "${e.name}": "${e.value}"`);
    });
    n.push('let headersList = {');
    n.push(`${a.join(',\n')}`);
    n.push('}\n');
    let s = false;
    let o = e.body;
    if (o) {
      if (o.type == 'formdata' && (o.form || o.files)) {
        n.push('let bodyContent = new FormData();');
        o.form?.forEach((e) => {
          n.push(`bodyContent.append("${e.name}", "${e.value}");`);
        });
        o.files?.forEach((e) => {
          n.push(`bodyContent.append("${e.name}", "${e.value}");`);
        });
        n.push('');
        s = true;
      } else if (o.type == 'formencoded' && o.form) {
        var c = [];
        o.form.forEach((e) => {
          c.push(`${e.name}=${e.value}`);
        });
        n.push(`let bodyContent = "${c.join('&')}";\n`);
        s = true;
      } else if (o.raw) {
        s = true;
        if (o.type == 'json') {
          n.push(`let bodyContent = JSON.stringify(${o.raw});\n`);
        } else {
          n.push(`let bodyContent = ${JSON.stringify(o.raw)};\n`);
        }
      } else if (o.graphql) {
        let e = o.graphql.variables;
        let t = e ? JSON.parse(e.replace(/\n/g, ' ')) : '{}';
        n.push('let gqlBody = {');
        n.push(`  query: \`${o.graphql.query}\`,`);
        n.push(`  variables: ${JSON.stringify(t)}`);
        n.push('}\n');
        n.push('let bodyContent =  JSON.stringify(gqlBody);\n');
        s = true;
      } else if (o.binary) {
        var u = r.convertFileToBase64(o.binary);
        n.push(`let bodyContent =  '${u}';\n`);
        s = true;
      }
    }
    n.push(`let response = await fetch("${e.url}", { `);
    n.push(`  method: "${e.method}",`);
    if (s) {
      n.push('  body: bodyContent,');
    }
    n.push('  headers: headersList');
    n.push('});');
    n.push('\nlet data = await response.text();');
    n.push('console.log(data);');
    n.push('');
    t.code = n.join('\n');
    return t;
  }
};
