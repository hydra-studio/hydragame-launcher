import { describe, it, expect } from 'vitest'
import { windowOptions } from '../src/main/window'

describe('windowOptions', () => {
  it('is a fixed frameless 1000x600 window with a locked-down renderer', () => {
    const o = windowOptions('/tmp/preload.js')
    expect(o.width).toBe(1000)
    expect(o.height).toBe(600)
    expect(o.frame).toBe(false)
    expect(o.resizable).toBe(false)
    expect(o.useContentSize).toBe(true)
    expect(o.webPreferences?.contextIsolation).toBe(true)
    expect(o.webPreferences?.nodeIntegration).toBe(false)
  })
  it('uses the given icon and works without one', () => {
    expect(windowOptions('/p.js', '/i.png').icon).toBe('/i.png')
    expect(windowOptions('/p.js').icon).toBeUndefined()
  })
})
