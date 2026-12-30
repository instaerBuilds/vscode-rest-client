const utils = require('./utils.js');
const domUtils = require('./dom-utils.js');
let divTag = 'div';
let doc = document;
exports.setupAutocomplete = function (e, t) {
  const n = new Event(domUtils.EventName.Input, {
    bubbles: true,
  });
  var l;
  function c(e) {
    if (e) {
      (function (e) {
        for (var t = 0; t < e.length; t++) {
          e[t].removeClass(utils.AutocompleteClass.Active);
        }
      })(e);
      if (l >= e.length) {
        l = 0;
      }
      if (l < 0) {
        l = e.length - 1;
      }
      e[l].addClass(utils.AutocompleteClass.Active);
    }
  }
  function s(e) {
    for (
      var t = doc.getElementsByClassName(utils.AutocompleteClass.Items), n = 0;
      n < t.length;
      n++
    ) {
      if (e != t[n]) {
        t[n].parentNode?.removeChild(t[n]);
      }
    }
  }
  (0, domUtils.addEventListener)(domUtils.EventName.Input, function (c) {
    var u = c.target;
    if (u.matchesSelector(e)) {
      var d;
      var p;
      var v;
      var f = u.isContentEditable ? u.innerText : u.value;
      s(u);
      if (f) {
        l = -1;
        (d = doc.createElement(divTag)).setAttr(
          'id',
          utils.AutocompleteClass.List,
        );
        d.setAttr('class', utils.AutocompleteClass.Items);
        if (u.parentNode.hasClass('fixed')) {
          d.setAttr('style', `width: ${u.offsetWidth}px`);
        }
        u.parentNode?.appendChild(d);
        var m = 0;
        for (v = 0; v < t.length; v++) {
          var h = t[v].toLowerCase().indexOf(f.toLowerCase());
          if (h > -1) {
            if (m >= 6) {
              return;
            }
            p = doc.createElement(divTag);
            var b = t[v].substring(h, h + f.length);
            p.innerHTML = t[v].replace(b, `<strong>${b}</strong>`);
            p.innerHTML += "<input type='hidden' value='" + t[v] + "'>";
            p.addEventListener(domUtils.EventName.Click, function (e) {
              let t = this.getElementsByTagName('input')[0].value;
              if (u.isContentEditable) {
                u.innerText = t;
              } else {
                u.value = t;
              }
              u.dispatchEvent(n);
              s();
            });
            d.appendChild(p);
            m++;
          }
        }
      }
    }
  });
  (0, domUtils.addEventListener)(domUtils.EventName.KeyDown, function (t) {
    if (t.target.matchesSelector(e)) {
      var n = doc.getElementById(utils.AutocompleteClass.List);
      n &&= n.getElementsByTagName(divTag);
      if (t.key == 'ArrowDown') {
        l++;
        c(n);
      } else if (t.key == 'ArrowUp') {
        l--;
        c(n);
      } else if (t.key == 'Enter') {
        t.preventDefault();
        if (l > -1 && n) {
          n[l].click();
          t.stopImmediatePropagation();
        }
      }
    }
  });
  (0, domUtils.addEventListener)(domUtils.EventName.Click, function (e) {
    s(e.target);
  });
};
