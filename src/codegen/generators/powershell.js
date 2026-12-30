Object.defineProperty(exports, '__esModule', {
  value: true
});
const i = require('../code-models.js');
const r = require('../../utils/string-util.js');
exports.default = class {
  constructor() {
    this.displayName = 'PowerShell';
    this.lang = 'powershell';
    this.id = 'powershell';
  }
  getCode(e) {
    let t = new i.CodeResultModel(this.lang);
    let n = [];
    let a = '';
    n.push('$headers = @{}');
    e.headers.forEach((e) => {
      n.push(`$headers.Add("${e.name}", "${e.value}")`);
    });
    let s = '';
    let o = e.body;
    let c = e.headers.find((e) => e.name == 'Content-Type')?.value;
    if (c) {
      a = `-ContentType '${c}'`;
    }
    if (o) {
      if (o.type == 'formdata') {
        let e = 'kljmyvW1ndjXaOEAg4vPm6RBUqO6MC5A';
        var u = [];
        if (o.form && o.form.length > 0) {
          o.form.forEach((t) => {
            u.push(`--${e}\nContent-Disposition: form-data; name="${t.name}"\n\n${t.value}\n`);
          });
        }
        s = `$body = '${u.join('')}--${e}--\n'`;
        n.push(`$contentType = 'multipart/form-data; boundary=${e}'`);
        a = '-ContentType $contentType';
      } else if (o.type == 'formencoded' && o.form && o.form.length > 0) {
        u = [];
        o.form.forEach((e) => {
          u.push(`${e.name}=${e.value}`);
        });
        s = `$body = '${u.join('&')}'`;
      } else if (o.raw) {
        s = `$body = '${o.raw}'`;
      } else if (o.graphql) {
        let e = o.graphql.variables;
        let t = e ? JSON.parse(e.replace(/\n/g, ' ')) : '{}';
        let n = {
          query: o.graphql.query,
          variables: t
        };
        s = `$body = "${JSON.stringify(n).replace(/\$/g, '`$').replace(/"/g, '`"').replace(/\\n/g, ' ')}"`;
      } else if (o.binary) {
        s = `$body = '${r.convertFileToBase64(o.binary)}'`;
      }
    }
    n.push('');
    n.push(`$reqUrl = '${e.url}'`);
    n.push(`${s}\n`);
    let l = s ? '-Body $body' : '';
    n.push(
      `$response = Invoke-RestMethod -Uri $reqUrl -Method ${r.firstLetterUpper(e.method)} -Headers $headers ${a} ${l}`
    );
    n.push('$response | ConvertTo-Json');
    t.code = n.join('\n');
    return t;
  }
};
