import '@testing-library/jest-dom/vitest'
import { cleanup, render, screen, within } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { CARTAO_DE_TESTE, criarArmazenamentoFalso } from '../../testes/armazenamentoFalso'
import { CHAVE_CARTAO_PERFIL, serializarCartao } from '../armazenamento/cartaoPerfil'
import type { IdRota } from '../catalogos/catalogoRotas'
import { NOME_PAGINA } from '../navegacao/rotas'
import { ProvedorArmazenamentoJornada } from '../ProvedorArmazenamentoJornada'
import { PaginaMinhaTrilha } from './PaginaMinhaTrilha'

function abrir(rota: IdRota | null, inicial: Record<string, string> = {}) {
  const armazenamento = criarArmazenamentoFalso(inicial)
  render(
    <ProvedorArmazenamentoJornada armazenamento={armazenamento}>
      <PaginaMinhaTrilha rota={rota} />
    </ProvedorArmazenamentoJornada>,
  )
  return armazenamento
}

beforeEach(() => {
  window.history.replaceState(null, '', '/minha-trilha')
})

afterEach(() => {
  cleanup()
})

describe('Página Minha trilha', () => {
  it('sem cartão e sem prop rota: mantém h1 Minha trilha e leva ao consultor (/diagnostico)', () => {
    abrir(null)
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getByRole('heading', { level: 1, name: NOME_PAGINA['minha-trilha'] })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Descobrir minha profissão/ })).toHaveAttribute('href', '/diagnostico')
  })

  it('para Suporte de TI: exibe os três passos em ordem com um botão cada', () => {
    abrir('suporte-ti')
    expect(screen.getByRole('heading', { level: 1, name: NOME_PAGINA['minha-trilha'] })).toBeInTheDocument()
    expect(screen.getByText('Suporte de TI')).toBeInTheDocument()

    const lista = screen.getAllByRole('list').find((l) => !l.closest('.chat-consultor'))!
    const itens = within(lista).getAllByRole('listitem')
    expect(itens).toHaveLength(3)

    expect(within(itens[0]).getByRole('heading', { level: 3, name: 'Aprender' })).toBeInTheDocument()
    expect(within(itens[0]).getByRole('link', { name: /Ir para Aprender/ })).toHaveAttribute('href', '/aprender')

    expect(within(itens[1]).getByRole('heading', { level: 3, name: 'Simulados' })).toBeInTheDocument()
    expect(within(itens[1]).getByRole('link', { name: /Ir para Simulados/ })).toHaveAttribute('href', '/simulados')

    expect(within(itens[2]).getByRole('heading', { level: 3, name: 'Lab' })).toBeInTheDocument()
    expect(within(itens[2]).getByRole('link', { name: /Ir para o Lab/ })).toHaveAttribute('href', '/plano-de-carreira')
  })

  it('usa cartao.rotaIndicadaId quando prop rota é null (não cartao.rotaId) e mostra prévia Em construção', () => {
    const cartaoComIndicacao = {
      ...CARTAO_DE_TESTE,
      rotaIndicadaId: 'desenvolvimento' as const,
      rotaId: 'suporte-ti' as const,
    }
    abrir(null, { [CHAVE_CARTAO_PERFIL]: serializarCartao(cartaoComIndicacao) })

    expect(screen.getByText('Em construção')).toBeInTheDocument()
    expect(screen.getByText('Desenvolvimento de software')).toBeInTheDocument()

    const passos = screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)
    expect(passos).toEqual(['Aprender', 'Simulados', 'Lab'])

    const links = screen.getAllByRole('link')
    expect(links).toHaveLength(1)
    expect(links[0]).toHaveTextContent('Experimentar a trilha de Suporte de TI')
    expect(links[0]).toHaveAttribute('href', '/minha-trilha?rota=suporte-ti')
    // A prévia não tem botões. Os únicos botões da página são os do Consultor de Carreira.
    expect(screen.queryAllByRole('button').filter((botao) => !botao.closest('.chat-consultor'))).toHaveLength(0)
  })

  it('prop rota tem prioridade sobre cartao.rotaIndicadaId', () => {
    const cartaoComIndicacao = {
      ...CARTAO_DE_TESTE,
      rotaIndicadaId: 'suporte-ti' as const,
      rotaId: 'suporte-ti' as const,
    }
    abrir('dados', { [CHAVE_CARTAO_PERFIL]: serializarCartao(cartaoComIndicacao) })

    expect(screen.getByText('Em construção')).toBeInTheDocument()
    expect(screen.getByText('Dados e análise')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Experimentar a trilha de Suporte de TI/ })).toHaveAttribute(
      'href',
      '/minha-trilha?rota=suporte-ti',
    )
  })
})
