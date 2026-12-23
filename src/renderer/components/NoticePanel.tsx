import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Tabs, type TabId } from './Tabs'
import { NewsTab } from './NewsTab'
import { RulesTab } from './RulesTab'
import { UpdatesTab } from './UpdatesTab'
import { t } from '../i18n/pt-BR'

const panels: Record<TabId, () => JSX.Element> = { news: NewsTab, rules: RulesTab, updates: UpdatesTab }

export function NoticePanel(): JSX.Element {
  const [tab, setTab] = useState<TabId>('news')
  const Panel = panels[tab]
  return (
    <div data-testid="notice-panel" className="steel absolute left-[540px] top-[30px] flex h-[470px] w-[460px] flex-col border-l border-black">
      <div className="flex items-center justify-between px-7 pt-6">
        <h2 className="font-title text-[24px] font-bold tracking-wide text-white">{t.noticeTitle}</h2>
        <span className="chip-red rounded-[2px] px-2.5 py-1 text-[10px] font-semibold tracking-wider text-white">{t.more}</span>
      </div>
      <div className="bronze-line mx-7 mt-4 h-px" />
      <Tabs value={tab} onChange={setTab} />
      <div data-testid="tab-viewport" className="mx-7 mb-4 mt-2 min-h-0 flex-1 overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={tab} role="tabpanel" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.18 }} className="h-full overflow-y-auto pr-2">
            <Panel />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
