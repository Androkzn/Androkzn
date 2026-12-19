/** @jest-environment jsdom */
import userflow from '../src/userflow'

test('load shares one pending attempt and allows an explicit retry after failure', async () => {
  const scripts = () =>
    document.head.querySelectorAll('script[src^="https://js.userflow.com/"]')
  const warn = jest.spyOn(console, 'warn').mockImplementation(() => {})
  try {
    const first = userflow.load()
    expect(userflow.load()).toBe(first)
    expect(scripts().length).toBe(1)
    const failure = expect(first).rejects.toThrow('Could not load Userflow.js')
    scripts()[0].dispatchEvent(new Event('error'))
    await failure
    expect(scripts().length).toBe(0)
    expect(warn).toHaveBeenCalled()

    const retry = userflow.load()
    expect(retry).not.toBe(first)
    expect(userflow.load()).toBe(retry)
    expect(scripts().length).toBe(1)
    scripts()[0].dispatchEvent(new Event('load'))
    await retry
    expect(userflow.load()).toBe(retry)
  } finally {
    warn.mockRestore()
  }
})

test('each load reads the script URL again, so a retry can use a fresh URL', async () => {
  const w = window as Window & {USERFLOWJS_ENV_VARS?: Record<string, string>}
  const warn = jest.spyOn(console, 'warn').mockImplementation(() => {})
  const added = () =>
    document.head.querySelector('script[src*="cdn.example.com"]')!
  // A fresh loader instance: the previous test left the shared one loaded.
  delete (w as {userflow?: unknown}).userflow
  jest.resetModules()
  const sdk: typeof userflow = require('../src/userflow').default
  try {
    w.USERFLOWJS_ENV_VARS = {
      USERFLOWJS_BROWSER_TARGET: 'legacy',
      USERFLOWJS_LEGACY_URL: 'https://cdn.example.com/userflow.js'
    }
    const first = sdk.load()
    const failure = expect(first).rejects.toThrow('Could not load Userflow.js')
    expect(added().getAttribute('src')).toBe(
      'https://cdn.example.com/userflow.js'
    )
    added().dispatchEvent(new Event('error'))
    await failure

    w.USERFLOWJS_ENV_VARS.USERFLOWJS_LEGACY_URL =
      'https://cdn.example.com/userflow.js?retry=1'
    const retry = sdk.load()
    expect(added().getAttribute('src')).toBe(
      'https://cdn.example.com/userflow.js?retry=1'
    )
    added().dispatchEvent(new Event('load'))
    await retry
  } finally {
    delete w.USERFLOWJS_ENV_VARS
    warn.mockRestore()
  }
})
