Object.defineProperty(exports, '__esModule', {
  value: true
});
const i = require('../code-models.js');
const r = require('../../utils/string-util.js');
exports.default = class {
  constructor() {
    this.displayName = 'Python HTTPX';
    this.lang = 'python';
    this.id = 'python-httpx';
  }
  getCode(e) {
    let t = new i.CodeResultModel(this.lang);
    let n = [];
    let a = [];
    let s = e.body;
    n.push('import httpx');
    if (s?.type == 'json') {
      n.push('import json');
    }
    n.push('\nclient = httpx.Client()\n');
    n.push(`reqUrl = "${e.url}"\n`);
    e.headers.forEach((e) => {
      a.push(` "${e.name}": "${e.value}"`);
    });
    let o = 'payload = ""';
    let c = '';
    let u = false;
    if (s) {
      if (s.type == 'formdata') {
        if (s.form && s.form.length > 0) {
          let e = 'kljmyvW1ndjXaOEAg4vPm6RBUqO6MC5A';
          var l = [];
          s.form.forEach((t) => {
            l.push(
              `--${e}\\r\\nContent-Disposition: form-data; name=\\"${t.name}\\"\\r\\n\\r\\n${t.value}\\r\\n`
            );
          });
          o = `payload = "${l.join('')}--${e}--\\r\\n"`;
          a.push(` "Content-Type": "multipart/form-data; boundary=${e}"`);
          u = true;
        }
        if (s.files && s.files.length > 0) {
          n.push('post_files = {');
          s.files?.forEach((e) => {
            n.push(`  "${e.name}": open("${e.value}", "rb"),`);
          });
          n.push('}');
          c = ' files=post_files,';
        }
      } else if (s.type == 'formencoded' && s.form && s.form.length > 0) {
        l = [];
        s.form.forEach((e) => {
          l.push(`${e.name}=${e.value}`);
        });
        o = `payload = "${l.join('&')}"`;
        u = true;
      } else if (s.raw) {
        o =
          s.type == 'json'
            ? `payload = json.dumps(${s.raw})`
            : `payload = "${s.raw.replace(/  +/g, ' ').replace(/\n/g, '\\n')}"`;
        u = true;
      } else if (s.graphql) {
        let e = s.graphql.variables;
        let t = e ? JSON.parse(e.replace(/\n/g, ' ')) : '{}';
        let n = {
          query: s.graphql.query,
          variables: t
        };
        o = `payload = "${JSON.stringify(n).replace(/"/g, '\\"').replace(/\\n/g, ' ')}"`;
        u = true;
      } else if (s.binary) {
        o = `payload = '${r.convertFileToBase64(s.binary)}'`;
        u = true;
      }
    }
    n.push(`headersList = {\n${a.join(',\n')} \n}`);
    n.push('');
    n.push(`${o}\n`);
    let p = u ? ' data=payload,' : '';
    n.push(`data = client.${e.method.toLowerCase()}(reqUrl,${p}${c} headers=headersList)\n`);
    n.push('print(data.text)');
    t.code = n.join('\n');
    return t;
  }
};
