import { t } from '../i18n/pt-BR'
import { useLauncherState } from '../state/launcherState'
import { PlayButton } from './PlayButton'
import { StatusPill } from './StatusPill'
import { Logo } from './Logo'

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
        <div className="flex items-end justify-between text-[12px] text-white/80">
          <span>{statusText}</span>
          <span className="font-semibold text-gold-light">{pct}%</span>
        </div>
        <div role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} className="relative mt-2 h-[7px] overflow-hidden rounded-[2px] border border-black bg-black/60 shadow-[inset_0_1px_2px_rgba(0,0,0,0.8)]">
          <div className="relative h-full bg-gradient-to-b from-gold-light via-gold to-bronze transition-[width] duration-200" style={{ width: `${pct}%` }}>
            <span className="absolute inset-y-0 right-0 w-8 animate-pulse bg-white/50 blur-[2px]" />
          </div>
        </div>
        <div className="mt-2 flex items-center justify-between">
          <StatusPill server={server} />
          <span className="text-[10px] text-white/30">{t.copyright}</span>
        </div>
      </div>
      <PlayButton phase={phase} />
    </div>
  )
}
