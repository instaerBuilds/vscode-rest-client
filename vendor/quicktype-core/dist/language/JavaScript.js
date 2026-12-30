Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.JavaScriptRenderer =
  exports.legalizeName =
  exports.JavaScriptTargetLanguage =
  exports.javaScriptOptions =
    undefined;
const i = require('collection-utils');
const r = require('../TypeUtils.js');
const a = require('../support/Acronyms.js');
const s = require('../support/Converters.js');
const o = require('../support/Strings.js');
const c = require('../support/Support.js');
const u = require('../Source.js');
const l = require('../Naming.js');
const p = require('../ConvenienceRenderer.js');
const d = require('../TargetLanguage.js');
const h = require('../RendererOptions.js');
const f = require('./JavaScriptUnicodeMaps.js');
exports.javaScriptOptions = {
  acronymStyle: (0, a.acronymOption)(a.AcronymStyleOptions.Pascal),
  runtimeTypecheck: new h.BooleanOption(
    'runtime-typecheck',
    'Verify JSON.parse results at runtime',
    true
  ),
  runtimeTypecheckIgnoreUnknownProperties: new h.BooleanOption(
    'runtime-typecheck-ignore-unknown-properties',
    'Ignore unknown properties when verifying at runtime',
    false,
    'secondary'
  ),
  converters: (0, s.convertersOption)(),
  rawType: new h.EnumOption(
    'raw-type',
    'Type of raw input (json by default)',
    [
      ['json', 'json'],
      ['any', 'any']
    ],
    'json',
    'secondary'
  )
};
class m extends d.TargetLanguage {
  constructor(e = 'JavaScript', t = ['javascript', 'js', 'jsx'], n = 'js') {
    super(e, t, n);
  }
  getOptions() {
    return [
      exports.javaScriptOptions.runtimeTypecheck,
      exports.javaScriptOptions.runtimeTypecheckIgnoreUnknownProperties,
      exports.javaScriptOptions.acronymStyle,
      exports.javaScriptOptions.converters,
      exports.javaScriptOptions.rawType
    ];
  }
  get stringTypeMapping() {
    const e = new Map();
    const t = 'date-time';
    e.set('date', t);
    e.set('date-time', t);
    return e;
  }
  get supportsOptionalClassProperties() {
    return true;
  }
  get supportsFullObjectType() {
    return true;
  }
  makeRenderer(e, n) {
    return new b(this, e, (0, h.getOptionValues)(exports.javaScriptOptions, n));
  }
}
exports.JavaScriptTargetLanguage = m;
exports.legalizeName = (0, o.utf16LegalizeCharacters)(f.isES3IdentifierPart);
const v = (0, l.funPrefixNamer)('properties', (e) => e);
class b extends p.ConvenienceRenderer {
  constructor(e, t, n) {
    super(e, t);
    this._jsOptions = n;
  }
  nameStyle(e, n) {
    const i = (0, a.acronymStyle)(this._jsOptions.acronymStyle);
    const r = (0, o.splitIntoWords)(e);
    return (0, o.combineWords)(
      r,
      exports.legalizeName,
      n ? o.firstUpperWordStyle : o.allLowerWordStyle,
      o.firstUpperWordStyle,
      n ? (e) => (0, o.capitalize)(i(e)) : o.allLowerWordStyle,
      i,
      '',
      f.isES3IdentifierStart
    );
  }
  makeNamedTypeNamer() {
    return (0, l.funPrefixNamer)('types', (e) => this.nameStyle(e, true));
  }
  namerForObjectProperty() {
    return v;
  }
  makeUnionMemberNamer() {
    return null;
  }
  makeEnumCaseNamer() {
    return (0, l.funPrefixNamer)('enum-cases', (e) => this.nameStyle(e, true));
  }
  namedTypeToNameForTopLevel(e) {
    return (0, r.directlyReachableSingleNamedType)(e);
  }
  makeNameForProperty(e, t, n, i, r) {
    return super.makeNameForProperty(e, t, n, i, undefined);
  }
  emitDescriptionBlock(e) {
    this.emitCommentLines(e, ' * ', '/**', ' */');
  }
  typeMapTypeFor(e) {
    if (['class', 'object', 'enum'].indexOf(e.kind) >= 0) {
      return ['r("', this.nameForNamedType(e), '")'];
    } else {
      return (0, r.matchType)(
        e,
        (e) => '"any"',
        (e) => 'null',
        (e) => 'true',
        (e) => '0',
        (e) => '3.14',
        (e) => '""',
        (e) => ['a(', this.typeMapTypeFor(e.items), ')'],
        (e) => (0, c.panic)('We handled this above'),
        (e) => ['m(', this.typeMapTypeFor(e.values), ')'],
        (e) => (0, c.panic)('We handled this above'),
        (e) => {
          const t = Array.from(e.getChildren()).map((e) => this.typeMapTypeFor(e));
          return ['u(', ...(0, i.arrayIntercalate)(', ', t), ')'];
        },
        (e) => (e.kind === 'date-time' ? 'Date' : '""')
      );
    }
  }
  typeMapTypeForProperty(e) {
    const t = this.typeMapTypeFor(e.type);
    if (e.isOptional) {
      return ['u(undefined, ', t, ')'];
    } else {
      return t;
    }
  }
  emitBlock(e, t, n) {
    this.emitLine(e, '{');
    this.indent(n);
    this.emitLine('}', t);
  }
  emitTypeMap() {
    const { any: e } = this.typeAnnotations;
    this.emitBlock(`const typeMap${e} = `, ';', () => {
      this.forEachObject('none', (e, t) => {
        const n = e.getAdditionalProperties();
        const i = n !== undefined ? this.typeMapTypeFor(n) : 'false';
        this.emitLine('"', t, '": o([');
        this.indent(() => {
          this.forEachClassProperty(e, 'none', (e, t, n) => {
            this.emitLine(
              '{ json: "',
              (0, o.utf16StringEscape)(t),
              '", js: "',
              (0, u.modifySource)(o.utf16StringEscape, e),
              '", typ: ',
              this.typeMapTypeForProperty(n),
              ' },'
            );
          });
        });
        this.emitLine('], ', i, '),');
      });
      this.forEachEnum('none', (e, t) => {
        this.emitLine('"', t, '": [');
        this.indent(() => {
          this.forEachEnumCase(e, 'none', (e, t) => {
            this.emitLine(`"${(0, o.utf16StringEscape)(t)}",`);
          });
        });
        this.emitLine('],');
      });
    });
  }
  deserializerFunctionName(e) {
    return ['to', e];
  }
  deserializerFunctionLine(e, t) {
    return ['function ', this.deserializerFunctionName(t), '(json)'];
  }
  serializerFunctionName(e) {
    return [(0, u.modifySource)(o.camelCase, e), 'ToJson'];
  }
  serializerFunctionLine(e, t) {
    return ['function ', this.serializerFunctionName(t), '(value)'];
  }
  get moduleLine() {}
  get castFunctionLines() {
    return ['function cast(val, typ)', 'function uncast(val, typ)'];
  }
  get typeAnnotations() {
    return {
      any: '',
      anyArray: '',
      anyMap: '',
      string: '',
      stringArray: '',
      boolean: '',
      never: ''
    };
  }
  emitConvertModuleBody() {
    const e = (e, t) => {
      const n = this.typeMapTypeFor(e);
      this.emitBlock([this.deserializerFunctionLine(e, t), ' '], '', () => {
        const e = this._jsOptions.rawType === 'json' ? 'JSON.parse(json)' : 'json';
        if (this._jsOptions.runtimeTypecheck) {
          this.emitLine('return cast(', e, ', ', n, ');');
        } else {
          this.emitLine('return ', e, ';');
        }
      });
      this.ensureBlankLine();
      this.emitBlock([this.serializerFunctionLine(e, t), ' '], '', () => {
        if (this._jsOptions.rawType === 'json') {
          if (this._jsOptions.runtimeTypecheck) {
            this.emitLine('return JSON.stringify(uncast(value, ', n, '), null, 2);');
          } else {
            this.emitLine('return JSON.stringify(value);');
          }
        } else if (this._jsOptions.runtimeTypecheck) {
          this.emitLine('return uncast(value, ', n, ');');
        } else {
          this.emitLine('return value;');
        }
      });
    };
    if (this._jsOptions.converters === s.ConvertersOptions.AllObjects) {
      this.forEachObject('interposing', e);
    } else {
      this.forEachTopLevel('interposing', e);
    }
  }
  emitConvertModuleHelpers() {
    if (this._jsOptions.runtimeTypecheck) {
      const {
        any: e,
        anyArray: t,
        anyMap: n,
        string: i,
        stringArray: r,
        never: a
      } = this.typeAnnotations;
      this.ensureBlankLine();
      this.emitMultiline(
        `function invalidValue(typ${e}, val${e}, key${e} = '')${a} {\n    if (key) {\n        throw Error(\`Invalid value for key "\${key}". Expected type \${JSON.stringify(typ)} but got \${JSON.stringify(val)}\`);\n    }\n    throw Error(\`Invalid value \${JSON.stringify(val)} for type \${JSON.stringify(typ)}\`, );\n}\n\nfunction jsonToJSProps(typ${e})${e} {\n    if (typ.jsonToJS === undefined) {\n        const map${e} = {};\n        typ.props.forEach((p${e}) => map[p.json] = { key: p.js, typ: p.typ });\n        typ.jsonToJS = map;\n    }\n    return typ.jsonToJS;\n}\n\nfunction jsToJSONProps(typ${e})${e} {\n    if (typ.jsToJSON === undefined) {\n        const map${e} = {};\n        typ.props.forEach((p${e}) => map[p.js] = { key: p.json, typ: p.typ });\n        typ.jsToJSON = map;\n    }\n    return typ.jsToJSON;\n}\n\nfunction transform(val${e}, typ${e}, getProps${e}, key${e} = '')${e} {\n    function transformPrimitive(typ${i}, val${e})${e} {\n        if (typeof typ === typeof val) return val;\n        return invalidValue(typ, val, key);\n    }\n\n    function transformUnion(typs${t}, val${e})${e} {\n        // val must validate against one typ in typs\n        const l = typs.length;\n        for (let i = 0; i < l; i++) {\n            const typ = typs[i];\n            try {\n                return transform(val, typ, getProps);\n            } catch (_) {}\n        }\n        return invalidValue(typs, val);\n    }\n\n    function transformEnum(cases${r}, val${e})${e} {\n        if (cases.indexOf(val) !== -1) return val;\n        return invalidValue(cases, val);\n    }\n\n    function transformArray(typ${e}, val${e})${e} {\n        // val must be an array with no invalid elements\n        if (!Array.isArray(val)) return invalidValue("array", val);\n        return val.map(el => transform(el, typ, getProps));\n    }\n\n    function transformDate(val${e})${e} {\n        if (val === null) {\n            return null;\n        }\n        const d = new Date(val);\n        if (isNaN(d.valueOf())) {\n            return invalidValue("Date", val);\n        }\n        return d;\n    }\n\n    function transformObject(props${n}, additional${e}, val${e})${e} {\n        if (val === null || typeof val !== "object" || Array.isArray(val)) {\n            return invalidValue("object", val);\n        }\n        const result${e} = {};\n        Object.getOwnPropertyNames(props).forEach(key => {\n            const prop = props[key];\n            const v = Object.prototype.hasOwnProperty.call(val, key) ? val[key] : undefined;\n            result[prop.key] = transform(v, prop.typ, getProps, prop.key);\n        });\n        Object.getOwnPropertyNames(val).forEach(key => {\n            if (!Object.prototype.hasOwnProperty.call(props, key)) {\n                result[key] = ${this._jsOptions.runtimeTypecheckIgnoreUnknownProperties ? 'val[key]' : 'transform(val[key], additional, getProps, key)'};\n            }\n        });\n        return result;\n    }\n\n    if (typ === "any") return val;\n    if (typ === null) {\n        if (val === null) return val;\n        return invalidValue(typ, val);\n    }\n    if (typ === false) return invalidValue(typ, val);\n    while (typeof typ === "object" && typ.ref !== undefined) {\n        typ = typeMap[typ.ref];\n    }\n    if (Array.isArray(typ)) return transformEnum(typ, val);\n    if (typeof typ === "object") {\n        return typ.hasOwnProperty("unionMembers") ? transformUnion(typ.unionMembers, val)\n            : typ.hasOwnProperty("arrayItems")    ? transformArray(typ.arrayItems, val)\n            : typ.hasOwnProperty("props")         ? transformObject(getProps(typ), typ.additional, val)\n            : invalidValue(typ, val);\n    }\n    // Numbers can be parsed by Date but shouldn't be.\n    if (typ === Date && typeof val !== "number") return transformDate(val);\n    return transformPrimitive(typ, val);\n}\n\n${this.castFunctionLines[0]} {\n    return transform(val, typ, jsonToJSProps);\n}\n\n${this.castFunctionLines[1]} {\n    return transform(val, typ, jsToJSONProps);\n}\n\nfunction a(typ${e}) {\n    return { arrayItems: typ };\n}\n\nfunction u(...typs${t}) {\n    return { unionMembers: typs };\n}\n\nfunction o(props${t}, additional${e}) {\n    return { props, additional };\n}\n\nfunction m(additional${e}) {\n    return { props: [], additional };\n}\n\nfunction r(name${i}) {\n    return { ref: name };\n}\n`
      );
      this.emitTypeMap();
    }
  }
  emitConvertModule() {
    this.ensureBlankLine();
    this.emitMultiline(
      `// Converts JSON ${this._jsOptions.rawType === 'json' ? 'strings' : 'types'} to/from your types`
    );
    if (this._jsOptions.runtimeTypecheck) {
      this.emitMultiline(
        `// and asserts the results${this._jsOptions.rawType === 'json' ? ' of JSON.parse' : ''} at runtime`
      );
    }
    const e = this.moduleLine;
    if (e === undefined) {
      this.emitConvertModuleBody();
    } else {
      this.emitBlock([e, ' '], '', () => this.emitConvertModuleBody());
    }
  }
  emitTypes() {}
  emitUsageImportComment() {
    this.emitLine('//   const Convert = require("./file");');
  }
  emitUsageComments() {
    this.emitMultiline('// To parse this data:\n//');
    this.emitUsageImportComment();
    this.emitLine('//');
    this.forEachTopLevel('none', (e, t) => {
      const n = (0, u.modifySource)(o.camelCase, t);
      this.emitLine('//   const ', n, ' = Convert.to', t, '(json);');
    });
    if (this._jsOptions.runtimeTypecheck) {
      this.emitLine('//');
      this.emitLine("// These functions will throw an error if the JSON doesn't");
      this.emitLine('// match the expected interface, even if the JSON is valid.');
    }
  }
  emitModuleExports() {
    this.ensureBlankLine();
    this.emitBlock('module.exports = ', ';', () => {
      this.forEachTopLevel('none', (e, t) => {
        const n = this.serializerFunctionName(t);
        const i = this.deserializerFunctionName(t);
        this.emitLine('"', n, '": ', n, ',');
        this.emitLine('"', i, '": ', i, ',');
      });
    });
  }
  emitSourceStructure() {
    if (this.leadingComments !== undefined) {
      this.emitCommentLines(this.leadingComments);
    } else {
      this.emitUsageComments();
    }
    this.emitTypes();
    this.emitConvertModule();
    this.emitConvertModuleHelpers();
    this.emitModuleExports();
  }
}
exports.JavaScriptRenderer = b;
