Object.defineProperty(exports, '__esModule', {
  value: true
});
const i = require('../models/code-models.js');
const r = require('../core/app-constants.js');
var a = require('httpsnippet');
const s = require('./language-list.js');
var o = require('fs');
const c = [
  'csharp',
  'dart',
  'golang',
  'javascript',
  'java',
  'kotlin',
  'objectivec',
  'php',
  'powershell',
  'python',
  'ruby',
  'swift',
  'r'
];
exports.default = class {
  constructor() {
    this.codegen = new i.CodeProcessor();
  }
  generateCode(e, t, n) {
    let r = new i.CodeResultModel(t ?? '');
    let a = s.CODEGEN_LANGUAGE_LIST.find((e) => e.key == t);
    let o = a?.clients.find((e) => e.key == n);
    try {
      if (o?.tcId) {
        this.encodeUrlQueryParams(e);
        let t = this.codegen.getCode(o.tcId, e);
        r.code = t?.code ?? '';
      } else {
        r.code = this.generateHttpSnippetCode(e, t ?? 'c', n);
      }
    } catch (e) {
      r.code = 'Error while generating code snippet';
    }
    r.lang = this.getCodeEditorLang(t);
    return {
      codeResult: r,
      langSettingKey: t ? `${t}==${n}` : '',
      codeHightlightLang: this.getCodeHighlightLang(t)
    };
  }
  encodeUrlQueryParams(e) {
    let t = e.url;
    if (!t) {
      return;
    }
    let n = t.split('?');
    if (n.length < 2) {
      return;
    }
    let i = n[1].split('&').map((e) => {
      let t = e.split('=');
      let n = t[1] || '';
      if (!this.isUrlEncoded(n)) {
        n = encodeURIComponent(n);
      }
      return `${t[0]}=${n}`;
    });
    e.url = `${n[0]}?${i.join('&')}`;
  }
  isUrlEncoded(e) {
    return (e = e || '') !== decodeURIComponent(e);
  }
  getCodeEditorLang(e) {
    if (e) {
      if (e == 'node') {
        e = 'javascript';
      }
      if (e == 'objc') {
        e = 'objective-c';
      }
      return e;
    } else {
      return 'text';
    }
  }
  getCodeHighlightLang(e) {
    if (!e) {
      return 'text';
    }
    if (e == 'node' || e == 'curl' || e == 'shell' || e == 'c' || e == 'clojure' || e == 'ocaml') {
      e = 'javascript';
    }
    if (e == 'go') {
      e = 'golang';
    }
    if (e == 'objc') {
      e = 'objectivec';
    }
    if (!c.find((t) => t === e)) {
      e = 'text';
    }
    return e;
  }
  generateHttpSnippetCode(e, t, n) {
    if (!e.url) {
      return '';
    }
    let i = e.headers
      .filter((e) => !e.isDisabled)
      .map((e) => ({
        name: e.name,
        value: e.value
      }));
    let r = this.buildRequestBody(e);
    return new a({
      method: e.method,
      url: e.url?.replace(/ /g, '%20'),
      httpVersion: '',
      cookies: [],
      headers: i,
      queryString: [],
      headersSize: -1,
      bodySize: -1,
      postData: r
    }).convert(t, n);
  }
  buildRequestBody(e) {
    if (!e.body) {
      return;
    }
    let t = {
      mimeType: '',
      text: '',
      params: [],
      fileName: undefined
    };
    if (e.body.type === 'formdata' && e.body.form) {
      let n = [];
      e.body.form.forEach((e) => {
        if (e.name && !e.isDisabled) {
          n.push({
            name: e.name,
            value: e.value
          });
        }
      });
      e.body.files?.forEach((e) => {
        if (e.name && !e.isDisabled) {
          n.push({
            name: e.name,
            fileName: e.value,
            value: ''
          });
        }
      });
      t.mimeType = r.ContentTypeHeader.MultipartFormData;
      t.params = n;
    } else if (e.body.type === 'formencoded' && e.body.form) {
      let n = [];
      e.body.form.forEach((e) => {
        if (e.name && !e.isDisabled) {
          n.push({
            name: e.name,
            value: e.value
          });
        }
      });
      t.mimeType = r.ContentTypeHeader.FormUrlEncoded;
      t.params = n;
    } else if (e.body.type === 'json') {
      t.mimeType = r.ContentTypeHeader.ApplicationJson;
      t.text = e.body.raw ?? '';
    } else if (e.body.type === 'xml') {
      t.mimeType = r.ContentTypeHeader.ApplicationXml;
      t.text = e.body.raw ?? '';
    } else if (e.body.type === 'text') {
      t.mimeType = r.ContentTypeHeader.TextPlain;
      t.text = e.body.raw ?? '';
    } else if (e.body.type === 'binary') {
      t.mimeType = r.ContentTypeHeader.ApplicationOctetStream;
      var n = this.readBinaryFileAsBase64(e.body.binary);
      t.text = n;
    } else if (e.body.type === 'graphql') {
      let n;
      t.mimeType = r.ContentTypeHeader.ApplicationGraphQL;
      if (e.body.graphql?.variables) {
        n = JSON.parse(e.body.graphql?.variables);
      }
      t.text = JSON.stringify({
        query: e.body.graphql?.query,
        variables: n
      });
    } else {
      t = undefined;
    }
    return t;
  }
  readBinaryFileAsBase64(e) {
    if (e) {
      return o.readFileSync(e, 'base64');
    }
  }
};
