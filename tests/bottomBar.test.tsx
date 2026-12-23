import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { act, render, screen } from '@testing-library/react'
import { BottomBar } from '../src/renderer/components/BottomBar'
import { launcherState } from '../src/renderer/state/launcherState'

beforeEach(() => vi.useFakeTimers())
afterEach(() => { launcherState.stop(); vi.useRealTimers() })

describe('BottomBar', () => {
  it('shows progress while updating with a disabled ATUALIZANDO button', () => {
    render(<BottomBar />)
    act(() => { launcherState.start(); vi.advanceTimersByTime(6000) })
    const bar = screen.getByRole('progressbar')
    const now = Number(bar.getAttribute('aria-valuenow'))
    expect(now).toBeGreaterThan(0)
    expect(screen.getByText(`${Math.round(now)}%`)).toBeInTheDocument()
    const btn = screen.getByRole('button', { name: 'ATUALIZANDO...' })
    expect(btn).toBeDisabled()
  })

  it('becomes JOGAR when ready, bar at 100', () => {
    render(<BottomBar />)
    act(() => { launcherState.start(); vi.advanceTimersByTime(30_000) })
    expect(screen.getByRole('progressbar').getAttribute('aria-valuenow')).toBe('100')
    const btn = screen.getByRole('button', { name: 'JOGAR' })
    expect(btn).toBeEnabled()
  })

  it('shows version and studio credit', () => {
    render(<BottomBar />)
    expect(screen.getByText('v0.1.0')).toBeInTheDocument()
    expect(screen.getByText('© 2026 Mu2 · Hydra Studio')).toBeInTheDocument()
  })
})
