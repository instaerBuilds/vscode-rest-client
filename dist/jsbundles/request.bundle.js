/* eslint-disable */
// GENERATED from webview/src by webview/build.cjs - do not edit.
(function () {
  var t = document;
  let n = 'active';
  let e = 'default-tab';
  let r = '.tabs-header';
  let i = '.tabs';
  let o = '.tabs-container';
  let u = 'none';
  let a = 'flex';
  t.querySelectorAll(o).forEach((t) =>
    (function (t) {
      const o = t.querySelector(r);
      const c = t.querySelector(i);
      const s = [...o.children];
      const f = [...c.children];
      f.forEach((t) => (t.style.display = u));
      let l = -1;
      function h(t) {
        if (l > -1) {
          f[l].style.display = u;
          s[l].classList.remove(n);
        }
        f[t].style.display = a;
        s[t].classList.add(n);
        l = t;
      }
      let d = s.findIndex((t) => t.classList.contains(e));
      d = d === -1 ? 0 : d;
      h(d);
      s.forEach((t, n) => (t.onclick = (t) => h(n)));
    })(t),
  );
})();

// Split.js (https://github.com/nathanbuchar/split.js): the split-panes library used by the request panel.
// This is the minified build that the published extension shipped inline, only reformatted; the short
// identifiers inside are the minifier's output and are kept as they are (third-party code).
(function (t, n) {
  if (typeof exports == 'object' && typeof module != 'undefined') {
    module.exports = n();
  } else if (typeof define == 'function' && define.amd) {
    define(n);
  } else {
    (t = typeof globalThis != 'undefined' ? globalThis : t || self).Split = n();
  }
})(this, function () {
  'use strict';

  var t = typeof window != 'undefined' ? window : null;
  var n = t === null;
  var e = n ? undefined : t.document;
  var r = 'addEventListener';
  var i = 'removeEventListener';
  var o = 'getBoundingClientRect';
  var u = '_a';
  var a = '_b';
  var c = '_c';
  var s = 'horizontal';
  function f() {
    return false;
  }
  var l = n
    ? 'calc'
    : ['', '-webkit-', '-moz-', '-o-']
        .filter(function (t) {
          var n = e.createElement('div');
          n.style.cssText = 'width:' + t + 'calc(9px)';
          return !!n.style.length;
        })
        .shift() + 'calc';
  function h(t) {
    return typeof t == 'string' || t instanceof String;
  }
  function d(t) {
    if (h(t)) {
      var n = e.querySelector(t);
      if (!n) {
        throw new Error('Selector ' + t + ' did not match a DOM element');
      }
      return n;
    }
    return t;
  }
  function v(t, n, e) {
    var r = t[n];
    if (r !== undefined) {
      return r;
    } else {
      return e;
    }
  }
  function g(t, n, e, r) {
    if (n) {
      if (r === 'end') {
        return 0;
      }
      if (r === 'center') {
        return t / 2;
      }
    } else if (e) {
      if (r === 'start') {
        return 0;
      }
      if (r === 'center') {
        return t / 2;
      }
    }
    return t;
  }
  function m(t, n) {
    var r = e.createElement('div');
    r.className = 'gutter gutter-' + n;
    return r;
  }
  function p(t, n, e) {
    var r = {};
    if (h(n)) {
      r[t] = n;
    } else {
      r[t] = l + '(' + n + '% - ' + e + 'px)';
    }
    return r;
  }
  function y(t, n) {
    var e;
    (e = {})[t] = n + 'px';
    return e;
  }
  return function (l, h = {}) {
    if (n) {
      return {};
    }
    var z;
    var S;
    var w;
    var b;
    var x;
    var M;
    var A = l;
    if (Array.from) {
      A = Array.from(A);
    }
    var E = d(A[0]).parentNode;
    var O = getComputedStyle ? getComputedStyle(E) : null;
    var C = O ? O.flexDirection : null;
    var D =
      v(h, 'sizes') ||
      A.map(function () {
        return 100 / A.length;
      });
    var j = v(h, 'minSize', 100);
    var F = Array.isArray(j)
      ? j
      : A.map(function () {
          return j;
        });
    var T = v(h, 'maxSize', Infinity);
    var W = Array.isArray(T)
      ? T
      : A.map(function () {
          return T;
        });
    var _ = v(h, 'expandToMin', false);
    var q = v(h, 'gutterSize', 10);
    var L = v(h, 'gutterAlign', 'center');
    var k = v(h, 'snapOffset', 30);
    var B = Array.isArray(k)
      ? k
      : A.map(function () {
          return k;
        });
    var H = v(h, 'dragInterval', 1);
    var I = v(h, 'direction', s);
    var R = v(h, 'cursor', I === s ? 'col-resize' : 'row-resize');
    var X = v(h, 'gutter', m);
    var Y = v(h, 'elementStyle', p);
    var G = v(h, 'gutterStyle', y);
    function J(t, n, e, r) {
      var i = Y(z, n, e, r);
      Object.keys(i).forEach(function (n) {
        t.style[n] = i[n];
      });
    }
    function K() {
      return M.map(function (t) {
        return t.size;
      });
    }
    function N(t) {
      if ('touches' in t) {
        return t.touches[0][S];
      } else {
        return t[S];
      }
    }
    function P(t) {
      var n = M[this.a];
      var e = M[this.b];
      var r = n.size + e.size;
      n.size = (t / this.size) * r;
      e.size = r - (t / this.size) * r;
      J(n.element, n.size, this[a], n.i);
      J(e.element, e.size, this[c], e.i);
    }
    function Q(t) {
      var n;
      var e = M[this.a];
      var r = M[this.b];
      if (this.dragging) {
        n = N(t) - this.start + (this[a] - this.dragOffset);
        if (H > 1) {
          n = Math.round(n / H) * H;
        }
        if (n <= e.minSize + e.snapOffset + this[a]) {
          n = e.minSize + this[a];
        } else if (n >= this.size - (r.minSize + r.snapOffset + this[c])) {
          n = this.size - (r.minSize + this[c]);
        }
        if (n >= e.maxSize - e.snapOffset + this[a]) {
          n = e.maxSize + this[a];
        } else if (n <= this.size - (r.maxSize - r.snapOffset + this[c])) {
          n = this.size - (r.maxSize + this[c]);
        }
        P.call(this, n);
        v(h, 'onDrag', f)(K());
      }
    }
    function U() {
      var t = M[this.a].element;
      var n = M[this.b].element;
      var e = t[o]();
      var r = n[o]();
      this.size = e[z] + r[z] + this[a] + this[c];
      this.start = e[w];
      this.end = e[b];
    }
    function V(t) {
      var n = (function (t) {
        if (!getComputedStyle) {
          return null;
        }
        var n = getComputedStyle(t);
        if (!n) {
          return null;
        }
        var e = t[x];
        if (e === 0) {
          return null;
        } else {
          return (e -=
            I === s
              ? parseFloat(n.paddingLeft) + parseFloat(n.paddingRight)
              : parseFloat(n.paddingTop) + parseFloat(n.paddingBottom));
        }
      })(E);
      if (n === null) {
        return t;
      }
      if (
        F.reduce(function (t, n) {
          return t + n;
        }, 0) > n
      ) {
        return t;
      }
      var e = 0;
      var r = [];
      var i = t.map(function (i, o) {
        var u = (n * i) / 100;
        var a = g(q, o === 0, o === t.length - 1, L);
        var c = F[o] + a;
        if (u < c) {
          e += c - u;
          r.push(0);
          return c;
        } else {
          r.push(u - c);
          return u;
        }
      });
      if (e === 0) {
        return t;
      } else {
        return i.map(function (t, i) {
          var o = t;
          if (e > 0 && r[i] - e > 0) {
            var u = Math.min(e, r[i] - e);
            e -= u;
            o = t - u;
          }
          return (o / n) * 100;
        });
      }
    }
    function Z() {
      var n = this;
      var r = M[n.a].element;
      var o = M[n.b].element;
      if (n.dragging) {
        v(h, 'onDragEnd', f)(K());
      }
      n.dragging = false;
      t[i]('mouseup', n.stop);
      t[i]('touchend', n.stop);
      t[i]('touchcancel', n.stop);
      t[i]('mousemove', n.move);
      t[i]('touchmove', n.move);
      n.stop = null;
      n.move = null;
      r[i]('selectstart', f);
      r[i]('dragstart', f);
      o[i]('selectstart', f);
      o[i]('dragstart', f);
      r.style.userSelect = '';
      r.style.webkitUserSelect = '';
      r.style.MozUserSelect = '';
      r.style.pointerEvents = '';
      o.style.userSelect = '';
      o.style.webkitUserSelect = '';
      o.style.MozUserSelect = '';
      o.style.pointerEvents = '';
      n.gutter.style.cursor = '';
      n.parent.style.cursor = '';
      e.body.style.cursor = '';
    }
    function $(n) {
      if (!('button' in n) || n.button === 0) {
        var i = this;
        var o = M[i.a].element;
        var u = M[i.b].element;
        if (!i.dragging) {
          v(h, 'onDragStart', f)(K());
        }
        n.preventDefault();
        i.dragging = true;
        i.move = Q.bind(i);
        i.stop = Z.bind(i);
        t[r]('mouseup', i.stop);
        t[r]('touchend', i.stop);
        t[r]('touchcancel', i.stop);
        t[r]('mousemove', i.move);
        t[r]('touchmove', i.move);
        o[r]('selectstart', f);
        o[r]('dragstart', f);
        u[r]('selectstart', f);
        u[r]('dragstart', f);
        o.style.userSelect = 'none';
        o.style.webkitUserSelect = 'none';
        o.style.MozUserSelect = 'none';
        o.style.pointerEvents = 'none';
        u.style.userSelect = 'none';
        u.style.webkitUserSelect = 'none';
        u.style.MozUserSelect = 'none';
        u.style.pointerEvents = 'none';
        i.gutter.style.cursor = R;
        i.parent.style.cursor = R;
        e.body.style.cursor = R;
        U.call(i);
        i.dragOffset = N(n) - i.end;
      }
    }
    if (I === s) {
      z = 'width';
      S = 'clientX';
      w = 'left';
      b = 'right';
      x = 'clientWidth';
    } else if (I === 'vertical') {
      z = 'height';
      S = 'clientY';
      w = 'top';
      b = 'bottom';
      x = 'clientHeight';
    }
    D = V(D);
    var tt = [];
    function nt(t) {
      var n = t.i === tt.length;
      var e = n ? tt[t.i - 1] : tt[t.i];
      U.call(e);
      var r = n ? e.size - t.minSize - e[c] : t.minSize + e[a];
      P.call(e, r);
    }
    (M = A.map(function (t, n) {
      var e;
      var i = {
        element: d(t),
        size: D[n],
        minSize: F[n],
        maxSize: W[n],
        snapOffset: B[n],
        i: n,
      };
      if (
        n > 0 &&
        (((e = {
          a: n - 1,
          b: n,
          dragging: false,
          direction: I,
          parent: E,
        })[a] = g(q, n - 1 == 0, false, L)),
        (e[c] = g(q, false, n === A.length - 1, L)),
        C === 'row-reverse' || C === 'column-reverse')
      ) {
        var o = e.a;
        e.a = e.b;
        e.b = o;
      }
      if (n > 0) {
        var s = X(n, I, i.element);
        (function (t, n, e) {
          var r = G(z, n, e);
          Object.keys(r).forEach(function (n) {
            t.style[n] = r[n];
          });
        })(s, q, n);
        e[u] = $.bind(e);
        s[r]('mousedown', e[u]);
        s[r]('touchstart', e[u]);
        E.insertBefore(s, i.element);
        e.gutter = s;
      }
      J(i.element, i.size, g(q, n === 0, n === A.length - 1, L), n);
      if (n > 0) {
        tt.push(e);
      }
      return i;
    })).forEach(function (t) {
      var n = t.element[o]()[z];
      if (n < t.minSize) {
        if (_) {
          nt(t);
        } else {
          t.minSize = n;
        }
      }
    });
    return {
      setSizes: function (t) {
        var n = V(t);
        n.forEach(function (t, e) {
          if (e > 0) {
            var r = tt[e - 1];
            var i = M[r.a];
            var o = M[r.b];
            i.size = n[e - 1];
            o.size = t;
            J(i.element, i.size, r[a], i.i);
            J(o.element, o.size, r[c], o.i);
          }
        });
      },
      getSizes: K,
      collapse: function (t) {
        nt(M[t]);
      },
      destroy: function (t, n) {
        tt.forEach(function (e) {
          if (n !== true) {
            e.parent.removeChild(e.gutter);
          } else {
            e.gutter[i]('mousedown', e[u]);
            e.gutter[i]('touchstart', e[u]);
          }
          if (t !== true) {
            var r = Y(z, e.a.size, e[a]);
            Object.keys(r).forEach(function (t) {
              M[e.a].element.style[t] = '';
              M[e.b].element.style[t] = '';
            });
          }
        });
      },
      parent: E,
      pairs: tt,
    };
  };
});

(function () {
  var t;
  var n;
  var e = document;
  var r = window;
  const i = new Event('panel-resized');
  let o = 'resize';
  let u = 'v-layout';
  let a = 'top-bottom';
  let c = '#req-left';
  let s = '#req-right';
  let f = 'horizontal';
  let l = 'vertical';
  let h = 'ns-resize';
  let d = 'ew-resize';
  function v(r) {
    let o = f;
    let u = d;
    if (n !== r) {
      n = r;
      if (r) {
        o = l;
        u = h;
      }
      if (t) {
        t.destroy();
      }
      t = Split([c, s], {
        gutterSize: 1,
        direction: o,
        cursor: u,
        minSize: 30,
        expandToMin: true,
        onDragEnd: function () {
          e.dispatchEvent(i);
        },
      });
    }
  }
  try {
    let t = r.innerWidth < vWidthMax;
    let n = e.body.classList.contains(u);
    v(t || n);
  } catch (t) {}
  r.addEventListener(o, function () {
    let t = r.innerWidth < vWidthMax;
    if (!e.body.classList.contains(a)) {
      if (t) {
        e.body.classList.add(u);
      } else {
        e.body.classList.remove(u);
      }
      v(t);
    }
  });
})();

