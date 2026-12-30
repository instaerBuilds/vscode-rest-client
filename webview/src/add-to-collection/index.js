(() => {
  const domUtils = require('./dom-utils.js');
  var n = (0, domUtils.querySelector)('#form-add-to-collection');
  var i = (0, domUtils.querySelector)('#form-result');
  var o = (0, domUtils.querySelector)('#req-id');
  var r = (0, domUtils.querySelector)('#req-name');
  var c = (0, domUtils.querySelector)('#req-collection');
  var u = (0, domUtils.querySelector)('#col-new');
  var s = (0, domUtils.querySelector)('#form-group-new');
  let a = window;
  let d = 'addToCollection';
  let l = 'success';
  let f = 'failed';
  let _ = 'hide';
  let m = 'error';
  let h = 'success';
  let v = 'data-name';
  let y = 'data-colid';
  let p = 'You already submitted the form, Please close it.';
  let w = 'Failed, Please fill required fields';
  let k = 'Saved successfully, You can close window now';
  let b = 'Request Failed, Unkown Error';
  let q = 'createnew';
  let g = 'submit';
  (0, domUtils.addEventListener)(
    g,
    function (n) {
      n.preventDefault();
      i.removeClass(m);
      if (i.hasClass(h)) {
        i.innerText = p;
        i.addClass(m);
        return;
      }
      if (!o.value || !c.value || !r.value || (c.value === q && !u.value)) {
        i.className = '';
        i.innerText = w;
        i.addClass(m);
        return;
      }
      var t = c.options[c.selectedIndex].getAttr(v);
      let s = c.value;
      let a = '';
      if (c.value === q) {
        t = u.value;
      } else {
        var l = c.options[c.selectedIndex].getAttr(y);
        if (l) {
          s = l;
          a = c.value;
        }
      }
      (0, domUtils.postMessage)({
        command: d,
        requestId: o.value,
        requestName: r.value,
        collectionId: s,
        folderId: a,
        collectionName: t,
      });
    },
    n,
  );
  (0, domUtils.addEventListener)(
    domUtils.EventName.Change,
    function (e) {
      if (e.target.value == q) {
        s.removeClass(_);
        u.required = true;
      } else {
        s.addClass(_);
        u.required = false;
      }
    },
    c,
  );
  (0, domUtils.addEventListener)(
    domUtils.EventName.Message,
    function (e) {
      switch (e.data.command) {
        case l:
          i.className = '';
          i.innerText = k;
          i.addClass(h);
          break;
        case f:
          i.className = '';
          i.innerText = b;
          i.addClass(m);
      }
    },
    a,
  );
})();
