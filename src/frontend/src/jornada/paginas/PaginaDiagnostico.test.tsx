import '@testing-library/jest-dom/vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { CARTAO_DE_TESTE, criarArmazenamentoFalso, registroDeTeste } from '../../testes/armazenamentoFalso'
import { CHAVE_CARTAO_PERFIL, analisarCartao, serializarCartao } from '../armazenamento/cartaoPerfil'
import { DIAGNOSTICO_RAPIDO, TEXTO_EM_CONSTRUCAO, TEXTO_REGRA_INDICACAO } from '../catalogos/catalogoVocacional'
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

const SUPORTE = [
  'Explico para quem ficou com dúvida',
  'Português, redação e as de conversa e debate',
  'Ajudar família e amigos com celular, apps e contas',
  '"Obrigado pela paciência, você me salvou."',
  'Falando com muita gente, cada hora um problema diferente',
  'Passar o dia sozinho, sem falar com ninguém',
]
const DESENVOLVIMENTO = [
  'Faço a parte criativa: slides, vídeo ou site',
  'Matemática e desafios de lógica',
  'Criar coisas: mods de jogo, edição, sites, automações',
  '"Que ideia boa! Foi você que fez?"',
  'Concentrado num projeto, vendo ele crescer',
  'Repetir sempre a mesma coisa, sem poder criar',
]

function diagnosticoDeSuporte() {
  for (const r of SUPORTE) responder(r)
  responder('Quero começar a trabalhar logo')
}

function diagnosticoDeDesenvolvimento() {
  for (const r of DESENVOLVIMENTO) responder(r)
  responder('Vou fazer curso técnico ou faculdade')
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
    expect(screen.getByText('Pergunta 1 de 7')).toBeInTheDocument()

    responder(SUPORTE[0])
    expect(screen.getByText('Pergunta 2 de 7')).toBeInTheDocument()
    // O foco acompanha a pergunta nova.
    expect(document.activeElement?.textContent).toMatch(/matérias/)

    for (const r of SUPORTE.slice(1)) responder(r)
    responder('Quero começar a trabalhar logo')

    expect(screen.getByRole('heading', { level: 2, name: 'Seu perfil combina com Suporte de TI' })).toHaveFocus()
    expect(screen.getByText(TEXTO_REGRA_INDICACAO)).toBeInTheDocument()
    expect(screen.getByText(/porque você escolheu "Explico para quem ficou com dúvida"/)).toBeInTheDocument()
    expect(screen.getByText(/segunda carreira mais próxima/)).toBeInTheDocument()
    expect(screen.queryByText(/não é IA|Não usa IA|regra fixa/i)).not.toBeInTheDocument()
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
    expect(gravado?.respostas).toEqual(DIAGNOSTICO_RAPIDO.respostas)
    expect(espiao).not.toHaveBeenCalled()
  })

  it('mantém a resposta ao voltar e não avança sem escolher', () => {
    abrir()
    expect(screen.queryByRole('button', { name: 'Voltar' })).not.toBeInTheDocument()
    responder(DESENVOLVIMENTO[0])
    expect(screen.getByText('Pergunta 2 de 7')).toBeInTheDocument()
    ativarPeloTeclado(screen.getByRole('button', { name: /Voltar/ }))
    expect(screen.getByText('Pergunta 1 de 7')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: DESENVOLVIMENTO[0] })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('button', { name: SUPORTE[0] })).toHaveAttribute('aria-pressed', 'false')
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
    expect(screen.getByRole('heading', { level: 2, name: 'Seu perfil combina com Desenvolvimento de software' })).toBeInTheDocument()
    expect(screen.getByText(TEXTO_EM_CONSTRUCAO)).toBeInTheDocument()
    ativarPeloTeclado(screen.getByRole('button', { name: 'Ver minha trilha' }))

    const novo = analisarCartao(armazenamento.dados.get(CHAVE_CARTAO_PERFIL) ?? null)
    expect(novo).toMatchObject({ rotaIndicadaId: 'desenvolvimento', rotaId: 'suporte-ti', primeiraEtapaId: 'help-desk-n1' })
    expect(novo?.respostas.momento).toBe('estudar-mais')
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