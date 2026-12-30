var __importDefault =
  (this && this.__importDefault) ||
  function (e) {
    if (e && e.__esModule) {
      return e;
    } else {
      return {
        default: e
      };
    }
  };
Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.activate = undefined;
const r = __importDefault(require('./extension-controller.js'));
exports.activate = async function (e) {
  var t = new r.default(e);
  await t.initialize();
};
