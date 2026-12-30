Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.DartRenderer = exports.DartTargetLanguage = exports.dartOptions = undefined;
const i = require('../Type.js');
const r = require('../TypeUtils.js');
const a = require('../Source.js');
const s = require('../support/Strings.js');
const o = require('../Naming.js');
const c = require('../ConvenienceRenderer.js');
const u = require('../TargetLanguage.js');
const l = require('../RendererOptions.js');
const p = require('../Annotation.js');
const d = require('../support/Support.js');
const h = require('collection-utils');
exports.dartOptions = {
  justTypes: new l.BooleanOption('just-types', 'Types only', false),
  codersInClass: new l.BooleanOption('coders-in-class', 'Put encoder & decoder in Class', false),
  methodNamesWithMap: new l.BooleanOption(
    'from-map',
    'Use method names fromMap() & toMap()',
    false
  ),
  requiredProperties: new l.BooleanOption('required-props', 'Make all properties required', false),
  finalProperties: new l.BooleanOption('final-props', 'Make all properties final', false),
  generateCopyWith: new l.BooleanOption('copy-with', 'Generate CopyWith method', false),
  useFreezed: new l.BooleanOption(
    'use-freezed',
    'Generate class definitions with @freezed compatibility',
    false
  ),
  useHive: new l.BooleanOption('use-hive', 'Generate annotations for Hive type adapters', false),
  partName: new l.StringOption('part-name', 'Use this name in `part` directive', 'NAME', '')
};
class f extends u.TargetLanguage {
  constructor() {
    super('Dart', ['dart'], 'dart');
  }
  getOptions() {
    return [
      exports.dartOptions.justTypes,
      exports.dartOptions.codersInClass,
      exports.dartOptions.methodNamesWithMap,
      exports.dartOptions.requiredProperties,
      exports.dartOptions.finalProperties,
      exports.dartOptions.generateCopyWith,
      exports.dartOptions.useFreezed,
      exports.dartOptions.useHive,
      exports.dartOptions.partName
    ];
  }
  get supportsUnionsWithBothNumberTypes() {
    return true;
  }
  get stringTypeMapping() {
    const e = new Map();
    e.set('date', 'date');
    e.set('date-time', 'date-time');
    return e;
  }
  makeRenderer(e, n) {
    const i = (0, l.getOptionValues)(exports.dartOptions, n);
    return new x(this, e, i);
  }
}
exports.DartTargetLanguage = f;
const m = [
  'abstract',
  'do',
  'import',
  'super',
  'as',
  'dynamic',
  'in',
  'switch',
  'assert',
  'else',
  'interface',
  'sync*',
  'async',
  'enum',
  'is',
  'this',
  'async*',
  'export',
  'library',
  'throw',
  'await',
  'external',
  'mixin',
  'true',
  'break',
  'extends',
  'new',
  'try',
  'case',
  'factory',
  'null',
  'typedef',
  'catch',
  'false',
  'operator',
  'var',
  'class',
  'final',
  'part',
  'void',
  'const',
  'finally',
  'rethrow',
  'while',
  'continue',
  'for',
  'return',
  'with',
  'covariant',
  'get',
  'set',
  'yield',
  'default',
  'if',
  'static',
  'yield*',
  'deferred',
  'implements',
  'int',
  'double',
  'bool',
  'Map',
  'List',
  'String',
  'File',
  'fromJson',
  'toJson',
  'fromMap',
  'toMap'
];
const v = (0, o.funPrefixNamer)('types', (e) => j(true, false, e));
const b = (0, o.funPrefixNamer)('properties', (e) => j(false, false, e));
const y = (0, o.funPrefixNamer)('enum-cases', (e) => j(true, true, e));
const g = (0, s.utf16ConcatMap)(
  (0, s.escapeNonPrintableMapper)(
    (e) => (0, s.isPrintable)(e) && e !== 36,
    s.standardUnicodeHexEscape
  )
);
function w(e) {
  return e !== 95 && (0, s.isAscii)(e) && (0, s.isLetter)(e);
}
const k = (0, s.utf16LegalizeCharacters)(function (e) {
  return w(e) || ((0, s.isAscii)(e) && (0, s.isDigit)(e));
});
function j(e, t, n) {
  const i = (0, s.splitIntoWords)(n);
  const r = t ? s.allUpperWordStyle : e ? s.firstUpperWordStyle : s.allLowerWordStyle;
  const a = t ? s.allUpperWordStyle : s.firstUpperWordStyle;
  return (0, s.combineWords)(i, k, r, a, r, a, t ? '_' : '', w);
}
class x extends c.ConvenienceRenderer {
  constructor(e, t, n) {
    super(e, t);
    this._options = n;
    this._gettersAndSettersForPropertyName = new Map();
    this._needEnumValues = false;
    this.classCounter = 0;
    this.classPropertyCounter = 0;
    this._topLevelDependents = new Map();
    this._enumValues = new Map();
  }
  forbiddenNamesForGlobalNamespace() {
    return m;
  }
  forbiddenForObjectProperties(e, t) {
    return {
      names: [],
      includeGlobalForbidden: true
    };
  }
  makeNamedTypeNamer() {
    return v;
  }
  namerForObjectProperty() {
    return b;
  }
  makeUnionMemberNamer() {
    return b;
  }
  makeEnumCaseNamer() {
    return y;
  }
  unionNeedsName(e) {
    return (0, r.nullableFromUnion)(e) === null;
  }
  namedTypeToNameForTopLevel(e) {
    return (0, r.directlyReachableSingleNamedType)(e);
  }
  get toJson() {
    return 'to' + (this._options.methodNamesWithMap ? 'Map' : 'Json');
  }
  get fromJson() {
    return 'from' + (this._options.methodNamesWithMap ? 'Map' : 'Json');
  }
  makeTopLevelDependencyNames(e, t) {
    const n = new o.DependencyName(b, t.order, (e) => `${e(t)}_${this.toJson}`);
    const i = new o.DependencyName(b, t.order, (e) => `${e(t)}_${this.fromJson}`);
    this._topLevelDependents.set(t, {
      encoder: n,
      decoder: i
    });
    return [n, i];
  }
  makeNamesForPropertyGetterAndSetter(e, t, n, i, r) {
    return [
      new o.DependencyName(b, r.order, (e) => `get_${e(r)}`),
      new o.DependencyName(b, r.order, (e) => `set_${e(r)}`)
    ];
  }
  makePropertyDependencyNames(e, t, n, i, r) {
    const a = this.makeNamesForPropertyGetterAndSetter(e, t, n, i, r);
    this._gettersAndSettersForPropertyName.set(r, a);
    return a;
  }
  makeNamedTypeDependencyNames(e, t) {
    if (!(e instanceof i.EnumType)) {
      return [];
    }
    const n = new o.DependencyName(b, t.order, (e) => `${e(t)}_values`);
    this._enumValues.set(e, n);
    return [n];
  }
  emitFileHeader() {
    if (this.leadingComments !== undefined) {
      this.emitCommentLines(this.leadingComments);
    }
    if (
      !this._options.justTypes &&
      (this.emitLine('// To parse this JSON data, do'),
      this.emitLine('//'),
      this.forEachTopLevel('none', (e, t) => {
        const { decoder: n } = (0, d.defined)(this._topLevelDependents.get(t));
        this.emitLine(
          '//     final ',
          (0, a.modifySource)(s.decapitalize, t),
          ' = ',
          n,
          '(jsonString);'
        );
      }),
      this.ensureBlankLine(),
      this._options.requiredProperties && this.emitLine("import 'package:meta/meta.dart';"),
      this._options.useFreezed &&
        this.emitLine("import 'package:freezed_annotation/freezed_annotation.dart';"),
      this._options.useHive && this.emitLine("import 'package:hive/hive.dart';"),
      this.emitLine("import 'dart:convert';"),
      this._options.useFreezed || this._options.useHive)
    ) {
      this.ensureBlankLine();
      const e = this._options.partName.length === 0;
      const t = (0, a.modifySource)(
        s.snakeCase,
        e ? [...this.topLevels.keys()][0] : this._options.partName
      );
      if (this._options.useFreezed) {
        this.emitLine("part '", t, ".freezed.dart';");
      }
      if (!this._options.justTypes) {
        this.emitLine("part '", t, ".g.dart';");
      }
    }
  }
  emitDescriptionBlock(e) {
    this.emitCommentLines(e, ' * ', '/**', ' */');
  }
  emitBlock(e, t) {
    this.emitLine(e, ' {');
    this.indent(t);
    this.emitLine('}');
  }
  dartType(e, t = false) {
    return (0, r.matchType)(
      e,
      (e) => (0, a.maybeAnnotated)(t, p.anyTypeIssueAnnotation, 'dynamic'),
      (e) => (0, a.maybeAnnotated)(t, p.nullTypeIssueAnnotation, 'dynamic'),
      (e) => 'bool',
      (e) => 'int',
      (e) => 'double',
      (e) => 'String',
      (e) => ['List<', this.dartType(e.items, t), '>'],
      (e) => this.nameForNamedType(e),
      (e) => ['Map<String, ', this.dartType(e.values, t), '>'],
      (e) => this.nameForNamedType(e),
      (e) => {
        const n = (0, r.nullableFromUnion)(e);
        if (n === null) {
          return 'dynamic';
        } else {
          return this.dartType(n, t);
        }
      },
      (e) => {
        switch (e.kind) {
          case 'date-time':
          case 'date':
            return 'DateTime';
          default:
            return 'String';
        }
      }
    );
  }
  mapList(e, t, n) {
    return ['List<', e, '>.from(', t, '.map((x) => ', n, '))'];
  }
  mapMap(e, t, n) {
    return ['Map.from(', t, ').map((k, v) => MapEntry<String, ', e, '>(k, ', n, '))'];
  }
  fromDynamicExpression(e, ...t) {
    return (0, r.matchType)(
      e,
      (e) => t,
      (e) => t,
      (e) => t,
      (e) => t,
      (e) => [t, '.toDouble()'],
      (e) => t,
      (e) => this.mapList(this.dartType(e.items), t, this.fromDynamicExpression(e.items, 'x')),
      (e) => [this.nameForNamedType(e), '.', this.fromJson, '(', t, ')'],
      (e) => this.mapMap(this.dartType(e.values), t, this.fromDynamicExpression(e.values, 'v')),
      (e) => [(0, d.defined)(this._enumValues.get(e)), '.map[', t, ']'],
      (e) => {
        const n = (0, r.nullableFromUnion)(e);
        if (n === null) {
          return t;
        } else {
          return [t, ' == null ? null : ', this.fromDynamicExpression(n, t)];
        }
      },
      (e) => {
        switch (e.kind) {
          case 'date-time':
          case 'date':
            return ['DateTime.parse(', t, ')'];
          default:
            return t;
        }
      }
    );
  }
  toDynamicExpression(e, ...t) {
    return (0, r.matchType)(
      e,
      (e) => t,
      (e) => t,
      (e) => t,
      (e) => t,
      (e) => t,
      (e) => t,
      (e) => this.mapList('dynamic', t, this.toDynamicExpression(e.items, 'x')),
      (e) => [t, '.', this.toJson, '()'],
      (e) => this.mapMap('dynamic', t, this.toDynamicExpression(e.values, 'v')),
      (e) => [(0, d.defined)(this._enumValues.get(e)), '.reverse[', t, ']'],
      (e) => {
        const n = (0, r.nullableFromUnion)(e);
        if (n === null) {
          return t;
        } else {
          return [t, ' == null ? null : ', this.toDynamicExpression(n, t)];
        }
      },
      (e) => {
        switch (e.kind) {
          case 'date-time':
            return [t, '.toIso8601String()'];
          case 'date':
            return [
              '"${',
              t,
              ".year.toString().padLeft(4, '0')",
              '}-${',
              t,
              ".month.toString().padLeft(2, '0')}-${",
              t,
              ".day.toString().padLeft(2, '0')}\""
            ];
          default:
            return t;
        }
      }
    );
  }
  emitClassDefinition(e, t) {
    this.emitDescription(this.descriptionForType(e));
    if (this._options.useHive) {
      this.classCounter++;
      this.emitLine(`@HiveType(typeId: ${this.classCounter})`);
      this.classPropertyCounter = 0;
    }
    this.emitBlock(['class ', t], () => {
      if (e.getProperties().size === 0) {
        this.emitLine(t, '();');
      } else {
        this.emitLine(t, '({');
        this.indent(() => {
          this.forEachClassProperty(e, 'none', (e, t, n) => {
            this.emitLine(this._options.requiredProperties ? '@required ' : '', 'this.', e, ',');
          });
        });
        this.emitLine('});');
        this.ensureBlankLine();
        this.forEachClassProperty(e, 'none', (t, n, i) => {
          const r = this.descriptionForClassProperty(e, n);
          if (r !== undefined) {
            this.emitDescription(r);
          }
          if (this._options.useHive) {
            this.classPropertyCounter++;
            this.emitLine(`@HiveField(${this.classPropertyCounter})`);
          }
          this.emitLine(
            this._options.finalProperties ? 'final ' : '',
            this.dartType(i.type, true),
            ' ',
            t,
            ';'
          );
        });
      }
      if (this._options.generateCopyWith) {
        this.ensureBlankLine();
        this.emitLine(t, ' copyWith({');
        this.indent(() => {
          this.forEachClassProperty(e, 'none', (e, t, n) => {
            this.emitLine(this.dartType(n.type, true), ' ', e, ',');
          });
        });
        this.emitLine('}) => ');
        this.indent(() => {
          this.emitLine(t, '(');
          this.indent(() => {
            this.forEachClassProperty(e, 'none', (e, t, n) => {
              this.emitLine(e, ': ', e, ' ?? ', 'this.', e, ',');
            });
          });
          this.emitLine(');');
        });
      }
      if (!this._options.justTypes) {
        if (this._options.codersInClass) {
          this.ensureBlankLine();
          this.emitLine(
            'factory ',
            t,
            '.from',
            this._options.methodNamesWithMap ? 'Json' : 'RawJson',
            '(String str) => ',
            t,
            '.',
            this.fromJson,
            '(json.decode(str));'
          );
          this.ensureBlankLine();
          this.emitLine(
            'String ',
            this._options.methodNamesWithMap ? 'toJson() => ' : 'toRawJson() => ',
            'json.encode(',
            this.toJson,
            '());'
          );
        }
        this.ensureBlankLine();
        this.emitLine('factory ', t, '.', this.fromJson, '(Map<String, dynamic> json) => ', t, '(');
        this.indent(() => {
          this.forEachClassProperty(e, 'none', (e, t, n) => {
            this.emitLine(e, ': ', this.fromDynamicExpression(n.type, 'json["', g(t), '"]'), ',');
          });
        });
        this.emitLine(');');
        this.ensureBlankLine();
        this.emitLine('Map<String, dynamic> ', this.toJson, '() => {');
        this.indent(() => {
          this.forEachClassProperty(e, 'none', (e, t, n) => {
            this.emitLine('"', g(t), '": ', this.toDynamicExpression(n.type, e), ',');
          });
        });
        this.emitLine('};');
      }
    });
  }
  emitFreezedClassDefinition(e, t) {
    this.emitDescription(this.descriptionForType(e));
    this.emitLine('@freezed');
    this.emitBlock(['class ', t, ' with _$', t], () => {
      if (e.getProperties().size === 0) {
        this.emitLine('const factory ', t, '() = _', t, ';');
      } else {
        this.emitLine('const factory ', t, '({');
        this.indent(() => {
          this.forEachClassProperty(e, 'none', (e, t, n) => {
            this.emitLine(
              this._options.requiredProperties ? 'required ' : '',
              this.dartType(n.type, true),
              this._options.requiredProperties ? '' : '?',
              ' ',
              e,
              ','
            );
          });
        });
        this.emitLine('}) = _', t, ';');
      }
      if (!this._options.justTypes) {
        this.ensureBlankLine();
        this.emitLine(
          'factory ',
          t,
          '.fromJson(Map<String, dynamic> json) => ',
          '_$',
          t,
          'FromJson(json);'
        );
      }
    });
  }
  emitEnumDefinition(e, t) {
    const n = Array.from(e.cases).map((t) => this.nameForEnumCase(e, t));
    this.emitDescription(this.descriptionForType(e));
    this.emitLine('enum ', t, ' { ', (0, h.arrayIntercalate)(', ', n), ' }');
    if (!this._options.justTypes) {
      this.ensureBlankLine();
      this.emitLine('final ', (0, d.defined)(this._enumValues.get(e)), ' = EnumValues({');
      this.indent(() => {
        this.forEachEnumCase(e, 'none', (e, n, i) => {
          const r = i === 'first' || i === 'middle' ? ',' : [];
          this.emitLine('"', g(n), '": ', t, '.', e, r);
        });
      });
      this.emitLine('});');
      this._needEnumValues = true;
    }
  }
  emitEnumValues() {
    this.ensureBlankLine();
    this.emitMultiline(
      'class EnumValues<T> {\n    Map<String, T> map;\n    Map<T, String> reverseMap;\n\n    EnumValues(this.map);\n\n    Map<T, String> get reverse {\n        if (reverseMap == null) {\n            reverseMap = map.map((k, v) => new MapEntry(v, k));\n        }\n        return reverseMap;\n    }\n}'
    );
  }
  emitSourceStructure() {
    this.emitFileHeader();
    if (!this._options.justTypes && !this._options.codersInClass) {
      this.forEachTopLevel('leading-and-interposing', (e, t) => {
        const { encoder: n, decoder: i } = (0, d.defined)(this._topLevelDependents.get(t));
        this.emitLine(
          this.dartType(e),
          ' ',
          i,
          '(String str) => ',
          this.fromDynamicExpression(e, 'json.decode(str)'),
          ';'
        );
        this.ensureBlankLine();
        this.emitLine(
          'String ',
          n,
          '(',
          this.dartType(e),
          ' data) => json.encode(',
          this.toDynamicExpression(e, 'data'),
          ');'
        );
      });
    }
    this.forEachNamedType(
      'leading-and-interposing',
      (e, t) =>
        this._options.useFreezed
          ? this.emitFreezedClassDefinition(e, t)
          : this.emitClassDefinition(e, t),
      (e, t) => this.emitEnumDefinition(e, t),
      (e, t) => {}
    );
    if (this._needEnumValues) {
      this.emitEnumValues();
    }
  }
}
exports.DartRenderer = x;
