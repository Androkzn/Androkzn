window.caseState.executions++
Object.assign(window.userflow, {
  _stubbed: false,
  init() {
    window.caseState.inits++
  },
  async identify() {
    window.caseState.identifies++
  },
  async track() {
    window.caseState.tracks++
  },
  reset() {
    window.caseState.resets++
  }
})
