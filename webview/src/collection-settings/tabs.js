(function () {
  var doc = document;
  let ActiveClass = 'active';
  let NoneDisplay = 'none';
  doc.querySelectorAll('.tabs-container').forEach((e) =>
    (function (e) {
      const o = e.querySelector('.tabs-header');
      const i = e.querySelector('.tabs');
      const a = [...o.children];
      const r = [...i.children];
      r.forEach((e) => (e.style.display = NoneDisplay));
      let l = -1;
      function c(e) {
        if (l > -1) {
          r[l].style.display = NoneDisplay;
          a[l].classList.remove(ActiveClass);
        }
        r[e].style.display = 'flex';
        a[e].classList.add(ActiveClass);
        l = e;
      }
      let s = a.findIndex((e) => e.classList.contains('default-tab'));
      s = s === -1 ? 0 : s;
      c(s);
      a.forEach((e, t) => (e.onclick = (e) => c(t)));
    })(e),
  );
})();
