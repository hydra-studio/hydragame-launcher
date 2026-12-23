import { t } from '../i18n/pt-BR'
import type { PlayPhase } from '../state/launcherState'

export function PlayButton({ phase }: { phase: PlayPhase }): JSX.Element {
  const ready = phase === 'ready'
  return (
    <button
      disabled={!ready}
      className={`relative h-[62px] w-[232px] overflow-hidden rounded-[4px] font-display text-[22px] font-bold uppercase tracking-[0.24em] ${
        ready ? 'btn-play text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.45)]' : 'cursor-default border border-white/10 bg-steel-3 text-[17px] text-white/35 transition-colors duration-300 ease-in-out'
      }`}
    >
      {ready && <span className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/15 blur-md [animation:shine_4s_ease-in-out_infinite]" />}
      <span className="relative">{ready ? t.play.ready : t.play.updating}</span>
    </button>
  )
}
