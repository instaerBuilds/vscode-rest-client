var __createBinding =
  (this && this.__createBinding) ||
  (Object.create
    ? function (e, t, n, i = n) {
        var r = Object.getOwnPropertyDescriptor(t, n);
        if (!r || !!('get' in r ? !t.__esModule : r.writable || r.configurable)) {
          r = {
            enumerable: true,
            get: function () {
              return t[n];
            }
          };
        }
        Object.defineProperty(e, i, r);
      }
    : function (e, t, n, i = n) {
        e[i] = t[n];
      });
var __setModuleDefault =
  (this && this.__setModuleDefault) ||
  (Object.create
    ? function (e, t) {
        Object.defineProperty(e, 'default', {
          enumerable: true,
          value: t
        });
      }
    : function (e, t) {
        e.default = t;
      });
var __importStar =
  (this && this.__importStar) ||
  function (e) {
    if (e && e.__esModule) {
      return e;
    }
    var t = {};
    if (e != null) {
      for (var n in e) {
        if (n !== 'default' && Object.prototype.hasOwnProperty.call(e, n)) {
          __createBinding(t, e, n);
        }
      }
    }
    __setModuleDefault(t, e);
    return t;
  };
Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.quicktype =
  exports.combineRenderResults =
  exports.quicktypeMultiFileSync =
  exports.quicktypeMultiFile =
  exports.defaultInferenceFlags =
  exports.inferenceFlags =
  exports.inferenceFlagNames =
  exports.inferenceFlagsObject =
  exports.getTargetLanguage =
    undefined;
const s = require('collection-utils');
const o = __importStar(require('./language/All.js'));
const c = require('./support/Support.js');
const u = require('./rewrites/CombineClasses.js');
const l = require('./rewrites/InferMaps.js');
const p = require('./TypeBuilder.js');
const d = require('./TypeGraph.js');
const h = require('./attributes/TypeNames.js');
const f = require('./GatherNames.js');
const m = require('./rewrites/ExpandStrings.js');
const v = require('./rewrites/FlattenUnions.js');
const b = require('./rewrites/ResolveIntersections.js');
const y = require('./rewrites/ReplaceObjectType.js');
const g = require('./Messages.js');
const w = require('./input/Inputs.js');
const k = require('./rewrites/FlattenStrings.js');
const j = require('./MakeTransformations.js');
function x(e) {
  if (typeof e == 'object') {
    return e;
  }
  const t = o.languageNamed(e);
  if (t !== undefined) {
    return t;
  } else {
    return (0, g.messageError)('DriverUnknownOutputLanguage', {
      lang: e
    });
  }
}
exports.getTargetLanguage = x;
exports.inferenceFlagsObject = {
  inferMaps: {
    description: 'Detect maps',
    negationDescription: "Don't infer maps, always use classes",
    explanation: 'Infer maps when object keys look like map keys.',
    order: 1
  },
  inferEnums: {
    description: 'Detect enums',
    negationDescription: "Don't infer enums, always use strings",
    explanation:
      'If string values occur within a relatively small domain,\ninfer them as enum values.',
    order: 2
  },
  inferUuids: {
    description: 'Detect UUIDs',
    negationDescription: "Don't convert UUIDs to UUID objects",
    explanation: "Detect UUIDs like '123e4567-e89b-12d3-a456-426655440000' (partial support).",
    stringType: 'uuid',
    order: 3
  },
  inferDateTimes: {
    description: 'Detect dates & times',
    negationDescription: "Don't infer dates or times",
    explanation: 'Infer dates from strings (partial support).',
    stringType: 'date-time',
    order: 4
  },
  inferIntegerStrings: {
    description: 'Detect integers in strings',
    negationDescription: "Don't convert stringified integers to integers",
    explanation:
      'Automatically convert stringified integers to integers.\nFor example, "1" is converted to 1.',
    stringType: 'integer-string',
    order: 5
  },
  inferBooleanStrings: {
    description: 'Detect booleans in strings',
    negationDescription: "Don't convert stringified booleans to booleans",
    explanation:
      'Automatically convert stringified booleans to booleans.\nFor example, "true" is converted to true.',
    stringType: 'bool-string',
    order: 6
  },
  combineClasses: {
    description: 'Merge similar classes',
    negationDescription: "Don't combine similar classes",
    explanation:
      'Combine classes with significantly overlapping properties,\ntreating contingent properties as nullable.',
    order: 7
  },
  ignoreJsonRefs: {
    description: "Don't treat $ref as a reference in JSON",
    negationDescription: 'Treat $ref as a reference in JSON',
    explanation:
      'Like in JSON Schema, allow objects like\n\'{ $ref: "#/foo/bar" }\' to refer\nto another part of the input.',
    order: 8
  }
};
exports.inferenceFlagNames = Object.getOwnPropertyNames(exports.inferenceFlagsObject);
exports.inferenceFlags = exports.inferenceFlagsObject;
const E = {
  lang: 'ts',
  inputData: new w.InputData(),
  alphabetizeProperties: false,
  allPropertiesOptional: false,
  fixedTopLevels: false,
  noRender: false,
  leadingComments: undefined,
  rendererOptions: {},
  indentation: undefined,
  outputFilename: 'stdout',
  debugPrintGraph: false,
  checkProvenance: false,
  debugPrintReconstitution: false,
  debugPrintGatherNames: false,
  debugPrintTransformations: false,
  debugPrintTimes: false,
  debugPrintSchemaResolving: false
};
exports.defaultInferenceFlags = (function () {
  const e = {};
  for (const n of exports.inferenceFlagNames) {
    e[n] = true;
  }
  return e;
})();
class S {
  constructor(e) {
    this._options = Object.assign({}, E, exports.defaultInferenceFlags);
    for (const t of Object.getOwnPropertyNames(e)) {
      const n = e[t];
      if (n !== undefined) {
        this._options[t] = n;
      }
    }
  }
  get stringTypeMapping() {
    const e = x(this._options.lang);
    const n = new Map(e.stringTypeMapping);
    for (const e of exports.inferenceFlagNames) {
      const i = exports.inferenceFlags[e].stringType;
      if (!this._options[e] && i !== undefined) {
        n.set(i, 'string');
      }
    }
    return n;
  }
  get debugPrintReconstitution() {
    return this._options.debugPrintReconstitution === true;
  }
  get debugPrintTransformations() {
    return this._options.debugPrintTransformations;
  }
  get debugPrintSchemaResolving() {
    return this._options.debugPrintSchemaResolving;
  }
  async timeSync(e, t) {
    Date.now();
    const n = await t();
    Date.now();
    this._options.debugPrintTimes;
    return n;
  }
  time(e, t) {
    Date.now();
    const n = t();
    Date.now();
    this._options.debugPrintTimes;
    return n;
  }
  makeGraphInputs() {
    const e = x(this._options.lang);
    const t = this.stringTypeMapping;
    return {
      targetLanguage: e,
      stringTypeMapping: t,
      conflateNumbers: !e.supportsUnionsWithBothNumberTypes,
      typeBuilder: new p.TypeBuilder(
        0,
        t,
        this._options.alphabetizeProperties,
        this._options.allPropertiesOptional,
        this._options.checkProvenance,
        false
      )
    };
  }
  async makeGraph(e) {
    const t = this.makeGraphInputs();
    await this.timeSync(
      'read input',
      async () =>
        await e.addTypes(
          this,
          t.typeBuilder,
          this._options.inferMaps,
          this._options.inferEnums,
          this._options.fixedTopLevels
        )
    );
    return this.processGraph(e, t);
  }
  makeGraphSync(e) {
    const t = this.makeGraphInputs();
    this.time('read input', () =>
      e.addTypesSync(
        this,
        t.typeBuilder,
        this._options.inferMaps,
        this._options.inferEnums,
        this._options.fixedTopLevels
      )
    );
    return this.processGraph(e, t);
  }
  processGraph(e, t) {
    const { targetLanguage: n, stringTypeMapping: i, conflateNumbers: r, typeBuilder: a } = t;
    let s = a.finish();
    if (this._options.debugPrintGraph) {
      s.setPrintOnRewrite();
      s.printGraph();
    }
    const o = this.debugPrintReconstitution;
    if (!!a.didAddForwardingIntersection || !this._options.ignoreJsonRefs) {
      this.time(
        'remove indirection intersections',
        () => (s = (0, d.removeIndirectionIntersections)(s, i, o))
      );
    }
    let p = false;
    if (e.needSchemaProcessing || !this._options.ignoreJsonRefs) {
      let e = false;
      do {
        const t = s;
        if (!e) {
          this.time('resolve intersections', () => ([s, e] = (0, b.resolveIntersections)(s, i, o)));
        }
        if (!p) {
          this.time('flatten unions', () => ([s, p] = (0, v.flattenUnions)(s, i, r, true, o)));
        }
        if (s === t) {
          (0, c.assert)(e && p, "Graph didn't change but we're not done");
        }
      } while (!e || !p);
    }
    this.time(
      'replace object type',
      () => (s = (0, y.replaceObjectType)(s, i, r, n.supportsFullObjectType, o))
    );
    do {
      this.time('flatten unions', () => ([s, p] = (0, v.flattenUnions)(s, i, r, false, o)));
    } while (!p);
    if (this._options.combineClasses) {
      const e = this.time('combine classes', () =>
        (0, u.combineClasses)(this, s, this._options.alphabetizeProperties, true, false, o)
      );
      if (e === s) {
        s = e;
      } else {
        this.time(
          'combine classes cleanup',
          () =>
            (s = (0, u.combineClasses)(
              this,
              e,
              this._options.alphabetizeProperties,
              false,
              true,
              o
            ))
        );
      }
    }
    if (this._options.inferMaps) {
      while (true) {
        const e = this.time('infer maps', () => (0, l.inferMaps)(s, i, true, o));
        if (e === s) {
          break;
        }
        s = e;
      }
    }
    const h = e.needSchemaProcessing ? 'all' : this._options.inferEnums ? 'infer' : 'none';
    this.time('expand strings', () => (s = (0, m.expandStrings)(this, s, h)));
    this.time('flatten unions', () => ([s, p] = (0, v.flattenUnions)(s, i, r, false, o)));
    (0, c.assert)(p, 'We should only have to flatten unions once after expanding strings');
    if (e.needSchemaProcessing) {
      this.time('flatten strings', () => (s = (0, k.flattenStrings)(s, i, o)));
    }
    this.time('none to any', () => (s = (0, d.noneToAny)(s, i, o)));
    if (!n.supportsOptionalClassProperties) {
      this.time('optional to nullable', () => (s = (0, d.optionalToNullable)(s, i, o)));
    }
    this.time('fixed point', () => (s = s.rewriteFixedPoint(false, o)));
    this.time('make transformations', () => (s = (0, j.makeTransformations)(this, s, n)));
    this.time('flatten unions', () => ([s, p] = (0, v.flattenUnions)(s, i, r, false, o)));
    (0, c.assert)(p, 'We should only have to flatten unions once after making transformations');
    this.time('GC', () => (s = s.garbageCollect(this._options.alphabetizeProperties, o)));
    this._options.debugPrintGraph;
    this.time('gather names', () =>
      (0, f.gatherNames)(s, !e.needSchemaProcessing, this._options.debugPrintGatherNames)
    );
    if (this._options.debugPrintGraph) {
      s.printGraph();
    }
    return s;
  }
  makeSimpleTextResult(e) {
    return new Map([
      [
        this._options.outputFilename,
        {
          lines: e,
          annotations: []
        }
      ]
    ]);
  }
  preRun() {
    (0, h.initTypeNames)();
    const e = x(this._options.lang);
    const t = this._options.inputData;
    const n = t.needIR || e.names.indexOf('schema') < 0 ? undefined : t.singleStringSchemaSource();
    if (n !== undefined) {
      const e = JSON.stringify(JSON.parse(n), undefined, 4).split('\n');
      e.push('');
      const t = {
        lines: e,
        annotations: []
      };
      return new Map([[this._options.outputFilename, t]]);
    }
    return [t, e];
  }
  async run() {
    const e = this.preRun();
    if (!Array.isArray(e)) {
      return e;
    }
    const [t, n] = e;
    const i = await this.makeGraph(t);
    return this.renderGraph(n, i);
  }
  runSync() {
    const e = this.preRun();
    if (!Array.isArray(e)) {
      return e;
    }
    const [t, n] = e;
    const i = this.makeGraphSync(t);
    return this.renderGraph(n, i);
  }
  renderGraph(e, t) {
    if (this._options.noRender) {
      return this.makeSimpleTextResult(['Done.', '']);
    } else {
      return e.renderGraphAndSerialize(
        t,
        this._options.outputFilename,
        this._options.alphabetizeProperties,
        this._options.leadingComments,
        this._options.rendererOptions,
        this._options.indentation
      );
    }
  }
}
async function T(e) {
  return await new S(e).run();
}
function O(e, t) {
  return {
    line: e.line + t,
    column: e.column
  };
}
function _(e) {
  if (e.size <= 1) {
    const t = (0, s.mapFirst)(e);
    if (t === undefined) {
      return {
        lines: [],
        annotations: []
      };
    } else {
      return t;
    }
  }
  let t = [];
  let n = [];
  for (const [i, r] of e) {
    const e = t.length + 2;
    t = t.concat([`// ${i}`, ''], r.lines);
    n = n.concat(
      r.annotations.map((t) => {
        return {
          annotation: t.annotation,
          span:
            ((n = t.span),
            (i = e),
            {
              start: O(n.start, i),
              end: O(n.end, i)
            })
        };
        var n;
        var i;
      })
    );
  }
  return {
    lines: t,
    annotations: n
  };
}
exports.quicktypeMultiFile = T;
exports.quicktypeMultiFileSync = function (e) {
  return new S(e).runSync();
};
exports.combineRenderResults = _;
exports.quicktype = async function (e) {
  return _(await T(e));
};
