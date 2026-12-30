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
