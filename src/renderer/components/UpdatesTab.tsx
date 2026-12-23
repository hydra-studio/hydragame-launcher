import { updateLog } from '../data/updates'

export function UpdatesTab(): JSX.Element {
  return (
    <ul className="space-y-2.5 pt-1">
      {updateLog.map((e, i) => (
        <li key={i} data-testid="log-entry" className="flex gap-3 text-[12px]">
          <span data-testid={`log-dot-${e.level}`} className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${e.level === 'ok' ? 'bg-emerald-400' : 'bg-red-500'}`} />
          <span className="font-mono text-[11px] text-bronze-light">{e.time}</span>
          <span className="text-white/70">{e.text}</span>
        </li>
      ))}
    </ul>
  )
}
