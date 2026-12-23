import { describe, it, expect } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { NoticePanel } from '../src/renderer/components/NoticePanel'

describe('NoticePanel', () => {
  it('shows the notice list by default, newest first with the NOVO chip', () => {
    render(<NoticePanel />)
    expect(screen.getByText('AVISOS E EVENTOS')).toBeInTheDocument()
    expect(screen.getByText('Launcher do Mu2 chegou')).toBeInTheDocument()
    expect(screen.getByText('NOVO')).toBeInTheDocument()
    expect(screen.getByText('[Destaque]')).toBeInTheDocument()
  })

  it('rules tab lists 10 numbered rules', async () => {
    render(<NoticePanel />)
    await userEvent.click(screen.getByRole('tab', { name: 'REGRAS' }))
    await waitFor(() => expect(screen.getAllByTestId('rule')).toHaveLength(10))
  })

  it('updates tab lists the log with ok/warn markers', async () => {
    render(<NoticePanel />)
    await userEvent.click(screen.getByRole('tab', { name: 'ATUALIZAÇÕES' }))
    await waitFor(() => expect(screen.getAllByTestId('log-entry').length).toBeGreaterThan(0))
    expect(screen.getAllByTestId('log-dot-warn').length).toBeGreaterThan(0)
  })

  it('rapid tab clicks leave exactly one panel mounted', async () => {
    render(<NoticePanel />)
    const ids = ['AVISOS', 'REGRAS', 'ATUALIZAÇÕES']
    for (let i = 0; i < 20; i++) await userEvent.click(screen.getByRole('tab', { name: ids[i % 3] }))
    await waitFor(() => expect(screen.getAllByRole('tabpanel')).toHaveLength(1))
  })

  it('tab content is clipped so the header and tabs never move', () => {
    render(<NoticePanel />)
    expect(screen.getByTestId('tab-viewport').className).toMatch(/overflow-hidden/)
  })
})
