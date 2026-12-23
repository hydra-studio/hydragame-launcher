import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Tabs, type TabId } from './Tabs'
import { NewsTab } from './NewsTab'
import { RulesTab } from './RulesTab'
import { UpdatesTab } from './UpdatesTab'
import { t } from '../i18n/pt-BR'

const panels: Record<TabId, () => JSX.Element> = { news: NewsTab, rules: RulesTab, updates: UpdatesTab }

/* Every row starts on the same 28px left edge: title, tabs and list cards. */
export function NoticePanel(): JSX.Element {
  const [tab, setTab] = useState<TabId>('news')
  const Panel = panels[tab]
  return (
    <div data-testid="notice-panel" className="steel absolute left-[540px] top-[30px] flex h-[470px] w-[460px] flex-col border-l border-black px-7">
      <div className="flex items-center justify-between pt-6">
        <h2 className="font-display text-[23px] font-bold uppercase leading-none tracking-[0.16em] text-white">{t.noticeTitle}</h2>
        <button className="rounded-[3px] border border-gold/50 bg-gold/[0.06] px-3 py-[5px] font-display text-[11px] font-semibold uppercase leading-none tracking-[0.18em] text-gold-light transition-all duration-300 ease-in-out hover:border-gold-light hover:bg-gold/[0.16] hover:text-white">
          {t.more}
        </button>
      </div>
      <div className="mt-4 h-px bg-gradient-to-r from-bronze-light/70 via-bronze/40 to-transparent" />
      <Tabs value={tab} onChange={setTab} />
      <div data-testid="tab-viewport" className="mb-5 mt-3 min-h-0 flex-1 overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={tab} role="tabpanel" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.2, ease: 'easeInOut' }} className="h-full overflow-y-auto pr-2">
            <Panel />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
