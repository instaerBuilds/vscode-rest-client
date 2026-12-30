(function () {
  var doc = document;
  let activeClass = 'active';
  let defaultTabClass = 'default-tab';
  let tabsHeaderSelector = '.tabs-header';
  let tabsSelector = '.tabs';
  let tabsContainerSelector = '.tabs-container';
  let none = 'none';
  let flex = 'flex';
  doc.querySelectorAll(tabsContainerSelector).forEach((e) =>
    (function (e) {
      const _ = e.querySelector(tabsHeaderSelector);
      const o = e.querySelector(tabsSelector);
      const l = [..._.children];
      const u = [...o.children];
      u.forEach((e) => (e.style.display = none));
      let c = -1;
      function d(e) {
        if (c > -1) {
          u[c].style.display = none;
          l[c].classList.remove(activeClass);
        }
        u[e].style.display = flex;
        l[e].classList.add(activeClass);
        c = e;
      }
      let f = l.findIndex((e) => e.classList.contains(defaultTabClass));
      f = f === -1 ? 0 : f;
      d(f);
      l.forEach((e, t) => (e.onclick = (e) => d(t)));
    })(e),
  );
})();
(() => {
  const commonUtils = require('./common-utils.js');
  const domUtils = require('./dom-utils.js');
  const sharedConstants = require('./shared-constants.js');
  let constants = {
    Slider: '.slider',
    SliderTitle: '.slider-title',
    FolderIdAttribute: 'data-folder-id',
    CollectionIdAttribute: 'data-col-id',
    CodeColumn: '.column-code',
    TimeColumn: '.column-time',
    TestsColumn: '.column-tests',
    RunColumn: '.column-run',
    RunSingle: '.run-single',
    Pass: 'Pass',
    TestPass: 'test-Pass',
    TestFail: 'test-Fail',
    AutoRunAttribute: 'data-autorun',
    RowHeader: 'th',
    ContentList: '.content-list',
    Request: 'request',
    RequestName: '.req-name',
    RequestColumn: '.column-req',
    StatusCode: 'status-code',
    TestResult: 'test-result',
    Error: 'error',
    Success: 'success',
    Show: 'show',
    Hide: 'hide',
    Active: 'active',
    Skipped: 'skipped',
    DefaultTab: '.default-tab',
    ErrorIteration: '.error-iteration',
    MoreLink: '.link-more',
    ReportHistory: '#report-history',
    ReportData: '#report-data',
    DeleteIcon: '.icon-del',
    TestsModal: '#modal-tests',
    ModalTitle: '.modal-title',
    TestResultCounts: '.test-result-counts',
    RequestTests: '.req-tests',
    RequestHeaders: '.req-headers',
    ResponseHeaders: '.res-headers',
    ResponseSize: '.res-size',
    ResponseBody: '.res-body',
    RequestUrl: '.req-url',
    RequestBody: '.req-body',
    CopyResponse: '#copy-response',
    CopyText: 'Copy',
    CopiedText: 'Copied',
    IdAttribute: 'data-id',
    IterationAttribute: 'data-ite',
    RequestRowIdPrefix: '#req-',
    Disabled: 'disabled',
    IterationName: '.iteration-name',
    ErrorText: 'Error',
    ErrorOccurredText: 'Error Occurred:',
    RequestCountLabel: '#req-count',
    Title: 'title',
    CurrentIterationText: 'Current Iteration:',
    IterationResultsText: 'Iteration Results:',
    ResultSummary: '.result-summary',
    RequestSummary: '.request-summary',
    One: '1',
    EnabledText: 'Enabled',
    DisabledText: 'Disabled',
    True: 'true',
    TestText: 'Test',
    ResultText: 'Result',
    UpdateFailedText: 'Update Failed',
    NoCookiesText: 'No Cookies Sent with Request',
    RequestText: 'Request:',
    TestResultsText: 'Test Results:',
    HeaderText: 'Header',
    ValueText: 'Value',
    TestError: '.test-error',
    ToggleTestError: '.toggle-test-error',
    TableRow: '.table-row',
    ReportColumnIdPrefix: '#col-report-',
    SelectReports: '.select-reports',
    PageName: '.page-name span',
  };
  var runHistory = [];
  var reportModel = [];
  var colId = '';
  var selectReports = (0, domUtils.querySelector)(constants.SelectReports);
  var pageName = (0, domUtils.querySelector)(constants.PageName);
  var requestCountLabel = (0, domUtils.querySelector)(
    constants.RequestCountLabel,
  );
  var modalTitle = (0, domUtils.querySelector)(constants.ModalTitle);
  var testResultCounts = (0, domUtils.querySelector)(
    constants.TestResultCounts,
  );
  var requestUrl = (0, domUtils.querySelector)(constants.RequestUrl);
  var requestTests = (0, domUtils.querySelector)(constants.RequestTests);
  var requestHeaders = (0, domUtils.querySelector)(constants.RequestHeaders);
  var requestBody = (0, domUtils.querySelector)(constants.RequestBody);
  var responseHeaders = (0, domUtils.querySelector)(constants.ResponseHeaders);
  var responseSize = (0, domUtils.querySelector)(constants.ResponseSize);
  var responseBody = (0, domUtils.querySelector)(constants.ResponseBody);
  var totalIterations = 1;
  function getReportColumn() {
    return (0, domUtils.querySelector)(
      `${constants.ReportColumnIdPrefix}${colId}`,
    );
  }
  function showIteration(e) {
    let r = runHistory.find((e) => e.colId == colId)?.runHistory;
    if (!r) {
      return;
    }
    let n = r.length > 0 ? runHistory.length : 1;
    let a = r.find((t) => t.iteration == e);
    if (!a) {
      return;
    }
    let o = {
      runResults: a?.runResults,
      summary: a?.summary,
      iteration: e,
      totalIts: n,
    };
    let l = o.runResults;
    (function (e) {
      var r = (0, domUtils.querySelectorAll)(
        `${constants.ContentList} ${constants.TableRow}`,
      );
      let n = Array.from(r);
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
        var r = e.find(`.${constants.TestResult}`);
        if (r) {
          r.removeClass(constants.TestPass);
          r.removeClass(constants.TestFail);
          let e = r.innerText?.split('/');
          if (e?.length > 1) {
            r.innerText = `0/${e[1]}`;
          }
        }
      });
    })();
    let u = getReportColumn();
    u.find(constants.IterationName).innerHTML =
      `${constants.CurrentIterationText} ${o.iteration}`;
    u.find(constants.IterationName).setAttr(
      constants.IterationAttribute,
      `${o.iteration}`,
    );
    u.find(constants.RequestSummary).innerHTML = '';
    if (l) {
      (function (e) {
        let t = getReportColumn();
        if (e?.allPassed) {
          t.find(constants.RequestSummary).removeClass(constants.Error);
          t.find(constants.RequestSummary).addClass(constants.Success);
          t.find(constants.RequestSummary).innerHTML = e.message;
        } else {
          t.find(constants.RequestSummary).addClass(constants.Error);
          t.find(constants.RequestSummary).innerHTML = e?.message ?? '';
        }
      })(o.summary);
      l.forEach((e) => {
        (function (e) {
          let r = e.reqId;
          let n = (0, domUtils.querySelector)(constants.RequestRowIdPrefix + r);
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
                e.passed == e.totalTests
                  ? constants.TestPass
                  : constants.TestFail;
              if (!n.hasClass(constants.Skipped)) {
                n.find(constants.TestsColumn).innerHTML = (function (e, t, r) {
                  return `<div class="${constants.TestResult} ${e}">${t}/${r}</div>`;
                })(t, e.passed, e.totalTests);
              }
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
        })(e);
      });
    }
  }
  function tableHeaderHtml(e, t) {
    return `<div class="table-row th"><div>${e}</div><div>${t}</div></div>`;
  }
  function tableRowHtml(e) {
    return `<div class="table-row">
                <div>${e.name}</div>
                <div>${e.value}</div>
            </div>`;
  }
  function closeModal() {
    (0, domUtils.querySelector)(constants.TestsModal).removeClass(
      constants.Show,
    );
    var e = (0, domUtils.querySelector)(
      '.' + constants.Request + '.' + constants.Active,
    );
    if (e) {
      e.removeClass(constants.Active);
    }
  }
  function statusCodeHtml(e, t, r, n) {
    let _ = n ? '' : `${r}`;
    return `<b class="${e} ${constants.StatusCode}" title="${t}">${_}</b>`;
  }
  function setSlider(e, t) {
    let r = t || totalIterations;
    let n = e || constants.One;
    let _ = getReportColumn();
    _.find(constants.Slider).value = n;
    _.find(constants.SliderTitle).innerHTML =
      `${constants.IterationResultsText} ${n} / ${r}`;
    if (r > 1) {
      paintSlider();
    }
  }
  function paintSlider() {
    let e = getReportColumn().find(constants.Slider);
    var t = ((e.value - e.min) / (e.max - e.min)) * 100;
    e.style.background =
      'linear-gradient(to right, var(--button-background) 0%, var(--button-background) ' +
      t +
      '%, var(--custom-input-border-color) ' +
      t +
      '%, var(--custom-input-border-color) 100%)';
  }
  (function () {
    let r =
      (0, domUtils.querySelector)(constants.ReportHistory).innerHTML ??
      domUtils.EmptyJson.EmptyArray;
    runHistory = (0, domUtils.parseJson)(r);
    let n = (0, domUtils.querySelector)(constants.ReportData).innerHTML;
    reportModel = (0, domUtils.parseJson)(n);
    let o = runHistory[0].runHistory;
    totalIterations = o.length > 0 ? o.length : 1;
    colId = runHistory[0].colId;
    let l = getReportColumn();
    l.style.display = '';
    l.find(constants.Slider).max = totalIterations.toString();
    (0, commonUtils.addMacOsBodyClass)();
    showIteration(1);
    setSlider('1');
  })();
  (0, domUtils.addEventListener)(domUtils.EventName.Input, function (e) {
    let r = e.target;
    if ((0, domUtils.matchesSelector)(r, constants.Slider)) {
      getReportColumn().find(constants.SliderTitle).innerHTML =
        `${constants.IterationResultsText} ${r.value} / ${totalIterations}`;
      showIteration(parseInt(r.value));
      paintSlider();
    }
  });
  (0, domUtils.addEventListener)(
    domUtils.EventName.Click,
    function (e) {
      let r = e.target;
      if (!r.closest(constants.TestsModal)) {
        closeModal();
      }
      if ((0, domUtils.matchesSelector)(r, constants.CopyResponse)) {
        let e = responseBody.innerText;
        navigator.clipboard
          .writeText(e)
          .then(function () {
            r.innerText = constants.CopiedText;
            setTimeout(() => {
              r.innerText = constants.CopyText;
            }, 2000);
          })
          .catch(function () {});
      }
      if (
        (0, domUtils.matchesSelector)(r, constants.RequestName) ||
        (0, domUtils.matchesSelector)(r, constants.RequestColumn) ||
        (0, domUtils.matchesSelector)(r, constants.CodeColumn) ||
        (0, domUtils.matchesSelector)(r, `.${constants.StatusCode}`) ||
        (0, domUtils.matchesSelector)(r, `.${constants.TestResult}`) ||
        (0, domUtils.matchesSelector)(r, constants.TestsColumn)
      ) {
        var _ = r.closest(constants.TableRow);
        if (_.hasClass(constants.Request)) {
          _.addClass(constants.Active);
          let e = _.getAttr(constants.IdAttribute);
          let r =
            getReportColumn()
              .find(constants.IterationName)
              .getAttr(constants.IterationAttribute) ?? '1';
          let o = (function (e, t) {
            let r = reportModel.find((e) => e.colId == colId)?.reportModel;
            if (!r) {
              return;
            }
            let n = r.iterations
              .find((e) => e.iteration == t)
              ?.requests?.find((t) => t.reqId == e);
            return n;
          })(e, parseInt(r));
          (0, domUtils.querySelector)(constants.TestsModal).addClass(
            constants.Show,
          );
          if (!o) {
            return;
          }
          let l = o.requestInfo;
          let u = o.responseInfo;
          modalTitle.innerHTML = `${constants.RequestText} ${o.method} - ${o.name}`;
          testResultCounts.innerHTML = `${constants.TestResultsText} ${o.passed}/${o.total}`;
          requestUrl.innerHTML = l?.reqUrl ?? '';
          let b = tableHeaderHtml(constants.TestText, constants.ResultText);
          o.tests.forEach((e) => {
            b += (function (e) {
              let t = e.error ? '' : constants.Hide;
              return `<div class="table-row">
                        <div class="test-name">
                            <div>${(0, sharedConstants.escapeAngleBrackets)(e.name)} <a class="toggle-test-error ${t}">View errors</a></div>
                            <pre class="test-error">${e.error}</pre>
                        </div>
                        <div><div class="test-${e.result}">${e.result}</div></div>
                    </div>`;
            })(e);
          });
          requestTests.innerHTML = b;
          let y = tableHeaderHtml(constants.HeaderText, constants.ValueText);
          l?.headers?.forEach((e) => {
            y += tableRowHtml(e);
          });
          requestHeaders.innerHTML = y;
          requestBody.innerHTML = l?.body ?? '';
          let I = tableHeaderHtml(constants.HeaderText, constants.ValueText);
          u?.headers?.forEach((e) => {
            I += tableRowHtml(e);
          });
          responseHeaders.innerHTML = I;
          responseSize.innerHTML = o.resSizeText ?? '0';
          responseBody.innerHTML = o.error ? o.error : (u?.body ?? '');
          (0, domUtils.querySelector)(constants.DefaultTab).click();
          (0, domUtils.querySelector)(constants.TestsModal).scrollTo(0, 0);
        }
      }
      if ((0, domUtils.matchesSelector)(r, constants.ErrorIteration)) {
        let e = r.getAttr(constants.IterationAttribute);
        setSlider(e);
        showIteration(parseInt(e));
      }
      if ((0, domUtils.matchesSelector)(r, constants.DeleteIcon)) {
        closeModal();
      }
      if ((0, domUtils.matchesSelector)(r, constants.MoreLink)) {
        getReportColumn()
          .find(constants.ResultSummary)
          .addClass(constants.Show);
      }
      if ((0, domUtils.matchesSelector)(r, constants.ToggleTestError)) {
        var o = r.closest(constants.TableRow);
        o?.querySelector(constants.TestError)?.toggleClass(constants.Show);
      }
    },
    document,
    true,
  );
  (0, domUtils.addEventListener)(
    domUtils.EventName.Change,
    function (e) {
      var r = selectReports.value;
      colId = r;
      Array.from(selectReports.options)
        .map((e) => e.value)
        .forEach((e) => {
          (0, domUtils.querySelector)(
            `${constants.ReportColumnIdPrefix}${e}`,
          ).style.display = 'none';
        });
      let n = getReportColumn();
      n.style.display = '';
      var c = reportModel.find((e) => e.colId == colId)?.reportModel;
      if (!c) {
        return;
      }
      pageName.innerHTML = c.collectionName;
      requestCountLabel.innerText = `(${c.iterations[0].requests.length.toString()})`;
      let d = runHistory.find((e) => e.colId == colId)?.runHistory;
      if (d) {
        totalIterations = d.length > 0 ? d.length : 1;
        n.find(constants.Slider).max = totalIterations.toString();
        showIteration(1);
        setSlider('1');
      }
    },
    selectReports,
  );
})();
