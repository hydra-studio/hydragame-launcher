import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { createLauncherState } from '../src/renderer/state/launcherState'

beforeEach(() => vi.useFakeTimers())
afterEach(() => vi.useRealTimers())

describe('launcher state', () => {
  it('starts checking at 0', () => {
    const s = createLauncherState()
    expect(s.getSnapshot()).toMatchObject({ phase: 'checking', progress: 0, server: 'checking' })
  })

  it('progresses monotonically to ready at 100', () => {
    const s = createLauncherState({ tickMs: 100 })
    let last = 0
    s.subscribe((snap) => {
      expect(snap.progress).toBeGreaterThanOrEqual(last)
      last = snap.progress
    })
    s.start()
    vi.advanceTimersByTime(30_000)
    expect(s.getSnapshot()).toMatchObject({ phase: 'ready', progress: 100, server: 'online' })
  })

  it('passes through updating with a pt-BR status text', () => {
    const s = createLauncherState({ tickMs: 100 })
    s.start()
    vi.advanceTimersByTime(4000)
    const snap = s.getSnapshot()
    expect(snap.phase).toBe('updating')
    expect(snap.statusText).toBe('Baixando atualizações...')
  })

  it('stop() halts ticks', () => {
    const s = createLauncherState({ tickMs: 100 })
    s.start()
    vi.advanceTimersByTime(4000)
    s.stop()
    const before = s.getSnapshot().progress
    vi.advanceTimersByTime(10_000)
    expect(s.getSnapshot().progress).toBe(before)
  })

  it('unsubscribe stops callbacks', () => {
    const s = createLauncherState({ tickMs: 100 })
    const cb = vi.fn()
    const off = s.subscribe(cb)
    off()
    s.start()
    vi.advanceTimersByTime(1000)
    expect(cb).not.toHaveBeenCalled()
  })
})
