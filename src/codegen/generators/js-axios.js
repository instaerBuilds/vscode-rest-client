Object.defineProperty(exports, '__esModule', {
  value: true
});
const i = require('../code-models.js');
const r = require('../../utils/string-util.js');
exports.default = class {
  constructor() {
    this.displayName = 'Javascript Axios';
    this.lang = 'javascript';
    this.id = 'js-axios';
  }
  getCode(e) {
    let t = new i.CodeResultModel(this.lang);
    let n = [];
    let a = [];
    n.push('import axios from "axios";');
    if (e?.body?.files && e?.body?.files.length > 0) {
      n.push("var fs = require('fs');");
    }
    n.push('');
    e.headers.forEach((e) => {
      a.push(` "${e.name}": "${e.value}"`);
    });
    n.push(`let headersList = {\n${a.join(',\n')} \n}`);
    n.push('');
    let s = '';
    let o = e.body;
    if (o) {
      if (o.type == 'formdata' && (o.form || o.files)) {
        n.push('let formdata = new FormData();');
        o.form?.forEach((e) => {
          n.push(`formdata.append("${e.name}", "${e.value}");`);
        });
        o.files?.forEach((e) => {
          n.push(`formdata.append("${e.name}", fs.createReadStream("${e.value}"));`);
        });
        n.push('');
        s = ' formdata';
      } else if (o.type == 'formencoded' && o.form) {
        var c = [];
        o.form.forEach((e) => {
          c.push(`${e.name}=${e.value}`);
        });
        s = `"${c.join('&')}"`;
      } else if (o.raw) {
        s = o.type == 'json' ? `JSON.stringify(${o.raw})` : `\`${o.raw}\``;
      } else if (o.graphql) {
        let e = o.graphql.variables;
        let t = e ? JSON.parse(e.replace(/\n/g, ' ')) : '{}';
        n.push('let gqlBody = {');
        n.push(`  query: \`${o.graphql.query}\`,`);
        n.push(`  variables: ${JSON.stringify(t)}`);
        n.push('}\n');
        s = 'JSON.stringify(gqlBody)';
      } else if (o.binary) {
        s = `'${r.convertFileToBase64(o.binary)}'`;
      }
    }
    if (s) {
      n.push(`let bodyContent = ${s};\n`);
    }
    n.push('let reqOptions = {');
    n.push(`  url: "${e.url}",`);
    n.push(`  method: "${e.method}",`);
    n.push('  headers: headersList,');
    if (s) {
      n.push('  data: bodyContent,');
    }
    n.push('}\n');
    n.push('let response = await axios.request(reqOptions);');
    n.push('console.log(response.data);');
    n.push('');
    t.code = n.join('\n');
    return t;
  }
};
