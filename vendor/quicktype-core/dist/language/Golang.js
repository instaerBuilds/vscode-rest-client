Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.GoRenderer = exports.GoTargetLanguage = exports.goOptions = undefined;
const i = require('../Type.js');
const r = require('../TypeUtils.js');
const a = require('../Naming.js');
const s = require('../support/Strings.js');
const o = require('../support/Support.js');
const c = require('../RendererOptions.js');
const u = require('../Source.js');
const l = require('../Annotation.js');
const p = require('../TargetLanguage.js');
const d = require('../ConvenienceRenderer.js');
exports.goOptions = {
  justTypes: new c.BooleanOption('just-types', 'Plain types only', false),
  justTypesAndPackage: new c.BooleanOption(
    'just-types-and-package',
    'Plain types with package only',
    false
  ),
  packageName: new c.StringOption('package', 'Generated package name', 'NAME', 'main'),
  multiFileOutput: new c.BooleanOption(
    'multi-file-output',
    'Renders each top-level object in its own Go file',
    false
  )
};
class h extends p.TargetLanguage {
  constructor() {
    super('Go', ['go', 'golang'], 'go');
  }
  getOptions() {
    return [
      exports.goOptions.justTypes,
      exports.goOptions.packageName,
      exports.goOptions.multiFileOutput,
      exports.goOptions.justTypesAndPackage
    ];
  }
  get supportsUnionsWithBothNumberTypes() {
    return true;
  }
  get supportsOptionalClassProperties() {
    return true;
  }
  makeRenderer(e, n) {
    return new y(this, e, (0, c.getOptionValues)(exports.goOptions, n));
  }
  get defaultIndentation() {
    return '\t';
  }
}
exports.GoTargetLanguage = h;
const f = (0, a.funPrefixNamer)('namer', function (e) {
  const t = (0, s.splitIntoWords)(e);
  return (0, s.combineWords)(
    t,
    m,
    s.firstUpperWordStyle,
    s.firstUpperWordStyle,
    s.allUpperWordStyle,
    s.allUpperWordStyle,
    '',
    s.isLetterOrUnderscore
  );
});
const m = (0, s.legalizeCharacters)(s.isLetterOrUnderscoreOrDigit);
const v = ['integer', 'double', 'bool', 'string'];
const b = ['array', 'class', 'map', 'enum'];
class y extends d.ConvenienceRenderer {
  constructor(e, t, n) {
    super(e, t);
    this._options = n;
    this._topLevelUnmarshalNames = new Map();
  }
  makeNamedTypeNamer() {
    return f;
  }
  namerForObjectProperty() {
    return f;
  }
  makeUnionMemberNamer() {
    return f;
  }
  makeEnumCaseNamer() {
    return f;
  }
  get enumCasesInGlobalNamespace() {
    return true;
  }
  makeTopLevelDependencyNames(e, t) {
    const n = new a.DependencyName(f, t.order, (e) => `unmarshal_${e(t)}`);
    this._topLevelUnmarshalNames.set(t, n);
    return [n];
  }
  startFile(e) {
    if (this._options.multiFileOutput !== false) {
      (0, o.assert)(
        this._currentFilename === undefined,
        "Previous file wasn't finished: " + this._currentFilename
      );
      this._currentFilename = `${this.sourcelikeToString(e)}.go`.toLowerCase();
      this.initializeEmitContextForFilename(this._currentFilename);
    }
  }
  endFile() {
    if (this._options.multiFileOutput !== false) {
      this.finishFile((0, o.defined)(this._currentFilename));
      this._currentFilename = undefined;
    }
  }
  emitBlock(e, t) {
    this.emitLine(e, ' {');
    this.indent(t);
    this.emitLine('}');
  }
  emitFunc(e, t) {
    this.emitBlock(['func ', e], t);
  }
  emitStruct(e, t) {
    this.emitBlock(['type ', e, ' struct'], () => this.emitTable(t));
  }
  nullableGoType(e, t) {
    const n = this.goType(e, t);
    if (
      (function (e) {
        const t = e.kind;
        return v.indexOf(t) >= 0 || t === 'class' || t === 'enum';
      })(e)
    ) {
      return ['*', n];
    } else {
      return n;
    }
  }
  propertyGoType(e) {
    const t = e.type;
    if (t instanceof i.UnionType && (0, r.nullableFromUnion)(t) === null) {
      return ['*', this.goType(t, true)];
    } else if (e.isOptional) {
      return this.nullableGoType(t, true);
    } else {
      return this.goType(t, true);
    }
  }
  goType(e, t = false) {
    return (0, r.matchType)(
      e,
      (e) => (0, u.maybeAnnotated)(t, l.anyTypeIssueAnnotation, 'interface{}'),
      (e) => (0, u.maybeAnnotated)(t, l.nullTypeIssueAnnotation, 'interface{}'),
      (e) => 'bool',
      (e) => 'int64',
      (e) => 'float64',
      (e) => 'string',
      (e) => ['[]', this.goType(e.items, t)],
      (e) => this.nameForNamedType(e),
      (e) => {
        let n;
        const a = e.values;
        n =
          a instanceof i.UnionType && (0, r.nullableFromUnion)(a) === null
            ? ['*', this.nameForNamedType(a)]
            : this.goType(a, t);
        return ['map[string]', n];
      },
      (e) => this.nameForNamedType(e),
      (e) => {
        const n = (0, r.nullableFromUnion)(e);
        if (n !== null) {
          return this.nullableGoType(n, t);
        } else {
          return this.nameForNamedType(e);
        }
      }
    );
  }
  emitTopLevel(e, t) {
    this.startFile(t);
    if (
      this._options.multiFileOutput &&
      this._options.justTypes === false &&
      this._options.justTypesAndPackage === false &&
      this.leadingComments === undefined
    ) {
      this.emitLineOnce(
        '// This file was generated from JSON Schema using quicktype, do not modify it directly.'
      );
      this.emitLineOnce(
        '// To parse and unparse this JSON data, add this code to your project and do:'
      );
      this.emitLineOnce('//');
      const e = (0, u.modifySource)(s.camelCase, t);
      this.emitLineOnce(
        '//    ',
        e,
        ', err := ',
        (0, o.defined)(this._topLevelUnmarshalNames.get(t)),
        '(bytes)'
      );
      this.emitLineOnce('//    bytes, err = ', e, '.Marshal()');
    }
    this.emitPackageDefinitons(true);
    const n = (0, o.defined)(this._topLevelUnmarshalNames.get(t));
    if (this.namedTypeToNameForTopLevel(e) === undefined) {
      this.emitLine('type ', t, ' ', this.goType(e));
    }
    if (!this._options.justTypes && !this._options.justTypesAndPackage) {
      this.ensureBlankLine();
      this.emitFunc([n, '(data []byte) (', t, ', error)'], () => {
        this.emitLine('var r ', t);
        this.emitLine('err := json.Unmarshal(data, &r)');
        this.emitLine('return r, err');
      });
      this.ensureBlankLine();
      this.emitFunc(['(r *', t, ') Marshal() ([]byte, error)'], () => {
        this.emitLine('return json.Marshal(r)');
      });
      this.endFile();
    }
  }
  emitClass(e, t) {
    this.startFile(t);
    this.emitPackageDefinitons(false);
    let n = [];
    this.forEachClassProperty(e, 'none', (t, i, r) => {
      const a = this.descriptionForClassProperty(e, i);
      const o = a !== undefined && a.length > 0 ? a.map((e) => '// ' + e) : [];
      const c = this.propertyGoType(r);
      const u = (function (e) {
        if (!e.isOptional) {
          return false;
        }
        const t = e.type;
        return ['union', 'null', 'any'].indexOf(t.kind) < 0;
      })(r)
        ? ',omitempty'
        : [];
      o.forEach((e) => n.push([e]));
      n.push([
        [t, ' '],
        [c, ' '],
        ['`json:"', (0, s.stringEscape)(i), u, '"`']
      ]);
    });
    this.emitDescription(this.descriptionForType(e));
    this.emitStruct(t, n);
    this.endFile();
  }
  emitEnum(e, t) {
    this.startFile(t);
    this.emitPackageDefinitons(false);
    this.emitDescription(this.descriptionForType(e));
    this.emitLine('type ', t, ' string');
    this.emitLine('const (');
    this.indent(() =>
      this.forEachEnumCase(e, 'none', (e, n) => {
        this.emitLine(e, ' ', t, ' = "', (0, s.stringEscape)(n), '"');
      })
    );
    this.emitLine(')');
    this.endFile();
  }
  emitUnion(e, t) {
    this.startFile(t);
    this.emitPackageDefinitons(false);
    const [n, i] = (0, r.removeNullFromUnion)(e);
    const a = n !== null ? 'true' : 'false';
    const s = (t, n, i) => {
      const r = e.findMember(t);
      if (r === undefined) {
        return n;
      } else {
        return i(r, this.nameForUnionMember(e, r), this.goType(r));
      }
    };
    const o = (e) => {
      s(e, undefined, (e, t, n) => {
        this.emitLine('x.', t, ' = nil');
      });
    };
    const c = (e, t) => {
      const n = [];
      for (const t of v) {
        n.push(
          s(t, 'nil', (t, n, i) => e(n)),
          ', '
        );
      }
      for (const e of b) {
        n.push(
          s(e, 'false, nil', (e, n, i) => t(e.kind === 'class', n)),
          ', '
        );
      }
      n.push(a);
      return n;
    };
    let u = [];
    this.forEachUnionMember(e, i, 'none', null, (e, t) => {
      const n = this.nullableGoType(t, true);
      u.push([[e, ' '], n]);
    });
    this.emitDescription(this.descriptionForType(e));
    this.emitStruct(t, u);
    if (!this._options.justTypes && !this._options.justTypesAndPackage) {
      this.ensureBlankLine();
      this.emitFunc(['(x *', t, ') UnmarshalJSON(data []byte) error'], () => {
        for (const e of b) {
          o(e);
        }
        s('class', undefined, (e, t, n) => {
          this.emitLine('var c ', n);
        });
        const e = c(
          (e) => ['&x.', e],
          (e, t) => (e ? 'true, &c' : ['true, &x.', t])
        );
        this.emitLine('object, err := unmarshalUnion(data, ', e, ')');
        this.emitBlock('if err != nil', () => {
          this.emitLine('return err');
        });
        this.emitBlock('if object', () => {
          s('class', undefined, (e, t, n) => {
            this.emitLine('x.', t, ' = &c');
          });
        });
        this.emitLine('return nil');
      });
      this.ensureBlankLine();
      this.emitFunc(['(x *', t, ') MarshalJSON() ([]byte, error)'], () => {
        const e = c(
          (e) => ['x.', e],
          (e, t) => ['x.', t, ' != nil, x.', t]
        );
        this.emitLine('return marshalUnion(', e, ')');
      });
      this.endFile();
    }
  }
  emitSingleFileHeaderComments() {
    this.emitLineOnce(
      '// This file was generated from JSON Schema using quicktype, do not modify it directly.'
    );
    this.emitLineOnce(
      '// To parse and unparse this JSON data, add this code to your project and do:'
    );
    this.forEachTopLevel('none', (e, t) => {
      this.emitLine('//');
      const n = (0, u.modifySource)(s.camelCase, t);
      this.emitLine(
        '//    ',
        n,
        ', err := ',
        (0, o.defined)(this._topLevelUnmarshalNames.get(t)),
        '(bytes)'
      );
      this.emitLine('//    bytes, err = ', n, '.Marshal()');
    });
  }
  emitPackageDefinitons(e) {
    if (!this._options.justTypes || this._options.justTypesAndPackage) {
      this.ensureBlankLine();
      const e = 'package ' + this._options.packageName;
      this.emitLineOnce(e);
      this.ensureBlankLine();
    }
    if (!this._options.justTypes && !this._options.justTypesAndPackage) {
      this.ensureBlankLine();
      if (this.haveNamedUnions && this._options.multiFileOutput === false) {
        this.emitLineOnce('import "bytes"');
        this.emitLineOnce('import "errors"');
      }
      if (e) {
        this.emitLineOnce('import "encoding/json"');
      }
      this.ensureBlankLine();
    }
  }
  emitHelperFunctions() {
    if (this.haveNamedUnions) {
      this.startFile('JSONSchemaSupport');
      this.emitPackageDefinitons(true);
      if (this._options.multiFileOutput) {
        this.emitLineOnce('import "bytes"');
        this.emitLineOnce('import "errors"');
      }
      this.ensureBlankLine();
      this.emitMultiline(
        'func unmarshalUnion(data []byte, pi **int64, pf **float64, pb **bool, ps **string, haveArray bool, pa interface{}, haveObject bool, pc interface{}, haveMap bool, pm interface{}, haveEnum bool, pe interface{}, nullable bool) (bool, error) {\n    if pi != nil {\n        *pi = nil\n    }\n    if pf != nil {\n        *pf = nil\n    }\n    if pb != nil {\n        *pb = nil\n    }\n    if ps != nil {\n        *ps = nil\n    }\n\n    dec := json.NewDecoder(bytes.NewReader(data))\n    dec.UseNumber()\n    tok, err := dec.Token()\n    if err != nil {\n        return false, err\n    }\n\n    switch v := tok.(type) {\n    case json.Number:\n        if pi != nil {\n            i, err := v.Int64()\n            if err == nil {\n                *pi = &i\n                return false, nil\n            }\n        }\n        if pf != nil {\n            f, err := v.Float64()\n            if err == nil {\n                *pf = &f\n                return false, nil\n            }\n            return false, errors.New("Unparsable number")\n        }\n        return false, errors.New("Union does not contain number")\n    case float64:\n        return false, errors.New("Decoder should not return float64")\n    case bool:\n        if pb != nil {\n            *pb = &v\n            return false, nil\n        }\n        return false, errors.New("Union does not contain bool")\n    case string:\n        if haveEnum {\n            return false, json.Unmarshal(data, pe)\n        }\n        if ps != nil {\n            *ps = &v\n            return false, nil\n        }\n        return false, errors.New("Union does not contain string")\n    case nil:\n        if nullable {\n            return false, nil\n        }\n        return false, errors.New("Union does not contain null")\n    case json.Delim:\n        if v == \'{\' {\n            if haveObject {\n                return true, json.Unmarshal(data, pc)\n            }\n            if haveMap {\n                return false, json.Unmarshal(data, pm)\n            }\n            return false, errors.New("Union does not contain object")\n        }\n        if v == \'[\' {\n            if haveArray {\n                return false, json.Unmarshal(data, pa)\n            }\n            return false, errors.New("Union does not contain array")\n        }\n        return false, errors.New("Cannot handle delimiter")\n    }\n    return false, errors.New("Cannot unmarshal union")\n\n}\n\nfunc marshalUnion(pi *int64, pf *float64, pb *bool, ps *string, haveArray bool, pa interface{}, haveObject bool, pc interface{}, haveMap bool, pm interface{}, haveEnum bool, pe interface{}, nullable bool) ([]byte, error) {\n    if pi != nil {\n        return json.Marshal(*pi)\n    }\n    if pf != nil {\n        return json.Marshal(*pf)\n    }\n    if pb != nil {\n        return json.Marshal(*pb)\n    }\n    if ps != nil {\n        return json.Marshal(*ps)\n    }\n    if haveArray {\n        return json.Marshal(pa)\n    }\n    if haveObject {\n        return json.Marshal(pc)\n    }\n    if haveMap {\n        return json.Marshal(pm)\n    }\n    if haveEnum {\n        return json.Marshal(pe)\n    }\n    if nullable {\n        return json.Marshal(nil)\n    }\n    return nil, errors.New("Union must not be null")\n}'
      );
      this.endFile();
    }
  }
  emitSourceStructure() {
    if (
      this._options.multiFileOutput === false &&
      this._options.justTypes === false &&
      this._options.justTypesAndPackage === false &&
      this.leadingComments === undefined
    ) {
      this.emitSingleFileHeaderComments();
    }
    this.forEachTopLevel(
      'leading-and-interposing',
      (e, t) => this.emitTopLevel(e, t),
      (e) =>
        (!this._options.justTypes && !this._options.justTypesAndPackage) ||
        this.namedTypeToNameForTopLevel(e) === undefined
    );
    this.forEachObject('leading-and-interposing', (e, t) => this.emitClass(e, t));
    this.forEachEnum('leading-and-interposing', (e, t) => this.emitEnum(e, t));
    this.forEachUnion('leading-and-interposing', (e, t) => this.emitUnion(e, t));
    if (!this._options.justTypes && !this._options.justTypesAndPackage) {
      this.emitHelperFunctions();
    }
  }
}
exports.GoRenderer = y;
