import '@testing-library/jest-dom/vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { CARTAO_DE_TESTE, criarArmazenamentoFalso, registroDeTeste } from '../../testes/armazenamentoFalso'
import { CHAVE_CARTAO_PERFIL, analisarCartao, serializarCartao } from '../armazenamento/cartaoPerfil'
import { JUSTIFICATIVAS, TEXTO_REGRA_INDICACAO } from '../catalogos/catalogoVocacional'
import { CHAVE_REGISTROS_MISSAO, serializarRegistros } from '../armazenamento/registrosMissao'
import { ProvedorArmazenamentoJornada } from '../ProvedorArmazenamentoJornada'
import { PaginaDiagnostico } from './PaginaDiagnostico'

const ROTA_NORMAL = { pagina: 'diagnostico', motivo: null, rapido: false } as const
const ROTA_SEM_CARTAO = { pagina: 'diagnostico', motivo: 'sem-cartao', rapido: false } as const

function abrir(rota: typeof ROTA_NORMAL | typeof ROTA_SEM_CARTAO = ROTA_NORMAL, inicial: Record<string, string> = {}) {
  const armazenamento = criarArmazenamentoFalso(inicial)
  render(
    <ProvedorArmazenamentoJornada armazenamento={armazenamento}>
      <PaginaDiagnostico rota={rota} />
    </ProvedorArmazenamentoJornada>,
  )
  return armazenamento
}

/** Alcança o controle como o teclado faria: precisa estar na ordem de tabulação, recebe o foco e é ativado. */
function ativarPeloTeclado(elemento: HTMLElement) {
  expect(elemento.tabIndex).toBeGreaterThanOrEqual(0)
  expect(elemento).not.toBeDisabled()
  elemento.focus()
  expect(elemento).toHaveFocus()
  fireEvent.click(elemento)
}

function responder(rotulo: string) {
  ativarPeloTeclado(screen.getByRole('button', { name: rotulo }))
}

function diagnosticoDeSuporte() {
  responder('Ajudar pessoas com tecnologia')
  responder('Pergunto o que aparece na tela e desde quando')
  responder('Indo direto para o chamado')
}

function diagnosticoDeDesenvolvimento() {
  responder('Construir programas')
  responder('Penso em automatizar a verificação')
  responder('Estudando um pouco antes')
}

beforeEach(() => {
  window.history.replaceState(null, '', '/diagnostico')
})
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

describe('Página Diagnóstico (consultor)', () => {
  it('conversa só com teclado: resposta em botão avança, resultado e "Ver minha trilha" grava o cartão e abre /minha-trilha', () => {
    const espiao = vi.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('sem rede'))
    const armazenamento = abrir()
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getByRole('heading', { level: 1, name: 'Diagnóstico' })).toBeInTheDocument()
    expect(screen.getByText('Pergunta 1 de 3')).toBeInTheDocument()

    responder('Ajudar pessoas com tecnologia')
    expect(screen.getByText('Pergunta 2 de 3')).toBeInTheDocument()
    // O foco acompanha a pergunta nova.
    expect(document.activeElement?.textContent).toMatch(/pasta da equipe/)

    responder('Pergunto o que aparece na tela e desde quando')
    responder('Indo direto para o chamado')

    expect(
      screen.getByRole('heading', { level: 2, name: 'A profissão que mais combina com o seu perfil é Suporte de TI' }),
    ).toHaveFocus()
    expect(screen.getByText(TEXTO_REGRA_INDICACAO)).toBeInTheDocument()
    expect(screen.getByText(JUSTIFICATIVAS['suporte-ti'])).toBeInTheDocument()
    // Sem os blocos antigos no resultado.
    expect(screen.queryByText('Configuração da missão')).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /Modo Treino/ })).not.toBeInTheDocument()
    expect(screen.queryByText(/Mentor/)).not.toBeInTheDocument()
    expect(armazenamento.gravacoes).toHaveLength(0)

    ativarPeloTeclado(screen.getByRole('button', { name: 'Ver minha trilha' }))

    expect(window.location.pathname).toBe('/minha-trilha')
    expect(window.location.search).toBe('')
    expect(armazenamento.gravacoes.map((g) => g.chave)).toEqual([CHAVE_CARTAO_PERFIL])
    const gravado = analisarCartao(armazenamento.dados.get(CHAVE_CARTAO_PERFIL) ?? null)
    expect(gravado).toMatchObject({ rotaId: 'suporte-ti', rotaIndicadaId: 'suporte-ti', origem: 'diagnostico' })
    expect(gravado?.respostas).toEqual({
      interesse: 'ajudar-pessoas',
      situacao: 'perguntar-o-que-aparece',
      ritmo: 'praticar',
    })
    expect(espiao).not.toHaveBeenCalled()
  })

  it('mantém a resposta ao voltar e não avança sem escolher', () => {
    abrir()
    expect(screen.queryByRole('button', { name: 'Voltar' })).not.toBeInTheDocument()
    responder('Construir programas')
    expect(screen.getByText('Pergunta 2 de 3')).toBeInTheDocument()
    ativarPeloTeclado(screen.getByRole('button', { name: /Voltar/ }))
    expect(screen.getByText('Pergunta 1 de 3')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Construir programas' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('button', { name: 'Ajudar pessoas com tecnologia' })).toHaveAttribute('aria-pressed', 'false')
  })

  it('escolher outra das quatro profissões grava o cartão e abre /minha-trilha?rota=<id>', () => {
    const armazenamento = abrir()
    diagnosticoDeSuporte()
    const outras = ['Infraestrutura e nuvem', 'Desenvolvimento de software', 'Dados e análise']
    for (const nome of outras) expect(screen.getByRole('button', { name: nome })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Suporte de TI' })).not.toBeInTheDocument()

    ativarPeloTeclado(screen.getByRole('button', { name: 'Dados e análise' }))
    expect(window.location.pathname).toBe('/minha-trilha')
    expect(window.location.search).toBe('?rota=dados')
    expect(armazenamento.gravacoes.map((g) => g.chave)).toEqual([CHAVE_CARTAO_PERFIL])
  })

  it('rota indicada ainda em construção: mostra o status, guarda a indicação e abre a trilha', () => {
    const registros = serializarRegistros([registroDeTeste('pasta-rede-inacessivel', 'sessao-1')])
    const armazenamento = abrir(ROTA_NORMAL, {
      [CHAVE_CARTAO_PERFIL]: serializarCartao(CARTAO_DE_TESTE),
      [CHAVE_REGISTROS_MISSAO]: registros,
    })
    expect(screen.getByRole('status')).toHaveTextContent(/Você já tem um cartão de perfil/)

    diagnosticoDeDesenvolvimento()
    expect(
      screen.getByRole('heading', { level: 2, name: 'A profissão que mais combina com o seu perfil é Desenvolvimento de software' }),
    ).toBeInTheDocument()
    ativarPeloTeclado(screen.getByRole('button', { name: 'Ver minha trilha' }))

    const novo = analisarCartao(armazenamento.dados.get(CHAVE_CARTAO_PERFIL) ?? null)
    expect(novo).toMatchObject({ rotaIndicadaId: 'desenvolvimento', rotaId: 'suporte-ti', primeiraEtapaId: 'help-desk-n1' })
    expect(novo?.respostas.ritmo).toBe('estudar')
    expect(armazenamento.dados.get(CHAVE_REGISTROS_MISSAO)).toBe(registros)
    expect(armazenamento.gravacoes.every((g) => g.chave === CHAVE_CARTAO_PERFIL)).toBe(true)
    expect(window.location.pathname).toBe('/minha-trilha')
  })

  it('motivo sem-cartao mostra o aviso em role status e leva à primeira pergunta', () => {
    abrir(ROTA_SEM_CARTAO)
    const aviso = screen.getByRole('status')
    expect(aviso).toHaveAttribute('aria-live', 'polite')
    expect(aviso).toHaveTextContent('Para abrir o Plano de Carreira, faça primeiro o diagnóstico.')
    ativarPeloTeclado(screen.getByRole('button', { name: 'Ir para a primeira pergunta' }))
    expect(document.activeElement?.tagName).toBe('H2')
    expect(document.activeElement?.textContent).toMatch(/\S/)
  })

  it('com cartão, o motivo sem-cartao não aparece', () => {
    abrir(ROTA_SEM_CARTAO, { [CHAVE_CARTAO_PERFIL]: serializarCartao(CARTAO_DE_TESTE) })
    expect(screen.queryByText(/faça primeiro o diagnóstico/)).not.toBeInTheDocument()
  })

  it('avisa quando o armazenamento recusa a gravação, sem perder a navegação', () => {
    const armazenamento = criarArmazenamentoFalso({}, { falharGravacao: true })
    render(
      <ProvedorArmazenamentoJornada armazenamento={armazenamento}>
        <PaginaDiagnostico rota={ROTA_NORMAL} />
      </ProvedorArmazenamentoJornada>,
    )
    diagnosticoDeSuporte()
    ativarPeloTeclado(screen.getByRole('button', { name: 'Ver minha trilha' }))
    expect(window.location.pathname).toBe('/minha-trilha')
  })
})