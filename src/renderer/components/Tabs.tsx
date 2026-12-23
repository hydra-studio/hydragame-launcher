import { motion } from 'motion/react'
import { t } from '../i18n/pt-BR'

export type TabId = 'news' | 'rules' | 'updates'
const order: TabId[] = ['news', 'rules', 'updates']

export function Tabs({ value, onChange }: { value: TabId; onChange: (id: TabId) => void }): JSX.Element {
  return (
    <div role="tablist" className="flex gap-7 border-b border-white/[0.08]">
      {order.map((id) => {
        const on = value === id
        return (
          <button
            key={id}
            role="tab"
            aria-selected={on}
            onClick={() => onChange(id)}
            className={`relative pb-2.5 pt-3.5 font-display text-[13px] font-semibold uppercase leading-none tracking-[0.16em] transition-colors duration-300 ease-in-out ${on ? 'text-gold-light' : 'text-white/50 hover:text-white/85'}`}
          >
            {t.tabs[id]}
            {on && (
              <motion.span layoutId="tab-indicator" className="pointer-events-none absolute inset-x-0 -bottom-px" transition={{ type: 'spring', stiffness: 420, damping: 38 }}>
                {/* soft light spilling up from the bar */}
                <span className="absolute inset-x-0 bottom-0 h-5 bg-[radial-gradient(ellipse_60%_100%_at_50%_100%,rgba(240,213,138,0.22),transparent_75%)]" />
                <span className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-gold-light to-transparent shadow-[0_0_8px_rgba(240,213,138,0.75)]" />
              </motion.span>
            )}
          </button>
        )
      })}
    </div>
  )
}
