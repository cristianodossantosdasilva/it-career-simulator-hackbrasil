import '@testing-library/jest-dom/vitest'
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { CARTAO_DE_TESTE, criarArmazenamentoFalso } from '../../testes/armazenamentoFalso'
import { CHAVE_CARTAO_PERFIL, serializarCartao } from '../armazenamento/cartaoPerfil'
import { CHAVE_MISSOES_ATIVAS, serializarMissoesAtivas } from '../armazenamento/missoesAtivas'
import { ProvedorArmazenamentoJornada } from '../ProvedorArmazenamentoJornada'
import { PaginaInicio } from './PaginaInicio'

function abrir(inicial: Record<string, string> = {}) {
  const armazenamento = criarArmazenamentoFalso(inicial)
  render(
    <ProvedorArmazenamentoJornada armazenamento={armazenamento}>
      <PaginaInicio />
    </ProvedorArmazenamentoJornada>,
  )
  return armazenamento
}

beforeEach(() => {
  window.history.replaceState(null, '', '/')
})
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

describe('Página Início', () => {
  it('sem cartão: um único h1, o botão do consultor, o atalho discreto e a linha de limites', () => {
    abrir()
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getByRole('heading', { level: 1, name: 'Início' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Descobrir minha profissão' })).toHaveAttribute('href', '/diagnostico')
    expect(screen.getByRole('button', { name: 'Ver uma missão agora' })).toBeInTheDocument()
    expect(screen.getByText(/não é IA nem teste psicológico/)).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'Continuar minha trilha' })).not.toBeInTheDocument()
  })

  it('com cartão válido: continuar a trilha e refazer o consultor', () => {
    abrir({ [CHAVE_CARTAO_PERFIL]: serializarCartao(CARTAO_DE_TESTE) })
    expect(screen.getByRole('link', { name: 'Continuar minha trilha' })).toHaveAttribute('href', '/minha-trilha')
    expect(screen.getByRole('link', { name: 'Refazer o consultor' })).toHaveAttribute('href', '/diagnostico')
    expect(screen.queryByRole('link', { name: 'Descobrir minha profissão' })).not.toBeInTheDocument()
  })

  it('com cartão inválido no armazenamento, trata como sem cartão', () => {
    abrir({ [CHAVE_CARTAO_PERFIL]: '{"versao":2}' })
    expect(screen.getByRole('link', { name: 'Descobrir minha profissão' })).toBeInTheDocument()
  })

  it('não mostra os blocos retirados nem o Mentor', () => {
    abrir()
    expect(screen.queryByRole('heading', { level: 2 })).not.toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: /Mentor/ })).not.toBeInTheDocument()
  })

  it('não grava nada ao abrir e não faz requisição', () => {
    const espiao = vi.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('sem rede'))
    const armazenamento = abrir()
    expect(armazenamento.gravacoes).toHaveLength(0)
    expect(espiao).not.toHaveBeenCalled()
  })

  it('com cartão e atendimento em andamento mostra Continuar missão', () => {
    abrir({
      [CHAVE_CARTAO_PERFIL]: serializarCartao(CARTAO_DE_TESTE),
      [CHAVE_MISSOES_ATIVAS]: serializarMissoesAtivas({
        versao: 1,
        ultimaMissao: 'pasta-rede-inacessivel',
        porMissao: { 'pasta-rede-inacessivel': 'sessao-ativa-1' },
      }),
    })
    expect(screen.getByRole('heading', { level: 2, name: 'Continuar missão' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Continuar missão' })).toHaveAttribute(
      'href',
      '/mesa-de-trabalho/pasta-rede-inacessivel',
    )
  })
})
