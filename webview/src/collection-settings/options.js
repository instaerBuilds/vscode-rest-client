var baseUrlInput = (0, require('./dom-utils.js').querySelector)(
  '#input-options-baseurl',
);
exports.getOptions = function () {
  if (!baseUrlInput.innerText) {
    return;
  }
  let e = {
    baseUrl: baseUrlInput.innerText,
  };
  return e;
};
