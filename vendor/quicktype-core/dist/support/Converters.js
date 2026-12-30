Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.convertersOption = exports.ConvertersOptions = undefined;
const i = require('../RendererOptions.js');
var r;
(function (e) {
  e.TopLevel = 'top-level';
  e.AllObjects = 'all-objects';
})((r = exports.ConvertersOptions ||= {}));
exports.convertersOption = function () {
  return new i.EnumOption(
    'converters',
    'Which converters to generate (top-level by default)',
    [
      [r.TopLevel, r.TopLevel],
      [r.AllObjects, r.AllObjects]
    ],
    r.TopLevel,
    'secondary'
  );
};
