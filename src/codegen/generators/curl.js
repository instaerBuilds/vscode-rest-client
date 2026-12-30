Object.defineProperty(exports, '__esModule', {
  value: true
});
const i = require('../code-models.js');
exports.default = class {
  constructor() {
    this.displayName = 'cURL';
    this.lang = 'curl';
    this.id = 'curl';
  }
  getCode(e) {
    let t = new i.CodeResultModel(this.lang);
    let n = [];
    let r = '';
    if (e.auth && e.auth.type == 'ntlm' && e.auth.ntlm) {
      r = e.auth.ntlm.domain
        ? ` --ntlm -u '${e.auth.ntlm.domain}\\\\${e.auth.ntlm.username}:${e.auth.ntlm.password}' `
        : ` --ntlm -u '${e.auth.ntlm.username}:${e.auth.ntlm.password}' `;
    }
    n.push(`curl ${r} -X ${e.method}`);
    n.push(`  '${e.url}'`);
    e.headers.forEach((e) => {
      n.push(`  --header '${e.name}: ${e.value}'`);
    });
    let a = e.body;
    if (a) {
      if (a.type == 'formdata' && (a.form || a.files)) {
        a.form?.forEach((e) => {
          n.push(`  --form '${e.name}="${e.value}"'`);
        });
        a.files?.forEach((e) => {
          n.push(`  --form '${e.name}=@${e.value}'`);
        });
      } else if (a.type == 'formencoded' && a.form) {
        a.form.forEach((e) => {
          n.push(`  --data-urlencode '${e.name}=${e.value}'`);
        });
      } else if (a.raw) {
        n.push(`  --data-raw '${a.raw}'`);
      } else if (a.graphql) {
        let e = a.graphql.variables;
        let t = e ? JSON.parse(e.replace(/\n/g, ' ')) : '{}';
        let i = {
          query: a.graphql.query,
          variables: t
        };
        n.push(`  --data-raw '${JSON.stringify(i)}'`);
      } else if (a.binary) {
        n.push(`  --data-binary '@${a.binary}'`);
      }
    }
    t.code = n.join(' \\\n');
    return t;
  }
};
