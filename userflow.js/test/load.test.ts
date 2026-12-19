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
