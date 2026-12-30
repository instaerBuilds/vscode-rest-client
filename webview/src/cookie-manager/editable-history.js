const envVarHelpers = require('./env-var-helpers.js');
const domUtils = require('./dom-utils.js');
const inputEvent = new Event(domUtils.EventName.Input, {
  bubbles: true,
});
class EditableHistory {
  static insertText(e) {
    if (!e) {
      return;
    }
    const t = document.getSelection()?.getRangeAt(0);
    t?.deleteContents();
    const n = document.createTextNode(e);
    t?.insertNode(n);
    t?.selectNodeContents(n);
    t?.collapse(false);
    const i = window.getSelection();
    i?.removeAllRanges();
    if (t) {
      i?.addRange(t);
    }
  }
  static getClipboardText(e) {
    return (e.originalEvent || e).clipboardData
      .getData('text/plain')
      .replace(/\r/g, '')
      .replace(/\n/g, ' ')
      .replace(/\s\s+/g, ' ')
      .trim();
  }
  static onPaste(e, t) {
    let n = e.target;
    if (
      (0, domUtils.matchesSelector)(n, domUtils.EditorConstants.InputEditable)
    ) {
      e.preventDefault();
      let r = this.getClipboardText(e);
      if (!r) {
        return;
      }
      EditableHistory.saveState(n, n.innerHTML);
      this.insertText(r);
      let s = (0, envVarHelpers.getCaretOffset)(n);
      t(n);
      if (s >= 0) {
        (0, envVarHelpers.restoreCaret)(s, n);
      }
      if (
        (0, domUtils.matchesSelector)(n, domUtils.EditorConstants.InputEditable)
      ) {
        n.dispatchEvent(inputEvent);
      }
    }
  }
  static onKeyDown(e) {
    let t = e.target;
    if (
      (!e.ctrlKey && !e.metaKey) ||
      (e.code !== domUtils.EditorConstants.KeyZ &&
        e.code !== domUtils.EditorConstants.KeyY) ||
      e.shiftKey
    ) {
      if (
        (!e.ctrlKey && !e.metaKey) ||
        (e.code !== domUtils.EditorConstants.KeyZ &&
          e.code !== domUtils.EditorConstants.KeyY) ||
        !e.shiftKey
      ) {
        if (!e.ctrlKey && !e.metaKey) {
          if (t.matchesSelector(domUtils.EditorConstants.InputEditable)) {
            EditableHistory.saveState(t, t.innerHTML);
          }
        }
      } else {
        e.preventDefault();
        e.stopPropagation();
        n = EditableHistory.redo(t);
        if (
          (0, domUtils.matchesSelector)(
            t,
            domUtils.EditorConstants.InputEditable,
          ) &&
          n
        ) {
          t.dispatchEvent(inputEvent);
        }
      }
    } else {
      e.preventDefault();
      e.stopPropagation();
      var n = EditableHistory.undo(t);
      if (
        (0, domUtils.matchesSelector)(
          t,
          domUtils.EditorConstants.InputEditable,
        ) &&
        n
      ) {
        t.dispatchEvent(inputEvent);
      }
    }
  }
  static register(e) {
    (0, domUtils.addEventListener)(domUtils.EventName.KeyDown, this.onKeyDown);
    (0, domUtils.addEventListener)(
      domUtils.EditorConstants.Paste,
      (t) => {
        this.onPaste(t, e);
      },
      window,
    );
  }
  static saveState(e, t) {
    let n = this.entries.find((t) => t.element === e);
    if (n) {
      n.state.undoStack.push(t);
    } else {
      let n = {
        element: e,
        state: {
          undoStack: [t],
          redoStack: [],
        },
      };
      this.entries.push(n);
    }
  }
  static undo(e) {
    let t = this.entries.find((t) => t.element === e);
    if (t) {
      let n = t.state;
      if (n.undoStack.length > 0) {
        n.redoStack.push(e.innerHTML);
        let t = n.undoStack.pop();
        e.innerHTML = t ?? '';
        this.moveCursorToEnd(e);
        e.focus();
        return true;
      }
    }
    return false;
  }
  static redo(e) {
    let t = this.entries.find((t) => t.element === e);
    if (t) {
      let n = t.state;
      if (n.redoStack.length > 0) {
        n.undoStack.push(e.innerHTML);
        let t = n.redoStack.pop();
        e.innerHTML = t ?? '';
        this.moveCursorToEnd(e);
        e.focus();
        return true;
      }
    }
    return false;
  }
  static moveCursorToEnd(e) {
    const t = document.createRange();
    const n = window.getSelection();
    t.setStart(e, e.childNodes.length);
    t.collapse(true);
    n?.removeAllRanges();
    n?.addRange(t);
  }
}
exports.default = EditableHistory;
EditableHistory.entries = [];
