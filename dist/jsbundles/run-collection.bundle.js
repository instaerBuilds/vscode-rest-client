/* eslint-disable */
// GENERATED from webview/src by webview/build.cjs - do not edit.
var modules = [
/* 0: run-collection/index.js */
function (module, exports, require) {
(() => {
  const domUtils = require(1);
  let win = window;
  let doc = document;
  let dropdown = {
    Show: 'show',
    Options: 'options',
    DropdownTrigger: 'dropdown-trigger',
    DropdownContent: 'dropdown-content',
    DropdownBottom: 'dropdown-bottom',
    IdAttribute: 'data-id',
    Style: 'style',
    ContextMenuClass: 'dd-contextmenu',
  };
  function closeOtherDropdowns(t, n) {
    (0, domUtils.querySelectorAll)(`.${dropdown.DropdownContent}`).forEach(
      function (e) {
        if (e != t) {
          e.removeClass(dropdown.Show);
        }
      },
    );
    (0, domUtils.querySelectorAll)(`.${dropdown.Options}`).forEach(
      function (e) {
        if (e != n) {
          e.removeClass(dropdown.Show);
        }
      },
    );
  }
  (0, domUtils.addEventListener)(domUtils.EventName.Click, function (n) {
    let o = n.target;
    if ((0, domUtils.matchesSelector)(o, `.${dropdown.DropdownTrigger}`)) {
      let e = o.parentElement.find(`.${dropdown.DropdownContent}`);
      let n = o.closest(`.${dropdown.Options}`);
      closeOtherDropdowns(e, n);
      var i = o.getAttr(dropdown.IdAttribute);
      var s = doc.getElementById(i);
      s?.toggleClass(dropdown.Show);
      n?.toggleClass(dropdown.Show);
      if (o.hasClass(dropdown.ContextMenuClass)) {
        s?.addClass(dropdown.Show);
        n?.addClass(dropdown.Show);
        o.removeClass(dropdown.ContextMenuClass);
      } else {
        e?.setAttr(dropdown.Style, '');
      }
      if (s.getBoundingClientRect().bottom > win.innerHeight) {
        o.parentElement.addClass(dropdown.DropdownBottom);
      } else {
        o.parentElement.removeClass(dropdown.DropdownBottom);
      }
    }
    if (!(0, domUtils.matchesSelector)(o, `.${dropdown.DropdownTrigger}`)) {
      closeOtherDropdowns();
    }
  });
})();
(() => {
  const fileName = require(2);
  const commands = require(3);
  const commonUtils = require(4);
  const domUtils = require(1);
  let constants = {
    ActionButton: '#btn-action',
    AdvancedButton: '.btn-adv',
    AdvancedSection: '.adv-section',
    StopOnFailInput: '#input-stop',
    InputFile: '.input-file',
    InputFileValue: '.input-file-value',
    DataFileInput: '#input-datafile',
    Slider: '.slider',
    SliderTitle: '.slider-title',
    FolderIdAttribute: 'data-folder-id',
    ExportData: '.export-data',
    FormatAttribute: 'data-format',
    CollectionIdAttribute: 'data-col-id',
    CodeColumn: '.column-code',
    TimeColumn: '.column-time',
    TestsColumn: '.column-tests',
    RunColumn: '.column-run',
    RunSingle: '.run-single',
    SkipRequest: '.skip-req',
    Skipped: 'skipped',
    Pass: 'Pass',
    TestPass: 'test-Pass',
    TestFail: 'test-Fail',
    AutoRunAttribute: 'data-autorun',
    RowHeader: 'th',
    TableRow: '.table-row',
    Request: 'request',
    RequestName: '.req-name',
    RequestColumn: '.column-req',
    StatusCode: 'status-code',
    TestResult: 'test-result',
    Error: 'error',
    Success: 'success',
    Show: 'show',
    Hide: 'hide',
    ErrorIteration: '.error-iteration',
    MoreLink: '.link-more',
    IdAttribute: 'data-id',
    IterationAttribute: 'data-ite',
    RequestRowIdPrefix: '#req-',
    Disabled: 'disabled',
    LoaderHtml: '<div class="loader">...</div>',
    StopText: 'Stop',
    RunText: 'Run',
    IterationName: '.iteration-name',
    StoppingText: 'Stopping..',
    ErrorText: 'Error',
    ErrorOccurredText: 'Error Occurred:',
    RequestCountLabel: '#req-count',
    KeyE: 'KeyE',
    KeyL: 'KeyL',
    KeyS: 'KeyS',
    IterationsInput: '#input-iterations',
    DelayLabel: '#label-delay',
    DelayInput: '#input-delay',
    RunTypeSelect: '#select-runtype',
    ConcurrentLabel: '#label-concurrent',
    ConcurrentInput: '#input-concurrent',
    Sequential: 'sequential',
    RequestsText: 'Requests',
    Title: 'title',
    CurrentIterationText: 'Current Iteration:',
    ProcessingIterationText: 'Processing Iteration:',
    ProcessingFinishedText: 'Processing Finished:',
    IterationText: 'Iteration:',
    ResultSummary: '.result-summary',
    RequestSummary: '.request-summary',
    FileError: '.file-error',
    DeleteFile: '.delete-file',
    One: '1',
    Loader: '.loader',
    DefaultAttribute: 'data-default',
    ScrollAttribute: 'data-scroll',
    Smooth: 'smooth',
    End: 'end',
    EnabledText: 'Enabled',
    DisabledText: 'Disabled',
    True: 'true',
    Saved: 'Saved',
    SuccessText: 'Success',
    UnknownErrorText: 'Unkwon error occurred',
  };
  var win = window;
  var autoScroll = true;
  var actionButton = (0, domUtils.querySelector)(constants.ActionButton);
  var requestCountLabel = (0, domUtils.querySelector)(
    constants.RequestCountLabel,
  );
  var iterationNameLabel = (0, domUtils.querySelector)(constants.IterationName);
  var advancedSection = (0, domUtils.querySelector)(constants.AdvancedSection);
  var dataFileLabel = (0, domUtils.querySelector)(constants.InputFileValue);
  var sliderTitle = (0, domUtils.querySelector)(constants.SliderTitle);
  var slider = (0, domUtils.querySelector)(constants.Slider);
  var resultSummary = (0, domUtils.querySelector)(constants.ResultSummary);
  var requestSummary = (0, domUtils.querySelector)(constants.RequestSummary);
  var fileError = (0, domUtils.querySelector)(constants.FileError);
  var iterationsInput = (0, domUtils.querySelector)(constants.IterationsInput);
  var stopOnFailInput = (0, domUtils.querySelector)(constants.StopOnFailInput);
  var totalIterations = 1;
  function toggleRun(e) {
    var n = actionButton.getAttr(constants.CollectionIdAttribute);
    var r = actionButton.getAttr(constants.FolderIdAttribute);
    if (actionButton.hasClass(constants.Disabled)) {
      actionButton.removeClass(constants.Disabled);
      actionButton.disabled = true;
      actionButton.innerText = constants.StoppingText;
      (0, domUtils.postMessage)({
        command: commands.RunCollection.StopRun,
      });
    } else {
      actionButton.addClass(constants.Disabled);
      actionButton.innerText = constants.StopText;
      let o = getRunOptions();
      slider.max = o.iterations.toString();
      totalIterations = o.iterations;
      if (!e) {
        requestSummary.innerHTML = '';
        fileError.innerHTML = '';
        showAutoScrollState();
      }
      clearResults(e);
      let i = {
        command: commands.RunCollection.RunCollection,
        colId: n,
        folderId: r,
        its: o.iterations,
        dly: o.delay,
        dpath: o.dataFile,
        stopOnFail: o.stopOnFail,
        runType: o.runType,
        concurrent: o.concurrent,
      };
      if (e) {
        i.reqId = e;
        i.currentIte = toInt(slider.value);
      }
      (0, domUtils.postMessage)(i);
    }
  }
  function clearResults(e) {
    var t = (0, domUtils.querySelectorAll)(constants.TableRow);
    let n = Array.from(t);
    if (e) {
      n = n.filter((t) => t.getAttr(constants.IdAttribute) == e);
    }
    n.forEach((e) => {
      if (e.hasClass(constants.RowHeader)) {
        return;
      }
      e.find(constants.CodeColumn).innerHTML = '';
      let t = e.find(constants.TimeColumn);
      t.innerHTML = '';
      t.removeClass(constants.Error);
      var n = e.find(`.${constants.TestResult}`);
      if (n) {
        n.removeClass(constants.TestPass);
        n.removeClass(constants.TestFail);
        let e = n.innerText?.split('/');
        if (e?.length > 1) {
          n.innerText = `0/${e[1]}`;
        }
      }
    });
  }
  function showAutoScrollState() {
    let e = resultSummary.getAttr(constants.DefaultAttribute);
    let t = autoScroll ? constants.EnabledText : constants.DisabledText;
    resultSummary.removeClass(constants.Error);
    resultSummary.removeClass(constants.Success);
    resultSummary.innerText = `${e}: ${t}`;
  }
  function getRunOptions() {
    let e = toInt(iterationsInput.value ?? constants.One);
    let t = toInt(
      (0, domUtils.querySelector)(constants.DelayInput).value ?? '0',
    );
    let n =
      (0, domUtils.querySelector)(constants.DataFileInput).getAttr(
        constants.Title,
      ) ?? '';
    let r = (0, domUtils.querySelector)(constants.RunTypeSelect).value;
    let o = toInt(
      (0, domUtils.querySelector)(constants.ConcurrentInput).value ?? '5',
    );
    if (r == constants.Sequential) {
      r = undefined;
      o = undefined;
    }
    return {
      iterations: e,
      delay: t,
      dataFile: n,
      runType: r,
      concurrent: o,
      stopOnFail: stopOnFailInput.checked,
    };
  }
  function statusCodeHtml(e, t, n, r) {
    let _ = r ? '' : `${n}`;
    return `<b class="${e} ${constants.StatusCode}" title="${t}">${_}</b>`;
  }
  function showSummary(e) {
    if (e?.allPassed) {
      requestSummary.removeClass(constants.Error);
      requestSummary.addClass(constants.Success);
      requestSummary.innerHTML = e.message;
    } else {
      requestSummary.addClass(constants.Error);
      requestSummary.innerHTML = e?.message ?? '';
    }
  }
  function showRequestResult(e) {
    let t = e.reqId;
    let n = (0, domUtils.querySelector)(constants.RequestRowIdPrefix + t);
    if (e.error) {
      n.find(constants.CodeColumn).innerHTML = statusCodeHtml(
        constants.Error,
        `${constants.ErrorOccurredText} ${e.error}`,
        constants.ErrorText,
        e.skipped,
      );
    } else {
      if (e.skipped) {
        n.addClass(constants.Skipped);
      }
      if (e.totalTests > 0) {
        let t =
          e.passed == e.totalTests ? constants.TestPass : constants.TestFail;
        n.find(constants.TestsColumn).innerHTML = (function (e, t, n) {
          return `<div class="${constants.TestResult} ${e}">${t}/${n}</div>`;
        })(t, e.passed, e.totalTests);
      }
      n.find(constants.TimeColumn).innerHTML = e.responseTimeText ?? '';
      if (e.errorMessage) {
        n.find(constants.CodeColumn).innerHTML = statusCodeHtml(
          constants.Error,
          e.errorMessage,
          constants.ErrorText,
          e.skipped,
        );
        n.find(constants.TimeColumn)?.addClass(constants.Error);
      } else {
        let t = e.status >= 300 ? constants.Error : '';
        n.find(constants.CodeColumn).innerHTML = statusCodeHtml(
          t,
          e.statusText,
          e.status,
          e.skipped,
        );
      }
    }
  }
  function setSlider(e, t) {
    let n = t || totalIterations;
    let r = e || constants.One;
    slider.value = r;
    sliderTitle.innerHTML = `${constants.ProcessingIterationText} ${r} / ${n}`;
    if (n > 1) {
      paintSlider();
    }
  }
  function toInt(e) {
    return parseInt(e);
  }
  function paintSlider() {
    let e = slider;
    var t = ((e.value - e.min) / (e.max - e.min)) * 100;
    e.style.background =
      'linear-gradient(to right, var(--vscode-button-background) 0%, var(--vscode-button-background) ' +
      t +
      '%, var(--custom-input-border-color) ' +
      t +
      '%, var(--custom-input-border-color) 100%)';
  }
  (0, domUtils.addEventListener)(domUtils.EventName.Input, function (e) {
    let n = e.target;
    if ((0, domUtils.matchesSelector)(n, constants.Slider)) {
      sliderTitle.innerHTML = `${constants.IterationText} ${n.value} / ${totalIterations}`;
      let e = {
        command: commands.RunCollection.SelectIteration,
      };
      e.currentIte = toInt(n.value);
      (0, domUtils.postMessage)(e);
      paintSlider();
    }
  });
  (0, domUtils.addEventListener)(domUtils.EventName.Change, function (e) {
    let t = e.target;
    if ((0, domUtils.matchesSelector)(t, constants.RunTypeSelect)) {
      if (t.value == constants.Sequential) {
        (0, domUtils.querySelector)(constants.ConcurrentLabel).addClass(
          constants.Hide,
        );
        (0, domUtils.querySelector)(constants.ConcurrentInput).addClass(
          constants.Hide,
        );
        (0, domUtils.querySelector)(constants.DelayLabel).removeClass(
          constants.Hide,
        );
        (0, domUtils.querySelector)(constants.DelayInput).removeClass(
          constants.Hide,
        );
      } else {
        (0, domUtils.querySelector)(constants.ConcurrentLabel).removeClass(
          constants.Hide,
        );
        (0, domUtils.querySelector)(constants.ConcurrentInput).removeClass(
          constants.Hide,
        );
        (0, domUtils.querySelector)(constants.DelayLabel).addClass(
          constants.Hide,
        );
        (0, domUtils.querySelector)(constants.DelayInput).addClass(
          constants.Hide,
        );
      }
    }
  });
  (0, domUtils.addEventListener)(domUtils.EventName.KeyDown, function (e) {
    if (
      (!!e.ctrlKey || !!e.metaKey) &&
      e.code == constants.KeyS &&
      !e.shiftKey
    ) {
      e.preventDefault();
      (function () {
        let e = getRunOptions();
        var n = actionButton.getAttr(constants.CollectionIdAttribute);
        var r = actionButton.getAttr(constants.FolderIdAttribute);
        let o = {
          command: commands.RunCollection.SaveRunOptions,
          colId: n,
          folderId: r,
          its: e.iterations,
          dly: e.delay,
          dpath: e.dataFile,
          stopOnFail: e.stopOnFail,
          runType: e.runType,
          concurrent: e.concurrent,
        };
        (0, domUtils.postMessage)(o);
      })();
    }
    if ((e.ctrlKey || e.metaKey) && e.code == constants.KeyL && !e.shiftKey) {
      autoScroll = !autoScroll;
      let n = {
        command: commands.RunCollection.SetAutoScroll,
        autoScroll: autoScroll,
      };
      (0, domUtils.postMessage)(n);
      e.stopPropagation();
      showAutoScrollState();
    }
  });
  (0, domUtils.addEventListener)(
    domUtils.EventName.DomContentLoaded,
    function (t) {
      let n = (0, domUtils.querySelectorAll)('.' + constants.Request).length;
      requestCountLabel.innerText = `(${n.toString()})`;
      (0, domUtils.postMessage)({
        command: commonUtils.ViewCommands.ViewLoaded,
      });
      let o = dataFileLabel.getAttr(constants.Title);
      if (o) {
        let t = (0, fileName.getFileName)(o);
        dataFileLabel.value = t;
      }
      let u = resultSummary.getAttr(constants.ScrollAttribute);
      autoScroll = u === constants.True;
      showAutoScrollState();
      (0, commonUtils.addMacOsBodyClass)();
      if (actionButton.getAttr(constants.AutoRunAttribute) == 'true') {
        actionButton.click();
      }
    },
  );
  (0, domUtils.addEventListener)(domUtils.EventName.Click, function (e) {
    let n = e.target;
    if (
      ((0, domUtils.matchesSelector)(n, constants.RequestName) ||
        (0, domUtils.matchesSelector)(n, constants.RequestColumn) ||
        (0, domUtils.matchesSelector)(n, constants.CodeColumn) ||
        (0, domUtils.matchesSelector)(n, `.${constants.StatusCode}`) ||
        (0, domUtils.matchesSelector)(n, `.${constants.TestResult}`) ||
        (0, domUtils.matchesSelector)(n, constants.TestsColumn)) &&
      (o = n.closest(constants.TableRow)).hasClass(constants.Request)
    ) {
      let n = e.metaKey || e.ctrlKey;
      let r = o.getAttr(constants.IdAttribute);
      let i = actionButton.getAttr(constants.CollectionIdAttribute);
      let l = iterationNameLabel.getAttr(constants.IterationAttribute) ?? '';
      let d = {
        command: commands.RunCollection.OpenRequest,
        reqId: r,
        reload: true,
        colId: i,
        newTab: n,
        testsTab: true,
        iteration: l,
      };
      (0, domUtils.postMessage)(d);
    }
    if ((0, domUtils.matchesSelector)(n, constants.RunSingle)) {
      var o;
      let e = (o = n.closest(constants.TableRow)).getAttr(
        constants.IdAttribute,
      );
      if (e) {
        toggleRun(e);
      }
    }
    if ((0, domUtils.matchesSelector)(n, constants.SkipRequest)) {
      let e = n.closest(constants.TableRow);
      let r = e.getAttr(constants.IdAttribute);
      if (r) {
        var i = actionButton.getAttr(constants.CollectionIdAttribute);
        if (e.hasClass(constants.Skipped)) {
          e.removeClass(constants.Skipped);
        } else {
          e.addClass(constants.Skipped);
        }
        let n = {
          command: commands.RunCollection.ToggleSkipRequest,
          reqId: r,
          colId: i,
        };
        (0, domUtils.postMessage)(n);
      }
    }
    if ((0, domUtils.matchesSelector)(n, constants.ActionButton)) {
      toggleRun();
    }
    if ((0, domUtils.matchesSelector)(n, constants.AdvancedButton)) {
      advancedSection.toggleClass(constants.Hide);
    }
    if ((0, domUtils.matchesSelector)(n, constants.ErrorIteration)) {
      let e = n.getAttr(constants.IterationAttribute);
      setSlider(e);
      let r = {
        command: commands.RunCollection.SelectIteration,
        failedClick: true,
      };
      r.currentIte = toInt(e);
      (0, domUtils.postMessage)(r);
    }
    if ((0, domUtils.matchesSelector)(n, constants.MoreLink)) {
      resultSummary.addClass(constants.Show);
    }
    if (
      (0, domUtils.matchesSelector)(n, constants.InputFile) ||
      (0, domUtils.matchesSelector)(n, constants.InputFileValue)
    ) {
      e.preventDefault();
      (0, domUtils.postMessage)({
        command: commonUtils.ViewCommands.OpenFileDialog,
      });
    }
    if ((0, domUtils.matchesSelector)(n, constants.ExportData)) {
      (function (e) {
        if (!e) {
          return;
        }
        let n = actionButton.getAttr(constants.CollectionIdAttribute);
        let r = actionButton.getAttr(constants.FolderIdAttribute);
        let o = {
          command: commands.RunCollection.ExportReport,
          colId: n,
          folderId: r,
          format: e,
        };
        (0, domUtils.postMessage)(o);
      })(n.getAttr(constants.FormatAttribute));
    }
    if ((0, domUtils.matchesSelector)(n, constants.DeleteFile)) {
      dataFileLabel.value = '';
      dataFileLabel.setAttr(constants.Title, '');
      (0, domUtils.querySelector)(constants.InputFile).value = '';
    }
  });
  (0, domUtils.addEventListener)(
    domUtils.EventName.Message,
    function (n) {
      const l = n.data;
      switch (l.command) {
        case commands.RunCollection.RequestStarted:
          {
            let e = l.reqId;
            (0, domUtils.querySelector)(constants.RequestRowIdPrefix + e).find(
              constants.CodeColumn,
            ).innerHTML = constants.LoaderHtml;
            if (autoScroll && !l.single) {
              (0, domUtils.querySelector)(constants.Loader)?.scrollIntoView({
                block: constants.End,
                behavior: constants.Smooth,
              });
            }
          }
          break;
        case commands.RunCollection.SetTotalIterations:
          {
            let e = l.totalIts;
            iterationsInput.value = e && e > 0 ? e.toString() : constants.One;
          }
          break;
        case commands.RunCollection.IterationStarted:
          if (l.totalIts && l.totalIts > 1) {
            iterationNameLabel.innerHTML = `${constants.CurrentIterationText} ${l.iteration} / ${l.totalIts}`;
            iterationNameLabel.setAttr(
              constants.IterationAttribute,
              `${l.iteration}`,
            );
          } else {
            iterationNameLabel.innerHTML = constants.RequestsText;
            iterationNameLabel.setAttr(
              constants.IterationAttribute,
              constants.One,
            );
          }
          setSlider(l.iteration?.toString(), l.totalIts);
          requestSummary.innerHTML = '';
          clearResults();
          break;
        case commands.RunCollection.IterationCompleted:
          showSummary(l.summary);
          if (autoScroll) {
            win.scrollTo({
              top: 0,
              behavior: constants.Smooth,
            });
          }
          break;
        case commonUtils.ViewCommands.OpenFileDialog: {
          let n = l.path;
          if (n) {
            let r = (0, fileName.getFileName)(n);
            dataFileLabel.value = r;
            dataFileLabel.setAttr(constants.Title, n);
            let o = {
              command: commands.RunCollection.SetTotalIterations,
              dpath: n,
            };
            (0, domUtils.postMessage)(o);
          }
          break;
        }
        case commands.RunCollection.ShowErrorMessage:
          fileError.removeClass(constants.Success);
          fileError.addClass(constants.Error);
          fileError.innerHTML = l.displayMsg ?? constants.UnknownErrorText;
          actionButton.disabled = false;
          actionButton.innerText = constants.RunText;
          actionButton.removeClass(constants.Disabled);
          break;
        case commands.RunCollection.Success:
          fileError.removeClass(constants.Error);
          fileError.innerText = l.displayMsg ?? constants.SuccessText;
          fileError.addClass(constants.Success);
          if (l.displayMsg?.includes(constants.Saved)) {
            setTimeout(() => {
              fileError.innerText = '';
            }, 2000);
          }
          break;
        case commands.RunCollection.RunStopped:
        case commands.RunCollection.RunCompleted: {
          let e = l.summary;
          actionButton.disabled = false;
          actionButton.innerText = constants.RunText;
          actionButton.removeClass(constants.Disabled);
          resultSummary.innerHTML = e?.message ?? '';
          if (l.single) {
            showSummary(l.singleSummary);
          } else {
            sliderTitle.innerHTML = `${constants.ProcessingFinishedText} ${e?.totalIts} / ${totalIterations}`;
            iterationNameLabel.innerHTML = `${constants.CurrentIterationText} ${e?.totalIts} / ${totalIterations}`;
          }
          break;
        }
        case commands.RunCollection.RequestFailed:
        case commands.RunCollection.RequestCompleted:
          showRequestResult(l.result);
          break;
        case commands.RunCollection.SelectIteration: {
          let e = l.runResults;
          clearResults();
          iterationNameLabel.innerHTML = `${constants.CurrentIterationText} ${l.iteration} / ${l.totalIts}`;
          iterationNameLabel.setAttr(
            constants.IterationAttribute,
            `${l.iteration}`,
          );
          requestSummary.innerHTML = '';
          if (e) {
            showSummary(l.summary);
            e.forEach((e) => {
              showRequestResult(e);
            });
          }
          break;
        }
      }
    },
    win,
  );
})();
},
/* 1: run-collection/dom-utils.js */
function (module, exports, require) {
let n = Element;
let r = document;
exports.EventName = {
  KeyUp: 'keyup',
  KeyDown: 'keydown',
  Message: 'message',
  Click: 'click',
  Input: 'input',
  Change: 'change',
  Resize: 'resize',
  DomContentLoaded: 'DOMContentLoaded',
};
exports.EditorConstants = {
  InputEditable: '.input-editable',
  Paste: 'paste',
  KeyZ: 'KeyZ',
  KeyY: 'KeyY',
};
exports.postMessage = function (e) {
  vscode.postMessage(e);
};
exports.parseJson = function (e) {
  return JSON.parse(e);
};
exports.EmptyJson = {
  EmptyArray: '[]',
  EmptyObject: '{}',
};
exports.querySelector = function (e) {
  return r.querySelector(e);
};
exports.querySelectorAll = function (e) {
  return r.querySelectorAll(e);
};
n.prototype.addClass = function (e) {
  this.classList.add(e);
};
n.prototype.find = function (e) {
  return this.querySelector(e);
};
n.prototype.getAttr = function (e) {
  return this.getAttribute(e);
};
n.prototype.setAttr = function (e, t) {
  return this.setAttribute(e, t);
};
n.prototype.matchesSelector = function (e) {
  return this.matches(e);
};
n.prototype.hide = function () {
  this.style.display = 'none';
};
n.prototype.show = function () {
  this.style.display = '';
};
exports.applyClassMethods = function (e, t = '') {
  e.addClass(t);
  e.removeClass(t);
  e.hasClass(t);
  e.toggleClass(t);
  e.matchesSelector(t);
};
n.prototype.hasClass = function (e) {
  return this.classList.contains(e);
};
n.prototype.toggleClass = function (e) {
  this.classList.toggle(e);
};
n.prototype.removeClass = function (e) {
  this.classList.remove(e);
};
exports.matchesSelector = function (e, t) {
  return e.matches(t);
};
exports.addEventListener = function (e, t, n = r, _) {
  n.addEventListener(e, t, _);
};
},
/* 2: run-collection/file-name.js */
function (module, exports, require) {
exports.getFileName = function (e) {
  if (e) {
    return (e.includes('/') ? e.split('/').pop() : e.split('\\').pop()) ?? '';
  } else {
    return '';
  }
};
},
/* 3: run-collection/commands.js */
function (module, exports, require) {
exports.RunCollection = {
  RunCollection: 'rc-0',
  StopRun: 'rc-5',
  RequestStarted: 'rc-2',
  RequestCompleted: 'rc-3',
  RunCompleted: 'rc-1',
  RequestFailed: 'rc-4',
  ExportReport: 'rc-6',
  RunStopped: 'rc-7',
  ToggleSkipRequest: 'rc-8',
  OpenRequest: 'op-1',
  ShowErrorMessage: 'it-f',
  Success: 'it-s',
  IterationStarted: 'it-1',
  IterationCompleted: 'it-2',
  SelectIteration: 'it-3',
  SetTotalIterations: 'it-4',
  SetAutoScroll: 'it-5',
  SaveRunOptions: 'it-6',
};
},
/* 4: run-collection/common-utils.js */
function (module, exports, require) {
exports.ViewCommands = {
  ViewLoaded: 'view-loaded',
  OpenFileDialog: 'open-fd',
  EnvQuickPick: 'env-qpick',
  ThemeData: 'th-data',
};
var n = {
  MacOs: 'mac-os',
  Mac: 'mac',
  Ipad: 'ipad',
};
function r() {
  try {
    let e = navigator.userAgent.toLowerCase();
    if (navigator.platform) {
      let e = navigator.platform.toLowerCase();
      if (e.includes(n.Mac) || e.includes(n.Ipad)) {
        return true;
      }
    } else if (e.includes(n.Mac) || e.includes(n.Ipad)) {
      return true;
    }
  } catch (e) {}
  return false;
}
exports.escapeDoubleQuotes = function (e) {
  if (e) {
    return e.replace(/"/g, '&quot;');
  } else {
    return e;
  }
};
exports.isMacPlatform = r;
exports.addMacOsBodyClass = function () {
  if (r()) {
    document.body.classList.add(n.MacOs);
  }
};
exports.escapeAmpersands = function (e) {
  if (e) {
    return e.replace(/&(?!(lt;|gt;|#))/g, '&amp;');
  } else {
    return '';
  }
};
}
];
var cache = {};
function loadModule(id) {
  var cached = cache[id];
  if (cached !== undefined) {
    return cached.exports;
  }
  var module = (cache[id] = { exports: {} });
  modules[id].call(module.exports, module, module.exports, loadModule);
  return module.exports;
}
loadModule(0);
