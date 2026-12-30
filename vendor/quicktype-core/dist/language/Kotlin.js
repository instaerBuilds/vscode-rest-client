Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.KotlinXRenderer =
  exports.KotlinJacksonRenderer =
  exports.KotlinKlaxonRenderer =
  exports.KotlinRenderer =
  exports.KotlinTargetLanguage =
  exports.kotlinOptions =
  exports.Framework =
    undefined;
const i = require('collection-utils');
const r = require('../Annotation.js');
const a = require('../ConvenienceRenderer.js');
const s = require('../Naming.js');
const o = require('../RendererOptions.js');
const c = require('../Source.js');
const u = require('../support/Strings.js');
const l = require('../support/Support.js');
const p = require('../TargetLanguage.js');
const d = require('../Type.js');
const h = require('../TypeUtils.js');
const f = require('../support/Acronyms.js');
var m;
(function (e) {
  e[(e.None = 0)] = 'None';
  e[(e.Jackson = 1)] = 'Jackson';
  e[(e.Klaxon = 2)] = 'Klaxon';
  e[(e.KotlinX = 3)] = 'KotlinX';
})((m = exports.Framework ||= {}));
exports.kotlinOptions = {
  framework: new o.EnumOption(
    'framework',
    'Serialization framework',
    [
      ['just-types', m.None],
      ['jackson', m.Jackson],
      ['klaxon', m.Klaxon],
      ['kotlinx', m.KotlinX]
    ],
    'klaxon'
  ),
  acronymStyle: (0, f.acronymOption)(f.AcronymStyleOptions.Pascal),
  packageName: new o.StringOption('package', 'Package', 'PACKAGE', 'quicktype')
};
class v extends p.TargetLanguage {
  constructor() {
    super('Kotlin', ['kotlin'], 'kt');
  }
  getOptions() {
    return [
      exports.kotlinOptions.framework,
      exports.kotlinOptions.acronymStyle,
      exports.kotlinOptions.packageName
    ];
  }
  get supportsOptionalClassProperties() {
    return true;
  }
  get supportsUnionsWithBothNumberTypes() {
    return true;
  }
  makeRenderer(e, n) {
    const i = (0, o.getOptionValues)(exports.kotlinOptions, n);
    switch (i.framework) {
      case m.None:
        return new E(this, e, i);
      case m.Jackson:
        return new T(this, e, i);
      case m.Klaxon:
        return new S(this, e, i);
      case m.KotlinX:
        return new O(this, e, i);
      default:
        return (0, l.assertNever)(i.framework);
    }
  }
}
exports.KotlinTargetLanguage = v;
const b = [
  'package',
  'as',
  'typealias',
  'class',
  'this',
  'super',
  'val',
  'var',
  'fun',
  'for',
  'null',
  'true',
  'false',
  'is',
  'in',
  'throw',
  'return',
  'break',
  'continue',
  'object',
  'if',
  'try',
  'else',
  'while',
  'do',
  'when',
  'interface',
  'typeof',
  'klaxon',
  'toJson',
  'Any',
  'Boolean',
  'Double',
  'Float',
  'Long',
  'Int',
  'Short',
  'System',
  'Byte',
  'String',
  'Array',
  'List',
  'Map',
  'Enum',
  'Class',
  'JsonObject',
  'JsonValue',
  'Converter',
  'Klaxon'
];
function y(e) {
  return (0, u.isLetterOrUnderscore)(e) || (0, u.isNumeric)(e);
}
function g(e) {
  return y(e) && !(0, u.isDigit)(e);
}
const w = (0, u.legalizeCharacters)(y);
function k(e, t, n = u.allUpperWordStyle) {
  const i = (0, u.splitIntoWords)(t);
  return (0, u.combineWords)(
    i,
    w,
    e ? u.firstUpperWordStyle : u.allLowerWordStyle,
    u.firstUpperWordStyle,
    e ? u.allUpperWordStyle : u.allLowerWordStyle,
    n,
    '',
    g
  );
}
const j = (0, u.utf32ConcatMap)(
  (0, u.escapeNonPrintableMapper)(u.isPrintable, function (e) {
    return '\\u' + (0, u.intToHex)(e, 4);
  })
);
function x(e) {
  return j(e).replace(/\$/g, '\\$');
}
class E extends a.ConvenienceRenderer {
  constructor(e, t, n) {
    super(e, t);
    this._kotlinOptions = n;
  }
  forbiddenNamesForGlobalNamespace() {
    return b;
  }
  forbiddenForObjectProperties(e, t) {
    return {
      names: [],
      includeGlobalForbidden: true
    };
  }
  forbiddenForEnumCases(e, t) {
    return {
      names: [],
      includeGlobalForbidden: true
    };
  }
  forbiddenForUnionMembers(e, t) {
    return {
      names: [],
      includeGlobalForbidden: false
    };
  }
  topLevelNameStyle(e) {
    return k(true, e);
  }
  makeNamedTypeNamer() {
    return (0, s.funPrefixNamer)('upper', (e) =>
      k(true, e, (0, f.acronymStyle)(this._kotlinOptions.acronymStyle))
    );
  }
  namerForObjectProperty() {
    return (0, s.funPrefixNamer)('lower', (e) =>
      k(false, e, (0, f.acronymStyle)(this._kotlinOptions.acronymStyle))
    );
  }
  makeUnionMemberNamer() {
    return (0, s.funPrefixNamer)('upper', (e) => k(true, e) + 'Value');
  }
  makeEnumCaseNamer() {
    return (0, s.funPrefixNamer)('upper', (e) =>
      k(true, e, (0, f.acronymStyle)(this._kotlinOptions.acronymStyle))
    );
  }
  emitDescriptionBlock(e) {
    this.emitCommentLines(e, ' * ', '/**', ' */');
  }
  emitBlock(e, t, n = 'curly') {
    const [i, r] = n === 'curly' ? ['{', '}'] : n === 'paren' ? ['(', ')'] : ['{', '})'];
    this.emitLine(e, ' ', i);
    this.indent(t);
    this.emitLine(r);
  }
  anySourceType(e) {
    return ['Any', e];
  }
  arrayType(e, t = false, n = false) {
    return ['List<', this.kotlinType(e.items, t), '>'];
  }
  mapType(e, t = false, n = false) {
    return ['Map<String, ', this.kotlinType(e.values, t), '>'];
  }
  kotlinType(e, t = false, n = false) {
    const i = n ? '' : '?';
    return (0, h.matchType)(
      e,
      (e) => (0, c.maybeAnnotated)(t, r.anyTypeIssueAnnotation, this.anySourceType(i)),
      (e) => (0, c.maybeAnnotated)(t, r.nullTypeIssueAnnotation, this.anySourceType(i)),
      (e) => 'Boolean',
      (e) => 'Long',
      (e) => 'Double',
      (e) => 'String',
      (e) => this.arrayType(e, t),
      (e) => this.nameForNamedType(e),
      (e) => this.mapType(e, t),
      (e) => this.nameForNamedType(e),
      (e) => {
        const n = (0, h.nullableFromUnion)(e);
        if (n !== null) {
          return [this.kotlinType(n, t), i];
        } else {
          return this.nameForNamedType(e);
        }
      }
    );
  }
  emitUsageHeader() {}
  emitHeader() {
    if (this.leadingComments !== undefined) {
      this.emitCommentLines(this.leadingComments);
    } else {
      this.emitUsageHeader();
    }
    this.ensureBlankLine();
    this.emitLine('package ', this._kotlinOptions.packageName);
    this.ensureBlankLine();
  }
  emitTopLevelArray(e, t) {
    const n = this.kotlinType(e.items);
    this.emitLine(['typealias ', t, ' = ArrayList<', n, '>']);
  }
  emitTopLevelMap(e, t) {
    const n = this.kotlinType(e.values);
    this.emitLine(['typealias ', t, ' = HashMap<String, ', n, '>']);
  }
  emitEmptyClassDefinition(e, t) {
    this.emitDescription(this.descriptionForType(e));
    this.emitClassAnnotations(e, t);
    this.emitLine('class ', t, '()');
  }
  emitClassDefinition(e, t) {
    if (e.getProperties().size === 0) {
      this.emitEmptyClassDefinition(e, t);
      return;
    }
    const n = (e) =>
      e.isOptional ? [this.kotlinType(e.type, true, true), '?'] : this.kotlinType(e.type, true);
    this.emitDescription(this.descriptionForType(e));
    this.emitClassAnnotations(e, t);
    this.emitLine('data class ', t, ' (');
    this.indent(() => {
      let t = e.getProperties().size;
      let i = true;
      this.forEachClassProperty(e, 'none', (r, a, s) => {
        const o = s.type.kind === 'union' && (0, h.nullableFromUnion)(s.type) !== null;
        const c = s.isOptional || s.type.kind === 'null' || o;
        const u = --t == 0;
        let l = [];
        const p = this.descriptionForClassProperty(e, a);
        if (p !== undefined) {
          l.push(() => this.emitDescription(p));
        }
        this.renameAttribute(r, a, !c, l);
        if (l.length > 0 && !i) {
          this.ensureBlankLine();
        }
        for (const e of l) {
          e();
        }
        this.emitLine('val ', r, ': ', n(s), c ? ' = null' : '', u ? '' : ',');
        if (l.length > 0 && !u) {
          this.ensureBlankLine();
        }
        i = false;
      });
    });
    this.emitClassDefinitionMethods(e, t);
  }
  emitClassDefinitionMethods(e, t) {
    this.emitLine(')');
  }
  emitClassAnnotations(e, t) {}
  renameAttribute(e, t, n, i) {}
  emitEnumDefinition(e, t) {
    this.emitDescription(this.descriptionForType(e));
    this.emitBlock(['enum class ', t], () => {
      let t = e.cases.size;
      this.forEachEnumCase(e, 'none', (e) => {
        this.emitLine(e, --t == 0 ? '' : ',');
      });
    });
  }
  emitUnionDefinition(e, t) {
    this.emitDescription(this.descriptionForType(e));
    const [n, i] = (0, h.removeNullFromUnion)(e, function (e) {
      const t = e.kind;
      if (t === 'class') {
        return t;
      } else {
        return '_' + t;
      }
    });
    this.emitClassAnnotations(e, t);
    this.emitBlock(['sealed class ', t], () => {
      {
        let r = [];
        this.forEachUnionMember(e, i, 'none', null, (e, n) => {
          r.push([
            ['class ', e, '(val value: ', this.kotlinType(n), ')'],
            [' : ', t, '()']
          ]);
        });
        if (n !== null) {
          r.push([
            ['class ', this.nameForUnionMember(e, n), '()'],
            [' : ', t, '()']
          ]);
        }
        this.emitTable(r);
      }
      this.emitUnionDefinitionMethods(e, i, n, t);
    });
  }
  emitUnionDefinitionMethods(e, t, n, i) {}
  emitSourceStructure() {
    this.emitHeader();
    this.forEachTopLevel('leading', (e, t) => {
      if (e instanceof d.ArrayType) {
        this.emitTopLevelArray(e, t);
      } else if (e instanceof d.MapType) {
        this.emitTopLevelMap(e, t);
      }
    });
    this.forEachNamedType(
      'leading-and-interposing',
      (e, t) => this.emitClassDefinition(e, t),
      (e, t) => this.emitEnumDefinition(e, t),
      (e, t) => this.emitUnionDefinition(e, t)
    );
  }
}
exports.KotlinRenderer = E;
class S extends E {
  constructor(e, t, n) {
    super(e, t, n);
  }
  unionMemberFromJsonValue(e, t) {
    return (0, h.matchType)(
      e,
      (e) => [t, '.inside'],
      (e) => 'null',
      (e) => [t, '.boolean'],
      (e) => ['(', t, '.int?.toLong() ?: ', t, '.longValue)'],
      (e) => [t, '.double'],
      (e) => [t, '.string'],
      (e) => [t, '.array?.let { klaxon.parseFromJsonArray<', this.kotlinType(e.items), '>(it) }'],
      (n) => [t, '.obj?.let { klaxon.parseFromJsonObject<', this.kotlinType(e), '>(it) }'],
      (n) => [t, '.obj?.let { klaxon.parseFromJsonObject<', this.kotlinType(e), '>(it) }'],
      (e) => [t, '.string?.let { ', this.kotlinType(e), '.fromValue(it) }'],
      (e) => (0, l.mustNotHappen)()
    );
  }
  unionMemberJsonValueGuard(e, t) {
    return (0, h.matchType)(
      e,
      (e) => 'is Any',
      (e) => 'null',
      (e) => 'is Boolean',
      (e) => 'is Int, is Long',
      (e) => 'is Double',
      (e) => 'is String',
      (e) => 'is JsonArray<*>',
      (e) => 'is JsonObject',
      (e) => 'is JsonObject',
      (e) => 'is String',
      (e) => (0, l.mustNotHappen)()
    );
  }
  emitUsageHeader() {
    this.emitLine('// To parse the JSON, install Klaxon and do:');
    this.emitLine('//');
    this.forEachTopLevel('none', (e, t) => {
      this.emitLine(
        '//   val ',
        (0, c.modifySource)(u.camelCase, t),
        ' = ',
        t,
        '.fromJson(jsonString)'
      );
    });
  }
  emitHeader() {
    super.emitHeader();
    this.emitLine('import com.beust.klaxon.*');
    const e = (0, i.iterableSome)(
      this.typeGraph.allNamedTypes(),
      (e) => e instanceof d.UnionType && (0, h.nullableFromUnion)(e) === null
    );
    const t = (0, i.iterableSome)(
      this.typeGraph.allNamedTypes(),
      (e) => e instanceof d.ClassType && e.getProperties().size === 0
    );
    if (e || this.haveEnums || t) {
      this.emitGenericConverter();
    }
    let n = [];
    if (t) {
      n.push([['.convert(JsonObject::class,'], [' { it.obj!! },'], [' { it.toJsonString() })']]);
    }
    this.forEachEnum('none', (e, t) => {
      n.push([
        ['.convert(', t, '::class,'],
        [' { ', t, '.fromValue(it.string!!) },'],
        [' { "\\"${it.value}\\"" })']
      ]);
    });
    this.forEachUnion('none', (e, t) => {
      n.push([
        ['.convert(', t, '::class,'],
        [' { ', t, '.fromJson(it) },'],
        [' { it.toJson() }, true)']
      ]);
    });
    this.ensureBlankLine();
    this.emitLine('private val klaxon = Klaxon()');
    if (n.length > 0) {
      this.indent(() => this.emitTable(n));
    }
  }
  emitTopLevelArray(e, t) {
    const n = this.kotlinType(e.items);
    this.emitBlock(
      ['class ', t, '(elements: Collection<', n, '>) : ArrayList<', n, '>(elements)'],
      () => {
        this.emitLine('public fun toJson() = klaxon.toJsonString(this)');
        this.ensureBlankLine();
        this.emitBlock('companion object', () => {
          this.emitLine(
            'public fun fromJson(json: String) = ',
            t,
            '(klaxon.parseArray<',
            n,
            '>(json)!!)'
          );
        });
      }
    );
  }
  emitTopLevelMap(e, t) {
    const n = this.kotlinType(e.values);
    this.emitBlock(
      ['class ', t, '(elements: Map<String, ', n, '>) : HashMap<String, ', n, '>(elements)'],
      () => {
        this.emitLine('public fun toJson() = klaxon.toJsonString(this)');
        this.ensureBlankLine();
        this.emitBlock('companion object', () => {
          this.emitBlock(
            ['public fun fromJson(json: String) = ', t],
            () => {
              this.emitLine(
                'klaxon.parseJsonObject(java.io.StringReader(json)) as Map<String, ',
                n,
                '>'
              );
            },
            'paren'
          );
        });
      }
    );
  }
  klaxonRenameAttribute(e, t, n = false) {
    const r = x(t);
    const a = [];
    if (this.sourcelikeToString(e) !== r) {
      a.push(['name = "', r, '"']);
    }
    if (n) {
      a.push('ignored = true');
    }
    if (a.length === 0) {
      return undefined;
    } else {
      return ['@Json(', (0, i.arrayIntercalate)(', ', a), ')'];
    }
  }
  emitEmptyClassDefinition(e, t) {
    this.emitDescription(this.descriptionForType(e));
    this.emitLine('typealias ', t, ' = JsonObject');
  }
  emitClassDefinitionMethods(e, t) {
    if ((0, i.iterableSome)(this.topLevels, ([t, n]) => n === e)) {
      this.emitBlock(')', () => {
        this.emitLine('public fun toJson() = klaxon.toJsonString(this)');
        this.ensureBlankLine();
        this.emitBlock('companion object', () => {
          this.emitLine('public fun fromJson(json: String) = klaxon.parse<', t, '>(json)');
        });
      });
    } else {
      this.emitLine(')');
    }
  }
  renameAttribute(e, t, n, i) {
    const r = this.klaxonRenameAttribute(e, t);
    if (r !== undefined) {
      i.push(() => this.emitLine(r));
    }
  }
  emitEnumDefinition(e, t) {
    this.emitDescription(this.descriptionForType(e));
    this.emitBlock(['enum class ', t, '(val value: String)'], () => {
      let n = e.cases.size;
      this.forEachEnumCase(e, 'none', (e, t) => {
        this.emitLine(e, `("${x(t)}")`, --n == 0 ? ';' : ',');
      });
      this.ensureBlankLine();
      this.emitBlock('companion object', () => {
        this.emitBlock(['public fun fromValue(value: String): ', t, ' = when (value)'], () => {
          let t = [];
          this.forEachEnumCase(e, 'none', (e, n) => {
            t.push([[`"${x(n)}"`], [' -> ', e]]);
          });
          t.push([['else'], [' -> throw IllegalArgumentException()']]);
          this.emitTable(t);
        });
      });
    });
  }
  emitGenericConverter() {
    this.ensureBlankLine();
    this.emitLine(
      'private fun <T> Klaxon.convert(k: kotlin.reflect.KClass<*>, fromJson: (JsonValue) -> T, toJson: (T) -> String, isUnion: Boolean = false) ='
    );
    this.indent(() => {
      this.emitLine('this.converter(object: Converter {');
      this.indent(() => {
        this.emitLine('@Suppress("UNCHECKED_CAST")');
        this.emitTable([
          ['override fun toJson(value: Any)', ' = toJson(value as T)'],
          ['override fun fromJson(jv: JsonValue)', ' = fromJson(jv) as Any'],
          [
            'override fun canConvert(cls: Class<*>)',
            ' = cls == k.java || (isUnion && cls.superclass == k.java)'
          ]
        ]);
      });
      this.emitLine('})');
    });
  }
  emitUnionDefinitionMethods(e, t, n, i) {
    this.ensureBlankLine();
    this.emitLine('public fun toJson(): String = klaxon.toJsonString(when (this) {');
    this.indent(() => {
      let i = [];
      this.forEachUnionMember(e, t, 'none', null, (e) => {
        i.push([['is ', e], [' -> this.value']]);
      });
      if (n !== null) {
        const t = this.nameForUnionMember(e, n);
        i.push([['is ', t], [' -> "null"']]);
      }
      this.emitTable(i);
    });
    this.emitLine('})');
    this.ensureBlankLine();
    this.emitBlock('companion object', () => {
      this.emitLine('public fun fromJson(jv: JsonValue): ', i, ' = when (jv.inside) {');
      this.indent(() => {
        let i = [];
        this.forEachUnionMember(e, t, 'none', null, (e, t) => {
          i.push([
            [this.unionMemberJsonValueGuard(t, 'jv.inside')],
            [' -> ', e, '(', this.unionMemberFromJsonValue(t, 'jv'), '!!)']
          ]);
        });
        if (n !== null) {
          const t = this.nameForUnionMember(e, n);
          i.push([[this.unionMemberJsonValueGuard(n, 'jv.inside')], [' -> ', t, '()']]);
        }
        i.push([['else'], [' -> throw IllegalArgumentException()']]);
        this.emitTable(i);
      });
      this.emitLine('}');
    });
  }
}
exports.KotlinKlaxonRenderer = S;
class T extends E {
  constructor(e, t, n) {
    super(e, t, n);
  }
  unionMemberJsonValueGuard(e, t) {
    return (0, h.matchType)(
      e,
      (e) => 'is Any',
      (e) => 'null',
      (e) => 'is BooleanNode',
      (e) => 'is IntNode, is LongNode',
      (e) => 'is DoubleNode',
      (e) => 'is TextNode',
      (e) => 'is ArrayNode',
      (e) => 'is ObjectNode',
      (e) => 'is ObjectNode',
      (e) => 'is TextNode',
      (e) => (0, l.mustNotHappen)()
    );
  }
  emitUsageHeader() {
    this.emitLine('// To parse the JSON, install jackson-module-kotlin and do:');
    this.emitLine('//');
    this.forEachTopLevel('none', (e, t) => {
      this.emitLine(
        '//   val ',
        (0, c.modifySource)(u.camelCase, t),
        ' = ',
        t,
        '.fromJson(jsonString)'
      );
    });
  }
  emitHeader() {
    super.emitHeader();
    this.emitMultiline(
      'import com.fasterxml.jackson.annotation.*\nimport com.fasterxml.jackson.core.*\nimport com.fasterxml.jackson.databind.*\nimport com.fasterxml.jackson.databind.deser.std.StdDeserializer\nimport com.fasterxml.jackson.databind.module.SimpleModule\nimport com.fasterxml.jackson.databind.node.*\nimport com.fasterxml.jackson.databind.ser.std.StdSerializer\nimport com.fasterxml.jackson.module.kotlin.*'
    );
    const e = (0, i.iterableSome)(
      this.typeGraph.allNamedTypes(),
      (e) => e instanceof d.UnionType && (0, h.nullableFromUnion)(e) === null
    );
    const t = (0, i.iterableSome)(
      this.typeGraph.allNamedTypes(),
      (e) => e instanceof d.ClassType && e.getProperties().size === 0
    );
    if (e || this.haveEnums || t) {
      this.emitGenericConverter();
    }
    let n = [];
    this.forEachEnum('none', (e, t) => {
      n.push([
        ['convert(', t, '::class,'],
        [' { ', t, '.fromValue(it.asText()) },'],
        [' { "\\"${it.value}\\"" })']
      ]);
    });
    this.forEachUnion('none', (e, t) => {
      n.push([
        ['convert(', t, '::class,'],
        [' { ', t, '.fromJson(it) },'],
        [' { it.toJson() }, true)']
      ]);
    });
    this.ensureBlankLine();
    this.emitLine('val mapper = jacksonObjectMapper().apply {');
    this.indent(() => {
      this.emitLine('propertyNamingStrategy = PropertyNamingStrategy.LOWER_CAMEL_CASE');
      this.emitLine('setSerializationInclusion(JsonInclude.Include.NON_NULL)');
    });
    if (n.length > 0) {
      this.indent(() => this.emitTable(n));
    }
    this.emitLine('}');
  }
  emitTopLevelArray(e, t) {
    const n = this.kotlinType(e.items);
    this.emitBlock(
      ['class ', t, '(elements: Collection<', n, '>) : ArrayList<', n, '>(elements)'],
      () => {
        this.emitLine('fun toJson() = mapper.writeValueAsString(this)');
        this.ensureBlankLine();
        this.emitBlock('companion object', () => {
          this.emitLine('fun fromJson(json: String) = mapper.readValue<', t, '>(json)');
        });
      }
    );
  }
  emitTopLevelMap(e, t) {
    const n = this.kotlinType(e.values);
    this.emitBlock(
      ['class ', t, '(elements: Map<String, ', n, '>) : HashMap<String, ', n, '>(elements)'],
      () => {
        this.emitLine('fun toJson() = mapper.writeValueAsString(this)');
        this.ensureBlankLine();
        this.emitBlock('companion object', () => {
          this.emitLine('fun fromJson(json: String) = mapper.readValue<', t, '>(json)');
        });
      }
    );
  }
  jacksonRenameAttribute(e, t, n, r = false) {
    const a = x(t);
    const s = this.sourcelikeToString(e) !== a;
    const o = [];
    const c = t.startsWith('is');
    const u = [];
    if (s || c) {
      u.push('"' + a + '"');
    }
    if (n) {
      u.push('required=true');
    }
    if (u.length > 0) {
      o.push(['@get:JsonProperty(', (0, i.arrayIntercalate)(', ', u), ')']);
      o.push(['@field:JsonProperty(', (0, i.arrayIntercalate)(', ', u), ')']);
    }
    if (r) {
      o.push('@get:JsonIgnore');
      o.push('@field:JsonIgnore');
    }
    if (o.length === 0) {
      return undefined;
    } else {
      return o;
    }
  }
  emitEmptyClassDefinition(e, t) {
    this.emitDescription(this.descriptionForType(e));
    this.emitLine('typealias ', t, ' = JsonNode');
  }
  emitClassDefinitionMethods(e, t) {
    if ((0, i.iterableSome)(this.topLevels, ([t, n]) => n === e)) {
      this.emitBlock(')', () => {
        this.emitLine('fun toJson() = mapper.writeValueAsString(this)');
        this.ensureBlankLine();
        this.emitBlock('companion object', () => {
          this.emitLine('fun fromJson(json: String) = mapper.readValue<', t, '>(json)');
        });
      });
    } else {
      this.emitLine(')');
    }
  }
  renameAttribute(e, t, n, i) {
    const r = this.jacksonRenameAttribute(e, t, n);
    if (r !== undefined) {
      i.push(() => this.emitLine(r));
    }
  }
  emitEnumDefinition(e, t) {
    this.emitDescription(this.descriptionForType(e));
    this.emitBlock(['enum class ', t, '(val value: String)'], () => {
      let n = e.cases.size;
      this.forEachEnumCase(e, 'none', (e, t) => {
        this.emitLine(e, `("${x(t)}")`, --n == 0 ? ';' : ',');
      });
      this.ensureBlankLine();
      this.emitBlock('companion object', () => {
        this.emitBlock(['fun fromValue(value: String): ', t, ' = when (value)'], () => {
          let t = [];
          this.forEachEnumCase(e, 'none', (e, n) => {
            t.push([[`"${x(n)}"`], [' -> ', e]]);
          });
          t.push([['else'], [' -> throw IllegalArgumentException()']]);
          this.emitTable(t);
        });
      });
    });
  }
  emitGenericConverter() {
    this.ensureBlankLine();
    this.emitMultiline(
      '\n@Suppress("UNCHECKED_CAST")\nprivate fun <T> ObjectMapper.convert(k: kotlin.reflect.KClass<*>, fromJson: (JsonNode) -> T, toJson: (T) -> String, isUnion: Boolean = false) = registerModule(SimpleModule().apply {\n    addSerializer(k.java as Class<T>, object : StdSerializer<T>(k.java as Class<T>) {\n        override fun serialize(value: T, gen: JsonGenerator, provider: SerializerProvider) = gen.writeRawValue(toJson(value))\n    })\n    addDeserializer(k.java as Class<T>, object : StdDeserializer<T>(k.java as Class<T>) {\n        override fun deserialize(p: JsonParser, ctxt: DeserializationContext) = fromJson(p.readValueAsTree())\n    })\n})'
    );
  }
  emitUnionDefinitionMethods(e, t, n, i) {
    this.ensureBlankLine();
    this.emitLine('fun toJson(): String = mapper.writeValueAsString(when (this) {');
    this.indent(() => {
      let i = [];
      this.forEachUnionMember(e, t, 'none', null, (e) => {
        i.push([['is ', e], [' -> this.value']]);
      });
      if (n !== null) {
        const t = this.nameForUnionMember(e, n);
        i.push([['is ', t], [' -> "null"']]);
      }
      this.emitTable(i);
    });
    this.emitLine('})');
    this.ensureBlankLine();
    this.emitBlock('companion object', () => {
      this.emitLine('fun fromJson(jn: JsonNode): ', i, ' = when (jn) {');
      this.indent(() => {
        let i = [];
        this.forEachUnionMember(e, t, 'none', null, (e, t) => {
          i.push([
            [this.unionMemberJsonValueGuard(t, 'jn')],
            [' -> ', e, '(mapper.treeToValue(jn))']
          ]);
        });
        if (n !== null) {
          const t = this.nameForUnionMember(e, n);
          i.push([[this.unionMemberJsonValueGuard(n, 'jn')], [' -> ', t, '()']]);
        }
        i.push([['else'], [' -> throw IllegalArgumentException()']]);
        this.emitTable(i);
      });
      this.emitLine('}');
    });
  }
}
exports.KotlinJacksonRenderer = T;
class O extends E {
  constructor(e, t, n) {
    super(e, t, n);
  }
  anySourceType(e) {
    return ['JsonObject', e];
  }
  arrayType(e, t = false, n = false) {
    const i = this.kotlinType(e.items, t, true);
    if (this.sourcelikeToString(i) === 'JsonObject') {
      return 'JsonArray';
    } else {
      return super.arrayType(e, t, n);
    }
  }
  mapType(e, t = false, n = false) {
    const i = this.kotlinType(e.values, t, true);
    if (this.sourcelikeToString(i) === 'JsonObject') {
      return 'JsonObject';
    } else {
      return super.mapType(e, t, n);
    }
  }
  emitTopLevelMap(e, t) {
    if (this.kotlinType(e.values) === 'JsonObject') {
      this.emitLine(['typealias ', t, ' = JsonObject']);
    } else {
      super.emitTopLevelMap(e, t);
    }
  }
  emitTopLevelArray(e, t) {
    const n = this.kotlinType(e.items);
    this.emitLine(['typealias ', t, ' = JsonArray<', n, '>']);
  }
  emitUsageHeader() {
    this.emitLine("// To parse the JSON, install kotlin's serialization plugin and do:");
    this.emitLine('//');
    const e = [];
    e.push(['// val ', 'json', ' = Json { allowStructuredMapKeys = true }']);
    this.forEachTopLevel('none', (t, n) => {
      e.push([
        '// val ',
        (0, c.modifySource)(u.camelCase, n),
        ` = json.parse(${this.sourcelikeToString(n)}.serializer(), jsonString)`
      ]);
    });
    this.emitTable(e);
  }
  emitHeader() {
    super.emitHeader();
    this.emitLine('import kotlinx.serialization.*');
    this.emitLine('import kotlinx.serialization.json.*');
    this.emitLine('import kotlinx.serialization.descriptors.*');
    this.emitLine('import kotlinx.serialization.encoding.*');
  }
  emitClassAnnotations(e, t) {
    this.emitLine('@Serializable');
  }
  renameAttribute(e, t, n, i) {
    const r = this._rename(e, t);
    if (r !== undefined) {
      i.push(() => this.emitLine(r));
    }
  }
  _rename(e, t) {
    const n = x(t);
    if (this.sourcelikeToString(e) !== n) {
      return ['@SerialName("', n, '")'];
    }
  }
  emitEnumDefinition(e, t) {
    this.emitDescription(this.descriptionForType(e));
    this.emitLine(['@Serializable(with = ', t, '.Companion::class)']);
    this.emitBlock(['enum class ', t, '(val value: String)'], () => {
      let n = e.cases.size;
      this.forEachEnumCase(e, 'none', (e, t) => {
        this.emitLine(e, `("${x(t)}")`, --n == 0 ? ';' : ',');
      });
      this.ensureBlankLine();
      this.emitBlock(['companion object : KSerializer<', t, '>'], () => {
        this.emitBlock('override val descriptor: SerialDescriptor get()', () => {
          this.emitLine(
            'return PrimitiveSerialDescriptor("',
            this._kotlinOptions.packageName,
            '.',
            t,
            '", PrimitiveKind.STRING)'
          );
        });
        this.emitBlock(
          [
            'override fun deserialize(decoder: Decoder): ',
            t,
            ' = when (val value = decoder.decodeString())'
          ],
          () => {
            let n = [];
            this.forEachEnumCase(e, 'none', (e, t) => {
              n.push([[`"${x(t)}"`], [' -> ', e]]);
            });
            n.push([
              ['else'],
              [' -> throw IllegalArgumentException("', t, ' could not parse: $value")']
            ]);
            this.emitTable(n);
          }
        );
        this.emitBlock(['override fun serialize(encoder: Encoder, value: ', t, ')'], () => {
          this.emitLine(['return encoder.encodeString(value.value)']);
        });
      });
    });
  }
}
exports.KotlinXRenderer = O;
