Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.JSONPythonRenderer =
  exports.PythonRenderer =
  exports.PythonTargetLanguage =
  exports.pythonOptions =
    undefined;
const i = require('../TargetLanguage.js');
const r = require('../Type.js');
const a = require('../RendererOptions.js');
const s = require('../ConvenienceRenderer.js');
const o = require('../Naming.js');
const c = require('../support/Strings.js');
const u = require('../support/Support.js');
const l = require('../Source.js');
const p = require('../TypeUtils.js');
const d = require('../Transformers.js');
const h = require('collection-utils');
const f = require('unicode-properties');
const m = [
  'Any',
  'True',
  'False',
  'None',
  'Enum',
  'List',
  'Dict',
  'Optional',
  'Union',
  'Iterable',
  'Type',
  'TypeVar',
  'T',
  'EnumT'
];
const v = [
  'and',
  'as',
  'assert',
  'async',
  'await',
  'bool',
  'break',
  'class',
  'continue',
  'datetime',
  'def',
  'del',
  'dict',
  'elif',
  'else',
  'except',
  'finally',
  'float',
  'for',
  'from',
  'global',
  'if',
  'import',
  'in',
  'int',
  'is',
  'lambda',
  'nonlocal',
  'not',
  'or',
  'pass',
  'print',
  'raise',
  'return',
  'self',
  'str',
  'try',
  'while',
  'with',
  'yield'
];
exports.pythonOptions = {
  features: new a.EnumOption(
    'python-version',
    'Python version',
    [
      [
        '2.7',
        {
          version: 2,
          typeHints: false,
          dataClasses: false
        }
      ],
      [
        '3.5',
        {
          version: 3,
          typeHints: false,
          dataClasses: false
        }
      ],
      [
        '3.6',
        {
          version: 3,
          typeHints: true,
          dataClasses: false
        }
      ],
      [
        '3.7',
        {
          version: 3,
          typeHints: true,
          dataClasses: true
        }
      ]
    ],
    '3.6'
  ),
  justTypes: new a.BooleanOption('just-types', 'Classes only', false),
  nicePropertyNames: new a.BooleanOption(
    'nice-property-names',
    'Transform property names to be Pythonic',
    true
  )
};
class b extends i.TargetLanguage {
  getOptions() {
    return [
      exports.pythonOptions.features,
      exports.pythonOptions.justTypes,
      exports.pythonOptions.nicePropertyNames
    ];
  }
  get stringTypeMapping() {
    const e = new Map();
    const t = 'date-time';
    e.set('date', t);
    e.set('time', t);
    e.set('date-time', t);
    e.set('uuid', 'uuid');
    e.set('integer-string', 'integer-string');
    e.set('bool-string', 'bool-string');
    return e;
  }
  get supportsUnionsWithBothNumberTypes() {
    return true;
  }
  get supportsOptionalClassProperties() {
    return false;
  }
  needsTransformerForType(e) {
    if (e instanceof r.UnionType) {
      return (0, h.iterableSome)(e.members, (e) => this.needsTransformerForType(e));
    } else {
      return e.kind === 'integer-string' || e.kind === 'bool-string';
    }
  }
  makeRenderer(e, n) {
    const i = (0, a.getOptionValues)(exports.pythonOptions, n);
    if (i.justTypes) {
      return new S(this, e, i);
    } else {
      return new C(this, e, i);
    }
  }
}
function y(e) {
  return (0, c.isAscii)(e) && (0, c.isLetter)(e);
}
function g(e) {
  const t = f.getCategory(e);
  return ['Lu', 'Ll', 'Lt', 'Lm', 'Lo', 'Nl'].indexOf(t) >= 0;
}
function w(e) {
  if (g(e)) {
    return true;
  }
  const t = f.getCategory(e);
  return ['Mn', 'Mc', 'Nd', 'Pc'].indexOf(t) >= 0;
}
function k(e) {
  const t = String.fromCharCode(e).normalize('NFKC');
  const n = t.length;
  if (n === 0 || !g(t.charCodeAt(0))) {
    return false;
  }
  for (let e = 1; e < n; e++) {
    if (!w(t.charCodeAt(e))) {
      return false;
    }
  }
  return true;
}
exports.PythonTargetLanguage = b;
const j = (0, c.utf16LegalizeCharacters)(function (e) {
  return (0, c.isAscii)(e) && (0, c.isLetterOrUnderscoreOrDigit)(e);
});
const x = (0, c.utf16LegalizeCharacters)(function (e) {
  const t = String.fromCharCode(e).normalize('NFKC');
  const n = t.length;
  for (let e = 0; e < n; e++) {
    if (!w(t.charCodeAt(e))) {
      return false;
    }
  }
  return true;
});
function E(e, t, n, i) {
  const r = (function (e, t) {
    if (t) {
      if (e) {
        return c.allUpperWordStyle;
      } else {
        return c.allLowerWordStyle;
      }
    } else {
      return c.originalWord;
    }
  })(n, i);
  const a = i ? '_' : '';
  const s = (0, c.splitIntoWords)(t);
  return (0, c.combineWords)(s, e === 2 ? j : x, r, r, r, r, a, k);
}
class S extends s.ConvenienceRenderer {
  constructor(e, t, n) {
    super(e, t);
    this.pyOptions = n;
    this.imports = new Map();
    this.declaredTypes = new Set();
  }
  forbiddenNamesForGlobalNamespace() {
    return m;
  }
  forbiddenForObjectProperties(e, t) {
    return {
      names: v,
      includeGlobalForbidden: false
    };
  }
  makeNamedTypeNamer() {
    return (0, o.funPrefixNamer)('type', (e) =>
      (function (e, t) {
        const n = (0, c.splitIntoWords)(t);
        return (0, c.combineWords)(
          n,
          e === 2 ? j : x,
          c.firstUpperWordStyle,
          c.firstUpperWordStyle,
          c.allUpperWordStyle,
          c.allUpperWordStyle,
          '',
          e === 2 ? y : k
        );
      })(this.pyOptions.features.version, e)
    );
  }
  namerForObjectProperty() {
    return (0, o.funPrefixNamer)('property', (e) =>
      E(this.pyOptions.features.version, e, false, this.pyOptions.nicePropertyNames)
    );
  }
  makeUnionMemberNamer() {
    return null;
  }
  makeEnumCaseNamer() {
    return (0, o.funPrefixNamer)('enum-case', (e) =>
      E(this.pyOptions.features.version, e, true, this.pyOptions.nicePropertyNames)
    );
  }
  get commentLineStart() {
    return '# ';
  }
  emitDescriptionBlock(e) {
    if (e.length === 1) {
      this.emitLine('"""', e[0], '"""');
    } else {
      this.emitCommentLines(e, '', undefined, '"""', '"""');
    }
  }
  get needsTypeDeclarationBeforeUse() {
    return true;
  }
  canBeForwardDeclared(e) {
    const t = e.kind;
    return t === 'class' || t === 'enum';
  }
  emitBlock(e, t) {
    this.emitLine(e);
    this.indent(t);
  }
  string(e) {
    return [this.pyOptions.features.version === 2 ? 'u"' : '"', (0, c.stringEscape)(e), '"'];
  }
  withImport(e, t) {
    if (this.pyOptions.features.typeHints || e !== 'typing') {
      (0, h.mapUpdateInto)(this.imports, e, (e) =>
        e ? (0, h.setUnionInto)(e, [t]) : new Set([t])
      );
    }
    return t;
  }
  withTyping(e) {
    return this.withImport('typing', e);
  }
  namedType(e) {
    const t = this.nameForNamedType(e);
    if (this.declaredTypes.has(e)) {
      return t;
    } else {
      return ["'", t, "'"];
    }
  }
  pythonType(e) {
    const t = (0, d.followTargetType)(e);
    return (0, p.matchType)(
      t,
      (e) => this.withTyping('Any'),
      (e) => 'None',
      (e) => 'bool',
      (e) => 'int',
      (e) => 'float',
      (e) => 'str',
      (e) => [this.withTyping('List'), '[', this.pythonType(e.items), ']'],
      (e) => this.namedType(e),
      (e) => [this.withTyping('Dict'), '[str, ', this.pythonType(e.values), ']'],
      (e) => this.namedType(e),
      (e) => {
        const t = (0, p.nullableFromUnion)(e);
        if (t !== null) {
          let e = [];
          if (!this.getAlphabetizeProperties() && this.pyOptions.features.dataClasses) {
            e.push(' = None');
          }
          return [this.withTyping('Optional'), '[', this.pythonType(t), ']', ...e];
        }
        const n = Array.from(e.sortedMembers).map((e) => this.pythonType(e));
        return [this.withTyping('Union'), '[', (0, h.arrayIntercalate)(', ', n), ']'];
      },
      (e) =>
        e.kind === 'date-time'
          ? this.withImport('datetime', 'datetime')
          : e.kind === 'uuid'
            ? this.withImport('uuid', 'UUID')
            : (0, u.panic)(`Transformed type ${e.kind} not supported`)
    );
  }
  declarationLine(e) {
    if (e instanceof r.ClassType) {
      return ['class ', this.nameForNamedType(e), ':'];
    } else if (e instanceof r.EnumType) {
      return ['class ', this.nameForNamedType(e), '(', this.withImport('enum', 'Enum'), '):'];
    } else {
      return (0, u.panic)(`Can't declare type ${e.kind}`);
    }
  }
  declareType(e, t) {
    this.emitBlock(this.declarationLine(e), () => {
      this.emitDescription(this.descriptionForType(e));
      t();
    });
    this.declaredTypes.add(e);
  }
  emitClassMembers(e) {
    if (this.pyOptions.features.dataClasses) {
      return;
    }
    const t = [];
    this.forEachClassProperty(e, 'none', (e, n, i) => {
      t.push([e, this.typeHint(': ', this.pythonType(i.type))]);
    });
    this.emitBlock(
      [
        'def __init__(self, ',
        (0, h.arrayIntercalate)(', ', t),
        ')',
        this.typeHint(' -> None'),
        ':'
      ],
      () => {
        if (t.length === 0) {
          this.emitLine('pass');
        } else {
          this.forEachClassProperty(e, 'none', (e) => {
            this.emitLine('self.', e, ' = ', e);
          });
        }
      }
    );
  }
  typeHint(...e) {
    if (this.pyOptions.features.typeHints) {
      return e;
    } else {
      return [];
    }
  }
  typingDecl(e, t) {
    return [e, this.typeHint(': ', this.withTyping(t))];
  }
  typingReturn(e) {
    return this.typeHint(' -> ', this.withTyping(e));
  }
  sortClassProperties(e, t) {
    if (this.pyOptions.features.dataClasses) {
      return (0, h.mapSortBy)(e, (e) =>
        e.type instanceof r.UnionType && (0, p.nullableFromUnion)(e.type) != null ? 1 : 0
      );
    } else {
      return super.sortClassProperties(e, t);
    }
  }
  emitClass(e) {
    if (this.pyOptions.features.dataClasses) {
      this.emitLine('@', this.withImport('dataclasses', 'dataclass'));
    }
    this.declareType(e, () => {
      if (this.pyOptions.features.typeHints) {
        if (e.getProperties().size === 0) {
          this.emitLine('pass');
        } else {
          this.forEachClassProperty(e, 'none', (t, n, i) => {
            this.emitDescription(this.descriptionForClassProperty(e, n));
            this.emitLine(t, this.typeHint(': ', this.pythonType(i.type)));
          });
        }
        this.ensureBlankLine();
      }
      this.emitClassMembers(e);
    });
  }
  emitEnum(e) {
    this.declareType(e, () => {
      this.forEachEnumCase(e, 'none', (e, t) => {
        this.emitLine([e, ' = ', this.string(t)]);
      });
    });
  }
  emitImports() {
    this.imports.forEach((e, t) => {
      this.emitLine('from ', t, ' import ', Array.from(e).join(', '));
    });
  }
  emitDefaultLeadingComments() {
    if (this.pyOptions.features.version === 2) {
      this.emitCommentLines(['coding: utf-8']);
      this.ensureBlankLine();
      if (this.haveEnums) {
        this.emitCommentLines([
          '',
          "To use this code in Python 2.7 you'll have to",
          '',
          '    pip install enum34'
        ]);
      }
    }
  }
  emitSupportCode() {}
  emitClosingCode() {}
  emitSourceStructure(e) {
    const t = this.gatherSource(() => {
      this.forEachNamedType(
        ['interposing', 2],
        (e) => this.emitClass(e),
        (e) => this.emitEnum(e),
        (e) => {}
      );
    });
    const n = this.gatherSource(() => this.emitClosingCode());
    const i = this.gatherSource(() => this.emitSupportCode());
    if (this.leadingComments !== undefined) {
      this.emitCommentLines(this.leadingComments);
    } else {
      this.emitDefaultLeadingComments();
    }
    this.ensureBlankLine();
    this.emitImports();
    this.ensureBlankLine(2);
    this.emitGatheredSource(i);
    this.ensureBlankLine(2);
    this.emitGatheredSource(t);
    this.ensureBlankLine(2);
    this.emitGatheredSource(n);
  }
}
function T(e, t) {
  if (typeof t == 'function') {
    if (e.value !== undefined) {
      return {
        value: t(D(e))
      };
    } else if (e.lambda !== undefined) {
      return {
        lambda: (0, l.multiWord)(' ', 'lambda x:', t([(0, l.parenIfNeeded)(e.lambda), '(x)'])),
        value: undefined
      };
    } else {
      return {
        lambda: (0, l.multiWord)(' ', 'lambda x:', t('x')),
        value: undefined
      };
    }
  } else if (t.value !== undefined) {
    return (0, u.panic)('Cannot compose into a value');
  } else if (t.lambda === undefined) {
    return e;
  } else if (e.value === undefined) {
    if (e.lambda === undefined) {
      return t;
    } else {
      return {
        lambda: (0, l.multiWord)(
          '',
          'lambda x: ',
          (0, l.parenIfNeeded)(t.lambda),
          '(',
          (0, l.parenIfNeeded)(e.lambda),
          '(x))'
        ),
        value: undefined
      };
    }
  } else {
    return {
      lambda: t.lambda,
      value: D(e)
    };
  }
}
exports.PythonRenderer = S;
const O = {
  value: undefined
};
function _(e) {
  if (e.lambda !== undefined) {
    if (e.value === undefined) {
      return e.lambda;
    } else {
      return (0, l.multiWord)('', 'lambda x: ', (0, l.parenIfNeeded)(e.lambda), '(', e.value, ')');
    }
  } else if (e.value !== undefined) {
    return (0, l.multiWord)(' ', 'lambda x:', e.value);
  } else {
    return (0, l.multiWord)(' ', 'lambda x:', 'x');
  }
}
function D(e) {
  if (e.value === undefined) {
    return (0, u.panic)('Cannot make value from lambda without value');
  } else if (e.lambda !== undefined) {
    return [(0, l.parenIfNeeded)(e.lambda), '(', e.value, ')'];
  } else {
    return e.value;
  }
}
class C extends S {
  constructor() {
    super(...arguments);
    this._deserializerFunctions = new Set();
    this._converterNamer = (0, o.funPrefixNamer)('converter', (e) =>
      E(this.pyOptions.features.version, e, false, this.pyOptions.nicePropertyNames)
    );
    this._topLevelConverterNames = new Map();
    this._haveTypeVar = false;
    this._haveEnumTypeVar = false;
    this._haveDateutil = false;
  }
  emitTypeVar(e, t) {
    if (this.pyOptions.features.typeHints) {
      this.emitLine(e, ' = ', this.withTyping('TypeVar'), '(', this.string(e), t, ')');
    }
  }
  typeVar() {
    this._haveTypeVar = true;
    this.withTyping('TypeVar');
    return 'T';
  }
  enumTypeVar() {
    this._haveEnumTypeVar = true;
    this.withTyping('TypeVar');
    this.withImport('enum', 'Enum');
    return 'EnumT';
  }
  cast(e, t) {
    if (this.pyOptions.features.typeHints) {
      return [this.withTyping('cast'), '(', e, ', ', t, ')'];
    } else {
      return t;
    }
  }
  emitNoneConverter() {
    this.emitBlock(
      [
        'def from_none(',
        this.typingDecl('x', 'Any'),
        ')',
        this.typeHint(' -> ', this.withTyping('Any')),
        ':'
      ],
      () => {
        this.emitLine('assert x is None');
        this.emitLine('return x');
      }
    );
  }
  emitBoolConverter() {
    this.emitBlock(
      ['def from_bool(', this.typingDecl('x', 'Any'), ')', this.typeHint(' -> bool'), ':'],
      () => {
        this.emitLine('assert isinstance(x, bool)');
        this.emitLine('return x');
      }
    );
  }
  emitIntConverter() {
    this.emitBlock(
      ['def from_int(', this.typingDecl('x', 'Any'), ')', this.typeHint(' -> int'), ':'],
      () => {
        this.emitLine('assert isinstance(x, int) and not isinstance(x, bool)');
        this.emitLine('return x');
      }
    );
  }
  emitFromFloatConverter() {
    this.emitBlock(
      ['def from_float(', this.typingDecl('x', 'Any'), ')', this.typeHint(' -> float'), ':'],
      () => {
        this.emitLine('assert isinstance(x, (float, int)) and not isinstance(x, bool)');
        this.emitLine('return float(x)');
      }
    );
  }
  emitToFloatConverter() {
    this.emitBlock(
      ['def to_float(', this.typingDecl('x', 'Any'), ')', this.typeHint(' -> float'), ':'],
      () => {
        this.emitLine('assert isinstance(x, float)');
        this.emitLine('return x');
      }
    );
  }
  emitStrConverter() {
    this.emitBlock(
      ['def from_str(', this.typingDecl('x', 'Any'), ')', this.typeHint(' -> str'), ':'],
      () => {
        const e = this.pyOptions.features.version === 2 ? '(str, unicode)' : 'str';
        this.emitLine('assert isinstance(x, ', e, ')');
        this.emitLine('return x');
      }
    );
  }
  emitToEnumConverter() {
    const e = this.enumTypeVar();
    this.emitBlock(
      [
        'def to_enum(c',
        this.typeHint(': ', this.withTyping('Type'), '[', e, ']'),
        ', ',
        this.typingDecl('x', 'Any'),
        ')',
        this.typeHint(' -> ', e),
        ':'
      ],
      () => {
        this.emitLine('assert isinstance(x, c)');
        this.emitLine('return x.value');
      }
    );
  }
  emitListConverter() {
    const e = this.typeVar();
    this.emitBlock(
      [
        'def from_list(f',
        this.typeHint(
          ': ',
          this.withTyping('Callable'),
          '[[',
          this.withTyping('Any'),
          '], ',
          e,
          ']'
        ),
        ', ',
        this.typingDecl('x', 'Any'),
        ')',
        this.typeHint(' -> ', this.withTyping('List'), '[', e, ']'),
        ':'
      ],
      () => {
        this.emitLine('assert isinstance(x, list)');
        this.emitLine('return [f(y) for y in x]');
      }
    );
  }
  emitToClassConverter() {
    const e = this.typeVar();
    this.emitBlock(
      [
        'def to_class(c',
        this.typeHint(': ', this.withTyping('Type'), '[', e, ']'),
        ', ',
        this.typingDecl('x', 'Any'),
        ')',
        this.typeHint(' -> dict'),
        ':'
      ],
      () => {
        this.emitLine('assert isinstance(x, c)');
        this.emitLine('return ', this.cast(this.withTyping('Any'), 'x'), '.to_dict()');
      }
    );
  }
  emitDictConverter() {
    const e = this.typeVar();
    this.emitBlock(
      [
        'def from_dict(f',
        this.typeHint(
          ': ',
          this.withTyping('Callable'),
          '[[',
          this.withTyping('Any'),
          '], ',
          e,
          ']'
        ),
        ', ',
        this.typingDecl('x', 'Any'),
        ')',
        this.typeHint(' -> ', this.withTyping('Dict'), '[str, ', e, ']'),
        ':'
      ],
      () => {
        this.emitLine('assert isinstance(x, dict)');
        this.emitLine('return { k: f(v) for (k, v) in x.items() }');
      }
    );
  }
  emitUnionConverter() {
    this.emitMultiline(
      'def from_union(fs, x):\n    for f in fs:\n        try:\n            return f(x)\n        except:\n            pass\n    assert False'
    );
  }
  emitFromDatetimeConverter() {
    this.emitBlock(
      [
        'def from_datetime(',
        this.typingDecl('x', 'Any'),
        ')',
        this.typeHint(' -> ', this.withImport('datetime', 'datetime')),
        ':'
      ],
      () => {
        this._haveDateutil = true;
        this.emitLine('return dateutil.parser.parse(x)');
      }
    );
  }
  emitFromStringifiedBoolConverter() {
    this.emitBlock(
      ['def from_stringified_bool(x', this.typeHint(': str'), ')', this.typeHint(' -> bool'), ':'],
      () => {
        this.emitBlock('if x == "true":', () => this.emitLine('return True'));
        this.emitBlock('if x == "false":', () => this.emitLine('return False'));
        this.emitLine('assert False');
      }
    );
  }
  emitIsTypeConverter() {
    const e = this.typeVar();
    this.emitBlock(
      [
        'def is_type(t',
        this.typeHint(': ', this.withTyping('Type'), '[', e, ']'),
        ', ',
        this.typingDecl('x', 'Any'),
        ')',
        this.typeHint(' -> ', e),
        ':'
      ],
      () => {
        this.emitLine('assert isinstance(x, t)');
        this.emitLine('return x');
      }
    );
  }
  emitConverter(e) {
    switch (e) {
      case 'none':
        return this.emitNoneConverter();
      case 'bool':
        return this.emitBoolConverter();
      case 'int':
        return this.emitIntConverter();
      case 'from-float':
        return this.emitFromFloatConverter();
      case 'to-float':
        return this.emitToFloatConverter();
      case 'str':
        return this.emitStrConverter();
      case 'to-enum':
        return this.emitToEnumConverter();
      case 'list':
        return this.emitListConverter();
      case 'to-class':
        return this.emitToClassConverter();
      case 'dict':
        return this.emitDictConverter();
      case 'union':
        return this.emitUnionConverter();
      case 'from-datetime':
        return this.emitFromDatetimeConverter();
      case 'from-stringified-bool':
        return this.emitFromStringifiedBoolConverter();
      case 'is-type':
        return this.emitIsTypeConverter();
      default:
        return (0, u.assertNever)(e);
    }
  }
  conv(e) {
    this._deserializerFunctions.add(e);
    const t = e.replace(/-/g, '_');
    if (e.startsWith('from-') || e.startsWith('to-') || e.startsWith('is-')) {
      return t;
    } else {
      return ['from_', t];
    }
  }
  convFn(e, t) {
    return T(t, {
      lambda: (0, l.singleWord)(this.conv(e)),
      value: undefined
    });
  }
  typeObject(e) {
    const t = (0, p.matchType)(
      e,
      (e) => {},
      (e) => 'type(None)',
      (e) => 'bool',
      (e) => 'int',
      (e) => 'float',
      (e) => 'str',
      (e) => 'List',
      (e) => this.nameForNamedType(e),
      (e) => 'dict',
      (e) => this.nameForNamedType(e),
      (e) => {},
      (e) =>
        e.kind === 'date-time'
          ? this.withImport('datetime', 'datetime')
          : e.kind === 'uuid'
            ? this.withImport('uuid', 'UUID')
            : undefined
    );
    if (t === undefined) {
      return (0, u.panic)(`No type object for ${e.kind}`);
    } else {
      return t;
    }
  }
  transformer(e, t, n) {
    const i = (e, t) => (e === undefined ? t : this.transformer(t, e, n));
    const r = (e, t) => T(t, (t) => [this.conv('is-type'), '(', this.typeObject(e), ', ', t, ')']);
    if (t instanceof d.DecodingChoiceTransformer || t instanceof d.ChoiceTransformer) {
      const i = t.transformers.map((e) => _(this.transformer(O, e, n)).source);
      return T(e, (e) => [
        this.conv('union'),
        '([',
        (0, h.arrayIntercalate)(', ', i),
        '], ',
        e,
        ')'
      ]);
    }
    if (t instanceof d.DecodingTransformer) {
      return i(t.consumer, this.deserializer(e, t.sourceType));
    }
    if (t instanceof d.EncodingTransformer) {
      return this.serializer(e, t.sourceType);
    }
    if (t instanceof d.UnionInstantiationTransformer) {
      return e;
    }
    if (t instanceof d.UnionMemberMatchTransformer) {
      return i(t.transformer, r(t.memberType, e));
    }
    if (t instanceof d.ParseStringTransformer) {
      const r = t.consumer;
      const a = r === undefined ? n : r.sourceType;
      let s;
      switch (a.kind) {
        case 'integer':
          s = T(e, (e) => ['int(', e, ')']);
          break;
        case 'bool':
          s = this.convFn('from-stringified-bool', e);
          break;
        case 'enum':
          s = this.deserializer(e, a);
          break;
        case 'date-time':
          s = this.convFn('from-datetime', e);
          break;
        case 'uuid':
          s = T(e, (e) => [this.withImport('uuid', 'UUID'), '(', e, ')']);
          break;
        default:
          return (0, u.panic)(`Parsing of ${a.kind} in a transformer is not supported`);
      }
      return i(r, s);
    }
    if (t instanceof d.StringifyTransformer) {
      const n = t.consumer;
      let r;
      switch (t.sourceType.kind) {
        case 'integer':
        case 'uuid':
          r = T(e, (e) => ['str(', e, ')']);
          break;
        case 'bool':
          r = T(e, (e) => ['str(', e, ').lower()']);
          break;
        case 'enum':
          r = this.serializer(e, t.sourceType);
          break;
        case 'date-time':
          r = T(e, (e) => [e, '.isoformat()']);
          break;
        default:
          return (0, u.panic)(`Parsing of ${t.sourceType.kind} in a transformer is not supported`);
      }
      return i(n, r);
    }
    return (0, u.panic)(`Transformer ${t.kind} is not supported`);
  }
  deserializer(e, t) {
    const n = (0, d.transformationForType)(t);
    if (n !== undefined) {
      return this.transformer(e, n.transformer, n.targetType);
    } else {
      return (0, p.matchType)(
        t,
        (t) => e,
        (t) => this.convFn('none', e),
        (t) => this.convFn('bool', e),
        (t) => this.convFn('int', e),
        (t) => this.convFn('from-float', e),
        (t) => this.convFn('str', e),
        (t) =>
          T(e, (e) => [
            this.conv('list'),
            '(',
            _(this.deserializer(O, t.items)).source,
            ', ',
            e,
            ')'
          ]),
        (t) =>
          T(e, {
            lambda: (0, l.singleWord)(this.nameForNamedType(t), '.from_dict'),
            value: undefined
          }),
        (t) =>
          T(e, (e) => [
            this.conv('dict'),
            '(',
            _(this.deserializer(O, t.values)).source,
            ', ',
            e,
            ')'
          ]),
        (t) =>
          T(e, {
            lambda: (0, l.singleWord)(this.nameForNamedType(t)),
            value: undefined
          }),
        (t) => {
          const n = Array.from(t.members).map((e) => _(this.deserializer(O, e)).source);
          return T(e, (e) => [
            this.conv('union'),
            '([',
            (0, h.arrayIntercalate)(', ', n),
            '], ',
            e,
            ')'
          ]);
        },
        (t) =>
          t.kind === 'date-time'
            ? this.convFn('from-datetime', e)
            : t.kind === 'uuid'
              ? T(e, (e) => [this.withImport('uuid', 'UUID'), '(', e, ')'])
              : (0, u.panic)(`Transformed type ${t.kind} not supported`)
      );
    }
  }
  serializer(e, t) {
    const n = (0, d.transformationForType)(t);
    if (n !== undefined) {
      const t = n.reverse;
      return this.transformer(e, t.transformer, t.targetType);
    }
    return (0, p.matchType)(
      t,
      (t) => e,
      (t) => this.convFn('none', e),
      (t) => this.convFn('bool', e),
      (t) => this.convFn('int', e),
      (t) => this.convFn('to-float', e),
      (t) => this.convFn('str', e),
      (t) =>
        T(e, (e) => [this.conv('list'), '(', _(this.serializer(O, t.items)).source, ', ', e, ')']),
      (t) => T(e, (e) => [this.conv('to-class'), '(', this.nameForNamedType(t), ', ', e, ')']),
      (t) =>
        T(e, (e) => [this.conv('dict'), '(', _(this.serializer(O, t.values)).source, ', ', e, ')']),
      (t) => T(e, (e) => [this.conv('to-enum'), '(', this.nameForNamedType(t), ', ', e, ')']),
      (t) => {
        const n = Array.from(t.members).map((e) => _(this.serializer(O, e)).source);
        return T(e, (e) => [
          this.conv('union'),
          '([',
          (0, h.arrayIntercalate)(', ', n),
          '], ',
          e,
          ')'
        ]);
      },
      (t) =>
        t.kind === 'date-time'
          ? T(e, (e) => [e, '.isoformat()'])
          : t.kind === 'uuid'
            ? T(e, (e) => ['str(', e, ')'])
            : (0, u.panic)(`Transformed type ${t.kind} not supported`)
    );
  }
  emitClassMembers(e) {
    super.emitClassMembers(e);
    this.ensureBlankLine();
    const t = this.nameForNamedType(e);
    this.emitLine('@staticmethod');
    this.emitBlock(
      [
        'def from_dict(',
        this.typingDecl('obj', 'Any'),
        ')',
        this.typeHint(' -> ', this.namedType(e)),
        ':'
      ],
      () => {
        const n = [];
        this.emitLine('assert isinstance(obj, dict)');
        this.forEachClassProperty(e, 'none', (e, t, i) => {
          const r = {
            value: ['obj.get(', this.string(t), ')']
          };
          this.emitLine(e, ' = ', D(this.deserializer(r, i.type)));
          n.push(e);
        });
        this.emitLine('return ', t, '(', (0, h.arrayIntercalate)(', ', n), ')');
      }
    );
    this.ensureBlankLine();
    this.emitBlock(['def to_dict(self)', this.typeHint(' -> dict'), ':'], () => {
      this.emitLine('result', this.typeHint(': dict'), ' = {}');
      this.forEachClassProperty(e, 'none', (e, t, n) => {
        const i = {
          value: ['self.', e]
        };
        this.emitLine('result[', this.string(t), '] = ', D(this.serializer(i, n.type)));
      });
      this.emitLine('return result');
    });
  }
  emitImports() {
    super.emitImports();
    if (this._haveDateutil) {
      this.emitLine('import dateutil.parser');
    }
    if (this._haveTypeVar || this._haveEnumTypeVar) {
      this.ensureBlankLine(2);
      if (this._haveTypeVar) {
        this.emitTypeVar(this.typeVar(), []);
      }
      if (this._haveEnumTypeVar) {
        this.emitTypeVar(this.enumTypeVar(), [', bound=', this.withImport('enum', 'Enum')]);
      }
    }
  }
  emitSupportCode() {
    const e = Array.from(this._deserializerFunctions).map((e) => [e, e]);
    this.forEachWithBlankLines(e, ['interposing', 2], (e) => {
      this.emitConverter(e);
    });
  }
  makeTopLevelDependencyNames(e, t) {
    const n = new o.DependencyName(
      this._converterNamer,
      s.topLevelNameOrder,
      (e) => `${e(t)}_from_dict`
    );
    const i = new o.DependencyName(
      this._converterNamer,
      s.topLevelNameOrder,
      (e) => `${e(t)}_to_dict`
    );
    this._topLevelConverterNames.set(t, {
      fromDict: n,
      toDict: i
    });
    return [n, i];
  }
  emitDefaultLeadingComments() {
    super.emitDefaultLeadingComments();
    this.ensureBlankLine();
    if (this._haveDateutil) {
      this.emitCommentLines([
        'This code parses date/times, so please',
        '',
        '    pip install python-dateutil',
        ''
      ]);
    }
    this.emitCommentLines([
      'To use this code, make sure you',
      '',
      '    import json',
      '',
      'and then, to convert JSON from a string, do',
      ''
    ]);
    this.forEachTopLevel('none', (e, t) => {
      const { fromDict: n } = (0, u.defined)(this._topLevelConverterNames.get(t));
      this.emitLine(this.commentLineStart, '    result = ', n, '(json.loads(json_string))');
    });
  }
  emitClosingCode() {
    this.forEachTopLevel(['interposing', 2], (e, t) => {
      const { fromDict: n, toDict: i } = (0, u.defined)(this._topLevelConverterNames.get(t));
      const r = this.pythonType(e);
      this.emitBlock(
        ['def ', n, '(', this.typingDecl('s', 'Any'), ')', this.typeHint(' -> ', r), ':'],
        () => {
          this.emitLine(
            'return ',
            D(
              this.deserializer(
                {
                  value: 's'
                },
                e
              )
            )
          );
        }
      );
      this.ensureBlankLine(2);
      this.emitBlock(
        ['def ', i, '(x', this.typeHint(': ', r), ')', this.typingReturn('Any'), ':'],
        () => {
          this.emitLine(
            'return ',
            D(
              this.serializer(
                {
                  value: 'x'
                },
                e
              )
            )
          );
        }
      );
    });
  }
}
exports.JSONPythonRenderer = C;
