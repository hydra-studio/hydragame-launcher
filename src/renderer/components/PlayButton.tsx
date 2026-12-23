import { t } from '../i18n/pt-BR'
import type { PlayPhase } from '../state/launcherState'

export function PlayButton({ phase }: { phase: PlayPhase }): JSX.Element {
  const ready = phase === 'ready'
  return (
    <button
      disabled={!ready}
      className={`relative h-[62px] w-[232px] overflow-hidden rounded-[3px] border-2 text-[17px] font-bold tracking-[0.22em] transition ${
        ready
          ? 'border-gold-light bg-gradient-to-b from-[#3f9a2f] via-[#256d1c] to-[#164510] text-white shadow-[0_0_26px_rgba(70,200,60,0.45),inset_0_1px_0_rgba(255,255,255,0.35)] hover:brightness-110 active:translate-y-px'
          : 'cursor-default border-bronze-dark bg-steel-3 text-white/30'
      }`}
    >
      {ready && <span className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-white/20 blur-sm [animation:shine_3.2s_ease-in-out_infinite]" />}
      <span className="relative">{ready ? t.play.ready : t.play.updating}</span>
    </button>
  )
}
