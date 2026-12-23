import { news } from '../data/news'

const label: Record<string, string> = { DESTAQUE: 'Destaque', EVENTO: 'Evento', PATCH: 'Patch' }

export function NewsTab(): JSX.Element {
  return (
    <ul className="space-y-2">
      {news.map((n, i) => (
        <li
          key={n.title}
          className="rounded-[4px] border border-white/[0.07] bg-white/[0.035] px-4 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] backdrop-blur-md transition-colors duration-300 ease-in-out hover:border-gold/30 hover:bg-white/[0.06]"
        >
          <div className="flex items-center gap-2 text-[11px] leading-none">
            <span className="tabular-nums text-white/55">{n.date}</span>
            <span className="font-medium text-bronze-light">[{label[n.tag]}]</span>
            {i === 0 && <span className="chip-red rounded-[2px] px-1.5 py-[3px] font-display text-[9.5px] font-semibold leading-none tracking-[0.14em] text-white">NOVO</span>}
          </div>
          <h4 className="mt-1.5 text-[14.5px] font-semibold leading-snug text-white">{n.title}</h4>
          <p className="mt-1 line-clamp-1 text-[12px] leading-relaxed text-white/[0.62]">{n.body}</p>
        </li>
      ))}
    </ul>
  )
}
