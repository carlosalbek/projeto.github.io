import React from 'react'
import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import BimestreTabs from '../frontend/src/components/ui/BimestreTabs'

describe('BimestreTabs', () => {
  it('mostra os quatro bimestres e marca o selecionado', () => {
    render(<BimestreTabs valor={2} onChange={() => {}} />)
    expect(screen.getByRole('tab', { name: '1º bimestre' })).toBeInTheDocument()
    expect(screen.getByRole('tab', { name: '2º bimestre' })).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByRole('tab', { name: '3º bimestre' })).toHaveAttribute('aria-selected', 'false')
    expect(screen.getByRole('tab', { name: '4º bimestre' })).toBeInTheDocument()
  })

  it('inclui a opção Todos quando comTodos está ativo', () => {
    render(<BimestreTabs valor={0} comTodos onChange={() => {}} />)
    expect(screen.getByRole('tab', { name: 'Todos' })).toHaveAttribute('aria-selected', 'true')
  })

  it('chama onChange com o número do bimestre clicado', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<BimestreTabs valor={1} onChange={onChange} />)
    await user.click(screen.getByRole('tab', { name: '3º bimestre' }))
    expect(onChange).toHaveBeenCalledWith(3)
  })

  it('exibe a contagem fornecida para cada aba', () => {
    render(<BimestreTabs valor={1} onChange={() => {}} contagem={(n) => n * 2} />)
    expect(screen.getByRole('tab', { name: /1º bimestre/ })).toHaveTextContent('2')
  })
})
