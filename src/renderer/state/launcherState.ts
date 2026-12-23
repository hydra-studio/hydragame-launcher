import { useSyncExternalStore } from 'react'
import { t } from '../i18n/pt-BR'

export type PlayPhase = 'checking' | 'updating' | 'ready'
export type ServerStatus = 'checking' | 'online' | 'offline'
export interface LauncherSnapshot {
  phase: PlayPhase
  progress: number
  statusText: string
  server: ServerStatus
}

const CHECKING_MS = 2000
const UPDATING_MS = 8000

export function createLauncherState(opts: { tickMs?: number } = {}) {
  const tickMs = opts.tickMs ?? 100
  let snapshot: LauncherSnapshot = { phase: 'checking', progress: 0, statusText: t.status.checking, server: 'checking' }
  const listeners = new Set<(s: LauncherSnapshot) => void>()
  let timer: ReturnType<typeof setInterval> | null = null
  let elapsed = 0

  const set = (next: LauncherSnapshot): void => {
    snapshot = next
    listeners.forEach((cb) => cb(snapshot))
  }

  const tick = (): void => {
    elapsed += tickMs
    if (elapsed < CHECKING_MS) {
      set({ ...snapshot, phase: 'checking', statusText: t.status.checking })
    } else if (elapsed < CHECKING_MS + UPDATING_MS) {
      const progress = Math.min(99, ((elapsed - CHECKING_MS) / UPDATING_MS) * 100)
      set({ phase: 'updating', progress, statusText: t.status.updating, server: 'online' })
    } else {
      set({ phase: 'ready', progress: 100, statusText: t.status.ready, server: 'online' })
      stop()
    }
  }

  function stop(): void {
    if (timer) clearInterval(timer)
    timer = null
  }

  return {
    subscribe(cb: (s: LauncherSnapshot) => void): () => void {
      listeners.add(cb)
      return () => listeners.delete(cb)
    },
    getSnapshot: (): LauncherSnapshot => snapshot,
    start(): void {
      if (timer) return
      timer = setInterval(tick, tickMs)
    },
    stop
  }
}

export const launcherState = createLauncherState()

export function useLauncherState(): LauncherSnapshot {
  return useSyncExternalStore(launcherState.subscribe, launcherState.getSnapshot)
}
