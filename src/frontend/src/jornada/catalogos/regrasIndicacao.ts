import type { CartaoPerfil, PerguntaDiagnostico } from '../armazenamento/cartaoPerfil'
import { CATALOGO_ROTAS, type IdRota, rotaPorId } from './catalogoRotas'
import { JUSTIFICATIVAS, ROTEIRO_DIAGNOSTICO, VERSAO_ROTEIRO } from './catalogoVocacional'

export type RespostasDiagnostico = Readonly<Record<PerguntaDiagnostico, string>>

export interface Indicacao {
  rotaId: IdRota
  /** A segunda carreira mais próxima. */
  segundaId: IdRota
  /** A segunda teve a mesma pontuação da primeira. */
  empate: boolean
  pontos: Readonly<Record<IdRota, number>>
  /** "Seu perfil combina com X, porque você ...", citando até três respostas da própria pessoa. */
  justificativa: string
  momento: string
}

/** Rota que sempre existe e está disponível: o destino de quem recebe uma indicação ainda indisponível. */
export const ROTA_PADRAO_DE_PERFIL: IdRota = 'suporte-ti'

function opcaoEscolhida(pergunta: PerguntaDiagnostico, opcaoId: string | undefined) {
  const alvo = ROTEIRO_DIAGNOSTICO.perguntas.find((item) => item.id === pergunta)
  return alvo?.opcoes.find((opcao) => opcao.id === opcaoId) ?? null
}

const disponivel = (id: IdRota) => rotaPorId(id)?.status === 'disponivel'

function frase(itens: readonly string[]): string {
  if (itens.length <= 1) return itens.join('')
  return `${itens.slice(0, -1).join(', ')} e ${itens[itens.length - 1]}`
}

/**
 * Soma 1 ponto por resposta. Ordena pela soma; no empate, a carreira disponível vem primeiro e depois a
 * ordem de CATALOGO_ROTAS. Pura e total: sem rede e sem aleatoriedade. Resposta desconhecida não soma.
 */
export function indicarRota(respostas: RespostasDiagnostico): Indicacao {
  const escolhas = ROTEIRO_DIAGNOSTICO.perguntas.map((pergunta) => opcaoEscolhida(pergunta.id, respostas[pergunta.id]))
  const pontosDe = (rotaId: IdRota) => escolhas.reduce((soma, opcao) => soma + (opcao?.pesos[rotaId] ?? 0), 0)
  const ordem = CATALOGO_ROTAS.map((rota, indice) => ({ id: rota.id as IdRota, indice, pontos: pontosDe(rota.id) }))
  ordem.sort(
    (a, b) => b.pontos - a.pontos || Number(disponivel(b.id)) - Number(disponivel(a.id)) || a.indice - b.indice,
  )
  const [primeira, segunda] = ordem
  const citadas = escolhas
    .filter((opcao) => (opcao?.pesos[primeira.id] ?? 0) > 0)
    .slice(0, 3)
    .map((opcao) => `"${opcao?.rotulo.replace(/^"|"$/g, '')}"`)
  const nome = rotaPorId(primeira.id)?.nome ?? primeira.id
  const porque = citadas.length > 0 ? `, porque você escolheu ${frase(citadas)}` : ''
  return {
    rotaId: primeira.id,
    segundaId: segunda.id,
    empate: segunda.pontos === primeira.pontos,
    pontos: Object.fromEntries(ordem.map((item) => [item.id, item.pontos])) as Record<IdRota, number>,
    justificativa: `Seu perfil combina com ${nome}${porque}. ${JUSTIFICATIVAS[primeira.id]}`,
    momento: respostas.momento ?? 'conhecendo',
  }
}

/** A rota indicada, ou a rota padrão quando a indicada ainda não está disponível. */
export function rotaDePerfil(indicada: IdRota): IdRota {
  return rotaPorId(indicada)?.status === 'disponivel' ? indicada : ROTA_PADRAO_DE_PERFIL
}

/**
 * Cartão_de_Perfil do consultor, montado quando a pessoa abre a trilha. `emitidoEm` é ISO 8601.
 * A rota de perfil sempre está disponível e a primeira etapa é a primeira da rota.
 */
export function montarCartaoDoDiagnostico(respostas: RespostasDiagnostico, emitidoEm: string): CartaoPerfil {
  const { rotaId: rotaIndicadaId } = indicarRota(respostas)
  const rotaId = rotaDePerfil(rotaIndicadaId)
  const primeiraEtapaId = rotaPorId(rotaId)?.etapas[0]?.id ?? ''
  return {
    versao: 1,
    versaoRoteiro: VERSAO_ROTEIRO,
    rotaIndicadaId,
    rotaId,
    primeiraEtapaId,
    respostas: { ...respostas },
    origem: 'diagnostico',
    emitidoEm,
  }
}
