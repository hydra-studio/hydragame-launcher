import { motion } from 'motion/react'
import { t } from '../i18n/pt-BR'

export type TabId = 'news' | 'rules' | 'updates'
const order: TabId[] = ['news', 'rules', 'updates']

export function Tabs({ value, onChange }: { value: TabId; onChange: (id: TabId) => void }): JSX.Element {
  return (
    <div role="tablist" className="flex gap-6 border-b border-white/10 px-7">
      {order.map((id) => (
        <button
          key={id}
          role="tab"
          aria-selected={value === id}
          onClick={() => onChange(id)}
          className={`relative pb-2 pt-3 text-[11px] font-semibold tracking-[0.18em] transition-colors ${value === id ? 'text-gold-light' : 'text-white/45 hover:text-white/80'}`}
        >
          {t.tabs[id]}
          {value === id && <motion.span layoutId="tab-line" className="absolute inset-x-0 -bottom-px h-[2px] bg-gradient-to-r from-bronze via-gold-light to-bronze" transition={{ type: 'spring', stiffness: 500, damping: 40 }} />}
        </button>
      ))}
    </div>
  )
}
