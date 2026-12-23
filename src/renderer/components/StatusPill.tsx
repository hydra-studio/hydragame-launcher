import { t } from '../i18n/pt-BR'
import type { ServerStatus } from '../state/launcherState'

const color: Record<ServerStatus, string> = { checking: 'bg-gold', online: 'bg-emerald-400 status-online', offline: 'bg-red-500' }

export function StatusPill({ server }: { server: ServerStatus }): JSX.Element {
  return (
    <div className="inline-flex items-center gap-2.5 text-[11px] font-medium tracking-wide text-white/70">
      <span data-testid="status-dot" className={`h-[7px] w-[7px] rounded-full ${color[server]} ${server === 'checking' ? 'animate-pulse' : ''}`} />
      {t.server[server]}
    </div>
  )
}
