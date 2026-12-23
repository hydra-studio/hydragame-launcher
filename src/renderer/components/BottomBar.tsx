import { t } from '../i18n/pt-BR'
import { useLauncherState } from '../state/launcherState'
import { PlayButton } from './PlayButton'
import { StatusPill } from './StatusPill'
import { Logo } from './Logo'
import type { PlayPhase } from '../state/launcherState'

/* Thin line icons, 1.5px stroke, drawn to match the type weight. */
function PhaseIcon({ phase }: { phase: PlayPhase }): JSX.Element {
  const common = { width: 14, height: 14, viewBox: '0 0 16 16', fill: 'none', strokeWidth: 1.5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true }
  if (phase === 'ready')
    return (
      <svg {...common} stroke="#6ee7a8"><circle cx="8" cy="8" r="6.25" opacity={0.55} /><path d="m5.4 8.2 1.8 1.8 3.5-3.7" /></svg>
    )
  if (phase === 'updating')
    return (
      <svg {...common} stroke="#f0d58a"><path d="M8 2.75v7.5m-3-3 3 3 3-3M3.5 13.25h9" /></svg>
    )
  return (
    <svg {...common} stroke="#f0d58a" className="animate-spin [animation-duration:1.4s]"><circle cx="8" cy="8" r="6" opacity={0.25} /><path d="M14 8a6 6 0 0 0-6-6" /></svg>
  )
}

export function BottomBar(): JSX.Element {
  const { phase, progress, statusText, server } = useLauncherState()
  const pct = Math.round(progress)
  return (
    <div data-testid="bottom-bar" className="steel absolute bottom-0 left-0 flex h-[100px] w-[1000px] items-center border-t border-black px-6">
      <div className="bronze-line absolute inset-x-0 top-0 h-px" />
      <div className="w-[170px] shrink-0">
        <Logo width={128} />
        <p className="-mt-1 text-[10px] text-white/35">{t.version}</p>
      </div>
      <div className="mx-6 min-w-0 flex-1">
        <div className="flex items-center justify-between text-[12.5px] leading-none text-white/80">
          <span className="inline-flex items-center gap-2.5"><PhaseIcon phase={phase} />{statusText}</span>
          <span className="font-display text-[15px] font-semibold tabular-nums tracking-[0.06em] text-gold-light">{pct}%</span>
        </div>
        <div role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} className="relative mt-2 h-[7px] overflow-hidden rounded-[2px] border border-black bg-black/60 shadow-[inset_0_1px_2px_rgba(0,0,0,0.8)]">
          <div className="relative h-full bg-gradient-to-b from-gold-light via-gold to-bronze transition-[width] duration-200" style={{ width: `${pct}%` }}>
            <span className="absolute inset-y-0 right-0 w-8 animate-pulse bg-white/50 blur-[2px]" />
          </div>
        </div>
        <div className="mt-2.5 flex items-center justify-between">
          <StatusPill server={server} />
          <span className="text-[10px] text-white/30">{t.copyright}</span>
        </div>
      </div>
      <PlayButton phase={phase} />
    </div>
  )
}
