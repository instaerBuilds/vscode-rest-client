Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.NewtonsoftCSharpRenderer =
  exports.NewtonsoftCSharpTargetLanguage =
  exports.newtonsoftCSharpOptions =
  exports.CSharpRenderer =
  exports.CSharpTargetLanguage =
  exports.cSharpOptions =
  exports.AccessModifier =
    undefined;
const i = require('collection-utils');
const r = require('../Type.js');
const a = require('../TypeUtils.js');
const s = require('../Source.js');
const o = require('../support/Strings.js');
const c = require('../support/Support.js');
const u = require('../Naming.js');
const l = require('../ConvenienceRenderer.js');
const p = require('../TargetLanguage.js');
const d = require('../RendererOptions.js');
const h = require('../Annotation.js');
const f = require('../Transformers.js');
const m = require('../attributes/Constraints.js');
const v = require('unicode-properties');
var b;
function y(e) {
  return e;
}
function g(e) {
  if (e instanceof r.UnionType) {
    const t = (0, a.nullableFromUnion)(e);
    if (t === null) {
      return 'automatic';
    } else if (g(t) === 'manual') {
      return 'nullable';
    } else {
      return 'none';
    }
  }
  if (e instanceof r.ArrayType) {
    const t = g(e.items);
    if (t === 'manual' || t === 'nullable') {
      return 'automatic';
    } else {
      return 'none';
    }
  }
  if (e instanceof r.EnumType) {
    return 'automatic';
  } else if (e.kind === 'double') {
    if ((0, m.minMaxValueForType)(e) !== undefined) {
      return 'manual';
    } else {
      return 'none';
    }
  } else if (
    e.kind === 'integer-string' ||
    e.kind === 'bool-string' ||
    (e.kind === 'string' && (0, m.minMaxLengthForType)(e) !== undefined)
  ) {
    return 'manual';
  } else {
    return 'none';
  }
}
function w(e) {
  const t = e.targetType;
  return (
    t instanceof r.EnumType || (t instanceof r.UnionType && (0, a.nullableFromUnion)(t) === null)
  );
}
(function (e) {
  e[(e.None = 0)] = 'None';
  e[(e.Public = 1)] = 'Public';
  e[(e.Internal = 2)] = 'Internal';
})((b = exports.AccessModifier ||= {}));
exports.cSharpOptions = {
  useList: new d.EnumOption('array-type', 'Use T[] or List<T>', [
    ['array', false],
    ['list', true]
  ]),
  dense: new d.EnumOption(
    'density',
    'Property density',
    [
      ['normal', false],
      ['dense', true]
    ],
    'normal',
    'secondary'
  ),
  namespace: new d.StringOption('namespace', 'Generated namespace', 'NAME', 'QuickType'),
  version: new d.EnumOption(
    'csharp-version',
    'C# version',
    [
      ['5', 5],
      ['6', 6]
    ],
    '6',
    'secondary'
  ),
  virtual: new d.BooleanOption('virtual', 'Generate virtual properties', false),
  typeForAny: new d.EnumOption(
    'any-type',
    'Type to use for "any"',
    [
      ['object', 'object'],
      ['dynamic', 'dynamic']
    ],
    'object',
    'secondary'
  ),
  useDecimal: new d.EnumOption(
    'number-type',
    'Type to use for numbers',
    [
      ['double', false],
      ['decimal', true]
    ],
    'double',
    'secondary'
  )
};
class k extends p.TargetLanguage {
  getOptions() {
    return [
      exports.cSharpOptions.namespace,
      exports.cSharpOptions.version,
      exports.cSharpOptions.dense,
      exports.cSharpOptions.useList,
      exports.cSharpOptions.useDecimal,
      exports.cSharpOptions.typeForAny,
      exports.cSharpOptions.virtual
    ];
  }
  get stringTypeMapping() {
    const e = new Map();
    e.set('date', 'date-time');
    e.set('time', 'date-time');
    e.set('date-time', 'date-time');
    e.set('uuid', 'uuid');
    e.set('uri', 'uri');
    e.set('integer-string', 'integer-string');
    e.set('bool-string', 'bool-string');
    return e;
  }
  get supportsUnionsWithBothNumberTypes() {
    return true;
  }
  get supportsOptionalClassProperties() {
    return true;
  }
  needsTransformerForType(e) {
    const t = g(e);
    return t !== 'none' && t !== 'nullable';
  }
  makeRenderer(e, n) {
    return new T(this, e, (0, d.getOptionValues)(exports.cSharpOptions, n));
  }
}
exports.CSharpTargetLanguage = k;
const j = (0, u.funPrefixNamer)('namer', function (e) {
  const t = (0, o.splitIntoWords)(e);
  return (0, o.combineWords)(
    t,
    E,
    o.firstUpperWordStyle,
    o.firstUpperWordStyle,
    o.firstUpperWordStyle,
    o.firstUpperWordStyle,
    '',
    x
  );
});
function x(e) {
  return !!v.isAlphabetic(e) || e === 95;
}
const E = (0, o.utf16LegalizeCharacters)(function (e) {
  const t = v.getCategory(e);
  return ['Nd', 'Pc', 'Mn', 'Mc'].indexOf(t) >= 0 || x(e);
});
function S(e) {
  if (e instanceof r.UnionType) {
    return (0, a.nullableFromUnion)(e) === null;
  } else {
    return ['integer', 'double', 'bool', 'enum', 'date-time', 'uuid'].indexOf(e.kind) >= 0;
  }
}
class T extends l.ConvenienceRenderer {
  constructor(e, t, n) {
    super(e, t);
    this._csOptions = n;
  }
  forbiddenNamesForGlobalNamespace() {
    return ['QuickType', 'Type', 'System', 'Console', 'Exception', 'DateTimeOffset', 'Guid', 'Uri'];
  }
  forbiddenForObjectProperties(e, t) {
    return {
      names: [
        t,
        'ToString',
        'GetHashCode',
        'Finalize',
        'Equals',
        'GetType',
        'MemberwiseClone',
        'ReferenceEquals'
      ],
      includeGlobalForbidden: false
    };
  }
  forbiddenForUnionMembers(e, t) {
    return {
      names: [t],
      includeGlobalForbidden: true
    };
  }
  makeNamedTypeNamer() {
    return j;
  }
  namerForObjectProperty() {
    return j;
  }
  makeUnionMemberNamer() {
    return j;
  }
  makeEnumCaseNamer() {
    return j;
  }
  unionNeedsName(e) {
    return (0, a.nullableFromUnion)(e) === null;
  }
  namedTypeToNameForTopLevel(e) {
    return (0, a.directlyReachableSingleNamedType)(e);
  }
  emitBlock(e, t = false) {
    this.emitLine('{');
    this.indent(e);
    this.emitLine('}', t ? ';' : '');
  }
  get doubleType() {
    if (this._csOptions.useDecimal) {
      return 'decimal';
    } else {
      return 'double';
    }
  }
  csType(e, t = f.followTargetType, n = false) {
    const i = t(e);
    return (0, a.matchType)(
      i,
      (e) => (0, s.maybeAnnotated)(n, h.anyTypeIssueAnnotation, this._csOptions.typeForAny),
      (e) => (0, s.maybeAnnotated)(n, h.nullTypeIssueAnnotation, this._csOptions.typeForAny),
      (e) => 'bool',
      (e) => 'long',
      (e) => this.doubleType,
      (e) => 'string',
      (e) => {
        const i = this.csType(e.items, t, n);
        if (this._csOptions.useList) {
          return ['System.Collections.Generic.List<', i, '>'];
        } else {
          return [i, '[]'];
        }
      },
      (e) => this.nameForNamedType(e),
      (e) => ['System.Collections.Generic.Dictionary<string, ', this.csType(e.values, t, n), '>'],
      (e) => this.nameForNamedType(e),
      (e) => {
        const t = (0, a.nullableFromUnion)(e);
        if (t !== null) {
          return this.nullableCSType(t, y);
        } else {
          return this.nameForNamedType(e);
        }
      },
      (e) =>
        (function (e) {
          switch (e.kind) {
            case 'date-time':
              return 'DateTimeOffset';
            case 'uuid':
              return 'Guid';
            case 'uri':
              return 'Uri';
            default:
              return (0, c.panic)(`Transformed string type ${e.kind} not supported`);
          }
        })(e)
    );
  }
  nullableCSType(e, t = f.followTargetType, n = false) {
    e = (0, f.followTargetType)(e);
    const i = this.csType(e, t, n);
    if (S(e)) {
      return [i, '?'];
    } else {
      return i;
    }
  }
  baseclassForType(e) {}
  emitType(e, t, n, i, r, a) {
    switch (t) {
      case b.Public:
        n = ['public ', n];
        break;
      case b.Internal:
        n = ['internal ', n];
    }
    this.emitDescription(e);
    if (r === undefined) {
      this.emitLine(n, ' ', i);
    } else {
      this.emitLine(n, ' ', i, ' : ', r);
    }
    this.emitBlock(a);
  }
  attributesForProperty(e, t, n, i) {}
  propertyDefinition(e, t, n, i) {
    const r = e.type;
    const a = e.isOptional
      ? this.nullableCSType(r, f.followTargetType, true)
      : this.csType(r, f.followTargetType, true);
    const s = ['public '];
    if (this._csOptions.virtual) {
      s.push('virtual ');
    }
    return [...s, a, ' ', t, ' { get; set; }'];
  }
  emitDescriptionBlock(e) {
    const t = '/// <summary>';
    if (this._csOptions.dense) {
      this.emitLine(t, e.join('; '), '</summary>');
    } else {
      this.emitCommentLines(e, '/// ', t, '/// </summary>');
    }
  }
  blankLinesBetweenAttributes() {
    return false;
  }
  emitClassDefinition(e, t) {
    this.emitType(
      this.descriptionForType(e),
      b.Public,
      'partial class',
      t,
      this.baseclassForType(e),
      () => {
        if (e.getProperties().size === 0) {
          return;
        }
        const t = this.blankLinesBetweenAttributes() ? 'interposing' : 'none';
        let n;
        let i = [];
        let r = true;
        this.forEachClassProperty(e, t, (t, a, s) => {
          const o = this.attributesForProperty(s, t, e, a);
          const c = this.descriptionForClassProperty(e, a);
          const u = this.propertyDefinition(s, t, e, a);
          if (o === undefined) {
            if ((!r && c !== undefined) || n !== undefined) {
              this.ensureBlankLine();
            }
            this.emitDescription(c);
            this.emitLine(u);
          } else if (this._csOptions.dense && o.length > 0) {
            const e = c === undefined ? '' : ` // ${c.join('; ')}`;
            i.push([o, ' ', u, e]);
          } else {
            this.emitDescription(c);
            for (const e of o) {
              this.emitLine(e);
            }
            this.emitLine(u);
          }
          r = false;
          n = c;
        });
        if (i.length > 0) {
          this.emitTable(i);
        }
      }
    );
  }
  emitUnionDefinition(e, t) {
    const n = (0, a.removeNullFromUnion)(e, true)[1];
    this.emitType(
      this.descriptionForType(e),
      b.Public,
      'partial struct',
      t,
      this.baseclassForType(e),
      () => {
        this.forEachUnionMember(e, n, 'none', null, (e, t) => {
          const n = this.nullableCSType(t);
          this.emitLine('public ', n, ' ', e, ';');
        });
        this.ensureBlankLine();
        const r = Array.from(n).map((t) => [this.nameForUnionMember(e, t), ' == null']);
        this.ensureBlankLine();
        this.forEachUnionMember(e, n, 'none', null, (e, n) => {
          const i = this.csType(n);
          this.emitExpressionMember(
            ['public static implicit operator ', t, '(', i, ' ', e, ')'],
            ['new ', t, ' { ', e, ' = ', e, ' }']
          );
        });
        if (e.findMember('null') !== undefined) {
          this.emitExpressionMember('public bool IsNull', (0, i.arrayIntercalate)(' && ', r), true);
        }
      }
    );
  }
  emitEnumDefinition(e, t) {
    const n = [];
    this.forEachEnumCase(e, 'none', (e) => {
      if (n.length > 0) {
        n.push(', ');
      }
      n.push(e);
    });
    this.emitDescription(this.descriptionForType(e));
    this.emitLine('public enum ', t, ' { ', n, ' };');
  }
  emitExpressionMember(e, t, n = false) {
    if (this._csOptions.version === 5) {
      this.emitLine(e);
      this.emitBlock(() => {
        const e = ['return ', t, ';'];
        if (n) {
          this.emitLine('get');
          this.emitBlock(() => this.emitLine(e));
        } else {
          this.emitLine(e);
        }
      });
    } else {
      this.emitLine(e, ' => ', t, ';');
    }
  }
  emitTypeSwitch(e, t, n, i, r) {
    (0, c.assert)(!i || n, 'Can only have return with block');
    for (const a of e) {
      this.emitLine('if (', t(a), ')');
      if (n) {
        this.emitBlock(() => {
          r(a);
          if (i) {
            this.emitLine('return;');
          }
        });
      } else {
        this.indent(() => r(a));
      }
    }
  }
  emitUsing(e) {
    this.emitLine('using ', e, ';');
  }
  emitUsings() {
    for (const e of ['System', 'System.Collections.Generic']) {
      this.emitUsing(e);
    }
  }
  emitRequiredHelpers() {}
  emitTypesAndSupport() {
    this.forEachObject('leading-and-interposing', (e, t) => this.emitClassDefinition(e, t));
    this.forEachEnum('leading-and-interposing', (e, t) => this.emitEnumDefinition(e, t));
    this.forEachUnion('leading-and-interposing', (e, t) => this.emitUnionDefinition(e, t));
    this.emitRequiredHelpers();
  }
  emitDefaultLeadingComments() {}
  needNamespace() {
    return true;
  }
  emitSourceStructure() {
    if (this.leadingComments !== undefined) {
      this.emitCommentLines(this.leadingComments);
    } else {
      this.emitDefaultLeadingComments();
    }
    this.ensureBlankLine();
    if (this.needNamespace()) {
      this.emitLine('namespace ', this._csOptions.namespace);
      this.emitBlock(() => {
        this.emitUsings();
        this.emitTypesAndSupport();
      });
    } else {
      this.emitUsings();
      this.emitTypesAndSupport();
    }
  }
}
exports.CSharpRenderer = T;
exports.newtonsoftCSharpOptions = Object.assign({}, exports.cSharpOptions, {
  features: new d.EnumOption('features', 'Output features', [
    [
      'complete',
      {
        namespaces: true,
        helpers: true,
        attributes: true
      }
    ],
    [
      'attributes-only',
      {
        namespaces: true,
        helpers: false,
        attributes: true
      }
    ],
    [
      'just-types-and-namespace',
      {
        namespaces: true,
        helpers: false,
        attributes: false
      }
    ],
    [
      'just-types',
      {
        namespaces: true,
        helpers: false,
        attributes: false
      }
    ]
  ]),
  baseclass: new d.EnumOption(
    'base-class',
    'Base class',
    [
      ['EntityData', 'EntityData'],
      ['Object', undefined]
    ],
    'Object',
    'secondary'
  ),
  checkRequired: new d.BooleanOption(
    'check-required',
    'Fail if required properties are missing',
    false
  )
});
exports.NewtonsoftCSharpTargetLanguage = class extends k {
  constructor() {
    super('C#', ['cs', 'csharp'], 'cs');
  }
  getOptions() {
    return [
      exports.newtonsoftCSharpOptions.namespace,
      exports.newtonsoftCSharpOptions.version,
      exports.newtonsoftCSharpOptions.dense,
      exports.newtonsoftCSharpOptions.useList,
      exports.newtonsoftCSharpOptions.useDecimal,
      exports.newtonsoftCSharpOptions.features,
      exports.newtonsoftCSharpOptions.checkRequired,
      exports.newtonsoftCSharpOptions.typeForAny,
      exports.newtonsoftCSharpOptions.baseclass,
      exports.newtonsoftCSharpOptions.virtual
    ];
  }
  makeRenderer(e, n) {
    return new O(this, e, (0, d.getOptionValues)(exports.newtonsoftCSharpOptions, n));
  }
};
class O extends T {
  constructor(e, t, n) {
    super(e, t, n);
    this._options = n;
    this._enumExtensionsNames = new Map();
    this._needHelpers = n.features.helpers;
    this._needAttributes = n.features.attributes;
    this._needNamespaces = n.features.namespaces;
  }
  forbiddenNamesForGlobalNamespace() {
    const e = [
      'Converter',
      'JsonConverter',
      'JsonSerializer',
      'JsonWriter',
      'JsonToken',
      'Serialize',
      'Newtonsoft',
      'MetadataPropertyHandling',
      'DateParseHandling',
      'FromJson',
      'Required'
    ];
    if (this._options.dense) {
      e.push('J', 'R', 'N');
    }
    if (this._options.baseclass !== undefined) {
      e.push(this._options.baseclass);
    }
    return super.forbiddenNamesForGlobalNamespace().concat(e);
  }
  forbiddenForObjectProperties(e, t) {
    const n = super.forbiddenForObjectProperties(e, t);
    n.names = n.names.concat(['ToJson', 'FromJson', 'Required']);
    return n;
  }
  makeNameForTransformation(e, t) {
    if (t === undefined) {
      let t = e.transformer;
      if (t instanceof f.DecodingTransformer && t.consumer !== undefined) {
        t = t.consumer;
      }
      return new u.SimpleName([`${t.kind}_converter`], j, l.inferredNameOrder + 30);
    }
    return new u.DependencyName(j, t.order + 30, (e) => `${e(t)}_converter`);
  }
  makeNamedTypeDependencyNames(e, t) {
    if (!(e instanceof r.EnumType)) {
      return [];
    }
    const n = new u.DependencyName(j, t.order + 30, (e) => `${e(t)}_extensions`);
    this._enumExtensionsNames.set(t, n);
    return [n];
  }
  emitUsings() {
    if (this._needAttributes || this._needHelpers) {
      super.emitUsings();
      this.ensureBlankLine();
      for (const e of ['System.Globalization', 'Newtonsoft.Json', 'Newtonsoft.Json.Converters']) {
        this.emitUsing(e);
      }
      if (this._options.dense) {
        this.emitUsing(['J', ' = Newtonsoft.Json.JsonPropertyAttribute']);
        this.emitUsing(['R', ' = Newtonsoft.Json.Required']);
        this.emitUsing(['N', ' = Newtonsoft.Json.NullValueHandling']);
      }
      if (this._options.baseclass === 'EntityData') {
        this.emitUsing('Microsoft.Azure.Mobile.Server');
      }
    }
  }
  baseclassForType(e) {
    return this._options.baseclass;
  }
  emitDefaultLeadingComments() {
    if (this._needHelpers) {
      this.emitLine('// <auto-generated />');
      this.emitLine('//');
      this.emitLine(
        "// To parse this JSON data, add NuGet 'Newtonsoft.Json' then do",
        this.topLevels.size === 1 ? '' : ' one of these',
        ':'
      );
      this.emitLine('//');
      this.emitLine('//    using ', this._options.namespace, ';');
      this.emitLine('//');
      this.forEachTopLevel('none', (e, t) => {
        let n;
        n =
          e instanceof r.EnumType
            ? ['JsonConvert.DeserializeObject<', t, '>(jsonString)']
            : [t, '.FromJson(jsonString)'];
        this.emitLine('//    var ', (0, s.modifySource)(o.camelCase, t), ' = ', n, ';');
      });
    }
  }
  converterForType(e) {
    let t = (0, f.transformationForType)(e);
    if (t === undefined && e instanceof r.UnionType) {
      const n = (0, a.nullableFromUnion)(e);
      if (n !== null) {
        e = n;
        t = (0, f.transformationForType)(e);
      }
    }
    if (t !== undefined && !w(t)) {
      return (0, c.defined)(this.nameForTransformation(e));
    }
  }
  attributesForProperty(e, t, n, i) {
    if (!this._needAttributes) {
      return;
    }
    const r = [];
    const a = this._options.dense ? 'J' : 'JsonProperty';
    const s = (0, o.utf16StringEscape)(i);
    const c = (0, f.followTargetType)(e.type).isNullable;
    const u = e.isOptional;
    const l = this._options.dense ? 'R' : 'Required';
    const p = this._options.dense ? 'N' : 'NullValueHandling';
    const d = u && !c ? [', NullValueHandling = ', p, '.Ignore'] : [];
    let h;
    h =
      !this._options.checkRequired || (u && c)
        ? [d]
        : u && !c
          ? [', Required = ', l, '.DisallowNull', d]
          : !u && c
            ? [', Required = ', l, '.AllowNull']
            : [', Required = ', l, '.Always', d];
    r.push(['[', a, '("', s, '"', h, ')]']);
    const m = this.converterForType(e.type);
    if (m !== undefined) {
      r.push(['[JsonConverter(typeof(', m, '))]']);
    }
    return r;
  }
  blankLinesBetweenAttributes() {
    return this._needAttributes && !this._options.dense;
  }
  topLevelResultType(e) {
    if (e.kind === 'any' || e.kind === 'none') {
      return 'object';
    } else {
      return this.csType(e);
    }
  }
  emitFromJsonForTopLevel(e, t) {
    if (e instanceof r.EnumType) {
      return;
    }
    let n;
    let i;
    const a = this.namedTypeToNameForTopLevel(e);
    if (a !== undefined) {
      n = 'partial ';
      i = a instanceof r.ClassType ? 'class' : 'struct';
    } else {
      n = '';
      i = 'class';
    }
    const s = this.topLevelResultType(e);
    this.emitType(undefined, b.Public, [n, i], t, this.baseclassForType(e), () => {
      this.emitExpressionMember(
        ['public static ', s, ' FromJson(string json)'],
        [
          'JsonConvert.DeserializeObject<',
          s,
          '>(json, ',
          this._options.namespace,
          '.Converter.Settings)'
        ]
      );
    });
  }
  emitDecoderSwitch(e) {
    this.emitLine('switch (reader.TokenType)');
    this.emitBlock(e);
  }
  emitTokenCase(e) {
    this.emitLine('case JsonToken.', e, ':');
  }
  emitThrow(e) {
    this.emitLine('throw new Exception(', e, ');');
  }
  deserializeTypeCode(e) {
    return ['serializer.Deserialize<', e, '>(reader)'];
  }
  serializeValueCode(e) {
    return ['serializer.Serialize(writer, ', e, ')'];
  }
  emitSerializeClass() {
    this.emitType(undefined, b.Public, 'static class', 'Serialize', undefined, () => {
      const e = new Set();
      this.forEachTopLevel('none', (t) => {
        if (!e.has(t)) {
          e.add(t);
          this.emitExpressionMember(
            ['public static string ToJson(this ', this.topLevelResultType(t), ' self)'],
            ['JsonConvert.SerializeObject(self, ', this._options.namespace, '.Converter.Settings)']
          );
        }
      });
    });
  }
  emitCanConvert(e) {
    this.emitExpressionMember('public override bool CanConvert(Type t)', e);
  }
  emitReadJson(e) {
    this.emitLine(
      'public override object ReadJson(JsonReader reader, Type t, object existingValue, JsonSerializer serializer)'
    );
    this.emitBlock(e);
  }
  emitWriteJson(e, t) {
    this.emitLine(
      'public override void WriteJson(JsonWriter writer, object ',
      e,
      ', JsonSerializer serializer)'
    );
    this.emitBlock(t);
  }
  converterObject(e) {
    return [e, '.Singleton'];
  }
  emitConverterClass() {
    this.emitType(undefined, b.Internal, 'static class', ['Converter'], undefined, () => {
      this.emitLine(
        'public static readonly JsonSerializerSettings Settings = new JsonSerializerSettings'
      );
      this.emitBlock(() => {
        this.emitLine('MetadataPropertyHandling = MetadataPropertyHandling.Ignore,');
        this.emitLine('DateParseHandling = DateParseHandling.None,');
        this.emitLine('Converters =');
        this.emitLine('{');
        this.indent(() => {
          for (const [e, t] of this.typesWithNamedTransformations) {
            if (w((0, c.defined)((0, f.transformationForType)(e)))) {
              this.emitLine(this.converterObject(t), ',');
            }
          }
          this.emitLine(
            'new IsoDateTimeConverter { DateTimeStyles = DateTimeStyles.AssumeUniversal }'
          );
        });
        this.emitLine('},');
      }, true);
    });
  }
  emitDecoderTransformerCase(e, t, n, i, r) {
    if (n !== undefined) {
      for (const t of e) {
        this.emitTokenCase(t);
      }
      this.indent(() => {
        if (!this.emitDecodeTransformer(n, i, r, t)) {
          this.emitLine('break;');
        }
      });
    }
  }
  emitConsume(e, t, n, i) {
    if (t === undefined) {
      i(e);
      return true;
    } else {
      return this.emitTransformer(e, t, n, i);
    }
  }
  emitDecodeTransformer(e, t, n, i = 'value') {
    if (e instanceof f.DecodingTransformer) {
      const r = e.sourceType;
      const a = this.converterForType(t);
      if (a !== undefined) {
        const e = this.csType(t);
        this.emitLine('var converter = ', this.converterObject(a), ';');
        this.emitLine(
          'var ',
          i,
          ' = (',
          e,
          ')converter.ReadJson(reader, typeof(',
          e,
          '), null, serializer);'
        );
      } else if (r.kind !== 'null') {
        let e = t.kind === 'double' ? t : r;
        this.emitLine('var ', i, ' = ', this.deserializeTypeCode(this.csType(e)), ';');
      }
      return this.emitConsume(i, e.consumer, t, n);
    }
    if (e instanceof f.ArrayDecodingTransformer) {
      if (!(t instanceof r.ArrayType)) {
        return (0, c.panic)('Array decoding must produce an array type');
      }
      this.emitLine('reader.Read();');
      this.emitLine('var ', i, ' = new List<', this.csType(t.items), '>();');
      this.emitLine('while (reader.TokenType != JsonToken.EndArray)');
      this.emitBlock(() => {
        this.emitDecodeTransformer(
          e.itemTransformer,
          e.itemTargetType,
          (e) => this.emitLine(i, '.Add(', e, ');'),
          'arrayItem'
        );
        this.emitLine('reader.Read();');
      });
      let a = i;
      if (!this._options.useList) {
        a = [a, '.ToArray()'];
      }
      n(a);
      return true;
    }
    if (e instanceof f.DecodingChoiceTransformer) {
      this.emitDecoderSwitch(() => {
        const i = e.nullTransformer;
        if (i !== undefined) {
          this.emitTokenCase('Null');
          this.indent(() => {
            if (!this.emitDecodeTransformer(i, t, n, 'null')) {
              this.emitLine('break');
            }
          });
        }
        this.emitDecoderTransformerCase(['Integer'], 'integerValue', e.integerTransformer, t, n);
        this.emitDecoderTransformerCase(
          e.integerTransformer === undefined ? ['Integer', 'Float'] : ['Float'],
          'doubleValue',
          e.doubleTransformer,
          t,
          n
        );
        this.emitDecoderTransformerCase(['Boolean'], 'boolValue', e.boolTransformer, t, n);
        this.emitDecoderTransformerCase(
          ['String', 'Date'],
          'stringValue',
          e.stringTransformer,
          t,
          n
        );
        this.emitDecoderTransformerCase(['StartObject'], 'objectValue', e.objectTransformer, t, n);
        this.emitDecoderTransformerCase(['StartArray'], 'arrayValue', e.arrayTransformer, t, n);
      });
      return false;
    } else {
      return (0, c.panic)('Unknown transformer');
    }
  }
  stringCaseValue(e, t) {
    if (e.kind === 'string') {
      return ['"', (0, o.utf16StringEscape)(t), '"'];
    } else if (e instanceof r.EnumType) {
      return [this.nameForNamedType(e), '.', this.nameForEnumCase(e, t)];
    } else {
      return (0, c.panic)(`Type ${e.kind} does not have string cases`);
    }
  }
  emitTransformer(e, t, n, s) {
    if (t instanceof f.ChoiceTransformer) {
      const i = t.transformers;
      if (i.length > 1 && i.every((e) => e instanceof f.StringMatchTransformer)) {
        this.emitLine('switch (', e, ')');
        this.emitBlock(() => {
          for (const t of i) {
            const i = t;
            const r = this.stringCaseValue((0, f.followTargetType)(i.sourceType), i.stringCase);
            this.emitLine('case ', r, ':');
            this.indent(() => {
              if (!this.emitTransformer(e, i.transformer, n, s)) {
                this.emitLine('break;');
              }
            });
          }
        });
        return false;
      }
      for (const t of i) {
        this.emitTransformer(e, t, n, s);
      }
    } else if (t instanceof f.UnionMemberMatchTransformer) {
      const i = t.memberType;
      let r;
      let o;
      if ((0, a.nullableFromUnion)(t.sourceType) !== null) {
        if (i.kind === 'null') {
          r = [e, ' == null'];
          o = 'null';
        } else {
          r = [e, ' != null'];
          o = e;
        }
      } else if (i.kind === 'null') {
        r = [e, '.IsNull'];
        o = 'null';
      } else {
        const n = this.nameForUnionMember(t.sourceType, i);
        o = [e, '.', n];
        r = [o, ' != null'];
      }
      if (i.kind !== 'null' && S(i)) {
        o = [o, '.Value'];
      }
      this.emitLine('if (', r, ')');
      this.emitBlock(() => this.emitTransformer(o, t.transformer, n, s));
    } else if (t instanceof f.StringMatchTransformer) {
      const i = this.stringCaseValue((0, f.followTargetType)(t.sourceType), t.stringCase);
      this.emitLine('if (', e, ' == ', i, ')');
      this.emitBlock(() => this.emitTransformer(e, t.transformer, n, s));
    } else {
      if (t instanceof f.EncodingTransformer) {
        const n = this.converterForType(t.sourceType);
        if (n !== undefined) {
          this.emitLine('var converter = ', this.converterObject(n), ';');
          this.emitLine('converter.WriteJson(writer, ', e, ', serializer);');
        } else {
          this.emitLine(this.serializeValueCode(e), ';');
        }
        s([]);
        return true;
      }
      if (t instanceof f.ArrayEncodingTransformer) {
        this.emitLine('writer.WriteStartArray();');
        const n = 'arrayItem';
        this.emitLine('foreach (var ', n, ' in ', e, ')');
        this.emitBlock(() => {
          this.emitTransformer(n, t.itemTransformer, t.itemTargetType, () => {});
        });
        this.emitLine('writer.WriteEndArray();');
        s([]);
        return true;
      }
      if (t instanceof f.ParseStringTransformer) {
        const i = t.consumer === undefined ? n : t.consumer.sourceType;
        switch (i.kind) {
          case 'date-time':
            this.emitLine('DateTimeOffset dt;');
            this.emitLine('if (DateTimeOffset.TryParse(', e, ', out dt))');
            this.emitBlock(() => this.emitConsume('dt', t.consumer, n, s));
            break;
          case 'uuid':
            this.emitLine('Guid guid;');
            this.emitLine('if (Guid.TryParse(', e, ', out guid))');
            this.emitBlock(() => this.emitConsume('guid', t.consumer, n, s));
            break;
          case 'uri':
            this.emitLine('try');
            this.emitBlock(() => {
              this.emitLine('var uri = new Uri(', e, ');');
              this.emitConsume('uri', t.consumer, n, s);
            });
            this.emitLine('catch (UriFormatException) {}');
            break;
          case 'integer':
            this.emitLine('long l;');
            this.emitLine('if (Int64.TryParse(', e, ', out l))');
            this.emitBlock(() => this.emitConsume('l', t.consumer, n, s));
            break;
          case 'bool':
            this.emitLine('bool b;');
            this.emitLine('if (Boolean.TryParse(', e, ', out b))');
            this.emitBlock(() => this.emitConsume('b', t.consumer, n, s));
            break;
          default:
            return (0, c.panic)(`Parsing string to ${i.kind} not supported`);
        }
      } else {
        if (!(t instanceof f.StringifyTransformer)) {
          if (t instanceof f.StringProducerTransformer) {
            const e = this.stringCaseValue(
              (o = t.consumer) === undefined ? n : (0, f.followTargetType)(o.sourceType),
              t.result
            );
            return this.emitConsume(e, t.consumer, n, s);
          }
          if (t instanceof f.MinMaxLengthCheckTransformer) {
            const r = t.minLength;
            const a = t.maxLength;
            const o = [];
            if (r !== undefined) {
              o.push([e, '.Length >= ', r.toString()]);
            }
            if (a !== undefined) {
              o.push([e, '.Length <= ', a.toString()]);
            }
            this.emitLine('if (', (0, i.arrayIntercalate)([' && '], o), ')');
            this.emitBlock(() => this.emitConsume(e, t.consumer, n, s));
            return false;
          }
          if (t instanceof f.MinMaxValueTransformer) {
            const r = t.minimum;
            const a = t.maximum;
            const o = [];
            if (r !== undefined) {
              o.push([e, ' >= ', r.toString()]);
            }
            if (a !== undefined) {
              o.push([e, ' <= ', a.toString()]);
            }
            this.emitLine('if (', (0, i.arrayIntercalate)([' && '], o), ')');
            this.emitBlock(() => this.emitConsume(e, t.consumer, n, s));
            return false;
          }
          if (t instanceof f.UnionInstantiationTransformer) {
            if (!(n instanceof r.UnionType)) {
              return (0, c.panic)('Union instantiation transformer must produce a union type');
            }
            if ((0, a.nullableFromUnion)(n) !== null) {
              s(e);
            } else {
              const i = this.nameForNamedType(n);
              let r;
              if (t.sourceType.kind === 'null') {
                r = ' ';
              } else {
                r = [' ', this.nameForUnionMember(n, t.sourceType), ' = ', e, ' '];
              }
              s(['new ', i, ' {', r, '}']);
            }
            return true;
          }
          return (0, c.panic)('Unknown transformer');
        }
        switch (t.sourceType.kind) {
          case 'date-time':
            return this.emitConsume(
              [e, '.ToString("o", System.Globalization.CultureInfo.InvariantCulture)'],
              t.consumer,
              n,
              s
            );
          case 'uuid':
            return this.emitConsume(
              [e, '.ToString("D", System.Globalization.CultureInfo.InvariantCulture)'],
              t.consumer,
              n,
              s
            );
          case 'integer':
          case 'uri':
            return this.emitConsume([e, '.ToString()'], t.consumer, n, s);
          case 'bool':
            this.emitLine('var boolString = ', e, ' ? "true" : "false";');
            return this.emitConsume('boolString', t.consumer, n, s);
          default:
            return (0, c.panic)(`Stringifying ${t.sourceType.kind} not supported`);
        }
      }
    }
    var o;
    return false;
  }
  emitTransformation(e, t) {
    const n = (0, c.defined)((0, f.transformationForType)(t));
    const i = n.reverse;
    const a = n.targetType;
    const s = n.transformer;
    this.emitType(undefined, b.Internal, 'class', e, 'JsonConverter', () => {
      const t = this.csType(a);
      let n = ['t == typeof(', t, ')'];
      const o = S(a);
      if (o) {
        n = [n, ' || t == typeof(', t, '?)'];
      }
      this.emitCanConvert(n);
      this.ensureBlankLine();
      this.emitReadJson(() => {
        if (!!o && !(a instanceof r.UnionType)) {
          this.emitLine('if (reader.TokenType == JsonToken.Null) return null;');
        }
        if (!this.emitDecodeTransformer(s, a, (e) => this.emitLine('return ', e, ';'))) {
          this.emitThrow(['"Cannot unmarshal type ', t, '"']);
        }
      });
      this.ensureBlankLine();
      this.emitWriteJson('untypedValue', () => {
        if (!!o && !(a instanceof r.UnionType)) {
          this.emitLine('if (untypedValue == null)');
          this.emitBlock(() => {
            this.emitLine('serializer.Serialize(writer, null);');
            this.emitLine('return;');
          });
        }
        this.emitLine('var value = (', t, ')untypedValue;');
        if (
          !this.emitTransformer('value', i.transformer, i.targetType, () =>
            this.emitLine('return;')
          )
        ) {
          this.emitThrow(['"Cannot marshal type ', t, '"']);
        }
      });
      this.ensureBlankLine();
      this.emitLine('public static readonly ', e, ' Singleton = new ', e, '();');
    });
  }
  emitRequiredHelpers() {
    if (this._needHelpers) {
      this.forEachTopLevel('leading-and-interposing', (e, t) => this.emitFromJsonForTopLevel(e, t));
      this.ensureBlankLine();
      this.emitSerializeClass();
    }
    if (this._needHelpers || (this._needAttributes && (this.haveNamedUnions || this.haveEnums))) {
      this.ensureBlankLine();
      this.emitConverterClass();
      this.forEachTransformation('leading-and-interposing', (e, t) =>
        this.emitTransformation(e, t)
      );
    }
  }
  needNamespace() {
    return this._needNamespaces;
  }
}
exports.NewtonsoftCSharpRenderer = O;
