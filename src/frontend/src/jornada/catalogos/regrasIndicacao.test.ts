import { describe, expect, it, vi } from 'vitest'
import { analisarCartao, serializarCartao } from '../armazenamento/cartaoPerfil'
import { CATALOGO_ROTAS, rotaPorId } from './catalogoRotas'
import { DIAGNOSTICO_RAPIDO, ROTEIRO_DIAGNOSTICO, VERSAO_ROTEIRO } from './catalogoVocacional'
import { type RespostasDiagnostico, indicarRota, montarCartaoDoDiagnostico, rotaDePerfil } from './regrasIndicacao'

const ORDEM = ['suporte-ti', 'desenvolvimento', 'dados', 'infraestrutura-nuvem'] as const

/** Todas as respostas apontando para uma carreira, com o momento informado. */
function tudo(rota: string, momento = 'conhecendo'): RespostasDiagnostico {
  const r: Record<string, string> = { momento }
  for (const p of ROTEIRO_DIAGNOSTICO.perguntas) if (p.id !== 'momento') r[p.id] = rota
  return r as RespostasDiagnostico
}

/** Mistura: as n primeiras perguntas para `a`, o resto para `b`. */
function mistura(a: string, b: string, n: number): RespostasDiagnostico {
  const r: Record<string, string> = { momento: 'trabalhar-logo' }
  ROTEIRO_DIAGNOSTICO.perguntas.filter((p) => p.id !== 'momento').forEach((p, i) => (r[p.id] = i < n ? a : b))
  return r as RespostasDiagnostico
}

describe('Roteiro do consultor (v2)', () => {
  it('tem 7 perguntas, 6 pontuam 1 ponto na ordem suporte, desenvolvimento, dados, infraestrutura', () => {
    expect(ROTEIRO_DIAGNOSTICO.versao).toBe(VERSAO_ROTEIRO)
    expect(VERSAO_ROTEIRO).toBe('consultor-v2')
    expect(ROTEIRO_DIAGNOSTICO.perguntas).toHaveLength(7)
    for (const p of ROTEIRO_DIAGNOSTICO.perguntas.slice(0, 6)) {
      expect(p.opcoes.map((o) => o.id)).toEqual([...ORDEM])
      p.opcoes.forEach((o, i) => expect(o.pesos).toEqual({ [ORDEM[i]]: 1 }))
    }
    const momento = ROTEIRO_DIAGNOSTICO.perguntas[6]
    expect(momento.id).toBe('momento')
    expect(momento.opcoes.every((o) => Object.keys(o.pesos).length === 0)).toBe(true)
  })

  it('o diagnóstico rápido usa respostas válidas e indica Suporte de TI', () => {
    for (const p of ROTEIRO_DIAGNOSTICO.perguntas) {
      expect(p.opcoes.map((o) => o.id)).toContain(DIAGNOSTICO_RAPIDO.respostas[p.id])
    }
    expect(indicarRota(DIAGNOSTICO_RAPIDO.respostas).rotaId).toBe('suporte-ti')
  })
})

describe('Cálculo da indicação', () => {
  it('cada carreira vence quando todas as respostas apontam para ela', () => {
    for (const rota of ORDEM) {
      const ind = indicarRota(tudo(rota))
      expect(ind.rotaId).toBe(rota)
      expect(ind.pontos[rota]).toBe(6)
      expect(ind.empate).toBe(false)
    }
  })

  it('cita até três respostas da própria pessoa e mostra a segunda carreira mais próxima', () => {
    const ind = indicarRota(mistura('dados', 'suporte-ti', 4))
    expect(ind.rotaId).toBe('dados')
    expect(ind.segundaId).toBe('suporte-ti')
    expect(ind.justificativa).toMatch(/^Seu perfil combina com Dados e análise, porque você escolheu /)
    expect(ind.justificativa).toContain('Pesquiso, organizo as informações e monto as tabelas')
    expect((ind.justificativa.match(/"/g) ?? []).length).toBe(6)
  })

  it('no empate, a carreira disponível vem primeiro e a outra aparece como empate', () => {
    const ind = indicarRota(mistura('desenvolvimento', 'suporte-ti', 3))
    expect(ind.rotaId).toBe('suporte-ti')
    expect(ind.segundaId).toBe('desenvolvimento')
    expect(ind.empate).toBe(true)
  })

  it('empate entre carreiras em construção segue a ordem do catálogo', () => {
    const ind = indicarRota(mistura('infraestrutura-nuvem', 'dados', 3))
    const ordem = CATALOGO_ROTAS.map((r) => r.id).filter((id) => id === 'dados' || id === 'infraestrutura-nuvem')
    expect([ind.rotaId, ind.segundaId]).toEqual(ordem)
    expect(ind.empate).toBe(true)
  })

  it('guarda o momento e ignora identificador desconhecido sem quebrar', () => {
    expect(indicarRota(tudo('dados', 'estudar-mais')).momento).toBe('estudar-mais')
    const ind = indicarRota({ ...tudo('xx'), materias: 'dados' } as RespostasDiagnostico)
    expect(ind.rotaId).toBe('dados')
  })

  it('não chama fetch', () => {
    const espiao = vi.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('sem rede'))
    for (const rota of ORDEM) indicarRota(tudo(rota))
    expect(espiao).not.toHaveBeenCalled()
    espiao.mockRestore()
  })
})

describe('Cartão emitido sempre inicia em rota disponível', () => {
  it('carreira em construção fica como indicada, e o cartão começa em Suporte de TI', () => {
    for (const rota of CATALOGO_ROTAS) {
      expect(rotaDePerfil(rota.id)).toBe(rota.status === 'disponivel' ? rota.id : 'suporte-ti')
      const cartao = montarCartaoDoDiagnostico(tudo(rota.id), '2026-11-30T12:00:00.000Z')
      expect(cartao.rotaIndicadaId).toBe(rota.id)
      expect(rotaPorId(cartao.rotaId)?.status).toBe('disponivel')
      expect(cartao.versaoRoteiro).toBe('consultor-v2')
      expect(analisarCartao(serializarCartao(cartao))).toEqual(cartao)
    }
  })

  it('continua lendo cartões antigos (diagnostico-v1)', () => {
    const antigo = {
      versao: 1,
      versaoRoteiro: 'diagnostico-v1',
      rotaIndicadaId: 'dados',
      rotaId: 'suporte-ti',
      primeiraEtapaId: 'help-desk-n1',
      respostas: { interesse: 'encontrar-padroes', situacao: 'procurar-registros', ritmo: 'estudar' },
      origem: 'diagnostico',
      emitidoEm: '2026-11-20T12:00:00.000Z',
    }
    expect(analisarCartao(JSON.stringify(antigo))).toEqual(antigo)
  })
})
