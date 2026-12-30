(function () {
  var e = document;
  let t = 'active';
  let n = 'default-tab';
  let o = '.tabs-header';
  let a = '.tabs';
  let r = '.tabs-container';
  let _ = 'none';
  let i = 'flex';
  e.querySelectorAll(r).forEach((e) =>
    (function (e) {
      const r = e.querySelector(o);
      const l = e.querySelector(a);
      const c = [...r.children];
      const d = [...l.children];
      d.forEach((e) => (e.style.display = _));
      let s = -1;
      function u(e) {
        if (s > -1) {
          d[s].style.display = _;
          c[s].classList.remove(t);
        }
        d[e].style.display = i;
        c[e].classList.add(t);
        s = e;
      }
      let $ = c.findIndex((e) => e.classList.contains(n));
      $ = $ === -1 ? 0 : $;
      u($);
      c.forEach((e, t) => (e.onclick = (e) => u(t)));
    })(e),
  );
})();
