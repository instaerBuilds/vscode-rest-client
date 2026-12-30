Object.defineProperty(exports, '__esModule', {
  value: true
});
const i = require('../code-models.js');
exports.default = class {
  constructor() {
    this.displayName = 'Dart Http';
    this.lang = 'dart';
    this.id = 'dart';
  }
  getCode(e) {
    let t = new i.CodeResultModel(this.lang);
    let n = [];
    let r = [];
    e.headers.forEach((e) => {
      r.push(` '${e.name}': '${e.value}'`);
    });
    n.push(`var headersList = {\n${r.join(',\n')} \n};`);
    n.push(`var url = Uri.parse('${e.url}');\n`);
    let a = '';
    let s = 'Request';
    let o = e.body;
    if (o) {
      if (o.type == 'formdata' && (o.form || o.files)) {
        let e = [];
        o.form?.forEach((t) => {
          e.push(` '${t.name}': '${t.value}'`);
        });
        o.files?.forEach((e) => {
          a += `req.files.add(await http.MultipartFile.fromPath('${e.name}', '${e.value}'));\n`;
        });
        n.push(`var body = {\n${e.join(',\n')} \n};\n`);
        a += 'req.fields.addAll(body);';
        s = 'MultipartRequest';
      } else if (o.type == 'formencoded' && o.form) {
        let e = [];
        o.form?.forEach((t) => {
          e.push(` '${t.name}': '${t.value}'`);
        });
        n.push(`var body = {\n${e.join(',\n')} \n};\n`);
        a += 'req.bodyFields = body;';
      } else if (o.raw) {
        if (o.type == 'json') {
          n.push(`var body = ${o.raw};\n`);
          a += 'req.body = json.encode(body);\n';
        } else {
          n.push(`var body = '''${o.raw}''';\n`);
          a += 'req.body = body;';
        }
      } else if (o.graphql) {
        let e = o.graphql.variables;
        let t = JSON.stringify(o.graphql.query);
        n.push('var body = {');
        n.push(`  "query": ${t.replace(/\$/g, '\\$')},`);
        if (e) {
          n.push(`  "variables": ${e}`);
        }
        n.push('};\n');
        a += 'req.body = json.encode(body);';
      } else if (o.binary) {
        n.push(`var file = File('${o.binary}');\n`);
        n.push('var body = await file.readAsBytes();\n');
        a += 'req.bodyBytes = body;';
      }
    }
    n.push(`var req = http.${s}('${e.method}', url);`);
    n.push('req.headers.addAll(headersList);');
    if (a) {
      n.push(a);
    }
    n.push('\nvar res = await req.send();');
    n.push('final resBody = await res.stream.bytesToString();');
    n.push('\nif (res.statusCode >= 200 && res.statusCode < 300) {');
    n.push('  print(resBody);');
    n.push('}\nelse {');
    n.push('  print(res.reasonPhrase);');
    n.push('}');
    t.code = n.join('\n');
    return t;
  }
};
