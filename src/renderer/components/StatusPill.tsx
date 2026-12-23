import { t } from '../i18n/pt-BR'
import type { ServerStatus } from '../state/launcherState'

const color: Record<ServerStatus, string> = { checking: 'bg-gold', online: 'bg-emerald-400', offline: 'bg-red-500' }

export function StatusPill({ server }: { server: ServerStatus }): JSX.Element {
  return (
    <div className="inline-flex items-center gap-2 text-[11px] text-white/70">
      <span data-testid="status-dot" className={`h-2 w-2 rounded-full ${color[server]} ${server === 'checking' ? 'animate-pulse' : ''}`} />
      {t.server[server]}
    </div>
  )
}
