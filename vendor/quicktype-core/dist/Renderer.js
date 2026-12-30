Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.Renderer = undefined;
const i = require('collection-utils');
const r = require('./Naming.js');
const a = require('./Source.js');
const s = require('./Annotation.js');
const o = require('./support/Support.js');
function c(e) {
  const t = e.length;
  let n = 0;
  for (let i = 0; i < t; i++) {
    const t = e.charAt(i);
    if (t === ' ') {
      n += 1;
    } else {
      if (t !== '\t') {
        return {
          indent: n,
          text: e.substring(i)
        };
      }
      n = (n / 4 + 1) * 4;
    }
  }
  return {
    indent: 0,
    text: null
  };
}
class u {
  constructor() {
    this._currentEmitTarget = this._emitted = [];
    this._numBlankLinesNeeded = 0;
    this._preventBlankLine = true;
  }
  get isEmpty() {
    return this._emitted.length === 0;
  }
  get isNested() {
    return this._emitted !== this._currentEmitTarget;
  }
  get source() {
    return this._emitted;
  }
  pushItem(e) {
    this._currentEmitTarget.push(e);
    this._preventBlankLine = false;
  }
  emitNewline() {
    const e = (0, a.newline)();
    this.pushItem(e);
    this._lastNewline = e;
  }
  emitItem(e) {
    if (!this.isEmpty) {
      for (let e = 0; e < this._numBlankLinesNeeded; e++) {
        this.emitNewline();
      }
    }
    this._numBlankLinesNeeded = 0;
    this.pushItem(e);
  }
  containsItem(e) {
    return this._currentEmitTarget.find((t) => e === t) !== undefined;
  }
  ensureBlankLine(e) {
    if (!this._preventBlankLine) {
      this._numBlankLinesNeeded = Math.max(this._numBlankLinesNeeded, e);
    }
  }
  preventBlankLine() {
    this._numBlankLinesNeeded = 0;
    this._preventBlankLine = true;
  }
  changeIndent(e) {
    if (this._lastNewline === undefined) {
      return (0, o.panic)('Cannot change indent for the first line');
    }
    this._lastNewline.indentationChange += e;
  }
}
exports.Renderer = class {
  constructor(e, t) {
    this.targetLanguage = e;
    this.emitTable = (e) => {
      if (e.length === 0) {
        return;
      }
      const t = e.map((e) => e.map((e) => (0, a.sourcelikeToSource)(e)));
      this._emitContext.emitItem({
        kind: 'table',
        table: t
      });
      this._emitContext.emitNewline();
    };
    this.typeGraph = t.typeGraph;
    this.leadingComments = t.leadingComments;
    this._finishedFiles = new Map();
    this._finishedEmitContexts = new Map();
    this._emitContext = new u();
  }
  ensureBlankLine(e = 1) {
    this._emitContext.ensureBlankLine(e);
  }
  preventBlankLine() {
    this._emitContext.preventBlankLine();
  }
  emitItem(e) {
    this._emitContext.emitItem(e);
  }
  emitItemOnce(e) {
    return !this._emitContext.containsItem(e) && (this.emitItem(e), true);
  }
  emitLineOnce(...e) {
    let t = true;
    if (e.length === 1) {
      t = this.emitItemOnce(e[0]);
    } else if (e.length > 1) {
      t = this.emitItemOnce(e);
    }
    if (t) {
      this._emitContext.emitNewline();
    }
  }
  emitLine(...e) {
    if (e.length === 1) {
      this._emitContext.emitItem(e[0]);
    } else if (e.length > 1) {
      this._emitContext.emitItem(e);
    }
    this._emitContext.emitNewline();
  }
  emitMultiline(e) {
    const t = e.split('\n');
    const n = t.length;
    if (n === 0) {
      return;
    }
    this.emitLine(t[0]);
    let i = 0;
    for (let e = 1; e < n; e++) {
      const n = t[e];
      const { indent: r, text: a } = c(n);
      (0, o.assert)(r % 4 == 0, 'Indentation is not a multiple of 4.');
      if (a !== null) {
        const e = r / 4;
        this.changeIndent(e - i);
        i = e;
        this.emitLine(a);
      } else {
        this._emitContext.emitNewline();
      }
    }
    if (i !== 0) {
      this.changeIndent(-i);
    }
  }
  gatherSource(e) {
    const t = this._emitContext;
    this._emitContext = new u();
    e();
    (0, o.assert)(!this._emitContext.isNested, 'emit context not restored correctly');
    const n = this._emitContext.source;
    this._emitContext = t;
    return n;
  }
  emitGatheredSource(e) {
    for (const t of e) {
      this._emitContext.emitItem(t);
    }
  }
  emitAnnotated(e, t) {
    const n = this.gatherSource(t);
    const i = (0, a.sourcelikeToSource)(n);
    this._emitContext.emitItem((0, a.annotated)(e, i));
  }
  emitIssue(e, t) {
    this.emitAnnotated(new s.IssueAnnotationData(e), t);
  }
  changeIndent(e) {
    this._emitContext.changeIndent(e);
  }
  iterableForEach(e, t) {
    const n = Array.from(e);
    let r = true;
    for (const [e, a] of (0, i.iterableEnumerate)(n)) {
      t(a, n.length === 1 ? 'only' : r ? 'first' : e === n.length - 1 ? 'last' : 'middle');
      r = false;
    }
  }
  forEach(e, t, n, i) {
    let r = false;
    this.iterableForEach(e, ([e, a], s) => {
      if (s === 'only' || s === 'first') {
        this.ensureBlankLine(n);
      } else {
        this.ensureBlankLine(t);
      }
      i(a, e, s);
      r = true;
    });
    return r;
  }
  forEachWithBlankLines(e, t, n) {
    a = t;
    const { position: i, count: r } = Array.isArray(a)
      ? {
          position: a[0],
          count: a[1]
        }
      : {
          position: a,
          count: 1
        };
    var a;
    const s = ['interposing', 'leading-and-interposing'].indexOf(i) >= 0;
    const o = ['leading', 'leading-and-interposing'].indexOf(i) >= 0;
    return this.forEach(e, s ? r : 0, o ? r : 0, n);
  }
  indent(e) {
    this.changeIndent(1);
    e();
    this.changeIndent(-1);
  }
  assignNames() {
    return (0, r.assignNames)(this.setUpNaming());
  }
  initializeEmitContextForFilename(e) {
    if (this._finishedEmitContexts.has(e.toLowerCase())) {
      const t = this._finishedEmitContexts.get(e.toLowerCase());
      if (t !== undefined) {
        this._emitContext = t;
      }
    }
  }
  finishFile(e) {
    this._finishedFiles.has(e);
    const t = (0, a.sourcelikeToSource)(this._emitContext.source);
    this._finishedFiles.set(e, t);
    this._finishedEmitContexts.set(e.toLowerCase(), this._emitContext);
    this._emitContext = new u();
  }
  render(e) {
    this._names = this.assignNames();
    this.emitSource(e);
    if (!this._emitContext.isEmpty) {
      this.finishFile(e);
    }
    return {
      sources: this._finishedFiles,
      names: this._names
    };
  }
  get names() {
    if (this._names === undefined) {
      return (0, o.panic)('Names accessed before they were assigned');
    } else {
      return this._names;
    }
  }
};
