Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.MapType =
  exports.EnumType =
  exports.ClassProperty =
  exports.ClassType =
  exports.ArrayType =
  exports.PrimitiveType =
  exports.Type =
  exports.messageAssert =
  exports.messageError =
  exports.QuickTypeError =
  exports.trainMarkovChain =
  exports.isLetterOrDigit =
  exports.legalizeCharacters =
  exports.allUpperWordStyle =
  exports.firstUpperWordStyle =
  exports.combineWords =
  exports.capitalize =
  exports.splitIntoWords =
  exports.inflateBase64 =
  exports.checkArray =
  exports.checkStringMap =
  exports.assertNever =
  exports.defined =
  exports.assert =
  exports.panic =
  exports.IssueAnnotationData =
  exports.Namer =
  exports.funPrefixNamer =
  exports.Name =
  exports.parenIfNeeded =
  exports.singleWord =
  exports.modifySource =
  exports.languageNamed =
  exports.defaultTargetLanguages =
  exports.TargetLanguage =
  exports.getOptionValues =
  exports.Option =
  exports.jsonInputForTargetLanguage =
  exports.JSONInput =
  exports.InputData =
  exports.CompressedJSON =
  exports.inferenceFlagsObject =
  exports.defaultInferenceFlags =
  exports.inferenceFlagNames =
  exports.inferenceFlags =
  exports.combineRenderResults =
  exports.quicktype =
  exports.quicktypeMultiFileSync =
  exports.quicktypeMultiFile =
  exports.getTargetLanguage =
    undefined;
exports.dartOptions =
  exports.DartRenderer =
  exports.DartTargetLanguage =
  exports.kotlinOptions =
  exports.KotlinRenderer =
  exports.KotlinTargetLanguage =
  exports.swiftOptions =
  exports.SwiftRenderer =
  exports.SwiftTargetLanguage =
  exports.tsFlowOptions =
  exports.FlowRenderer =
  exports.FlowTargetLanguage =
  exports.TypeScriptRenderer =
  exports.TypeScriptTargetLanguage =
  exports.javaScriptOptions =
  exports.JavaScriptRenderer =
  exports.JavaScriptTargetLanguage =
  exports.javaOptions =
  exports.JavaRenderer =
  exports.JavaTargetLanguage =
  exports.NewtonsoftCSharpRenderer =
  exports.newtonsoftCSharpOptions =
  exports.NewtonsoftCSharpTargetLanguage =
  exports.CSharpRenderer =
  exports.cSharpOptions =
  exports.CSharpTargetLanguage =
  exports.uriTypeAttributeKind =
  exports.ConvenienceRenderer =
  exports.nullableFromUnion =
  exports.matchType =
  exports.removeNullFromUnion =
  exports.StringTypes =
  exports.namesTypeAttributeKind =
  exports.makeNamesTypeAttributes =
  exports.TypeNames =
  exports.emptyTypeAttributes =
  exports.TypeAttributeKind =
  exports.derefTypeRef =
  exports.TypeBuilder =
  exports.JSONSchemaStore =
  exports.ObjectType =
  exports.UnionType =
    undefined;
var i = require('./Run.js');
Object.defineProperty(exports, 'getTargetLanguage', {
  enumerable: true,
  get: function () {
    return i.getTargetLanguage;
  }
});
Object.defineProperty(exports, 'quicktypeMultiFile', {
  enumerable: true,
  get: function () {
    return i.quicktypeMultiFile;
  }
});
Object.defineProperty(exports, 'quicktypeMultiFileSync', {
  enumerable: true,
  get: function () {
    return i.quicktypeMultiFileSync;
  }
});
Object.defineProperty(exports, 'quicktype', {
  enumerable: true,
  get: function () {
    return i.quicktype;
  }
});
Object.defineProperty(exports, 'combineRenderResults', {
  enumerable: true,
  get: function () {
    return i.combineRenderResults;
  }
});
Object.defineProperty(exports, 'inferenceFlags', {
  enumerable: true,
  get: function () {
    return i.inferenceFlags;
  }
});
Object.defineProperty(exports, 'inferenceFlagNames', {
  enumerable: true,
  get: function () {
    return i.inferenceFlagNames;
  }
});
Object.defineProperty(exports, 'defaultInferenceFlags', {
  enumerable: true,
  get: function () {
    return i.defaultInferenceFlags;
  }
});
Object.defineProperty(exports, 'inferenceFlagsObject', {
  enumerable: true,
  get: function () {
    return i.inferenceFlagsObject;
  }
});
var r = require('./input/CompressedJSON.js');
Object.defineProperty(exports, 'CompressedJSON', {
  enumerable: true,
  get: function () {
    return r.CompressedJSON;
  }
});
var a = require('./input/Inputs.js');
Object.defineProperty(exports, 'InputData', {
  enumerable: true,
  get: function () {
    return a.InputData;
  }
});
Object.defineProperty(exports, 'JSONInput', {
  enumerable: true,
  get: function () {
    return a.JSONInput;
  }
});
Object.defineProperty(exports, 'jsonInputForTargetLanguage', {
  enumerable: true,
  get: function () {
    return a.jsonInputForTargetLanguage;
  }
});
var s = require('./RendererOptions.js');
Object.defineProperty(exports, 'Option', {
  enumerable: true,
  get: function () {
    return s.Option;
  }
});
Object.defineProperty(exports, 'getOptionValues', {
  enumerable: true,
  get: function () {
    return s.getOptionValues;
  }
});
var o = require('./TargetLanguage.js');
Object.defineProperty(exports, 'TargetLanguage', {
  enumerable: true,
  get: function () {
    return o.TargetLanguage;
  }
});
var c = require('./language/All.js');
Object.defineProperty(exports, 'defaultTargetLanguages', {
  enumerable: true,
  get: function () {
    return c.all;
  }
});
Object.defineProperty(exports, 'languageNamed', {
  enumerable: true,
  get: function () {
    return c.languageNamed;
  }
});
var u = require('./Source.js');
Object.defineProperty(exports, 'modifySource', {
  enumerable: true,
  get: function () {
    return u.modifySource;
  }
});
Object.defineProperty(exports, 'singleWord', {
  enumerable: true,
  get: function () {
    return u.singleWord;
  }
});
Object.defineProperty(exports, 'parenIfNeeded', {
  enumerable: true,
  get: function () {
    return u.parenIfNeeded;
  }
});
var l = require('./Naming.js');
Object.defineProperty(exports, 'Name', {
  enumerable: true,
  get: function () {
    return l.Name;
  }
});
Object.defineProperty(exports, 'funPrefixNamer', {
  enumerable: true,
  get: function () {
    return l.funPrefixNamer;
  }
});
Object.defineProperty(exports, 'Namer', {
  enumerable: true,
  get: function () {
    return l.Namer;
  }
});
var p = require('./Annotation.js');
Object.defineProperty(exports, 'IssueAnnotationData', {
  enumerable: true,
  get: function () {
    return p.IssueAnnotationData;
  }
});
var d = require('./support/Support.js');
Object.defineProperty(exports, 'panic', {
  enumerable: true,
  get: function () {
    return d.panic;
  }
});
Object.defineProperty(exports, 'assert', {
  enumerable: true,
  get: function () {
    return d.assert;
  }
});
Object.defineProperty(exports, 'defined', {
  enumerable: true,
  get: function () {
    return d.defined;
  }
});
Object.defineProperty(exports, 'assertNever', {
  enumerable: true,
  get: function () {
    return d.assertNever;
  }
});
Object.defineProperty(exports, 'checkStringMap', {
  enumerable: true,
  get: function () {
    return d.checkStringMap;
  }
});
Object.defineProperty(exports, 'checkArray', {
  enumerable: true,
  get: function () {
    return d.checkArray;
  }
});
Object.defineProperty(exports, 'inflateBase64', {
  enumerable: true,
  get: function () {
    return d.inflateBase64;
  }
});
var h = require('./support/Strings.js');
Object.defineProperty(exports, 'splitIntoWords', {
  enumerable: true,
  get: function () {
    return h.splitIntoWords;
  }
});
Object.defineProperty(exports, 'capitalize', {
  enumerable: true,
  get: function () {
    return h.capitalize;
  }
});
Object.defineProperty(exports, 'combineWords', {
  enumerable: true,
  get: function () {
    return h.combineWords;
  }
});
Object.defineProperty(exports, 'firstUpperWordStyle', {
  enumerable: true,
  get: function () {
    return h.firstUpperWordStyle;
  }
});
Object.defineProperty(exports, 'allUpperWordStyle', {
  enumerable: true,
  get: function () {
    return h.allUpperWordStyle;
  }
});
Object.defineProperty(exports, 'legalizeCharacters', {
  enumerable: true,
  get: function () {
    return h.legalizeCharacters;
  }
});
Object.defineProperty(exports, 'isLetterOrDigit', {
  enumerable: true,
  get: function () {
    return h.isLetterOrDigit;
  }
});
var f = require('./MarkovChain.js');
Object.defineProperty(exports, 'trainMarkovChain', {
  enumerable: true,
  get: function () {
    return f.train;
  }
});
var m = require('./Messages.js');
Object.defineProperty(exports, 'QuickTypeError', {
  enumerable: true,
  get: function () {
    return m.QuickTypeError;
  }
});
Object.defineProperty(exports, 'messageError', {
  enumerable: true,
  get: function () {
    return m.messageError;
  }
});
Object.defineProperty(exports, 'messageAssert', {
  enumerable: true,
  get: function () {
    return m.messageAssert;
  }
});
var v = require('./Type.js');
Object.defineProperty(exports, 'Type', {
  enumerable: true,
  get: function () {
    return v.Type;
  }
});
Object.defineProperty(exports, 'PrimitiveType', {
  enumerable: true,
  get: function () {
    return v.PrimitiveType;
  }
});
Object.defineProperty(exports, 'ArrayType', {
  enumerable: true,
  get: function () {
    return v.ArrayType;
  }
});
Object.defineProperty(exports, 'ClassType', {
  enumerable: true,
  get: function () {
    return v.ClassType;
  }
});
Object.defineProperty(exports, 'ClassProperty', {
  enumerable: true,
  get: function () {
    return v.ClassProperty;
  }
});
Object.defineProperty(exports, 'EnumType', {
  enumerable: true,
  get: function () {
    return v.EnumType;
  }
});
Object.defineProperty(exports, 'MapType', {
  enumerable: true,
  get: function () {
    return v.MapType;
  }
});
Object.defineProperty(exports, 'UnionType', {
  enumerable: true,
  get: function () {
    return v.UnionType;
  }
});
Object.defineProperty(exports, 'ObjectType', {
  enumerable: true,
  get: function () {
    return v.ObjectType;
  }
});
var b = require('./input/JSONSchemaStore.js');
Object.defineProperty(exports, 'JSONSchemaStore', {
  enumerable: true,
  get: function () {
    return b.JSONSchemaStore;
  }
});
var y = require('./TypeBuilder.js');
Object.defineProperty(exports, 'TypeBuilder', {
  enumerable: true,
  get: function () {
    return y.TypeBuilder;
  }
});
var g = require('./TypeGraph.js');
Object.defineProperty(exports, 'derefTypeRef', {
  enumerable: true,
  get: function () {
    return g.derefTypeRef;
  }
});
var w = require('./attributes/TypeAttributes.js');
Object.defineProperty(exports, 'TypeAttributeKind', {
  enumerable: true,
  get: function () {
    return w.TypeAttributeKind;
  }
});
Object.defineProperty(exports, 'emptyTypeAttributes', {
  enumerable: true,
  get: function () {
    return w.emptyTypeAttributes;
  }
});
var k = require('./attributes/TypeNames.js');
Object.defineProperty(exports, 'TypeNames', {
  enumerable: true,
  get: function () {
    return k.TypeNames;
  }
});
Object.defineProperty(exports, 'makeNamesTypeAttributes', {
  enumerable: true,
  get: function () {
    return k.makeNamesTypeAttributes;
  }
});
Object.defineProperty(exports, 'namesTypeAttributeKind', {
  enumerable: true,
  get: function () {
    return k.namesTypeAttributeKind;
  }
});
var j = require('./attributes/StringTypes.js');
Object.defineProperty(exports, 'StringTypes', {
  enumerable: true,
  get: function () {
    return j.StringTypes;
  }
});
var x = require('./TypeUtils.js');
Object.defineProperty(exports, 'removeNullFromUnion', {
  enumerable: true,
  get: function () {
    return x.removeNullFromUnion;
  }
});
Object.defineProperty(exports, 'matchType', {
  enumerable: true,
  get: function () {
    return x.matchType;
  }
});
Object.defineProperty(exports, 'nullableFromUnion', {
  enumerable: true,
  get: function () {
    return x.nullableFromUnion;
  }
});
var E = require('./ConvenienceRenderer.js');
Object.defineProperty(exports, 'ConvenienceRenderer', {
  enumerable: true,
  get: function () {
    return E.ConvenienceRenderer;
  }
});
var S = require('./attributes/URIAttributes.js');
Object.defineProperty(exports, 'uriTypeAttributeKind', {
  enumerable: true,
  get: function () {
    return S.uriTypeAttributeKind;
  }
});
var T = require('./language/CSharp.js');
Object.defineProperty(exports, 'CSharpTargetLanguage', {
  enumerable: true,
  get: function () {
    return T.CSharpTargetLanguage;
  }
});
Object.defineProperty(exports, 'cSharpOptions', {
  enumerable: true,
  get: function () {
    return T.cSharpOptions;
  }
});
Object.defineProperty(exports, 'CSharpRenderer', {
  enumerable: true,
  get: function () {
    return T.CSharpRenderer;
  }
});
Object.defineProperty(exports, 'NewtonsoftCSharpTargetLanguage', {
  enumerable: true,
  get: function () {
    return T.NewtonsoftCSharpTargetLanguage;
  }
});
Object.defineProperty(exports, 'newtonsoftCSharpOptions', {
  enumerable: true,
  get: function () {
    return T.newtonsoftCSharpOptions;
  }
});
Object.defineProperty(exports, 'NewtonsoftCSharpRenderer', {
  enumerable: true,
  get: function () {
    return T.NewtonsoftCSharpRenderer;
  }
});
var O = require('./language/Java.js');
Object.defineProperty(exports, 'JavaTargetLanguage', {
  enumerable: true,
  get: function () {
    return O.JavaTargetLanguage;
  }
});
Object.defineProperty(exports, 'JavaRenderer', {
  enumerable: true,
  get: function () {
    return O.JavaRenderer;
  }
});
Object.defineProperty(exports, 'javaOptions', {
  enumerable: true,
  get: function () {
    return O.javaOptions;
  }
});
var _ = require('./language/JavaScript.js');
Object.defineProperty(exports, 'JavaScriptTargetLanguage', {
  enumerable: true,
  get: function () {
    return _.JavaScriptTargetLanguage;
  }
});
Object.defineProperty(exports, 'JavaScriptRenderer', {
  enumerable: true,
  get: function () {
    return _.JavaScriptRenderer;
  }
});
Object.defineProperty(exports, 'javaScriptOptions', {
  enumerable: true,
  get: function () {
    return _.javaScriptOptions;
  }
});
var D = require('./language/TypeScriptFlow.js');
Object.defineProperty(exports, 'TypeScriptTargetLanguage', {
  enumerable: true,
  get: function () {
    return D.TypeScriptTargetLanguage;
  }
});
Object.defineProperty(exports, 'TypeScriptRenderer', {
  enumerable: true,
  get: function () {
    return D.TypeScriptRenderer;
  }
});
Object.defineProperty(exports, 'FlowTargetLanguage', {
  enumerable: true,
  get: function () {
    return D.FlowTargetLanguage;
  }
});
Object.defineProperty(exports, 'FlowRenderer', {
  enumerable: true,
  get: function () {
    return D.FlowRenderer;
  }
});
Object.defineProperty(exports, 'tsFlowOptions', {
  enumerable: true,
  get: function () {
    return D.tsFlowOptions;
  }
});
var C = require('./language/Swift.js');
Object.defineProperty(exports, 'SwiftTargetLanguage', {
  enumerable: true,
  get: function () {
    return C.SwiftTargetLanguage;
  }
});
Object.defineProperty(exports, 'SwiftRenderer', {
  enumerable: true,
  get: function () {
    return C.SwiftRenderer;
  }
});
Object.defineProperty(exports, 'swiftOptions', {
  enumerable: true,
  get: function () {
    return C.swiftOptions;
  }
});
var N = require('./language/Kotlin.js');
Object.defineProperty(exports, 'KotlinTargetLanguage', {
  enumerable: true,
  get: function () {
    return N.KotlinTargetLanguage;
  }
});
Object.defineProperty(exports, 'KotlinRenderer', {
  enumerable: true,
  get: function () {
    return N.KotlinRenderer;
  }
});
Object.defineProperty(exports, 'kotlinOptions', {
  enumerable: true,
  get: function () {
    return N.kotlinOptions;
  }
});
var A = require('./language/Dart.js');
Object.defineProperty(exports, 'DartTargetLanguage', {
  enumerable: true,
  get: function () {
    return A.DartTargetLanguage;
  }
});
Object.defineProperty(exports, 'DartRenderer', {
  enumerable: true,
  get: function () {
    return A.DartRenderer;
  }
});
Object.defineProperty(exports, 'dartOptions', {
  enumerable: true,
  get: function () {
    return A.dartOptions;
  }
});
