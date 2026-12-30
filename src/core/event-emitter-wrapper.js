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
exports.EventEmitterWrapper = undefined;
const r = __importDefault(require('events'));
exports.EventEmitterWrapper = class {
  constructor() {
    this.eventEmitter = new r.default.EventEmitter();
  }
  emitEvent(e, t) {
    this.eventEmitter.emit(e, t);
  }
  onEvent(e, t) {
    this.eventEmitter.on(e, t);
  }
  removeEventListeners(e) {
    this.eventEmitter.removeListener(e, () => {});
  }
};
