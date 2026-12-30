Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.SwiftRenderer = exports.SwiftTargetLanguage = exports.swiftOptions = undefined;
const i = require('collection-utils');
const r = require('../support/Support.js');
const a = require('../TargetLanguage.js');
const s = require('../Type.js');
const o = require('../TypeUtils.js');
const c = require('../Naming.js');
const u = require('../RendererOptions.js');
const l = require('../Source.js');
const p = require('../Annotation.js');
const d = require('../ConvenienceRenderer.js');
const h = require('../support/Strings.js');
const f = require('../support/Support.js');
const m = require('../DateTime.js');
const v = require('../support/Acronyms.js');
exports.swiftOptions = {
  justTypes: new u.BooleanOption('just-types', 'Plain types only', false),
  convenienceInitializers: new u.BooleanOption(
    'initializers',
    'Generate initializers and mutators',
    true
  ),
  explicitCodingKeys: new u.BooleanOption(
    'coding-keys',
    'Explicit CodingKey values in Codable types',
    true
  ),
  urlSession: new u.BooleanOption('url-session', 'URLSession task extensions', false),
  alamofire: new u.BooleanOption('alamofire', 'Alamofire extensions', false),
  namedTypePrefix: new u.StringOption(
    'type-prefix',
    'Prefix for type names',
    'PREFIX',
    '',
    'secondary'
  ),
  useClasses: new u.EnumOption('struct-or-class', 'Structs or classes', [
    ['struct', false],
    ['class', true]
  ]),
  mutableProperties: new u.BooleanOption(
    'mutable-properties',
    'Use var instead of let for object properties',
    false
  ),
  acronymStyle: (0, v.acronymOption)(v.AcronymStyleOptions.Pascal),
  dense: new u.EnumOption(
    'density',
    'Code density',
    [
      ['dense', true],
      ['normal', false]
    ],
    'dense',
    'secondary'
  ),
  linux: new u.BooleanOption('support-linux', 'Support Linux', false, 'secondary'),
  objcSupport: new u.BooleanOption(
    'objective-c-support',
    'Objects inherit from NSObject and @objcMembers is added to classes',
    false
  ),
  swift5Support: new u.BooleanOption(
    'swift-5-support',
    'Renders output in a Swift 5 compatible mode',
    false
  ),
  multiFileOutput: new u.BooleanOption(
    'multi-file-output',
    'Renders each top-level object in its own Swift file',
    false
  ),
  accessLevel: new u.EnumOption(
    'access-level',
    'Access level',
    [
      ['internal', 'internal'],
      ['public', 'public']
    ],
    'internal',
    'secondary'
  ),
  protocol: new u.EnumOption(
    'protocol',
    'Make types implement protocol',
    [
      [
        'none',
        {
          equatable: false,
          hashable: false
        }
      ],
      [
        'equatable',
        {
          equatable: true,
          hashable: false
        }
      ],
      [
        'hashable',
        {
          equatable: false,
          hashable: true
        }
      ]
    ],
    'none',
    'secondary'
  )
};
const b = /^\d+-\d+-\d+T\d+:\d+:\d+([zZ]|[+-]\d+(:\d+)?)$/;
class y extends m.DefaultDateTimeRecognizer {
  isDateTime(e) {
    return e.match(b) !== null;
  }
}
class g extends a.TargetLanguage {
  constructor() {
    super('Swift', ['swift', 'swift4'], 'swift');
  }
  getOptions() {
    return [
      exports.swiftOptions.justTypes,
      exports.swiftOptions.useClasses,
      exports.swiftOptions.dense,
      exports.swiftOptions.convenienceInitializers,
      exports.swiftOptions.explicitCodingKeys,
      exports.swiftOptions.accessLevel,
      exports.swiftOptions.urlSession,
      exports.swiftOptions.alamofire,
      exports.swiftOptions.linux,
      exports.swiftOptions.namedTypePrefix,
      exports.swiftOptions.protocol,
      exports.swiftOptions.acronymStyle,
      exports.swiftOptions.objcSupport,
      exports.swiftOptions.swift5Support,
      exports.swiftOptions.multiFileOutput,
      exports.swiftOptions.mutableProperties
    ];
  }
  get stringTypeMapping() {
    const e = new Map();
    e.set('date-time', 'date-time');
    return e;
  }
  get supportsOptionalClassProperties() {
    return true;
  }
  get supportsUnionsWithBothNumberTypes() {
    return true;
  }
  makeRenderer(e, n) {
    return new T(this, e, (0, u.getOptionValues)(exports.swiftOptions, n));
  }
  get dateTimeRecognizer() {
    return new y();
  }
}
exports.SwiftTargetLanguage = g;
const w = [
  'associatedtype',
  'class',
  'deinit',
  'enum',
  'extension',
  'fileprivate',
  'func',
  'import',
  'init',
  'inout',
  'internal',
  'let',
  'open',
  'operator',
  'private',
  'protocol',
  'public',
  'static',
  'struct',
  'subscript',
  'typealias',
  'var',
  'break',
  'case',
  'continue',
  'default',
  'defer',
  'description',
  'do',
  'else',
  'fallthrough',
  'for',
  'guard',
  'if',
  'in',
  'repeat',
  'return',
  'switch',
  'where',
  'while',
  'as',
  'Any',
  'catch',
  'false',
  'is',
  'nil',
  'rethrows',
  'super',
  'self',
  'Self',
  'throw',
  'throws',
  'true',
  'try',
  '_',
  'associativity',
  'convenience',
  'dynamic',
  'didSet',
  'final',
  'get',
  'infix',
  'indirect',
  'lazy',
  'left',
  'mutating',
  'nonmutating',
  'optional',
  'override',
  'postfix',
  'precedence',
  'prefix',
  'Protocol',
  'required',
  'right',
  'set',
  'Type',
  'unowned',
  'weak',
  'willSet',
  'String',
  'Int',
  'Double',
  'Bool',
  'Data',
  'Date',
  'URL',
  'CommandLine',
  'FileHandle',
  'JSONSerialization',
  'checkNull',
  'removeNSNull',
  'nilToNSNull',
  'convertArray',
  'convertOptional',
  'convertDict',
  'convertDouble',
  'jsonString',
  'jsonData'
];
function k(e) {
  return (0, h.isLetterOrUnderscore)(e) || (0, h.isNumeric)(e);
}
function j(e) {
  return k(e) && !(0, h.isDigit)(e);
}
const x = (0, h.legalizeCharacters)(k);
function E(e, t, n, i = h.allUpperWordStyle) {
  const r = (0, h.splitIntoWords)(n);
  const a = (0, h.combineWords)(
    r,
    x,
    t ? h.firstUpperWordStyle : h.allLowerWordStyle,
    h.firstUpperWordStyle,
    t ? h.allUpperWordStyle : h.allLowerWordStyle,
    i,
    '',
    j
  );
  return (0, h.addPrefixIfNecessary)(e, a);
}
const S = (0, h.utf32ConcatMap)(
  (0, h.escapeNonPrintableMapper)(h.isPrintable, function (e) {
    return '\\u{' + (0, h.intToHex)(e, 0) + '}';
  })
);
class T extends d.ConvenienceRenderer {
  constructor(e, t, n) {
    super(e, t);
    this._options = n;
    this._needAny = false;
    this._needNull = false;
    this.emitSupportFunctions4 = () => {
      this.startFile('JSONSchemaSupport');
      this.emitLineOnce('import Foundation');
      this.forEachTopLevel(
        'leading',
        (e, t) => this.renderTopLevelAlias(e, t),
        (e) => this.namedTypeToNameForTopLevel(e) === undefined
      );
      if (this._options.convenienceInitializers) {
        this.ensureBlankLine();
        this.forEachTopLevel('leading-and-interposing', (e, t) =>
          this.emitTopLevelMapAndArrayConvenienceInitializerExtensions(e, t)
        );
      }
      if (
        (!this._options.justTypes && this._options.convenienceInitializers) ||
        this._options.urlSession ||
        this._options.alamofire
      ) {
        this.ensureBlankLine();
        this.emitMark('Helper functions for creating encoders and decoders', true);
        this.ensureBlankLine();
        this.emitNewEncoderDecoder();
      }
      if (this._options.urlSession) {
        this.ensureBlankLine();
        this.emitMark('URLSession response handlers', true);
        this.ensureBlankLine();
        this.emitURLSessionExtension();
      }
      if (this._options.alamofire) {
        this.ensureBlankLine();
        this.emitMark('Alamofire response handlers', true);
        this.ensureBlankLine();
        this.emitAlamofireExtension();
      }
      if (this._needAny || this._needNull) {
        this.ensureBlankLine();
        this.emitMark('Encode/decode helpers', true);
        this.ensureBlankLine();
        if (this._options.objcSupport) {
          this.emitLine(
            this.objcMembersDeclaration,
            this.accessLevel,
            'class JSONNull: NSObject, Codable {'
          );
        } else {
          this.emitLine(this.accessLevel, 'class JSONNull: Codable, Hashable {');
        }
        this.ensureBlankLine();
        this.emitMultiline(
          '    public static func == (lhs: JSONNull, rhs: JSONNull) -> Bool {\n        return true\n    }'
        );
        if (this._options.objcSupport === false) {
          this.ensureBlankLine();
          this.emitMultiline('    public var hashValue: Int {\n        return 0\n    }');
          if (this._options.swift5Support) {
            this.ensureBlankLine();
            this.emitMultiline(
              '    public func hash(into hasher: inout Hasher) {\n        // No-op\n    }'
            );
          }
        }
        this.ensureBlankLine();
        if (this._options.objcSupport) {
          this.emitItem('    override ');
        } else {
          this.emitItem('    ');
        }
        this.emitMultiline(
          'public init() {}\n    \n    public required init(from decoder: Decoder) throws {\n        let container = try decoder.singleValueContainer()\n        if !container.decodeNil() {\n            throw DecodingError.typeMismatch(JSONNull.self, DecodingError.Context(codingPath: decoder.codingPath, debugDescription: "Wrong type for JSONNull"))\n        }\n    }\n    \n    public func encode(to encoder: Encoder) throws {\n        var container = encoder.singleValueContainer()\n        try container.encodeNil()\n    }\n}'
        );
      }
      if (this._needAny) {
        this.ensureBlankLine();
        this.emitMultiline(
          'class JSONCodingKey: CodingKey {\n    let key: String\n    \n    required init?(intValue: Int) {\n        return nil\n    }\n    \n    required init?(stringValue: String) {\n        key = stringValue\n    }\n    \n    var intValue: Int? {\n        return nil\n    }\n    \n    var stringValue: String {\n        return key\n    }\n}'
        );
        this.ensureBlankLine();
        if (this._options.objcSupport) {
          this.emitLine(
            this.objcMembersDeclaration,
            this.accessLevel,
            'class JSONAny: NSObject, Codable {'
          );
        } else {
          this.emitLine(this.accessLevel, 'class JSONAny: Codable {');
        }
        this.ensureBlankLine();
        this.emitMultiline(
          `    ${this.accessLevel}let value: Any\n    \n    static func decodingError(forCodingPath codingPath: [CodingKey]) -> DecodingError {\n        let context = DecodingError.Context(codingPath: codingPath, debugDescription: "Cannot decode JSONAny")\n        return DecodingError.typeMismatch(JSONAny.self, context)\n    }\n    \n    static func encodingError(forValue value: Any, codingPath: [CodingKey]) -> EncodingError {\n        let context = EncodingError.Context(codingPath: codingPath, debugDescription: "Cannot encode JSONAny")\n        return EncodingError.invalidValue(value, context)\n    }\n\n    static func decode(from container: SingleValueDecodingContainer) throws -> Any {\n        if let value = try? container.decode(Bool.self) {\n            return value\n        }\n        if let value = try? container.decode(Int64.self) {\n            return value\n        }\n        if let value = try? container.decode(Double.self) {\n            return value\n        }\n        if let value = try? container.decode(String.self) {\n            return value\n        }\n        if container.decodeNil() {\n            return JSONNull()\n        }\n        throw decodingError(forCodingPath: container.codingPath)\n    }\n    \n    static func decode(from container: inout UnkeyedDecodingContainer) throws -> Any {\n        if let value = try? container.decode(Bool.self) {\n            return value\n        }\n        if let value = try? container.decode(Int64.self) {\n            return value\n        }\n        if let value = try? container.decode(Double.self) {\n            return value\n        }\n        if let value = try? container.decode(String.self) {\n            return value\n        }\n        if let value = try? container.decodeNil() {\n            if value {\n                return JSONNull()\n            }\n        }\n        if var container = try? container.nestedUnkeyedContainer() {\n            return try decodeArray(from: &container)\n        }\n        if var container = try? container.nestedContainer(keyedBy: JSONCodingKey.self) {\n            return try decodeDictionary(from: &container)\n        }\n        throw decodingError(forCodingPath: container.codingPath)\n    }\n    \n    static func decode(from container: inout KeyedDecodingContainer<JSONCodingKey>, forKey key: JSONCodingKey) throws -> Any {\n        if let value = try? container.decode(Bool.self, forKey: key) {\n            return value\n        }\n        if let value = try? container.decode(Int64.self, forKey: key) {\n            return value\n        }\n        if let value = try? container.decode(Double.self, forKey: key) {\n            return value\n        }\n        if let value = try? container.decode(String.self, forKey: key) {\n            return value\n        }\n        if let value = try? container.decodeNil(forKey: key) {\n            if value {\n                return JSONNull()\n            }\n        }\n        if var container = try? container.nestedUnkeyedContainer(forKey: key) {\n            return try decodeArray(from: &container)\n        }\n        if var container = try? container.nestedContainer(keyedBy: JSONCodingKey.self, forKey: key) {\n            return try decodeDictionary(from: &container)\n        }\n        throw decodingError(forCodingPath: container.codingPath)\n    }\n    \n    static func decodeArray(from container: inout UnkeyedDecodingContainer) throws -> [Any] {\n        var arr: [Any] = []\n        while !container.isAtEnd {\n            let value = try decode(from: &container)\n            arr.append(value)\n        }\n        return arr\n    }\n\n    static func decodeDictionary(from container: inout KeyedDecodingContainer<JSONCodingKey>) throws -> [String: Any] {\n        var dict = [String: Any]()\n        for key in container.allKeys {\n            let value = try decode(from: &container, forKey: key)\n            dict[key.stringValue] = value\n        }\n        return dict\n    }\n    \n    static func encode(to container: inout UnkeyedEncodingContainer, array: [Any]) throws {\n        for value in array {\n            if let value = value as? Bool {\n                try container.encode(value)\n            } else if let value = value as? Int64 {\n                try container.encode(value)\n            } else if let value = value as? Double {\n                try container.encode(value)\n            } else if let value = value as? String {\n                try container.encode(value)\n            } else if value is JSONNull {\n                try container.encodeNil()\n            } else if let value = value as? [Any] {\n                var container = container.nestedUnkeyedContainer()\n                try encode(to: &container, array: value)\n            } else if let value = value as? [String: Any] {\n                var container = container.nestedContainer(keyedBy: JSONCodingKey.self)\n                try encode(to: &container, dictionary: value)\n            } else {\n                throw encodingError(forValue: value, codingPath: container.codingPath)\n            }\n        }\n    }\n    \n    static func encode(to container: inout KeyedEncodingContainer<JSONCodingKey>, dictionary: [String: Any]) throws {\n        for (key, value) in dictionary {\n            let key = JSONCodingKey(stringValue: key)!\n            if let value = value as? Bool {\n                try container.encode(value, forKey: key)\n            } else if let value = value as? Int64 {\n                try container.encode(value, forKey: key)\n            } else if let value = value as? Double {\n                try container.encode(value, forKey: key)\n            } else if let value = value as? String {\n                try container.encode(value, forKey: key)\n            } else if value is JSONNull {\n                try container.encodeNil(forKey: key)\n            } else if let value = value as? [Any] {\n                var container = container.nestedUnkeyedContainer(forKey: key)\n                try encode(to: &container, array: value)\n            } else if let value = value as? [String: Any] {\n                var container = container.nestedContainer(keyedBy: JSONCodingKey.self, forKey: key)\n                try encode(to: &container, dictionary: value)\n            } else {\n                throw encodingError(forValue: value, codingPath: container.codingPath)\n            }\n        }\n    }\n\n    static func encode(to container: inout SingleValueEncodingContainer, value: Any) throws {\n        if let value = value as? Bool {\n            try container.encode(value)\n        } else if let value = value as? Int64 {\n            try container.encode(value)\n        } else if let value = value as? Double {\n            try container.encode(value)\n        } else if let value = value as? String {\n            try container.encode(value)\n        } else if value is JSONNull {\n            try container.encodeNil()\n        } else {\n            throw encodingError(forValue: value, codingPath: container.codingPath)\n        }\n    }\n    \n    public required init(from decoder: Decoder) throws {\n        if var arrayContainer = try? decoder.unkeyedContainer() {\n            self.value = try JSONAny.decodeArray(from: &arrayContainer)\n        } else if var container = try? decoder.container(keyedBy: JSONCodingKey.self) {\n            self.value = try JSONAny.decodeDictionary(from: &container)\n        } else {\n            let container = try decoder.singleValueContainer()\n            self.value = try JSONAny.decode(from: container)\n        }\n    }\n    \n    public func encode(to encoder: Encoder) throws {\n        if let arr = self.value as? [Any] {\n            var container = encoder.unkeyedContainer()\n            try JSONAny.encode(to: &container, array: arr)\n        } else if let dict = self.value as? [String: Any] {\n            var container = encoder.container(keyedBy: JSONCodingKey.self)\n            try JSONAny.encode(to: &container, dictionary: dict)\n        } else {\n            var container = encoder.singleValueContainer()\n            try JSONAny.encode(to: &container, value: self.value)\n        }\n    }\n}`
        );
      }
      this.endFile();
    };
  }
  forbiddenNamesForGlobalNamespace() {
    if (this._options.alamofire) {
      return ['DataRequest', ...w];
    } else {
      return w;
    }
  }
  forbiddenForObjectProperties(e, t) {
    return {
      names: ['fromURL', 'json'],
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
      includeGlobalForbidden: true
    };
  }
  makeNamedTypeNamer() {
    return (0, c.funPrefixNamer)('upper', (e) =>
      E(this._options.namedTypePrefix, true, e, (0, v.acronymStyle)(this._options.acronymStyle))
    );
  }
  namerForObjectProperty() {
    return this.lowerNamingFunction;
  }
  makeUnionMemberNamer() {
    return this.lowerNamingFunction;
  }
  makeEnumCaseNamer() {
    return this.lowerNamingFunction;
  }
  isImplicitCycleBreaker(e) {
    const t = e.kind;
    return t === 'array' || t === 'map';
  }
  emitDescriptionBlock(e) {
    this.emitCommentLines(e, '/// ');
  }
  emitBlock(e, t) {
    this.emitLine(e, ' {');
    this.indent(t);
    this.emitLine('}');
  }
  emitBlockWithAccess(e, t) {
    this.emitBlock([this.accessLevel, e], t);
  }
  justTypesCase(e, t) {
    if (this._options.justTypes) {
      return e;
    } else {
      return t;
    }
  }
  get lowerNamingFunction() {
    return (0, c.funPrefixNamer)('lower', (e) =>
      E('', false, e, (0, v.acronymStyle)(this._options.acronymStyle))
    );
  }
  swiftPropertyType(e) {
    if (e.isOptional) {
      return [this.swiftType(e.type, true, true), '?'];
    } else {
      return this.swiftType(e.type, true);
    }
  }
  swiftType(e, t = false, n = false) {
    const i = n ? '' : '?';
    return (0, o.matchType)(
      e,
      (e) => {
        this._needAny = true;
        return (0, l.maybeAnnotated)(
          t,
          p.anyTypeIssueAnnotation,
          this.justTypesCase(['Any', i], 'JSONAny')
        );
      },
      (e) => {
        this._needNull = true;
        return (0, l.maybeAnnotated)(
          t,
          p.nullTypeIssueAnnotation,
          this.justTypesCase('NSNull', ['JSONNull', i])
        );
      },
      (e) => 'Bool',
      (e) => 'Int',
      (e) => 'Double',
      (e) => 'String',
      (e) => ['[', this.swiftType(e.items, t), ']'],
      (e) => this.nameForNamedType(e),
      (e) => ['[String: ', this.swiftType(e.values, t), ']'],
      (e) => this.nameForNamedType(e),
      (e) => {
        const n = (0, o.nullableFromUnion)(e);
        if (n !== null) {
          return [this.swiftType(n, t), i];
        } else {
          return this.nameForNamedType(e);
        }
      },
      (e) =>
        e.kind === 'date-time'
          ? 'Date'
          : (0, f.panic)(`Transformed string type ${e.kind} not supported`)
    );
  }
  proposedUnionMemberNameForTypeKind(e) {
    if (e === 'enum') {
      return 'enumeration';
    } else if (e === 'union') {
      return 'one_of';
    } else {
      return null;
    }
  }
  renderSingleFileHeaderComments() {
    this.forEachTopLevel('none', (e, t) => {
      if (!this._options.convenienceInitializers || e instanceof s.EnumType) {
        this.emitLineOnce(
          '//   let ',
          (0, l.modifySource)(h.camelCase, t),
          ' = ',
          'try? JSONDecoder().decode(',
          t,
          '.self, from: jsonData)'
        );
      } else {
        this.emitLineOnce('//   let ', (0, l.modifySource)(h.camelCase, t), ' = try ', t, '(json)');
      }
    });
  }
  renderHeader(e, t) {
    if (this.leadingComments !== undefined) {
      this.emitCommentLines(this.leadingComments);
    } else if (!this._options.justTypes) {
      if (this._options.multiFileOutput) {
        this.emitLineOnce('//');
        if (!this._options.convenienceInitializers || e instanceof s.EnumType) {
          this.emitLine(
            '//   let ',
            (0, l.modifySource)(h.camelCase, t),
            ' = ',
            'try? newJSONDecoder().decode(',
            t,
            '.self, from: jsonData)'
          );
        } else {
          this.emitLine('//   let ', (0, l.modifySource)(h.camelCase, t), ' = try ', t, '(json)');
        }
      }
      if (this._options.urlSession) {
        this.emitLine('//');
        this.emitLine('// To read values from URLs:');
        const e = (0, l.modifySource)(h.camelCase, t);
        this.emitLine('//');
        this.emitLine(
          '//   let task = URLSession.shared.',
          e,
          'Task(with: url) { ',
          e,
          ', response, error in'
        );
        this.emitLine('//     if let ', e, ' = ', e, ' {');
        this.emitLine('//       ...');
        this.emitLine('//     }');
        this.emitLine('//   }');
        this.emitLine('//   task.resume()');
      }
      if (this._options.alamofire) {
        this.emitLine('//');
        this.emitLine('// To parse values from Alamofire responses:');
        this.emitLine('//');
        this.emitLine('//   Alamofire.request(url).response', t, ' { response in');
        this.emitLine(
          '//     if let ',
          (0, l.modifySource)(h.camelCase, t),
          ' = response.result.value {'
        );
        this.emitLine('//       ...');
        this.emitLine('//     }');
        this.emitLine('//   }');
      }
      if (this._options.protocol.hashable || this._options.protocol.equatable) {
        this.emitLine('//');
        this.emitLine('// Hashable or Equatable:');
        this.emitLine(
          '// The compiler will not be able to synthesize the implementation of Hashable or Equatable'
        );
        this.emitLine(
          '// for types that require the use of JSONAny, nor will the implementation of Hashable be'
        );
        this.emitLine(
          '// synthesized for types that have collections (such as arrays or dictionaries).'
        );
      }
    }
    this.ensureBlankLine();
    this.emitLineOnce('import Foundation');
    if (!this._options.justTypes && this._options.alamofire) {
      this.emitLineOnce('import Alamofire');
    }
    this.ensureBlankLine();
  }
  renderTopLevelAlias(e, t) {
    this.emitLine(this.accessLevel, 'typealias ', t, ' = ', this.swiftType(e, true));
  }
  getProtocolsArray(e, t) {
    const n = [];
    if (t && this._options.objcSupport) {
      n.push('NSObject');
    }
    if (!this._options.justTypes) {
      n.push('Codable');
    }
    if (this._options.protocol.hashable) {
      n.push('Hashable');
    }
    if (this._options.protocol.equatable) {
      n.push('Equatable');
    }
    return n;
  }
  getProtocolString(e, t) {
    const n = this.getProtocolsArray(e, t);
    if (n.length > 0) {
      return ': ' + n.join(', ');
    } else {
      return '';
    }
  }
  getEnumPropertyGroups(e) {
    let t = [];
    let n = [];
    this.forEachClassProperty(e, 'none', (e, i) => {
      const r = S(i);
      const a = this.sourcelikeToString(e) === r;
      if (this._options.dense && a) {
        n.push({
          name: e
        });
      } else {
        if (n.length > 0) {
          t.push(n);
          n = [];
        }
        t.push([
          {
            name: e,
            label: r
          }
        ]);
      }
    });
    if (n.length > 0) {
      t.push(n);
    }
    return t;
  }
  get accessLevel() {
    if (this._options.accessLevel === 'internal') {
      return '';
    } else {
      return this._options.accessLevel + ' ';
    }
  }
  get objcMembersDeclaration() {
    if (this._options.objcSupport) {
      return '@objcMembers ';
    } else {
      return '';
    }
  }
  startFile(e) {
    if (this._options.multiFileOutput !== false) {
      (0, r.assert)(
        this._currentFilename === undefined,
        "Previous file wasn't finished: " + this._currentFilename
      );
      this._currentFilename = `${this.sourcelikeToString(e)}.swift`;
      this.initializeEmitContextForFilename(this._currentFilename);
    }
  }
  endFile() {
    if (this._options.multiFileOutput !== false) {
      this.finishFile((0, r.defined)(this._currentFilename));
      this._currentFilename = undefined;
    }
  }
  propertyLinesDefinition(e, t) {
    const n = this._options.mutableProperties;
    return [this.accessLevel, n ? 'var ' : 'let ', e, ': ', this.swiftPropertyType(t)];
  }
  renderClassDefinition(e, t) {
    this.startFile(t);
    this.renderHeader(e, t);
    this.emitDescription(this.descriptionForType(e));
    this.emitMark(this.sourcelikeToString(t), true);
    const n = this._options.useClasses || this.isCycleBreakerType(e);
    const r = n ? 'class' : 'struct';
    if (n && this._options.objcSupport) {
      this.emitItem(this.objcMembersDeclaration);
    }
    this.emitBlockWithAccess([r, ' ', t, this.getProtocolString(e, n)], () => {
      if (this._options.dense) {
        let t;
        let n = [];
        const i = () => {
          if (t === undefined) {
            return;
          }
          const e = this._options.mutableProperties;
          let i = [[this.accessLevel, e ? 'var ' : 'let ']];
          n.forEach((e, t) => {
            if (t > 0) {
              i.push(', ');
            }
            i.push(e);
          });
          i.push(': ');
          i.push(this.swiftPropertyType(t));
          this.emitLine(i);
          t = undefined;
          n = [];
        };
        this.forEachClassProperty(e, 'none', (r, a, s) => {
          const o = this.descriptionForClassProperty(e, a);
          if (!s.equals(t) || n.length >= 4 || o !== undefined) {
            i();
          }
          if (t === undefined) {
            t = s;
          }
          n.push(r);
          if (o !== undefined) {
            this.emitDescription(o);
            i();
          }
        });
        i();
      } else {
        this.forEachClassProperty(e, 'none', (t, n, i) => {
          const r = this.descriptionForClassProperty(e, n);
          const a = this.propertyLinesDefinition(t, i);
          this.emitDescription(r);
          this.emitLine(a);
        });
      }
      if (!this._options.justTypes) {
        const t = this.getEnumPropertyGroups(e);
        if (!t.every((e) => e.every((e) => e.label === undefined)) && e.getProperties().size > 0) {
          this.ensureBlankLine();
          this.emitBlock('enum CodingKeys: String, CodingKey', () => {
            for (const e of t) {
              const { name: t, label: n } = e[0];
              if (this._options.explicitCodingKeys && n !== undefined) {
                this.emitLine('case ', t, ' = "', n, '"');
              } else {
                const t = (0, i.arrayIntercalate)(
                  ', ',
                  e.map((e) => e.name)
                );
                this.emitLine('case ', t);
              }
            }
          });
        }
      }
      if (n || this._options.accessLevel === 'public') {
        this.ensureBlankLine();
        let t = this.initializableProperties(e);
        let n = [];
        for (let e of t) {
          if (n.length > 0) {
            n.push(', ');
          }
          n.push(e.name, ': ', this.swiftPropertyType(e.parameter));
        }
        if (this.propertyCount(e) === 0 && this._options.objcSupport) {
          this.emitBlockWithAccess(['override init()'], () => {});
        } else {
          this.emitBlockWithAccess(['init(', ...n, ')'], () => {
            for (let e of t) {
              this.emitLine('self.', e.name, ' = ', e.name);
            }
          });
        }
      }
    });
    if (!this._options.justTypes) {
      if (this._options.convenienceInitializers) {
        this.ensureBlankLine();
        this.emitMark(this.sourcelikeToString(t) + ' convenience initializers and mutators');
        this.ensureBlankLine();
        this.emitConvenienceInitializersExtension(e, t);
        this.ensureBlankLine();
      }
    }
    this.endFile();
  }
  initializableProperties(e) {
    const t = [];
    this.forEachClassProperty(e, 'none', (e, n, i, r) => {
      const a = {
        name: e,
        jsonName: n,
        parameter: i,
        position: r
      };
      t.push(a);
    });
    return t;
  }
  emitNewEncoderDecoder() {
    this.emitBlock('func newJSONDecoder() -> JSONDecoder', () => {
      this.emitLine('let decoder = JSONDecoder()');
      if (this._options.linux) {
        this.emitMultiline(
          'decoder.dateDecodingStrategy = .custom({ (decoder) -> Date in\n    let container = try decoder.singleValueContainer()\n    let dateStr = try container.decode(String.self)\n\n    let formatter = DateFormatter()\n    formatter.calendar = Calendar(identifier: .iso8601)\n    formatter.locale = Locale(identifier: "en_US_POSIX")\n    formatter.timeZone = TimeZone(secondsFromGMT: 0)\n    formatter.dateFormat = "yyyy-MM-dd\'T\'HH:mm:ss.SSSXXXXX"\n    if let date = formatter.date(from: dateStr) {\n        return date\n    }\n    formatter.dateFormat = "yyyy-MM-dd\'T\'HH:mm:ssXXXXX"\n    if let date = formatter.date(from: dateStr) {\n        return date\n    }\n    throw DecodingError.typeMismatch(Date.self, DecodingError.Context(codingPath: decoder.codingPath, debugDescription: "Could not decode date"))\n})'
        );
      } else {
        this.emitBlock('if #available(iOS 10.0, OSX 10.12, tvOS 10.0, watchOS 3.0, *)', () => {
          this.emitLine('decoder.dateDecodingStrategy = .iso8601');
        });
      }
      this.emitLine('return decoder');
    });
    this.ensureBlankLine();
    this.emitBlock('func newJSONEncoder() -> JSONEncoder', () => {
      this.emitLine('let encoder = JSONEncoder()');
      if (this._options.linux) {
        this.emitMultiline(
          'let formatter = DateFormatter()\nformatter.calendar = Calendar(identifier: .iso8601)\nformatter.locale = Locale(identifier: "en_US_POSIX")\nformatter.timeZone = TimeZone(secondsFromGMT: 0)\nformatter.dateFormat = "yyyy-MM-dd\'T\'HH:mm:ssXXXXX"\nencoder.dateEncodingStrategy = .formatted(formatter)'
        );
      } else {
        this.emitBlock('if #available(iOS 10.0, OSX 10.12, tvOS 10.0, watchOS 3.0, *)', () => {
          this.emitLine('encoder.dateEncodingStrategy = .iso8601');
        });
      }
      this.emitLine('return encoder');
    });
  }
  emitConvenienceInitializersExtension(e, t) {
    const n = this._options.useClasses || this.isCycleBreakerType(e);
    const i = n ? 'convenience ' : '';
    this.emitBlockWithAccess(['extension ', t], () => {
      if (n) {
        this.emitBlock('convenience init(data: Data) throws', () => {
          if (this.propertyCount(e) > 0) {
            this.emitLine(
              'let me = try newJSONDecoder().decode(',
              this.swiftType(e),
              '.self, from: data)'
            );
          } else {
            this.emitLine(
              'let _ = try newJSONDecoder().decode(',
              this.swiftType(e),
              '.self, from: data)'
            );
          }
          let t = [];
          this.forEachClassProperty(e, 'none', (e) => {
            if (t.length > 0) {
              t.push(', ');
            }
            t.push(e, ': ', 'me.', e);
          });
          this.emitLine('self.init(', ...t, ')');
        });
      } else {
        this.emitBlock('init(data: Data) throws', () => {
          this.emitLine(
            'self = try newJSONDecoder().decode(',
            this.swiftType(e),
            '.self, from: data)'
          );
        });
      }
      this.ensureBlankLine();
      this.emitBlock(
        [i, 'init(_ json: String, using encoding: String.Encoding = .utf8) throws'],
        () => {
          this.emitBlock('guard let data = json.data(using: encoding) else', () => {
            this.emitLine('throw NSError(domain: "JSONDecoding", code: 0, userInfo: nil)');
          });
          this.emitLine('try self.init(data: data)');
        }
      );
      this.ensureBlankLine();
      this.emitBlock([i, 'init(fromURL url: URL) throws'], () => {
        this.emitLine('try self.init(data: try Data(contentsOf: url))');
      });
      this.ensureBlankLine();
      this.emitConvenienceMutator(e, t);
      this.ensureBlankLine();
      this.emitBlock('func jsonData() throws -> Data', () => {
        this.emitLine('return try newJSONEncoder().encode(self)');
      });
      this.ensureBlankLine();
      this.emitBlock('func jsonString(encoding: String.Encoding = .utf8) throws -> String?', () => {
        this.emitLine('return String(data: try self.jsonData(), encoding: encoding)');
      });
    });
  }
  renderEnumDefinition(e, t) {
    this.startFile(t);
    this.emitLineOnce('import Foundation');
    this.ensureBlankLine();
    this.emitDescription(this.descriptionForType(e));
    const n = [];
    if (!this._options.justTypes) {
      n.push('String');
      n.push('Codable');
    }
    if (this._options.protocol.hashable) {
      n.push('Hashable');
    }
    if (this._options.protocol.equatable) {
      n.push('Equatable');
    }
    const i = n.length > 0 ? ': ' + n.join(', ') : '';
    if (this._options.justTypes) {
      this.emitBlockWithAccess(['enum ', t, i], () => {
        this.forEachEnumCase(e, 'none', (e) => {
          this.emitLine('case ', e);
        });
      });
    } else {
      this.emitBlockWithAccess(['enum ', t, i], () => {
        this.forEachEnumCase(e, 'none', (e, t) => {
          this.emitLine('case ', e, ' = "', S(t), '"');
        });
      });
    }
    this.endFile();
  }
  renderUnionDefinition(e, t) {
    this.startFile(t);
    this.emitLineOnce('import Foundation');
    this.ensureBlankLine();
    const n = (t) => {
      this.emitBlock(['if let x = try? container.decode(', this.swiftType(t), '.self)'], () => {
        this.emitLine('self = .', this.nameForUnionMember(e, t), '(x)');
        this.emitLine('return');
      });
    };
    this.emitDescription(this.descriptionForType(e));
    const i = this.isCycleBreakerType(e) ? 'indirect ' : '';
    const [r, a] = (0, o.removeNullFromUnion)(e, function (e) {
      const t = e.kind;
      if (t === 'class') {
        return t;
      } else {
        return '_' + t;
      }
    });
    this.emitBlockWithAccess([i, 'enum ', t, this.getProtocolString(e, false)], () => {
      this.forEachUnionMember(e, a, 'none', null, (e, t) => {
        this.emitLine('case ', e, '(', this.swiftType(t), ')');
      });
      if (r !== null) {
        this.emitLine('case ', this.nameForUnionMember(e, r));
      }
      if (!this._options.justTypes) {
        this.ensureBlankLine();
        this.emitBlockWithAccess('init(from decoder: Decoder) throws', () => {
          this.emitLine('let container = try decoder.singleValueContainer()');
          const i = e.findMember('bool');
          if (i !== undefined) {
            n(i);
          }
          const s = e.findMember('integer');
          if (s !== undefined) {
            n(s);
          }
          for (const e of a) {
            if (e.kind !== 'bool' && e.kind !== 'integer') {
              n(e);
            }
          }
          if (r !== null) {
            this.emitBlock('if container.decodeNil()', () => {
              this.emitLine('self = .', this.nameForUnionMember(e, r));
              this.emitLine('return');
            });
          }
          this.emitDecodingError(t);
        });
        this.ensureBlankLine();
        this.emitBlockWithAccess('func encode(to encoder: Encoder) throws', () => {
          this.emitLine('var container = encoder.singleValueContainer()');
          this.emitLine('switch self {');
          this.forEachUnionMember(e, a, 'none', null, (e, t) => {
            this.emitLine('case .', e, '(let x):');
            this.indent(() => this.emitLine('try container.encode(x)'));
          });
          if (r !== null) {
            this.emitLine('case .', this.nameForUnionMember(e, r), ':');
            this.indent(() => this.emitLine('try container.encodeNil()'));
          }
          this.emitLine('}');
        });
      }
    });
    this.endFile();
  }
  emitTopLevelMapAndArrayConvenienceInitializerExtensions(e, t) {
    let n;
    if (e instanceof s.ArrayType) {
      n = ['Array where Element == ', t, '.Element'];
    } else {
      if (!(e instanceof s.MapType)) {
        return;
      }
      n = ['Dictionary where Key == String, Value == ', this.swiftType(e.values)];
    }
    this.emitBlockWithAccess(['extension ', n], () => {
      this.emitBlock(['init(data: Data) throws'], () => {
        this.emitLine('self = try newJSONDecoder().decode(', t, '.self, from: data)');
      });
      this.ensureBlankLine();
      this.emitBlock('init(_ json: String, using encoding: String.Encoding = .utf8) throws', () => {
        this.emitBlock('guard let data = json.data(using: encoding) else', () => {
          this.emitLine('throw NSError(domain: "JSONDecoding", code: 0, userInfo: nil)');
        });
        this.emitLine('try self.init(data: data)');
      });
      this.ensureBlankLine();
      this.emitBlock('init(fromURL url: URL) throws', () => {
        this.emitLine('try self.init(data: try Data(contentsOf: url))');
      });
      this.ensureBlankLine();
      this.emitBlock('func jsonData() throws -> Data', () => {
        this.emitLine('return try newJSONEncoder().encode(self)');
      });
      this.ensureBlankLine();
      this.emitBlock('func jsonString(encoding: String.Encoding = .utf8) throws -> String?', () => {
        this.emitLine('return String(data: try self.jsonData(), encoding: encoding)');
      });
    });
  }
  emitDecodingError(e) {
    this.emitLine(
      'throw DecodingError.typeMismatch(',
      e,
      '.self, DecodingError.Context(codingPath: decoder.codingPath, debugDescription: "Wrong type for ',
      e,
      '"))'
    );
  }
  emitConvenienceMutator(e, t) {
    this.emitLine('func with(');
    this.indent(() => {
      this.forEachClassProperty(e, 'none', (e, t, n, i) => {
        this.emitLine(
          e,
          ': ',
          this.swiftPropertyType(n),
          '? = nil',
          i !== 'only' && i !== 'last' ? ',' : ''
        );
      });
    });
    this.emitBlock([') -> ', t], () => {
      this.emitLine('return ', t, '(');
      this.indent(() => {
        this.forEachClassProperty(e, 'none', (e, t, n, i) => {
          this.emitLine(e, ': ', e, ' ?? self.', e, i !== 'only' && i !== 'last' ? ',' : '');
        });
      });
      this.emitLine(')');
    });
  }
  emitMark(e, t = false) {
    this.emitLine('// MARK:', t ? ' - ' : ' ', e);
  }
  emitSourceStructure() {
    if (this._options.multiFileOutput === false) {
      this.renderSingleFileHeaderComments();
    }
    this.forEachNamedType(
      'leading-and-interposing',
      (e, t) => this.renderClassDefinition(e, t),
      (e, t) => this.renderEnumDefinition(e, t),
      (e, t) => this.renderUnionDefinition(e, t)
    );
    if (!this._options.justTypes) {
      this.emitSupportFunctions4();
    }
  }
  emitURLSessionExtension() {
    this.ensureBlankLine();
    this.emitBlockWithAccess('extension URLSession', () => {
      this.emitMultiline(
        'fileprivate func codableTask<T: Codable>(with url: URL, completionHandler: @escaping (T?, URLResponse?, Error?) -> Void) -> URLSessionDataTask {\n    return self.dataTask(with: url) { data, response, error in\n        guard let data = data, error == nil else {\n            completionHandler(nil, response, error)\n            return\n        }\n        completionHandler(try? newJSONDecoder().decode(T.self, from: data), response, nil)\n    }\n}'
      );
      this.ensureBlankLine();
      this.forEachTopLevel('leading-and-interposing', (e, t) => {
        this.emitBlock(
          [
            'func ',
            (0, l.modifySource)(h.camelCase, t),
            'Task(with url: URL, completionHandler: @escaping (',
            t,
            '?, URLResponse?, Error?) -> Void) -> URLSessionDataTask'
          ],
          () => {
            this.emitLine(
              'return self.codableTask(with: url, completionHandler: completionHandler)'
            );
          }
        );
      });
    });
  }
  emitAlamofireExtension() {
    this.ensureBlankLine();
    this.emitBlockWithAccess('extension DataRequest', () => {
      this.emitMultiline(
        'fileprivate func decodableResponseSerializer<T: Decodable>() -> DataResponseSerializer<T> {\n    return DataResponseSerializer { _, response, data, error in\n        guard error == nil else { return .failure(error!) }\n        \n        guard let data = data else {\n            return .failure(AFError.responseSerializationFailed(reason: .inputDataNil))\n        }\n        \n        return Result { try newJSONDecoder().decode(T.self, from: data) }\n    }\n}\n\n@discardableResult\nfileprivate func responseDecodable<T: Decodable>(queue: DispatchQueue? = nil, completionHandler: @escaping (DataResponse<T>) -> Void) -> Self {\n    return response(queue: queue, responseSerializer: decodableResponseSerializer(), completionHandler: completionHandler)\n}'
      );
      this.ensureBlankLine();
      this.forEachTopLevel('leading-and-interposing', (e, t) => {
        this.emitLine('@discardableResult');
        this.emitBlock(
          [
            'func response',
            t,
            '(queue: DispatchQueue? = nil, completionHandler: @escaping (DataResponse<',
            t,
            '>) -> Void) -> Self'
          ],
          () => {
            this.emitLine(
              'return responseDecodable(queue: queue, completionHandler: completionHandler)'
            );
          }
        );
      });
    });
  }
}
exports.SwiftRenderer = T;
