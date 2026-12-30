Object.defineProperty(exports, '__esModule', {
  value: true
});
exports.TokenStateStorage = undefined;
const i = require('./token-state-store.js');
exports.TokenStateStorage = class {
  async getStoredState() {
    return await i.TokenStateStore.getWorkspaceTokenState();
  }
  async saveStoredState(e) {
    await i.TokenStateStore.saveStoredState(e);
  }
};
