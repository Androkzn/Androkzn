/** @jest-environment jsdom */
export {}

test('independent loader copies emit one post-navigation event per successful call', () => {
  const seen: string[] = []
  const capture = (e: Event) => seen.push(e.type + '/' + window.history.state.step)
  window.addEventListener('userflow:pushstate', capture)
  window.addEventListener('userflow:replacestate', capture)
  try {
    // Ordinary imports share a module cache. Two isolated bundles do not.
    jest.isolateModules(() => { require('../src/userflow') })
    const firstPush = window.history.pushState
    const firstReplace = window.history.replaceState
    jest.isolateModules(() => { require('../src/userflow') })
    window.history.pushState({step: 1}, '')
    window.history.replaceState({step: 2}, '')
    expect(seen).toEqual(['userflow:pushstate/1', 'userflow:replacestate/2'])
    expect(window.history.pushState).toBe(firstPush)
    expect(window.history.replaceState).toBe(firstReplace)
  } finally {
    window.removeEventListener('userflow:pushstate', capture)
    window.removeEventListener('userflow:replacestate', capture)
  }
})
