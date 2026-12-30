Object.defineProperty(exports, '__esModule', {
  value: true
});
const i = require('../code-models.js');
const r = require('../../utils/string-util.js');
exports.default = class {
  constructor() {
    this.displayName = 'Python Requests';
    this.lang = 'python';
    this.id = 'python-requests';
  }
  getCode(e) {
    let t = new i.CodeResultModel(this.lang);
    let n = [];
    let a = [];
    let s = e.body;
    n.push('import requests');
    if (s?.type == 'json') {
      n.push('import json');
    }
    n.push(`\nreqUrl = "${e.url}"\n`);
    e.headers.forEach((e) => {
      a.push(` "${e.name}": "${e.value}"`);
    });
    let o = 'payload = ""';
    let c = '';
    if (s) {
      if (s.type == 'formdata') {
        if (s.form && s.form.length > 0) {
          let e = 'kljmyvW1ndjXaOEAg4vPm6RBUqO6MC5A';
          var u = [];
          s.form.forEach((t) => {
            u.push(
              `--${e}\\r\\nContent-Disposition: form-data; name=\\"${t.name}\\"\\r\\n\\r\\n${t.value}\\r\\n`
            );
          });
          o = `payload = "${u.join('')}--${e}--\\r\\n"`;
          a.push(` "Content-Type": "multipart/form-data; boundary=${e}"`);
        }
        if (s.files && s.files.length > 0) {
          n.push('post_files = {');
          s.files?.forEach((e) => {
            n.push(`  "${e.name}": open("${e.value}", "rb"),`);
          });
          n.push('}');
          c = 'files=post_files,';
        }
      } else if (s.type == 'formencoded' && s.form && s.form.length > 0) {
        u = [];
        s.form.forEach((e) => {
          u.push(`${e.name}=${e.value}`);
        });
        o = `payload = "${u.join('&')}"`;
      } else if (s.raw) {
        o =
          s.type == 'json'
            ? `payload = json.dumps(${s.raw})`
            : `payload = "${s.raw.replace(/  +/g, ' ').replace(/\n/g, '\\n')}"`;
      } else if (s.graphql) {
        let e = s.graphql.variables;
        let t = e ? JSON.parse(e.replace(/\n/g, ' ')) : '{}';
        let n = {
          query: s.graphql.query,
          variables: t
        };
        o = `payload = "${JSON.stringify(n).replace(/"/g, '\\"').replace(/\\n/g, ' ')}"`;
      } else if (s.binary) {
        o = `payload = '${r.convertFileToBase64(s.binary)}'`;
      }
    }
    n.push(`headersList = {\n${a.join(',\n')} \n}`);
    n.push('');
    n.push(`${o}\n`);
    n.push(
      `response = requests.request("${e.method}", reqUrl, data=payload, ${c} headers=headersList)\n`
    );
    n.push('print(response.text)');
    t.code = n.join('\n');
    return t;
  }
};
