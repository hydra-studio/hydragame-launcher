import type { LogEntry } from './types'

export const updateLog: LogEntry[] = [
  { time: '03:12:52', level: 'ok', text: 'Conectando ao servidor de atualizações...' },
  { time: '03:12:53', level: 'ok', text: 'Lista de arquivos recebida.' },
  { time: '03:12:54', level: 'ok', text: 'Verificando arquivos do cliente...' },
  { time: '03:12:58', level: 'warn', text: 'Aviso: 3 arquivos desatualizados, baixando.' },
  { time: '03:13:10', level: 'ok', text: 'Atualização concluída.' }
]
