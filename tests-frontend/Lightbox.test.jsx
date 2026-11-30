  import React from 'react'
  import { describe, it, expect, vi } from 'vitest'
  import { render, screen, fireEvent, cleanup } from '@testing-library/react'

  import { afterEach } from "vitest";

  afterEach(() => {
    cleanup();
  });

  import Lightbox from '../frontend/src/components/galeria/Lightbox'

  const fotos = [
    { id: 'a', url: '/uploads/a.jpg', titulo: 'Projeto A', descricao: 'Descrição A', bimestre: 1 },
    { id: 'b', url: '/uploads/b.jpg', titulo: 'Projeto B', descricao: 'Descrição B', bimestre: 2 },
  ]

  describe('Lightbox', () => {
    it('renderiza a foto selecionada e seus detalhes', () => {
      render(<Lightbox fotos={fotos} indice={0} onFechar={() => {}} onMudar={() => {}} />)
      expect(screen.getByRole('dialog', { name: 'Fotografia ampliada' })).toBeInTheDocument()
      expect(screen.getByRole('img', { name: 'Projeto A' })).toHaveAttribute('src', '/uploads/a.jpg')
      expect(screen.getByText('Descrição A')).toBeInTheDocument()
      expect(screen.getByText('1º bimestre · 1 de 2')).toBeInTheDocument()
    })

    it('fecha ao clicar no botão Fechar', () => {
      const onFechar = vi.fn()
      render(<Lightbox fotos={fotos} indice={0} onFechar={onFechar} onMudar={() => {}} />)
      fireEvent.click(screen.getByRole('button', { name: 'Fechar' }))
      expect(onFechar).toHaveBeenCalledOnce()
    })

    it('navega para a próxima foto e respeita os limites', () => {
      const onMudar = vi.fn()
      const { rerender } = render(<Lightbox fotos={fotos} indice={0} onFechar={() => {}} onMudar={onMudar} />)
      expect(screen.queryByRole('button', { name: 'Foto anterior' })).not.toBeInTheDocument()
      fireEvent.click(screen.getByRole('button', { name: 'Próxima foto' }))
      expect(onMudar).toHaveBeenCalledWith(1)
      rerender(<Lightbox fotos={fotos} indice={1} onFechar={() => {}} onMudar={onMudar} />)
      expect(screen.queryByRole('button', { name: 'Próxima foto' })).not.toBeInTheDocument()
      expect(screen.getByRole('button', { name: 'Foto anterior' })).toBeInTheDocument()
    })

    it('fecha com Escape e navega com as setas do teclado', () => {
      const onFechar = vi.fn()
      const onMudar = vi.fn()
      render(<Lightbox fotos={fotos} indice={0} onFechar={onFechar} onMudar={onMudar} />)
      fireEvent.keyDown(window, { key: 'ArrowRight' })
      fireEvent.keyDown(window, { key: 'Escape' })
      expect(onMudar).toHaveBeenCalledWith(1)
      expect(onFechar).toHaveBeenCalledOnce()
      cleanup()
    })

    it('não renderiza quando o índice não corresponde a uma foto', () => {
      const { container } = render(<Lightbox fotos={fotos} indice={99} onFechar={() => {}} onMudar={() => {}} />)
      expect(container.firstChild).toBeNull()
    })
  })
