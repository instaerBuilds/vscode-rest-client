Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.JacksonRenderer =
  exports.JavaRenderer =
  exports.javaNameStyle =
  exports.stringEscape =
  exports.JavaTargetLanguage =
  exports.javaOptions =
    undefined;
const i = require('../Annotation.js');
const r = require('../ConvenienceRenderer.js');
const a = require('../Naming.js');
const s = require('../RendererOptions.js');
const o = require('../Source.js');
const c = require('../support/Acronyms.js');
const u = require('../support/Strings.js');
const l = require('../support/Support.js');
const p = require('../TargetLanguage.js');
const d = require('../Type.js');
const h = require('../TypeUtils.js');
exports.javaOptions = {
  useList: new s.EnumOption(
    'array-type',
    'Use T[] or List<T>',
    [
      ['array', false],
      ['list', true]
    ],
    'array'
  ),
  justTypes: new s.BooleanOption('just-types', 'Plain types only', false),
  dateTimeProvider: new s.EnumOption(
    'datetime-provider',
    'Date time provider type',
    [
      ['java8', 'java8'],
      ['legacy', 'legacy']
    ],
    'java8'
  ),
  acronymStyle: (0, c.acronymOption)(c.AcronymStyleOptions.Pascal),
  packageName: new s.StringOption('package', 'Generated package name', 'NAME', 'io.quicktype'),
  lombok: new s.BooleanOption('lombok', 'Use lombok', false, 'primary'),
  lombokCopyAnnotations: new s.BooleanOption(
    'lombok-copy-annotations',
    'Copy accessor annotations',
    true,
    'secondary'
  )
};
class f extends p.TargetLanguage {
  constructor() {
    super('Java', ['java'], 'java');
  }
  getOptions() {
    return [
      exports.javaOptions.useList,
      exports.javaOptions.justTypes,
      exports.javaOptions.dateTimeProvider,
      exports.javaOptions.acronymStyle,
      exports.javaOptions.packageName,
      exports.javaOptions.lombok,
      exports.javaOptions.lombokCopyAnnotations
    ];
  }
  get supportsUnionsWithBothNumberTypes() {
    return true;
  }
  makeRenderer(e, n) {
    const i = (0, s.getOptionValues)(exports.javaOptions, n);
    if (i.justTypes) {
      return new j(this, e, i);
    } else {
      return new x(this, e, i);
    }
  }
  get stringTypeMapping() {
    const e = new Map();
    e.set('date', 'date');
    e.set('time', 'time');
    e.set('date-time', 'date-time');
    e.set('uuid', 'uuid');
    return e;
  }
}
exports.JavaTargetLanguage = f;
const m = [
  'Object',
  'Class',
  'System',
  'Long',
  'Double',
  'Boolean',
  'String',
  'Map',
  'UUID',
  'Exception',
  'IOException',
  'Override',
  'abstract',
  'continue',
  'for',
  'new',
  'switch',
  'assert',
  'default',
  'goto',
  'package',
  'synchronized',
  'boolean',
  'do',
  'if',
  'private',
  'this',
  'break',
  'double',
  'implements',
  'protected',
  'throw',
  'byte',
  'else',
  'import',
  'public',
  'throws',
  'case',
  'enum',
  'instanceof',
  'return',
  'transient',
  'catch',
  'extends',
  'int',
  'short',
  'try',
  'char',
  'final',
  'interface',
  'static',
  'void',
  'class',
  'finally',
  'long',
  'strictfp',
  'volatile',
  'const',
  'float',
  'native',
  'super',
  'while',
  'null',
  'false',
  'true'
];
function v(e) {
  return e === 95 || ((0, u.isAscii)(e) && (0, u.isLetter)(e));
}
exports.stringEscape = (0, u.utf16ConcatMap)(
  (0, u.escapeNonPrintableMapper)(u.isAscii, u.standardUnicodeHexEscape)
);
const b = (0, u.utf16LegalizeCharacters)(function (e) {
  return v(e) || ((0, u.isAscii)(e) && (0, u.isDigit)(e));
});
function y(e, t, n, i = u.allUpperWordStyle) {
  const r = (0, u.splitIntoWords)(n);
  return (0, u.combineWords)(
    r,
    b,
    t ? u.allUpperWordStyle : e ? u.firstUpperWordStyle : u.allLowerWordStyle,
    t ? u.allUpperWordStyle : u.firstUpperWordStyle,
    t || e ? u.allUpperWordStyle : u.allLowerWordStyle,
    i,
    t ? '_' : '',
    v
  );
}
exports.javaNameStyle = y;
class g {
  constructor(e, t) {
    this._renderer = e;
    this._className = t;
    this.shouldEmitDateTimeConverter = true;
    this.shouldEmitTimeConverter = true;
    this.shouldEmitDateConverter = true;
  }
}
class w extends g {
  constructor() {
    super(...arguments);
    this.keywords = [
      'LocalDate',
      'OffsetDateTime',
      'OffsetTime',
      'ZoneOffset',
      'ZonedDateTime',
      'DateTimeFormatter',
      'DateTimeFormatterBuilder',
      'ChronoField'
    ];
    this.dateTimeImports = ['java.time.OffsetDateTime'];
    this.dateImports = ['java.time.LocalDate'];
    this.timeImports = ['java.time.OffsetTime'];
    this.converterImports = [
      'java.time.LocalDate',
      'java.time.OffsetDateTime',
      'java.time.OffsetTime',
      'java.time.ZoneOffset',
      'java.time.ZonedDateTime',
      'java.time.format.DateTimeFormatter',
      'java.time.format.DateTimeFormatterBuilder',
      'java.time.temporal.ChronoField'
    ];
    this.dateTimeType = 'OffsetDateTime';
    this.dateType = 'LocalDate';
    this.timeType = 'OffsetTime';
    this.dateTimeJacksonAnnotations = [];
    this.dateJacksonAnnotations = [];
    this.timeJacksonAnnotations = [];
  }
  emitDateTimeConverters() {
    this._renderer.ensureBlankLine();
    this._renderer.emitLine(
      'private static final DateTimeFormatter DATE_TIME_FORMATTER = new DateTimeFormatterBuilder()'
    );
    this._renderer.indent(() =>
      this._renderer.indent(() => {
        this._renderer.emitLine('.appendOptional(DateTimeFormatter.ISO_DATE_TIME)');
        this._renderer.emitLine('.appendOptional(DateTimeFormatter.ISO_OFFSET_DATE_TIME)');
        this._renderer.emitLine('.appendOptional(DateTimeFormatter.ISO_INSTANT)');
        this._renderer.emitLine(
          '.appendOptional(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss.SX"))'
        );
        this._renderer.emitLine(
          '.appendOptional(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ssX"))'
        );
        this._renderer.emitLine(
          '.appendOptional(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss"))'
        );
        this._renderer.emitLine('.toFormatter()');
        this._renderer.emitLine('.withZone(ZoneOffset.UTC);');
      })
    );
    this._renderer.ensureBlankLine();
    this._renderer.emitBlock('public static OffsetDateTime parseDateTimeString(String str)', () => {
      this._renderer.emitLine(
        'return ZonedDateTime.from(Converter.DATE_TIME_FORMATTER.parse(str)).toOffsetDateTime();'
      );
    });
    this._renderer.ensureBlankLine();
    this._renderer.emitLine(
      'private static final DateTimeFormatter TIME_FORMATTER = new DateTimeFormatterBuilder()'
    );
    this._renderer.indent(() =>
      this._renderer.indent(() => {
        this._renderer.emitLine('.appendOptional(DateTimeFormatter.ISO_TIME)');
        this._renderer.emitLine('.appendOptional(DateTimeFormatter.ISO_OFFSET_TIME)');
        this._renderer.emitLine('.parseDefaulting(ChronoField.YEAR, 2020)');
        this._renderer.emitLine('.parseDefaulting(ChronoField.MONTH_OF_YEAR, 1)');
        this._renderer.emitLine('.parseDefaulting(ChronoField.DAY_OF_MONTH, 1)');
        this._renderer.emitLine('.toFormatter()');
        this._renderer.emitLine('.withZone(ZoneOffset.UTC);');
      })
    );
    this._renderer.ensureBlankLine();
    this._renderer.emitBlock('public static OffsetTime parseTimeString(String str)', () => {
      this._renderer.emitLine(
        'return ZonedDateTime.from(Converter.TIME_FORMATTER.parse(str)).toOffsetDateTime().toOffsetTime();'
      );
    });
  }
  convertStringToDateTime(e) {
    return [this._className, '.parseDateTimeString(', e, ')'];
  }
  convertStringToTime(e) {
    return [this._className, '.parseTimeString(', e, ')'];
  }
  convertStringToDate(e) {
    return ['LocalDate.parse(', e, ')'];
  }
  convertDateTimeToString(e) {
    return [e, '.format(java.time.format.DateTimeFormatter.ISO_OFFSET_DATE_TIME)'];
  }
  convertTimeToString(e) {
    return [e, '.format(java.time.format.DateTimeFormatter.ISO_OFFSET_TIME)'];
  }
  convertDateToString(e) {
    return [e, '.format(java.time.format.DateTimeFormatter.ISO_DATE)'];
  }
}
class k extends g {
  constructor() {
    super(...arguments);
    this.keywords = ['SimpleDateFormat', 'Date'];
    this.dateTimeImports = ['java.util.Date'];
    this.dateImports = ['java.util.Date'];
    this.timeImports = ['java.util.Date'];
    this.converterImports = ['java.util.Date', 'java.text.SimpleDateFormat'];
    this.dateTimeType = 'Date';
    this.dateType = 'Date';
    this.timeType = 'Date';
    this.dateTimeJacksonAnnotations = [
      '@JsonFormat(pattern = "yyyy-MM-dd\'T\'HH:mm:ssX", timezone = "UTC")'
    ];
    this.dateJacksonAnnotations = ['@JsonFormat(pattern = "yyyy-MM-dd")'];
    this.timeJacksonAnnotations = ['@JsonFormat(pattern = "HH:mm:ssX", timezone = "UTC")'];
    this.shouldEmitTimeConverter = false;
    this.shouldEmitDateConverter = false;
  }
  emitDateTimeConverters() {
    this._renderer.ensureBlankLine();
    this._renderer.emitLine('private static final String[] DATE_TIME_FORMATS = {');
    this._renderer.indent(() =>
      this._renderer.indent(() => {
        this._renderer.emitLine('"yyyy-MM-dd\'T\'HH:mm:ss.SX",');
        this._renderer.emitLine('"yyyy-MM-dd\'T\'HH:mm:ss.S",');
        this._renderer.emitLine('"yyyy-MM-dd\'T\'HH:mm:ssX",');
        this._renderer.emitLine('"yyyy-MM-dd\'T\'HH:mm:ss",');
        this._renderer.emitLine('"yyyy-MM-dd HH:mm:ss.SX",');
        this._renderer.emitLine('"yyyy-MM-dd HH:mm:ss.S",');
        this._renderer.emitLine('"yyyy-MM-dd HH:mm:ssX",');
        this._renderer.emitLine('"yyyy-MM-dd HH:mm:ss",');
        this._renderer.emitLine('"HH:mm:ss.SZ",');
        this._renderer.emitLine('"HH:mm:ss.S",');
        this._renderer.emitLine('"HH:mm:ssZ",');
        this._renderer.emitLine('"HH:mm:ss",');
        this._renderer.emitLine('"yyyy-MM-dd",');
      })
    );
    this._renderer.emitLine('};');
    this._renderer.ensureBlankLine();
    this._renderer.emitBlock('public static Date parseAllDateTimeString(String str)', () => {
      this._renderer.emitBlock('for (String format : DATE_TIME_FORMATS)', () => {
        this._renderer.emitIgnoredTryCatchBlock(() => {
          this._renderer.emitLine('return new SimpleDateFormat(format).parse(str);');
        });
      });
      this._renderer.emitLine('return null;');
    });
    this._renderer.ensureBlankLine();
    this._renderer.emitBlock('public static String serializeDateTime(Date datetime)', () => {
      this._renderer.emitLine(
        'return new SimpleDateFormat("yyyy-MM-dd\'T\'hh:mm:ssZ").format(datetime);'
      );
    });
    this._renderer.ensureBlankLine();
    this._renderer.emitBlock('public static String serializeDate(Date datetime)', () => {
      this._renderer.emitLine('return new SimpleDateFormat("yyyy-MM-dd").format(datetime);');
    });
    this._renderer.ensureBlankLine();
    this._renderer.emitBlock('public static String serializeTime(Date datetime)', () => {
      this._renderer.emitLine('return new SimpleDateFormat("hh:mm:ssZ").format(datetime);');
    });
  }
  convertStringToDateTime(e) {
    return [this._className, '.parseAllDateTimeString(', e, ')'];
  }
  convertStringToTime(e) {
    return [this._className, '.parseAllDateTimeString(', e, ')'];
  }
  convertStringToDate(e) {
    return [this._className, '.parseAllDateTimeString(', e, ')'];
  }
  convertDateTimeToString(e) {
    return [this._className, '.serializeDateTime(', e, ')'];
  }
  convertTimeToString(e) {
    return [this._className, '.serializeTime(', e, ')'];
  }
  convertDateToString(e) {
    return [this._className, '.serializeDate(', e, ')'];
  }
}
class j extends r.ConvenienceRenderer {
  constructor(e, t, n) {
    super(e, t);
    this._options = n;
    this._gettersAndSettersForPropertyName = new Map();
    this._haveEmittedLeadingComments = false;
    this._converterClassname = 'Converter';
    this._converterKeywords = [];
    switch (n.dateTimeProvider) {
      default:
      case 'java8':
        this._dateTimeProvider = new w(this, this._converterClassname);
        break;
      case 'legacy':
        this._dateTimeProvider = new k(this, this._converterClassname);
    }
  }
  forbiddenNamesForGlobalNamespace() {
    return [
      ...m,
      ...this._converterKeywords,
      this._converterClassname,
      ...this._dateTimeProvider.keywords
    ];
  }
  forbiddenForObjectProperties(e, t) {
    return {
      names: [],
      includeGlobalForbidden: true
    };
  }
  makeNamedTypeNamer() {
    return this.getNameStyling('typeNamingFunction');
  }
  namerForObjectProperty() {
    return this.getNameStyling('propertyNamingFunction');
  }
  makeUnionMemberNamer() {
    return this.getNameStyling('propertyNamingFunction');
  }
  makeEnumCaseNamer() {
    return this.getNameStyling('enumCaseNamingFunction');
  }
  unionNeedsName(e) {
    return (0, h.nullableFromUnion)(e) === null;
  }
  namedTypeToNameForTopLevel(e) {
    return (0, h.directlyReachableSingleNamedType)(e);
  }
  makeNamesForPropertyGetterAndSetter(e, t, n, i, r) {
    return [
      new a.DependencyName(
        this.getNameStyling('propertyNamingFunction'),
        r.order,
        (e) => `get_${e(r)}`
      ),
      new a.DependencyName(
        this.getNameStyling('propertyNamingFunction'),
        r.order,
        (e) => `set_${e(r)}`
      )
    ];
  }
  makePropertyDependencyNames(e, t, n, i, r) {
    const a = this.makeNamesForPropertyGetterAndSetter(e, t, n, i, r);
    this._gettersAndSettersForPropertyName.set(r, a);
    return a;
  }
  getNameStyling(e) {
    return {
      typeNamingFunction: (0, a.funPrefixNamer)('types', (e) =>
        y(true, false, e, (0, c.acronymStyle)(this._options.acronymStyle))
      ),
      propertyNamingFunction: (0, a.funPrefixNamer)('properties', (e) =>
        y(false, false, e, (0, c.acronymStyle)(this._options.acronymStyle))
      ),
      enumCaseNamingFunction: (0, a.funPrefixNamer)('enum-cases', (e) =>
        y(true, true, e, (0, c.acronymStyle)(this._options.acronymStyle))
      )
    }[e];
  }
  fieldOrMethodName(e, t) {
    if (this.topLevels.size === 1) {
      return e;
    } else {
      return [t, (0, u.capitalize)(e)];
    }
  }
  methodName(e, t, n) {
    if (this.topLevels.size === 1) {
      return [e, t];
    } else {
      return [e, n, t];
    }
  }
  decoderName(e) {
    return this.fieldOrMethodName('fromJsonString', e);
  }
  encoderName(e) {
    return this.fieldOrMethodName('toJsonString', e);
  }
  readerGetterName(e) {
    return this.methodName('get', 'ObjectReader', e);
  }
  writerGetterName(e) {
    return this.methodName('get', 'ObjectWriter', e);
  }
  startFile(e) {
    (0, l.assert)(this._currentFilename === undefined, "Previous file wasn't finished");
    this._currentFilename = `${this.sourcelikeToString(e)}.java`;
    this.ensureBlankLine();
    if (!this._haveEmittedLeadingComments && this.leadingComments !== undefined) {
      this.emitCommentLines(this.leadingComments);
      this.ensureBlankLine();
      this._haveEmittedLeadingComments = true;
    }
  }
  finishFile() {
    super.finishFile((0, l.defined)(this._currentFilename));
    this._currentFilename = undefined;
  }
  emitPackageAndImports(e) {
    this.emitLine('package ', this._options.packageName, ';');
    this.ensureBlankLine();
    for (const t of e) {
      this.emitLine('import ', t, ';');
    }
  }
  emitFileHeader(e, t) {
    this.startFile(e);
    this.emitPackageAndImports(t);
    this.ensureBlankLine();
  }
  emitDescriptionBlock(e) {
    this.emitCommentLines(e, ' * ', '/**', ' */');
  }
  emitBlock(e, t) {
    this.emitLine(e, ' {');
    this.indent(t);
    this.emitLine('}');
  }
  emitTryCatch(e, t, n = 'Exception') {
    this.emitLine('try {');
    this.indent(e);
    this.emitLine('} catch (', n, ' ex) {');
    this.indent(t);
    this.emitLine('}');
  }
  emitIgnoredTryCatchBlock(e) {
    this.emitTryCatch(e, () => this.emitLine('// Ignored'));
  }
  javaType(e, t, n = false) {
    return (0, h.matchType)(
      t,
      (e) => (0, o.maybeAnnotated)(n, i.anyTypeIssueAnnotation, 'Object'),
      (e) => (0, o.maybeAnnotated)(n, i.nullTypeIssueAnnotation, 'Object'),
      (t) => (e ? 'Boolean' : 'boolean'),
      (t) => (e ? 'Long' : 'long'),
      (t) => (e ? 'Double' : 'double'),
      (e) => 'String',
      (e) =>
        this._options.useList
          ? ['List<', this.javaType(true, e.items, n), '>']
          : [this.javaType(false, e.items, n), '[]'],
      (e) => this.nameForNamedType(e),
      (e) => ['Map<String, ', this.javaType(true, e.values, n), '>'],
      (e) => this.nameForNamedType(e),
      (e) => {
        const t = (0, h.nullableFromUnion)(e);
        if (t !== null) {
          return this.javaType(true, t, n);
        } else {
          return this.nameForNamedType(e);
        }
      },
      (e) =>
        e.kind === 'time'
          ? this._dateTimeProvider.timeType
          : e.kind === 'date'
            ? this._dateTimeProvider.dateType
            : e.kind === 'date-time'
              ? this._dateTimeProvider.dateTimeType
              : e.kind === 'uuid'
                ? 'UUID'
                : 'String'
    );
  }
  javaImport(e) {
    return (0, h.matchType)(
      e,
      (e) => [],
      (e) => [],
      (e) => [],
      (e) => [],
      (e) => [],
      (e) => [],
      (e) =>
        this._options.useList
          ? [...this.javaImport(e.items), 'java.util.List']
          : [...this.javaImport(e.items)],
      (e) => [],
      (e) => [...this.javaImport(e.values), 'java.util.Map'],
      (e) => [],
      (e) => {
        const t = [];
        e.members.forEach((e) => this.javaImport(e).forEach((e) => t.push(e)));
        return t;
      },
      (e) =>
        e.kind === 'time'
          ? this._dateTimeProvider.timeImports
          : e.kind === 'date'
            ? this._dateTimeProvider.dateImports
            : e.kind === 'date-time'
              ? this._dateTimeProvider.dateTimeImports
              : e.kind === 'uuid'
                ? ['java.util.UUID']
                : []
    );
  }
  javaTypeWithoutGenerics(e, t) {
    if (t instanceof d.ArrayType) {
      if (this._options.useList) {
        return ['List'];
      } else {
        return [this.javaTypeWithoutGenerics(false, t.items), '[]'];
      }
    }
    if (t instanceof d.MapType) {
      return 'Map';
    }
    if (t instanceof d.UnionType) {
      const e = (0, h.nullableFromUnion)(t);
      if (e !== null) {
        return this.javaTypeWithoutGenerics(true, e);
      } else {
        return this.nameForNamedType(t);
      }
    }
    return this.javaType(e, t);
  }
  emitClassAttributes(e, t) {
    if (this._options.lombok) {
      this.emitLine('@lombok.Data');
    }
  }
  annotationsForAccessor(e, t, n, i, r, a) {
    return [];
  }
  importsForType(e) {
    if (e instanceof d.ClassType) {
      return [];
    } else if (e instanceof d.UnionType || e instanceof d.EnumType) {
      return ['java.io.IOException'];
    } else {
      return (0, l.assertNever)(e);
    }
  }
  importsForClass(e) {
    const t = [];
    this.forEachClassProperty(e, 'none', (e, n, i) => {
      this.javaImport(i.type).forEach((e) => t.push(e));
    });
    t.sort();
    return [...new Set(t)];
  }
  importsForUnionMembers(e) {
    const t = [];
    const [, n] = (0, h.removeNullFromUnion)(e);
    this.forEachUnionMember(e, n, 'none', null, (e, n) => {
      this.javaImport(n).forEach((e) => t.push(e));
    });
    t.sort();
    return [...new Set(t)];
  }
  emitClassDefinition(e, t) {
    let n = [...this.importsForType(e), ...this.importsForClass(e)];
    this.emitFileHeader(t, n);
    this.emitDescription(this.descriptionForType(e));
    this.emitClassAttributes(e, t);
    this.emitBlock(['public class ', t], () => {
      this.forEachClassProperty(e, 'none', (n, i, r) => {
        if (this._options.lombok && this._options.lombokCopyAnnotations) {
          const a = this.annotationsForAccessor(e, t, n, i, r, false);
          const s = this.annotationsForAccessor(e, t, n, i, r, true);
          if (a.length !== 0) {
            this.emitLine('@lombok.Getter(onMethod_ = {' + a.join(', ') + '})');
          }
          if (s.length !== 0) {
            this.emitLine('@lombok.Setter(onMethod_ = {' + s.join(', ') + '})');
          }
        }
        this.emitLine('private ', this.javaType(false, r.type, true), ' ', n, ';');
      });
      if (!this._options.lombok) {
        this.forEachClassProperty(e, 'leading-and-interposing', (n, i, r) => {
          this.emitDescription(this.descriptionForClassProperty(e, i));
          const [a, s] = (0, l.defined)(this._gettersAndSettersForPropertyName.get(n));
          const o = this.javaType(false, r.type);
          this.annotationsForAccessor(e, t, n, i, r, false).forEach((e) => this.emitLine(e));
          this.emitLine('public ', o, ' ', a, '() { return ', n, '; }');
          this.annotationsForAccessor(e, t, n, i, r, true).forEach((e) => this.emitLine(e));
          this.emitLine('public void ', s, '(', o, ' value) { this.', n, ' = value; }');
        });
      }
    });
    this.finishFile();
  }
  unionField(e, t, n = false) {
    return {
      fieldType: this.javaType(true, t, n),
      fieldName: [this.nameForUnionMember(e, t), 'Value']
    };
  }
  emitUnionAttributes(e, t) {}
  emitUnionSerializer(e, t) {}
  emitUnionDefinition(e, t) {
    const n = [...this.importsForType(e), ...this.importsForUnionMembers(e)];
    this.emitFileHeader(t, n);
    this.emitDescription(this.descriptionForType(e));
    const [, i] = (0, h.removeNullFromUnion)(e);
    this.emitUnionAttributes(e, t);
    this.emitBlock(['public class ', t], () => {
      for (const t of i) {
        const { fieldType: n, fieldName: i } = this.unionField(e, t, true);
        this.emitLine('public ', n, ' ', i, ';');
      }
      this.emitUnionSerializer(e, t);
    });
    this.finishFile();
  }
  emitEnumSerializationAttributes(e) {}
  emitEnumDeserializationAttributes(e) {}
  emitEnumDefinition(e, n) {
    this.emitFileHeader(n, this.importsForType(e));
    this.emitDescription(this.descriptionForType(e));
    const i = [];
    this.forEachEnumCase(e, 'none', (e) => {
      if (i.length > 0) {
        i.push(', ');
      }
      i.push(e);
    });
    i.push(';');
    this.emitBlock(['public enum ', n], () => {
      this.emitLine(i);
      this.ensureBlankLine();
      this.emitEnumSerializationAttributes(e);
      this.emitBlock('public String toValue()', () => {
        this.emitLine('switch (this) {');
        this.indent(() => {
          this.forEachEnumCase(e, 'none', (e, n) => {
            this.emitLine('case ', e, ': return "', (0, exports.stringEscape)(n), '";');
          });
        });
        this.emitLine('}');
        this.emitLine('return null;');
      });
      this.ensureBlankLine();
      this.emitEnumDeserializationAttributes(e);
      this.emitBlock(['public static ', n, ' forValue(String value) throws IOException'], () => {
        this.forEachEnumCase(e, 'none', (e, n) => {
          this.emitLine('if (value.equals("', (0, exports.stringEscape)(n), '")) return ', e, ';');
        });
        this.emitLine('throw new IOException("Cannot deserialize ', n, '");');
      });
    });
    this.finishFile();
  }
  emitSourceStructure() {
    this.forEachNamedType(
      'leading-and-interposing',
      (e, t) => this.emitClassDefinition(e, t),
      (e, t) => this.emitEnumDefinition(e, t),
      (e, t) => this.emitUnionDefinition(e, t)
    );
  }
}
exports.JavaRenderer = j;
class x extends j {
  constructor(e, t, n) {
    super(e, t, n);
    this._converterKeywords = [
      'JsonProperty',
      'JsonDeserialize',
      'JsonDeserializer',
      'JsonSerialize',
      'JsonSerializer',
      'JsonParser',
      'JsonProcessingException',
      'DeserializationContext',
      'SerializerProvider'
    ];
  }
  emitClassAttributes(e, t) {
    if (e.getProperties().size === 0) {
      this.emitLine('@JsonAutoDetect(fieldVisibility=JsonAutoDetect.Visibility.NONE)');
    }
    super.emitClassAttributes(e, t);
  }
  annotationsForAccessor(e, n, i, r, a, s) {
    const o = super.annotationsForAccessor(e, n, i, r, a, s);
    const c = ['@JsonProperty("' + (0, exports.stringEscape)(r) + '")'];
    switch (a.type.kind) {
      case 'date-time':
        this._dateTimeProvider.dateTimeJacksonAnnotations.forEach((e) => c.push(e));
        break;
      case 'date':
        this._dateTimeProvider.dateJacksonAnnotations.forEach((e) => c.push(e));
        break;
      case 'time':
        this._dateTimeProvider.timeJacksonAnnotations.forEach((e) => c.push(e));
    }
    return [...o, ...c];
  }
  importsForType(e) {
    if (e instanceof d.ClassType) {
      const t = super.importsForType(e);
      t.push('com.fasterxml.jackson.annotation.*');
      return t;
    }
    if (e instanceof d.UnionType) {
      const t = super.importsForType(e);
      t.push(
        'java.io.IOException',
        'com.fasterxml.jackson.core.*',
        'com.fasterxml.jackson.databind.*',
        'com.fasterxml.jackson.databind.annotation.*'
      );
      if (this._options.useList) {
        t.push('com.fasterxml.jackson.core.type.*');
      }
      return t;
    }
    if (e instanceof d.EnumType) {
      const t = super.importsForType(e);
      t.push('com.fasterxml.jackson.annotation.*');
      return t;
    }
    return (0, l.assertNever)(e);
  }
  emitUnionAttributes(e, t) {
    this.emitLine('@JsonDeserialize(using = ', t, '.Deserializer.class)');
    this.emitLine('@JsonSerialize(using = ', t, '.Serializer.class)');
  }
  emitUnionSerializer(e, t) {
    const n = ['uuid', 'time', 'date', 'date-time'];
    const i = (e) => {
      this.emitLine('case ', e, ':');
    };
    const r = () => {
      this.indent(() => {
        i('VALUE_NULL');
        this.indent(() => this.emitLine('break;'));
      });
    };
    const a = (e, t, n) => {
      switch (t) {
        case 'date':
          this.emitLine('value.', e, ' = ', this._dateTimeProvider.convertStringToDate(n), ';');
          break;
        case 'time':
          this.emitLine('value.', e, ' = ', this._dateTimeProvider.convertStringToTime(n), ';');
          break;
        case 'date-time':
          this.emitLine('value.', e, ' = ', this._dateTimeProvider.convertStringToDateTime(n), ';');
          break;
        case 'uuid':
          this.emitLine('value.', e, ' = UUID.fromString(', n, ');');
          break;
        default:
          return (0, l.panic)('Requested type isnt an object!');
      }
    };
    const s = (t, i = '') => {
      const { fieldName: r } = this.unionField(e, t);
      const s = this.javaTypeWithoutGenerics(true, t);
      if (this._options.useList && t instanceof d.ArrayType) {
        this.emitLine('value.', r, ' = jsonParser.readValueAs(new TypeReference<', s, '>() {});');
      } else if (n.some((e) => t.kind === e)) {
        a(r, t.kind, i);
      } else if (t.kind === 'string') {
        this.emitLine('value.', r, ' = ', i, ';');
      } else if (t.kind === 'enum') {
        const { fieldType: n } = this.unionField(e, t, true);
        this.emitLine('value.', r, ' = ', n, '.forValue(', i, ');');
      } else {
        this.emitLine('value.', r, ' = jsonParser.readValueAs(', s, '.class);');
      }
    };
    const o = (t, n) => {
      const r = e.findMember(n);
      if (r !== undefined) {
        this.indent(() => {
          for (const e of t) {
            i(e);
          }
          this.indent(() => {
            s(r);
            this.emitLine('break;');
          });
        });
      }
    };
    const c = () => {
      const t = e.findMember('enum');
      const r = e.findMember('string');
      if (!n.every((t) => e.findMember(t) === undefined) || r !== undefined || t !== undefined) {
        this.indent(() => {
          i('VALUE_STRING');
          this.indent(() => {
            const i = 'string';
            this.emitLine('String ' + i + ' = jsonParser.readValueAs(String.class);');
            n.forEach((t) => {
              const n = e.findMember(t);
              if (n !== undefined) {
                this.emitIgnoredTryCatchBlock(() => {
                  s(n, i);
                });
              }
            });
            if (t !== undefined) {
              this.emitIgnoredTryCatchBlock(() => {
                s(t, i);
              });
            }
            if (r !== undefined) {
              s(r, i);
            }
            this.emitLine('break;');
          });
        });
      }
    };
    const u = () => {
      const t = e.findMember('integer');
      const n = e.findMember('double');
      if (n !== undefined || t !== undefined) {
        this.indent(() => {
          i('VALUE_NUMBER_INT');
          if (t !== undefined) {
            this.indent(() => {
              s(t);
              this.emitLine('break;');
            });
          }
          if (n !== undefined) {
            i('VALUE_NUMBER_FLOAT');
            this.indent(() => {
              s(n);
              this.emitLine('break;');
            });
          }
        });
      }
    };
    const p = ['time', 'date', 'date-time'];
    const f = (e, t) => {
      switch (e.kind) {
        case 'date':
          return this._dateTimeProvider.convertDateToString(t);
        case 'time':
          return this._dateTimeProvider.convertTimeToString(t);
        case 'date-time':
          return this._dateTimeProvider.convertDateTimeToString(t);
        default:
          return (0, l.panic)("Requested type doesn't have custom serializer code!");
      }
    };
    const m = (t) => {
      let { fieldName: n } = this.unionField(e, t, true);
      this.emitBlock(['if (obj.', n, ' != null)'], () => {
        if (p.some((e) => t.kind === e)) {
          this.emitLine('jsonGenerator.writeObject(', f(t, ['obj.', n]), ');');
        } else {
          this.emitLine('jsonGenerator.writeObject(obj.', n, ');');
        }
        this.emitLine('return;');
      });
    };
    const [v, b] = (0, h.removeNullFromUnion)(e);
    this.ensureBlankLine();
    this.emitBlock(['static class Deserializer extends JsonDeserializer<', t, '>'], () => {
      this.emitLine('@Override');
      this.emitBlock(
        [
          'public ',
          t,
          ' deserialize(JsonParser jsonParser, DeserializationContext deserializationContext) throws IOException, JsonProcessingException'
        ],
        () => {
          this.emitLine(t, ' value = new ', t, '();');
          this.emitLine('switch (jsonParser.currentToken()) {');
          if (v !== null) {
            r();
          }
          u();
          o(['VALUE_TRUE', 'VALUE_FALSE'], 'bool');
          c();
          o(['START_ARRAY'], 'array');
          o(['START_OBJECT'], 'class');
          o(['START_OBJECT'], 'map');
          this.indent(() =>
            this.emitLine('default: throw new IOException("Cannot deserialize ', t, '");')
          );
          this.emitLine('}');
          this.emitLine('return value;');
        }
      );
    });
    this.ensureBlankLine();
    this.emitBlock(['static class Serializer extends JsonSerializer<', t, '>'], () => {
      this.emitLine('@Override');
      this.emitBlock(
        [
          'public void serialize(',
          t,
          ' obj, JsonGenerator jsonGenerator, SerializerProvider serializerProvider) throws IOException'
        ],
        () => {
          for (const e of b) {
            m(e);
          }
          if (v !== null) {
            this.emitLine('jsonGenerator.writeNull();');
          } else {
            this.emitLine('throw new IOException("', t, ' must not be null");');
          }
        }
      );
    });
  }
  emitEnumSerializationAttributes(e) {
    this.emitLine('@JsonValue');
  }
  emitEnumDeserializationAttributes(e) {
    this.emitLine('@JsonCreator');
  }
  emitOffsetDateTimeConverterModule() {
    this.emitLine('SimpleModule module = new SimpleModule();');
    if (this._dateTimeProvider.shouldEmitDateTimeConverter) {
      this.emitLine(
        'module.addDeserializer(',
        this._dateTimeProvider.dateTimeType,
        '.class, new JsonDeserializer<',
        this._dateTimeProvider.dateTimeType,
        '>() {'
      );
      this.indent(() => {
        this.emitLine('@Override');
        this.emitBlock(
          [
            'public ',
            this._dateTimeProvider.dateTimeType,
            ' deserialize(JsonParser jsonParser, DeserializationContext deserializationContext) ',
            'throws IOException, JsonProcessingException'
          ],
          () => {
            this.emitLine('String value = jsonParser.getText();');
            this.emitLine('return ', this._dateTimeProvider.convertStringToDateTime('value'), ';');
          }
        );
      });
      this.emitLine('});');
    }
    if (!this._dateTimeProvider.shouldEmitTimeConverter) {
      this.emitLine(
        'module.addDeserializer(',
        this._dateTimeProvider.timeType,
        '.class, new JsonDeserializer<',
        this._dateTimeProvider.timeType,
        '>() {'
      );
      this.indent(() => {
        this.emitLine('@Override');
        this.emitBlock(
          [
            'public ',
            this._dateTimeProvider.timeType,
            ' deserialize(JsonParser jsonParser, DeserializationContext deserializationContext) ',
            'throws IOException, JsonProcessingException'
          ],
          () => {
            this.emitLine('String value = jsonParser.getText();');
            this.emitLine('return ', this._dateTimeProvider.convertStringToTime('value'), ';');
          }
        );
      });
      this.emitLine('});');
    }
    if (!this._dateTimeProvider.shouldEmitDateConverter) {
      this.emitLine(
        'module.addDeserializer(',
        this._dateTimeProvider.dateType,
        '.class, new JsonDeserializer<',
        this._dateTimeProvider.dateType,
        '>() {'
      );
      this.indent(() => {
        this.emitLine('@Override');
        this.emitBlock(
          [
            'public ',
            this._dateTimeProvider.dateType,
            ' deserialize(JsonParser jsonParser, DeserializationContext deserializationContext) ',
            'throws IOException, JsonProcessingException'
          ],
          () => {
            this.emitLine('String value = jsonParser.getText();');
            this.emitLine('return ', this._dateTimeProvider.convertStringToDate('value'), ';');
          }
        );
      });
      this.emitLine('});');
    }
    this.emitLine('mapper.registerModule(module);');
  }
  emitConverterClass() {
    this.startFile(this._converterClassname);
    this.emitCommentLines([
      'To use this code, add the following Maven dependency to your project:',
      '',
      this._options.lombok ? '    org.projectlombok : lombok : 1.18.2' : '',
      '    com.fasterxml.jackson.core     : jackson-databind          : 2.9.0',
      this._options.dateTimeProvider === 'java8'
        ? '    com.fasterxml.jackson.datatype : jackson-datatype-jsr310   : 2.9.0'
        : '',
      '',
      'Import this package:',
      ''
    ]);
    this.emitLine('//     import ', this._options.packageName, '.Converter;');
    this.emitMultiline('//\n// Then you can deserialize a JSON string with\n//');
    this.forEachTopLevel('none', (e, t) => {
      this.emitLine(
        '//     ',
        this.javaType(false, e),
        ' data = Converter.',
        this.decoderName(t),
        '(jsonString);'
      );
    });
    this.ensureBlankLine();
    const e = [
      'java.io.IOException',
      'com.fasterxml.jackson.databind.*',
      'com.fasterxml.jackson.databind.module.SimpleModule',
      'com.fasterxml.jackson.core.JsonParser',
      'com.fasterxml.jackson.core.JsonProcessingException',
      'java.util.*'
    ].concat(this._dateTimeProvider.converterImports);
    this.emitPackageAndImports(e);
    this.ensureBlankLine();
    this.emitBlock(['public class Converter'], () => {
      this.emitLine('// Date-time helpers');
      this._dateTimeProvider.emitDateTimeConverters();
      this.emitLine('// Serialize/deserialize helpers');
      this.forEachTopLevel('leading-and-interposing', (e, t) => {
        const n = this.javaType(false, e);
        this.emitBlock(
          ['public static ', n, ' ', this.decoderName(t), '(String json) throws IOException'],
          () => {
            this.emitLine('return ', this.readerGetterName(t), '().readValue(json);');
          }
        );
        this.ensureBlankLine();
        this.emitBlock(
          [
            'public static String ',
            this.encoderName(t),
            '(',
            n,
            ' obj) throws JsonProcessingException'
          ],
          () => {
            this.emitLine('return ', this.writerGetterName(t), '().writeValueAsString(obj);');
          }
        );
      });
      this.forEachTopLevel('leading-and-interposing', (e, t) => {
        const n = this.fieldOrMethodName('reader', t);
        const i = this.fieldOrMethodName('writer', t);
        this.emitLine('private static ObjectReader ', n, ';');
        this.emitLine('private static ObjectWriter ', i, ';');
        this.ensureBlankLine();
        this.emitBlock(
          ['private static void ', this.methodName('instantiate', 'Mapper', t), '()'],
          () => {
            const t = this.javaTypeWithoutGenerics(false, e);
            this.emitLine('ObjectMapper mapper = new ObjectMapper();');
            this.emitLine('mapper.findAndRegisterModules();');
            this.emitLine(
              'mapper.configure(DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES, false);'
            );
            this.emitLine(
              'mapper.configure(SerializationFeature.WRITE_DATES_AS_TIMESTAMPS, false);'
            );
            this.emitOffsetDateTimeConverterModule();
            this.emitLine(n, ' = mapper.readerFor(', t, '.class);');
            this.emitLine(i, ' = mapper.writerFor(', t, '.class);');
          }
        );
        this.ensureBlankLine();
        this.emitBlock(['private static ObjectReader ', this.readerGetterName(t), '()'], () => {
          this.emitLine(
            'if (',
            n,
            ' == null) ',
            this.methodName('instantiate', 'Mapper', t),
            '();'
          );
          this.emitLine('return ', n, ';');
        });
        this.ensureBlankLine();
        this.emitBlock(['private static ObjectWriter ', this.writerGetterName(t), '()'], () => {
          this.emitLine(
            'if (',
            i,
            ' == null) ',
            this.methodName('instantiate', 'Mapper', t),
            '();'
          );
          this.emitLine('return ', i, ';');
        });
      });
    });
    this.finishFile();
  }
  emitSourceStructure() {
    this.emitConverterClass();
    super.emitSourceStructure();
  }
}
exports.JacksonRenderer = x;
