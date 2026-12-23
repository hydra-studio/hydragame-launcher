import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from '../src/renderer/App'

beforeEach(() => {
  window.launcher = { minimize: vi.fn(), close: vi.fn() }
})

describe('App layout', () => {
  it('has the showcase, notice panel and bottom bar', () => {
    render(<App />)
    expect(screen.getByTestId('showcase')).toBeInTheDocument()
    expect(screen.getByTestId('notice-panel')).toBeInTheDocument()
    expect(screen.getByTestId('bottom-bar')).toBeInTheDocument()
  })

  it('wires the window buttons', async () => {
    render(<App />)
    await userEvent.click(screen.getByRole('button', { name: 'Minimizar' }))
    await userEvent.click(screen.getByRole('button', { name: 'Fechar' }))
    expect(window.launcher.minimize).toHaveBeenCalledTimes(1)
    expect(window.launcher.close).toHaveBeenCalledTimes(1)
  })

  it('settings, verify and folder buttons exist and are inert', async () => {
    render(<App />)
    for (const n of ['Configurar', 'Verificar', 'Pasta']) await userEvent.click(screen.getByRole('button', { name: n }))
  })

  it('shows the Mu2 logo once, in the footer, never the studio as game name', () => {
    render(<App />)
    expect(screen.getAllByRole('img', { name: 'Mu2' })).toHaveLength(1)
    expect(screen.queryByText(/^Hydra$/)).not.toBeInTheDocument()
  })
})
