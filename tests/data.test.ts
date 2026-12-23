import { describe, it, expect } from 'vitest'
import { rules } from '../src/renderer/data/rules'
import { news } from '../src/renderer/data/news'
import { updateLog } from '../src/renderer/data/updates'

describe('content', () => {
  it('has 10 rules and never names the game Hydra', () => {
    expect(rules).toHaveLength(10)
    const all = JSON.stringify([rules, news, updateLog])
    expect(all).not.toMatch(/hydra/i)
  })
  it('has a DESTAQUE news item first', () => {
    expect(news[0].tag).toBe('DESTAQUE')
  })
})
