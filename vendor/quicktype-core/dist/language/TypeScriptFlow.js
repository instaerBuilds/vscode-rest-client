Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.FlowRenderer =
  exports.FlowTargetLanguage =
  exports.TypeScriptRenderer =
  exports.TypeScriptFlowBaseRenderer =
  exports.TypeScriptTargetLanguage =
  exports.TypeScriptFlowBaseTargetLanguage =
  exports.tsFlowOptions =
    undefined;
const i = require('../Type.js');
const r = require('../TypeUtils.js');
const a = require('../support/Strings.js');
const s = require('../Source.js');
const o = require('../Naming.js');
const c = require('../RendererOptions.js');
const u = require('./JavaScript.js');
const l = require('../support/Support.js');
const p = require('./JavaScriptUnicodeMaps.js');
exports.tsFlowOptions = Object.assign({}, u.javaScriptOptions, {
  justTypes: new c.BooleanOption('just-types', 'Interfaces only', false),
  nicePropertyNames: new c.BooleanOption(
    'nice-property-names',
    'Transform property names to be JavaScripty',
    false
  ),
  declareUnions: new c.BooleanOption('explicit-unions', 'Explicitly name unions', false),
  preferUnions: new c.BooleanOption('prefer-unions', 'Use union type instead of enum', false)
});
const d = {
  any: ': any',
  anyArray: ': any[]',
  anyMap: ': { [k: string]: any }',
  string: ': string',
  stringArray: ': string[]',
  boolean: ': boolean'
};
class h extends u.JavaScriptTargetLanguage {
  getOptions() {
    return [
      exports.tsFlowOptions.justTypes,
      exports.tsFlowOptions.nicePropertyNames,
      exports.tsFlowOptions.declareUnions,
      exports.tsFlowOptions.runtimeTypecheck,
      exports.tsFlowOptions.runtimeTypecheckIgnoreUnknownProperties,
      exports.tsFlowOptions.acronymStyle,
      exports.tsFlowOptions.converters,
      exports.tsFlowOptions.rawType,
      exports.tsFlowOptions.preferUnions
    ];
  }
  get supportsOptionalClassProperties() {
    return true;
  }
}
exports.TypeScriptFlowBaseTargetLanguage = h;
function f(e) {
  const t = (0, a.utf16StringEscape)(e);
  const n = `"${t}"`;
  if (e.length === 0) {
    return n;
  } else if ((0, p.isES3IdentifierStart)(e.codePointAt(0))) {
    if (t !== e || (0, u.legalizeName)(e) !== e) {
      return n;
    } else {
      return e;
    }
  } else {
    return n;
  }
}
exports.TypeScriptTargetLanguage = class extends h {
  constructor() {
    super('TypeScript', ['typescript', 'ts', 'tsx'], 'ts');
  }
  makeRenderer(e, n) {
    return new v(this, e, (0, c.getOptionValues)(exports.tsFlowOptions, n));
  }
};
class m extends u.JavaScriptRenderer {
  constructor(e, t, n) {
    super(e, t, n);
    this._tsFlowOptions = n;
  }
  namerForObjectProperty() {
    if (this._tsFlowOptions.nicePropertyNames) {
      return (0, o.funPrefixNamer)('properties', (e) => this.nameStyle(e, false));
    } else {
      return super.namerForObjectProperty();
    }
  }
  sourceFor(e) {
    if (['class', 'object', 'enum'].indexOf(e.kind) >= 0) {
      return (0, s.singleWord)(this.nameForNamedType(e));
    } else {
      return (0, r.matchType)(
        e,
        (e) => (0, s.singleWord)('any'),
        (e) => (0, s.singleWord)('null'),
        (e) => (0, s.singleWord)('boolean'),
        (e) => (0, s.singleWord)('number'),
        (e) => (0, s.singleWord)('number'),
        (e) => (0, s.singleWord)('string'),
        (e) => {
          const t = this.sourceFor(e.items);
          if (
            (e.items instanceof i.UnionType && !this._tsFlowOptions.declareUnions) ||
            e.items instanceof i.ArrayType
          ) {
            return (0, s.singleWord)(['Array<', t.source, '>']);
          } else {
            return (0, s.singleWord)([(0, s.parenIfNeeded)(t), '[]']);
          }
        },
        (e) => (0, l.panic)('We handled this above'),
        (e) => (0, s.singleWord)(['{ [key: string]: ', this.sourceFor(e.values).source, ' }']),
        (e) => (0, l.panic)('We handled this above'),
        (e) => {
          if (this._tsFlowOptions.declareUnions && (0, r.nullableFromUnion)(e) === null) {
            return (0, s.singleWord)(this.nameForNamedType(e));
          }
          {
            const t = Array.from(e.getChildren()).map((e) =>
              (0, s.parenIfNeeded)(this.sourceFor(e))
            );
            return (0, s.multiWord)(' | ', ...t);
          }
        },
        (e) => (e.kind === 'date-time' ? (0, s.singleWord)('Date') : (0, s.singleWord)('string'))
      );
    }
  }
  emitClassBlockBody(e) {
    this.emitPropertyTable(e, (e, t, n) => {
      const i = n.type;
      return [
        [(0, s.modifySource)(f, e), n.isOptional ? '?' : '', ': '],
        [this.sourceFor(i).source, ';']
      ];
    });
  }
  emitClass(e, t) {
    this.emitDescription(this.descriptionForType(e));
    this.emitClassBlock(e, t);
  }
  emitUnion(e, t) {
    if (!this._tsFlowOptions.declareUnions) {
      return;
    }
    this.emitDescription(this.descriptionForType(e));
    const n = (0, s.multiWord)(
      ' | ',
      ...Array.from(e.getChildren()).map((e) => (0, s.parenIfNeeded)(this.sourceFor(e)))
    );
    this.emitLine('export type ', t, ' = ', n.source, ';');
  }
  emitTypes() {
    this.forEachNamedType(
      'leading-and-interposing',
      (e, t) => this.emitClass(e, t),
      (e, t) => this.emitEnum(e, t),
      (e, t) => this.emitUnion(e, t)
    );
  }
  emitUsageComments() {
    if (!this._tsFlowOptions.justTypes) {
      super.emitUsageComments();
    }
  }
  deserializerFunctionLine(e, t) {
    return [
      'function to',
      t,
      '(json: ',
      this._tsFlowOptions.rawType === 'json' ? 'string' : 'any',
      '): ',
      this.sourceFor(e).source
    ];
  }
  serializerFunctionLine(e, t) {
    const n = (0, s.modifySource)(a.camelCase, t);
    const i = this._tsFlowOptions.rawType === 'json' ? 'string' : 'any';
    return ['function ', n, 'ToJson(value: ', this.sourceFor(e).source, '): ', i];
  }
  get moduleLine() {}
  get castFunctionLines() {
    return ['function cast<T>(val: any, typ: any): T', 'function uncast<T>(val: T, typ: any): any'];
  }
  get typeAnnotations() {
    throw new Error('not implemented');
  }
  emitConvertModule() {
    if (!this._tsFlowOptions.justTypes) {
      super.emitConvertModule();
    }
  }
  emitConvertModuleHelpers() {
    if (!this._tsFlowOptions.justTypes) {
      super.emitConvertModuleHelpers();
    }
  }
  emitModuleExports() {
    if (!this._tsFlowOptions.justTypes) {
      super.emitModuleExports();
    }
  }
}
exports.TypeScriptFlowBaseRenderer = m;
class v extends m {
  forbiddenNamesForGlobalNamespace() {
    return ['Array', 'Date'];
  }
  deserializerFunctionLine(e, t) {
    return [
      'public static to',
      t,
      '(json: ',
      this._tsFlowOptions.rawType === 'json' ? 'string' : 'any',
      '): ',
      this.sourceFor(e).source
    ];
  }
  serializerFunctionLine(e, t) {
    const n = (0, s.modifySource)(a.camelCase, t);
    const i = this._tsFlowOptions.rawType === 'json' ? 'string' : 'any';
    return ['public static ', n, 'ToJson(value: ', this.sourceFor(e).source, '): ', i];
  }
  get moduleLine() {
    return 'export class Convert';
  }
  get typeAnnotations() {
    return Object.assign(
      {
        never: ': never'
      },
      d
    );
  }
  emitModuleExports() {}
  emitUsageImportComment() {
    const e = [];
    this.forEachTopLevel(
      'none',
      (t, n) => {
        e.push(', ', n);
      },
      r.isNamedType
    );
    this.emitLine('//   import { Convert', e, ' } from "./file";');
  }
  emitEnum(e, t) {
    this.emitDescription(this.descriptionForType(e));
    if (this._tsFlowOptions.preferUnions) {
      let n = '';
      e.cases.forEach((e) => {
        n += n !== '' ? ` | "${(0, a.utf16StringEscape)(e)}"` : `"${(0, a.utf16StringEscape)(e)}"`;
      });
      this.emitLine('export type ', t, ' = ', n, ';');
    } else {
      this.emitBlock(['export enum ', t, ' '], '', () => {
        this.forEachEnumCase(e, 'none', (e, t) => {
          this.emitLine(e, ` = "${(0, a.utf16StringEscape)(t)}",`);
        });
      });
    }
  }
  emitClassBlock(e, t) {
    this.emitBlock(['export interface ', t, ' '], '', () => {
      this.emitClassBlockBody(e);
    });
  }
}
exports.TypeScriptRenderer = v;
exports.FlowTargetLanguage = class extends h {
  constructor() {
    super('Flow', ['flow'], 'js');
  }
  makeRenderer(e, n) {
    return new b(this, e, (0, c.getOptionValues)(exports.tsFlowOptions, n));
  }
};
class b extends m {
  forbiddenNamesForGlobalNamespace() {
    return ['Class', 'Date', 'Object', 'String', 'Array', 'JSON', 'Error'];
  }
  get typeAnnotations() {
    return Object.assign(
      {
        never: ''
      },
      d
    );
  }
  emitEnum(e, t) {
    this.emitDescription(this.descriptionForType(e));
    const n = [];
    this.forEachEnumCase(e, 'none', (e, t) => {
      const i = n.length === 0 ? '  ' : '| ';
      n.push([i, '"', (0, a.utf16StringEscape)(t), '"']);
    });
    (0, l.defined)(n[n.length - 1]).push(';');
    this.emitLine('export type ', t, ' =');
    this.indent(() => {
      for (const e of n) {
        this.emitLine(e);
      }
    });
  }
  emitClassBlock(e, t) {
    this.emitBlock(['export type ', t, ' = '], ';', () => {
      this.emitClassBlockBody(e);
    });
  }
  emitSourceStructure() {
    this.emitLine('// @flow');
    this.ensureBlankLine();
    super.emitSourceStructure();
  }
}
exports.FlowRenderer = b;
