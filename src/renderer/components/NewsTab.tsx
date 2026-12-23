import { news } from '../data/news'

const label: Record<string, string> = { DESTAQUE: 'Destaque', EVENTO: 'Evento', PATCH: 'Patch' }

export function NewsTab(): JSX.Element {
  return (
    <ul>
      {news.map((n, i) => (
        <li key={n.title} className="relative border-b border-white/[0.06] py-3 pl-3">
          <span className="absolute left-0 top-[18px] h-1 w-1 rounded-full bg-ember" />
          <div className="flex items-center gap-2 text-[11px] text-white/45">
            <span>{n.date}</span>
            <span className="text-bronze-light">[{label[n.tag]}]</span>
            {i === 0 && <span className="chip-red rounded-[2px] px-1.5 py-px text-[9px] font-semibold tracking-wider text-white">NOVO</span>}
          </div>
          <h4 className="mt-1 text-[15px] font-medium leading-snug text-white">{n.title}</h4>
          <p className="mt-0.5 line-clamp-1 text-[12px] text-white/45">{n.body}</p>
        </li>
      ))}
    </ul>
  )
}
