import { type RefObject, useEffect, useReducer, useRef } from 'react'
import { Icone } from '../../ui/Icone'
import { CATALOGO_ROTAS, type IdRota, rotaPorId } from '../catalogos/catalogoRotas'
import {
  ABERTURA_CONSULTOR,
  TEXTO_EM_CONSTRUCAO,
  ROTEIRO_DIAGNOSTICO,
  TEXTO_REGRA_INDICACAO,
  type PerguntaRoteiro,
} from '../catalogos/catalogoVocacional'
import { indicarRota, montarCartaoDoDiagnostico } from '../catalogos/regrasIndicacao'
import { ESTADO_INICIAL_DIAGNOSTICO, reduzirDiagnostico, respostasCompletas } from '../diagnostico/reduzirDiagnostico'
import { AvisoHonesto } from '../componentes/AvisoHonesto'
import { SeloStatus } from '../componentes/SeloStatus'
import { useArmazenamentoJornada } from '../contextoArmazenamentoJornada'
import { DiagnosticoRapido } from '../demonstracao/DiagnosticoRapido'
import { navegar } from '../navegacao/navegador'
import { NOME_PAGINA, type RotaResolvida, enderecoDe } from '../navegacao/rotas'
import '../consultor.css'
import { PainelConsultorIA } from '../consultor/PainelConsultorIA'

type RotaDiagnostico = Extract<RotaResolvida, { pagina: 'diagnostico' }>

interface PropsPerguntaAtual {
  pergunta: PerguntaRoteiro
  numero: number
  total: number
  respostaInicial: string | null
  podeVoltar: boolean
  aoResponder: (opcaoId: string) => void
  aoVoltar: () => void
  refPergunta: RefObject<HTMLHeadingElement | null>
}

/** A pergunta do consultor e as respostas em botões. Escolher uma resposta avança para a próxima. */
function PerguntaAtual({
  pergunta,
  numero,
  total,
  respostaInicial,
  podeVoltar,
  aoResponder,
  aoVoltar,
  refPergunta,
}: PropsPerguntaAtual) {
  const idPergunta = `consultor-pergunta-${pergunta.id}`
  return (
    <section className="consultor-conversa" aria-label="Conversa com o consultor">
      <p className="consultor-progresso">
        Pergunta {numero} de {total}
      </p>
      <div className="consultor-fala">
        <span className="consultor-autor">Consultor</span>
        <h2 id={idPergunta} className="consultor-pergunta" ref={refPergunta} tabIndex={-1}>
          {pergunta.enunciado}
        </h2>
      </div>
      <div className="consultor-respostas" role="group" aria-labelledby={idPergunta}>
        {pergunta.opcoes.map((opcao) => (
          <button
            key={opcao.id}
            type="button"
            className="consultor-resposta"
            aria-pressed={respostaInicial === opcao.id}
            onClick={() => aoResponder(opcao.id)}
          >
            {opcao.rotulo}
          </button>
        ))}
      </div>
      {podeVoltar && (
        <div className="acoes-linha">
          <button type="button" className="btn btn-secondary" onClick={aoVoltar}>
            <Icone nome="voltar" tamanho={20} />
            <span>Voltar</span>
          </button>
        </div>
      )}
    </section>
  )
}

/**
 * Página Diagnóstico: o consultor faz uma pergunta por vez, soma pontos por resposta e leva a pessoa
 * para a trilha. Sem rede.
 */
export function PaginaDiagnostico({ rota }: { rota: RotaDiagnostico }) {
  const { cartao, definirCartao, avisoGravacao, dispensarAvisoGravacao } = useArmazenamentoJornada()
  const [estado, despachar] = useReducer(reduzirDiagnostico, ESTADO_INICIAL_DIAGNOSTICO)
  const refPergunta = useRef<HTMLHeadingElement | null>(null)
  const refTitulo = useRef<HTMLHeadingElement | null>(null)

  // Depois de cada passo, o foco vai para o que mudou. Na primeira renderização não mexe no foco.
  const anterior = useRef({ fase: estado.fase, indice: estado.indice })
  useEffect(() => {
    if (anterior.current.fase === estado.fase && anterior.current.indice === estado.indice) return
    anterior.current = { fase: estado.fase, indice: estado.indice }
    if (estado.fase === 'perguntas') refPergunta.current?.focus()
    else refTitulo.current?.focus()
  }, [estado.fase, estado.indice])

  const perguntas = ROTEIRO_DIAGNOSTICO.perguntas
  const respostas = respostasCompletas(estado)
  const indicacao = respostas ? indicarRota(respostas) : null
  const rotaIndicada = indicacao ? rotaPorId(indicacao.rotaId) : null
  const segunda = indicacao ? rotaPorId(indicacao.segundaId) : null
  const outrasRotas = CATALOGO_ROTAS.filter((item) => item.id !== indicacao?.rotaId)

  /** Grava o cartão como o diagnóstico sempre gravou e abre a trilha. `escolhida` é a profissão trocada à mão. */
  function verTrilha(escolhida: IdRota | null) {
    if (!respostas) return
    definirCartao(montarCartaoDoDiagnostico(respostas, new Date().toISOString()))
    navegar(enderecoDe({ pagina: 'minha-trilha', rota: escolhida }))
  }

  const semCartao = rota.motivo === 'sem-cartao' && cartao === null
  const comPerguntas = estado.fase === 'perguntas'
  const pergunta = perguntas[estado.indice]

  return (
    <div className="page pagina-jornada">
      <header>
        <h1 className="h1">{NOME_PAGINA['diagnostico']}</h1>
        <p className="pagina-jornada-texto">
          {rota.rapido
            ? 'Caminho curto: confirme as respostas padrão e perfil. Nada é enviado para fora deste navegador.'
            : `${ABERTURA_CONSULTOR} Nada é enviado para fora deste navegador.`}
        </p>
      </header>

      {rota.rapido && <DiagnosticoRapido />}
      {!rota.rapido && comPerguntas && semCartao && (
        <AvisoHonesto
          acoes={[{ tipo: 'botao', rotulo: 'Ir para a primeira pergunta', aoClicar: () => refPergunta.current?.focus() }]}
        >
          Para abrir o Plano de Carreira, faça primeiro o diagnóstico. Ele gera o seu cartão de perfil.
        </AvisoHonesto>
      )}

      {!rota.rapido && comPerguntas && cartao && estado.indice === 0 && respostas === null && (
        <AvisoHonesto acoes={[{ tipo: 'link', rotulo: 'Continuar minha trilha', href: '/minha-trilha' }]}>
          Você já tem um cartão de perfil. Se refizer o diagnóstico e escolher uma trilha, o cartão novo substitui o anterior e as
          suas missões registradas continuam guardadas.
        </AvisoHonesto>
      )}

      {!rota.rapido && comPerguntas && pergunta && (
        <PerguntaAtual
          key={estado.indice}
          pergunta={pergunta}
          numero={estado.indice + 1}
          total={perguntas.length}
          respostaInicial={estado.respostas[pergunta.id] ?? null}
          podeVoltar={estado.indice > 0}
          aoResponder={(opcaoId) => despachar({ tipo: 'responder', opcaoId })}
          aoVoltar={() => despachar({ tipo: 'voltar' })}
          refPergunta={refPergunta}
        />
      )}

      {!rota.rapido && estado.fase === 'indicacao' && indicacao && rotaIndicada && (
        <section className="consultor-resultado" aria-labelledby="diagnostico-indicacao-titulo">
          <h2 id="diagnostico-indicacao-titulo" ref={refTitulo} tabIndex={-1}>
            Seu perfil combina com {rotaIndicada.nome}
          </h2>
          <p>
            <SeloStatus status={rotaIndicada.status} />
          </p>
          <p className="pagina-jornada-texto">{indicacao.justificativa}</p>
          {rotaIndicada.status !== 'disponivel' && <p className="pagina-jornada-texto">{TEXTO_EM_CONSTRUCAO}</p>}
          {segunda && (
            <p className="pagina-jornada-texto">
              {indicacao.empate
                ? `Deu empate com ${segunda.nome}: as duas carreiras tiveram a mesma pontuação.`
                : `A segunda carreira mais próxima é ${segunda.nome}.`}
            </p>
          )}
          <p className="muted consultor-nota">{TEXTO_REGRA_INDICACAO}</p>
          {avisoGravacao && (
            <AvisoHonesto acoes={[{ tipo: 'botao', rotulo: 'Entendi', aoClicar: dispensarAvisoGravacao }]}>
              {avisoGravacao}
            </AvisoHonesto>
          )}
          <div className="acoes-linha">
            <button type="button" className="btn btn-secondary" onClick={() => despachar({ tipo: 'voltar' })}>
              <Icone nome="voltar" tamanho={20} />
              <span>Voltar</span>
            </button>
            <button type="button" className="btn btn-primary" onClick={() => verTrilha(null)}>
              <Icone nome="avancar" tamanho={20} />
              <span>Ver minha trilha</span>
            </button>
          </div>
          <div className="consultor-outras" role="group" aria-labelledby="consultor-outras-titulo">
            <p id="consultor-outras-titulo" className="consultor-outras-titulo">
              Prefere outra profissão?
            </p>
            <div className="consultor-outras-lista">
              {outrasRotas.map((outra) => (
                <button key={outra.id} type="button" className="btn btn-secondary" onClick={() => verTrilha(outra.id)}>
                  <span>{outra.nome}</span>
                </button>
              ))}
            </div>
          </div>
        </section>
      )}
      {!rota.rapido && estado.fase === 'indicacao' && indicacao && <PainelConsultorIA carreira={indicacao.rotaId} />}
    </div>
  )
}
