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
