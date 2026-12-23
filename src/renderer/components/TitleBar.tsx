import type { ReactNode } from 'react'
import { t } from '../i18n/pt-BR'

const icons = {
  settings: <path d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Zm8.2 5.2-1.6-.3a6.9 6.9 0 0 0-.5-1.2l1-1.3-1.8-1.8-1.3 1a6.9 6.9 0 0 0-1.2-.5L14.5 7.9h-2.5l-.3 1.7c-.4.1-.8.3-1.2.5l-1.3-1-1.8 1.8 1 1.3c-.2.4-.4.8-.5 1.2l-1.6.3v2.5l1.6.3c.1.4.3.8.5 1.2l-1 1.3 1.8 1.8 1.3-1c.4.2.8.4 1.2.5l.3 1.6h2.5l.3-1.6c.4-.1.8-.3 1.2-.5l1.3 1 1.8-1.8-1-1.3c.2-.4.4-.8.5-1.2l1.6-.3Z" />,
  verify: <path d="M5 12.5 10 17.5 19.5 7" fill="none" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />,
  folder: <path d="M3.5 7.5a1.5 1.5 0 0 1 1.5-1.5h4l1.8 2H19a1.5 1.5 0 0 1 1.5 1.5v7.5A1.5 1.5 0 0 1 19 18.5H5A1.5 1.5 0 0 1 3.5 17Z" />,
  minimize: <path d="M6 17h12" fill="none" strokeWidth={2.4} strokeLinecap="round" />,
  close: <path d="m6.5 6.5 11 11m0-11-11 11" fill="none" strokeWidth={2.4} strokeLinecap="round" />
}

function IconButton({ label, onClick, children, danger }: { label: string; onClick?: () => void; children: ReactNode; danger?: boolean }): JSX.Element {
  return (
    <button
      aria-label={label}
      title={label}
      onClick={onClick}
      className={`no-drag flex h-[22px] w-[22px] items-center justify-center rounded-[3px] border border-bronze-dark bg-steel-3 text-bronze-light transition hover:border-bronze-light hover:text-gold-light ${danger ? 'hover:bg-red-900/70' : 'hover:bg-steel-2'}`}
    >
      <svg viewBox="0 0 24 24" width={15} height={15} fill="currentColor" stroke="currentColor" strokeWidth={0}>{children}</svg>
    </button>
  )
}

export function TitleBar(): JSX.Element {
  return (
    <div className="drag absolute left-0 top-0 z-30 flex h-[30px] w-[1000px] items-center justify-between border-b border-black bg-gradient-to-b from-steel-3 to-steel px-3">
      <div className="flex items-center gap-2 text-[11px] font-medium tracking-wide text-white/60">
        <span className="h-2 w-2 rotate-45 border border-gold-light bg-gold-dark" />
        {t.build}
      </div>
      <div className="flex gap-[5px]">
        <IconButton label={t.buttons.settings}>{icons.settings}</IconButton>
        <IconButton label={t.buttons.verify}>{icons.verify}</IconButton>
        <IconButton label={t.buttons.folder}>{icons.folder}</IconButton>
        <IconButton label={t.minimize} onClick={() => window.launcher.minimize()}>{icons.minimize}</IconButton>
        <IconButton label={t.close} onClick={() => window.launcher.close()} danger>{icons.close}</IconButton>
      </div>
    </div>
  )
}
