Object.defineProperty(exports, '__esModule', {
  value: true
});
const i = require('../code-models.js');
const r = require('url');
const a = require('../../utils/string-util.js');
exports.default = class {
  constructor() {
    this.displayName = 'Python http.client';
    this.lang = 'python';
    this.id = 'python-httpclient';
  }
  getCode(e) {
    let t = new i.CodeResultModel(this.lang);
    let n = [];
    let s = [];
    let o = e.body;
    n.push('import http.client');
    if (o?.type == 'json') {
      n.push('import json');
    }
    const c = new r.URL(e.url);
    if (c.port) {
      n.push(`\nconn = http.client.HTTPSConnection("${c.hostname}", ${c.port})\n`);
    } else {
      n.push(`\nconn = http.client.HTTPSConnection("${c.hostname}")\n`);
    }
    e.headers.forEach((e) => {
      s.push(` "${e.name}": "${e.value}"`);
    });
    let u = 'payload = ""';
    if (o) {
      if (o.type == 'formdata' && o.form && o.form.length > 0) {
        let e = 'kljmyvW1ndjXaOEAg4vPm6RBUqO6MC5A';
        var l = [];
        o.form.forEach((t) => {
          l.push(
            `--${e}\\r\\nContent-Disposition: form-data; name=\\"${t.name}\\"\\r\\n\\r\\n${t.value}\\r\\n`
          );
        });
        u = `payload = "${l.join('')}--${e}--\\r\\n"`;
        s.push(` "Content-Type": "multipart/form-data; boundary=${e}"`);
      } else if (o.type == 'formencoded' && o.form && o.form.length > 0) {
        l = [];
        o.form.forEach((e) => {
          l.push(`${e.name}=${e.value}`);
        });
        u = `payload = "${l.join('&')}"`;
      } else if (o.raw) {
        u =
          o.type == 'json'
            ? `payload = json.dumps(${o.raw})`
            : `payload = "${o.raw.replace(/  +/g, ' ').replace(/\n/g, '\\n')}"`;
      } else if (o.graphql) {
        let e = o.graphql.variables;
        let t = e ? JSON.parse(e.replace(/\n/g, ' ')) : '{}';
        let n = {
          query: o.graphql.query,
          variables: t
        };
        u = `payload = "${JSON.stringify(n).replace(/"/g, '\\"').replace(/\\n/g, ' ')}"`;
      } else if (o.binary) {
        u = `payload = "${a.convertFileToBase64(o.binary)}"`;
      }
    }
    n.push(`headersList = {\n${s.join(',\n')} \n}`);
    n.push('');
    n.push(`${u}\n`);
    n.push(`conn.request("${e.method}", "${c.pathname}${c.search}", payload, headersList)`);
    n.push('response = conn.getresponse()');
    n.push('result = response.read()\n');
    n.push('print(result.decode("utf-8"))');
    t.code = n.join('\n');
    return t;
  }
};
