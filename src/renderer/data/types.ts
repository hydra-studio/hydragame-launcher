export type NewsTag = 'DESTAQUE' | 'EVENTO' | 'PATCH'
export interface NewsItem { tag: NewsTag; title: string; body: string; date: string }
export interface LogEntry { time: string; level: 'ok' | 'warn'; text: string }
