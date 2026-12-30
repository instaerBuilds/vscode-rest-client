const sharedConstants = require('./shared-constants.js');
var win = window;
exports.getVariableSpan = function (e, t, n = false) {
  if (n) {
    return "<span class='env-var'>$1</span>";
  } else {
    return `<span class='env-var' title='${((o = t?.value), o ? o.replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/'/g, '&#39;').replace(/\$/g, '&#36;') : '')} &#013;(Env: ${t?.envName || ''})'>{{${(0, sharedConstants.escapeAngleBrackets)(e)}}}</span>`;
  }
  var o;
};
exports.getCaretOffset = function (e) {
  try {
    const t = win.getSelection().getRangeAt(0);
    const n = t.cloneRange();
    n.selectNodeContents(e);
    n.setEnd(t.endContainer, t.endOffset);
    return n.toString().length;
  } catch (e) {
    return -1;
  }
};
exports.restoreCaret = function e(t, n) {
  let i = n.childNodes;
  for (const n of i) {
    if (n.nodeType == Node.TEXT_NODE) {
      if (n.length >= t) {
        const e = document.createRange();
        const i = window.getSelection();
        e.setStart(n, t);
        e.collapse(true);
        i.removeAllRanges();
        i.addRange(e);
        return -1;
      }
      t -= n.length;
    } else if ((t = e(t, n)) < 0) {
      return t;
    }
  }
  return t;
};
