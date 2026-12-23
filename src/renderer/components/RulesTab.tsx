import { rules } from '../data/rules'

export function RulesTab(): JSX.Element {
  return (
    <ol>
      {rules.map((r, i) => (
        <li key={i} data-testid="rule" className="flex items-start gap-3 border-b border-white/[0.06] py-2.5">
          <span className="mt-px flex h-5 w-5 shrink-0 rotate-45 items-center justify-center border border-bronze-light bg-steel-3"><span className="-rotate-45 text-[10px] font-semibold text-gold-light">{i + 1}</span></span>
          <span className="text-[12px] leading-snug text-white/70">{r}</span>
        </li>
      ))}
    </ol>
  )
}
