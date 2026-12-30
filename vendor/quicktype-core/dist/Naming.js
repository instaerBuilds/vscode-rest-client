Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.assignNames =
  exports.keywordNamespace =
  exports.DependencyName =
  exports.AssociatedName =
  exports.SimpleName =
  exports.FixedName =
  exports.Name =
  exports.funPrefixNamer =
  exports.Namer =
  exports.Namespace =
    undefined;
const i = require('collection-utils');
const r = require('./support/Support.js');
class a {
  constructor(e, t, n, i) {
    this._children = new Set();
    this._members = new Set();
    this.forbiddenNamespaces = new Set(n);
    this.additionalForbidden = new Set(i);
    if (t !== undefined) {
      t.addChild(this);
    }
  }
  addChild(e) {
    this._children.add(e);
  }
  get children() {
    return this._children;
  }
  get members() {
    return this._members;
  }
  get forbiddenNameds() {
    return (0, i.setUnion)(
      this.additionalForbidden,
      ...Array.from(this.forbiddenNamespaces).map((e) => e.members)
    );
  }
  add(e) {
    this._members.add(e);
    return e;
  }
}
exports.Namespace = a;
class s {
  constructor(e, t, n) {
    this.name = e;
    this.nameStyle = t;
    this._prefixes = new Set(n);
  }
  assignNames(e, t, n) {
    const a = new Set(t);
    const s = Array.from(n);
    (0, r.assert)(s.length > 0, "Number of names can't be less than 1");
    const o = new Map();
    let c = [];
    for (const t of s) {
      const n = t.proposeUnstyledNames(e);
      const r = t.namingFunction;
      const u = (0, i.iterableFind)(
        n,
        (n) =>
          !a.has(r.nameStyle(n)) && s.every((i) => i === t || !i.proposeUnstyledNames(e).has(n))
      );
      if (u !== undefined) {
        const e = r.nameStyle(u);
        const n = t.nameAssignments(a, e);
        if (n !== null) {
          (0, i.mapMergeInto)(o, n);
          (0, i.setUnionInto)(a, n.values());
          continue;
        }
      }
      c.push(t);
    }
    let u = this._prefixes.values();
    let l = 1;
    for (const t of c) {
      const n = (0, r.defined)((0, i.iterableFirst)(t.proposeUnstyledNames(e)));
      while (true) {
        let e;
        const { done: r, value: s } = u.next();
        if (r) {
          e = `${n}_${l.toString()}`;
          l++;
        } else {
          e = `${s}_${n}`;
        }
        const c = t.namingFunction.nameStyle(e);
        const p = t.nameAssignments(a, c);
        if (p !== null) {
          (0, i.mapMergeInto)(o, p);
          (0, i.setUnionInto)(a, p.values());
          break;
        }
      }
    }
    return o;
  }
}
exports.Namer = s;
const o = [
  'Purple',
  'Fluffy',
  'Tentacled',
  'Sticky',
  'Indigo',
  'Indecent',
  'Hilarious',
  'Ambitious',
  'Cunning',
  'Magenta',
  'Frisky',
  'Mischievous',
  'Braggadocious'
];
exports.funPrefixNamer = function (e, t) {
  return new s(e, t, o);
};
class c {
  constructor(e, t) {
    this._namingFunction = e;
    this.order = t;
    this._associates = new Set();
  }
  addAssociate(e) {
    this._associates.add(e);
  }
  isFixed() {
    return this instanceof u;
  }
  get namingFunction() {
    return (0, r.defined)(this._namingFunction);
  }
  firstProposedName(e) {
    return (0, r.defined)((0, i.iterableFirst)(this.proposeUnstyledNames(e)));
  }
  nameAssignments(e, t) {
    if (e.has(t)) {
      return null;
    }
    const n = new Map([[this, t]]);
    for (const i of this._associates) {
      const r = i.getName(t);
      if (e.has(r)) {
        return null;
      }
      n.set(i, r);
    }
    return n;
  }
}
exports.Name = c;
class u extends c {
  constructor(e) {
    super(undefined, 0);
    this._fixedName = e;
  }
  get dependencies() {
    return [];
  }
  addAssociate(e) {
    return (0, r.panic)('Cannot add associates to fixed names');
  }
  get fixedName() {
    return this._fixedName;
  }
  proposeUnstyledNames(e) {
    return (0, r.panic)('Only fixedName should be called on FixedName.');
  }
}
exports.FixedName = u;
exports.SimpleName = class extends c {
  constructor(e, t, n) {
    super(t, n);
    this._unstyledNames = new Set(e);
  }
  get dependencies() {
    return [];
  }
  proposeUnstyledNames(e) {
    return this._unstyledNames;
  }
};
exports.AssociatedName = class extends c {
  constructor(e, t, n) {
    super(undefined, t);
    this._sponsor = e;
    this.getName = n;
  }
  get dependencies() {
    return [this._sponsor];
  }
  proposeUnstyledNames(e) {
    return (0, r.panic)('AssociatedName must be assigned via its sponsor');
  }
};
function l(e) {
  return (0, i.setUnion)(e, ...Array.from((0, i.setMap)(e, (e) => l(e.children))));
}
exports.DependencyName = class extends c {
  constructor(e, t, n) {
    super(e, t);
    this._proposeUnstyledName = n;
    const i = [];
    n((e) => {
      i.push(e);
      return '0xDEADBEEF';
    });
    this._dependencies = new Set(i);
  }
  get dependencies() {
    return Array.from(this._dependencies);
  }
  proposeUnstyledNames(e) {
    return new Set([
      this._proposeUnstyledName((t) => {
        (0, r.assert)(this._dependencies.has(t), 'DependencyName proposer is not pure');
        return (0, r.defined)(e.get(t));
      })
    ]);
  }
};
exports.keywordNamespace = function (e, t) {
  const n = new a(e, undefined, [], []);
  for (const e of t) {
    n.add(new u(e));
  }
  return n;
};
class p {
  constructor(e) {
    this._names = new Map();
    this._namedsForName = new Map();
    this.isReadyToBeNamed = (e) =>
      !this._names.has(e) && e.dependencies.every((e) => this._names.has(e));
    this.isConflicting = (e, t) => {
      const n = this._namedsForName.get(t);
      if (n === undefined) {
        return false;
      }
      for (const t of n) {
        if (e.members.has(t) || e.forbiddenNameds.has(t)) {
          return true;
        }
      }
      return false;
    };
    this.assign = (e, t, n) => {
      (0, r.assert)(!this.names.has(e), `Name "${n}" assigned twice`);
      (0, r.assert)(!this.isConflicting(t, n), `Assigned name "${n}" conflicts`);
      this._names.set(e, n);
      let i = this._namedsForName.get(n);
      if (i === undefined) {
        i = new Set();
        this._namedsForName.set(n, i);
      }
      i.add(e);
    };
    this.namespaces = l(e);
  }
  get names() {
    return this._names;
  }
  areForbiddensFullyNamed(e) {
    return (0, i.iterableEvery)(e.forbiddenNameds, (e) => this._names.has(e));
  }
}
exports.assignNames = function (e) {
  const t = new p(e);
  for (const e of t.namespaces) {
    for (const n of e.members) {
      if (n.isFixed()) {
        t.assign(n, e, n.fixedName);
      }
    }
  }
  while (true) {
    const e = (0, i.setFilter)(t.namespaces, (e) => t.areForbiddensFullyNamed(e));
    const n = (0, i.iterableFind)(e, (e) => (0, i.iterableSome)(e.members, t.isReadyToBeNamed));
    if (n === undefined) {
      return t.names;
    }
    const r = (0, i.setUnion)(n.members, n.forbiddenNameds);
    let a = (0, i.setFilterMap)(r, (e) => t.names.get(e));
    while (true) {
      const e = (0, i.setFilter)(n.members, t.isReadyToBeNamed);
      const r = (0, i.iterableMinBy)(e, (e) => e.order);
      if (r === undefined) {
        break;
      }
      const s = r.order;
      const o = (0, i.setFilter)(e, (e) => e.order === s);
      const c = (0, i.setGroupBy)(o, (e) => e.namingFunction);
      for (const [e, r] of c) {
        const s = (0, i.setGroupBy)(r, (e) =>
          e.namingFunction.nameStyle(e.firstProposedName(t.names))
        );
        for (const [, r] of s) {
          const s = e.assignNames(t.names, a, r);
          for (const [e, i] of s) {
            t.assign(e, n, i);
          }
          (0, i.setUnionInto)(a, s.values());
        }
      }
    }
  }
};
