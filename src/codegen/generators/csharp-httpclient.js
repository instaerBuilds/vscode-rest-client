Object.defineProperty(exports, '__esModule', {
  value: true
});
const i = require('../code-models.js');
const r = require('../../utils/string-util.js');
exports.default = class {
  constructor() {
    this.displayName = 'C# HttpClient';
    this.lang = 'csharp';
    this.id = 'cs-httpclient';
  }
  getCode(e) {
    let t = new i.CodeResultModel(this.lang);
    let n = [];
    n.push('var client = new HttpClient();');
    n.push('var request = new HttpRequestMessage();');
    n.push(`request.RequestUri = new Uri("${e.url}");`);
    n.push(`request.Method = HttpMethod.${r.firstLetterUpper(e.method)};`);
    n.push('');
    e.headers.forEach((e) => {
      if (!e.name.includes('Content-Type')) {
        n.push(`request.Headers.Add("${e.name}", "${e.value}");`);
      }
    });
    n.push('');
    let a = e.body;
    if (a) {
      if (a.type == 'formdata' && (a.form || a.files)) {
        n.push('var content = new MultipartFormDataContent();');
        a.form?.forEach((e) => {
          n.push(`content.Add(new StringContent("${e.value}"), "${e.name}");`);
        });
        a.files?.forEach((e) => {
          n.push(
            `content.Add(new ByteArrayContent(File.ReadAllBytes("${e.value}")), "file", "${e.name}");`
          );
        });
        n.push('request.Content = content;\n');
      } else if (a.type == 'formencoded' && a.form) {
        n.push('var formList = new List<KeyValuePair<string, string>>();');
        a.form.forEach((e) => {
          n.push(`formList.Add(new KeyValuePair<string, string>("${e.name}", "${e.value}"));`);
        });
        n.push('request.Content = new FormUrlEncodedContent(formList);\n');
      } else if (a.raw) {
        let e = 'application/json';
        if (a.type == 'xml') {
          e = 'application/xml';
        }
        if (a.type === 'text') {
          e = 'text/plain';
        }
        let t = JSON.stringify(a.raw);
        n.push(`var bodyString = ${t.replace(/\\n/g, '')};`);
        n.push(`var content = new StringContent(bodyString, Encoding.UTF8, "${e}");`);
        n.push('request.Content = content;\n');
      } else if (a.graphql) {
        let e = a.graphql.variables;
        let t = e ? JSON.parse(e.replace(/\n/g, ' ')) : '{}';
        let i = {
          query: a.graphql.query,
          variables: t
        };
        let r = JSON.stringify(i);
        n.push(
          `var content = new StringContent("${r.replace(/"/g, '\\"').replace(/\\n/g, ' ')}", Encoding.UTF8, "application/json");`
        );
        n.push('request.Content = content;\n');
      } else if (a.binary) {
        let t = e.headers.find((e) => e.name == 'Content-Type')?.value;
        n.push(`var base64 = Convert.ToBase64String(File.ReadAllBytes("${a.binary}"));`);
        n.push(`var content = new StringContent(base64, Encoding.UTF8, "${t}");`);
        n.push('request.Content = content;\n');
      }
    }
    n.push('var response = await client.SendAsync(request);');
    n.push('var result = await response.Content.ReadAsStringAsync();');
    n.push('Console.WriteLine(result);');
    t.code = n.join('\n');
    return t;
  }
};
