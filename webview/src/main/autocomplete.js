const constants = require('./constants.js');
const domUtils = require('./dom-utils.js');
let a = 'div';
let r = document;
exports.setupAutocomplete = function (e, t) {
  const n = new Event(domUtils.EventName.Input, {
    bubbles: true,
  });
  var l;
  function s(e) {
    if (e) {
      (function (e) {
        for (var t = 0; t < e.length; t++) {
          e[t].removeClass(constants.AutocompleteClass.Active);
        }
      })(e);
      if (l >= e.length) {
        l = 0;
      }
      if (l < 0) {
        l = e.length - 1;
      }
      e[l].addClass(constants.AutocompleteClass.Active);
    }
  }
  function c(e) {
    for (
      var t = r.getElementsByClassName(constants.AutocompleteClass.Items),
        n = 0;
      n < t.length;
      n++
    ) {
      if (e != t[n]) {
        t[n].parentNode?.removeChild(t[n]);
      }
    }
  }
  (0, domUtils.addEventListener)(domUtils.EventName.Input, function (s) {
    var d = s.target;
    if (d.matchesSelector(e)) {
      var u;
      var p;
      var f;
      var v = d.isContentEditable ? d.innerText : d.value;
      c(d);
      if (v) {
        l = -1;
        (u = r.createElement(a)).setAttr(
          'id',
          constants.AutocompleteClass.List,
        );
        u.setAttr('class', constants.AutocompleteClass.Items);
        if (d.parentNode.hasClass('fixed')) {
          u.setAttr('style', `width: ${d.offsetWidth}px`);
        }
        d.parentNode?.appendChild(u);
        var m = 0;
        for (f = 0; f < t.length; f++) {
          var h = t[f].toLowerCase().indexOf(v.toLowerCase());
          if (h > -1) {
            if (m >= 6) {
              return;
            }
            p = r.createElement(a);
            var b = t[f].substring(h, h + v.length);
            p.innerHTML = t[f].replace(b, `<strong>${b}</strong>`);
            p.innerHTML += "<input type='hidden' value='" + t[f] + "'>";
            p.addEventListener(domUtils.EventName.Click, function (e) {
              let t = this.getElementsByTagName('input')[0].value;
              if (d.isContentEditable) {
                d.innerText = t;
              } else {
                d.value = t;
              }
              d.dispatchEvent(n);
              c();
            });
            u.appendChild(p);
            m++;
          }
        }
      }
    }
  });
  (0, domUtils.addEventListener)(domUtils.EventName.KeyDown, function (t) {
    if (t.target.matchesSelector(e)) {
      var n = r.getElementById(constants.AutocompleteClass.List);
      n &&= n.getElementsByTagName(a);
      if (t.key == 'ArrowDown') {
        l++;
        s(n);
      } else if (t.key == 'ArrowUp') {
        l--;
        s(n);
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
    c(e.target);
  });
};
