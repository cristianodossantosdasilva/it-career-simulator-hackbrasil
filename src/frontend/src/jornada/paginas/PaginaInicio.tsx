import { Icone } from '../../ui/Icone'
import { etapaDaMissao } from '../catalogos/catalogoRotas'
import { TEXTOS_HOME } from '../catalogos/catalogoVocacional'
import { useArmazenamentoJornada } from '../contextoArmazenamentoJornada'
import { BotaoExperimentar } from '../demonstracao/BotaoExperimentar'
import { LinkInterno } from '../navegacao/LinkInterno'
import { NOME_PAGINA, enderecoDe } from '../navegacao/rotas'
import '../inicio.css'

const TEXTO_LIMITES_CURTO =
  'A indicação é uma orientação, não um teste psicológico. A decisão é sua. Empresa e dados são fictícios.'

/** Página Início: um caminho só (descobrir, receber a trilha, experimentar) e o atalho discreto da missão. */
export function PaginaInicio() {
  const { cartao, missoesAtivas } = useArmazenamentoJornada()
  const ultimaLocal = missoesAtivas.ultimaMissao ? etapaDaMissao(missoesAtivas.ultimaMissao) : null

  return (
    <div className="page pagina-jornada">
      <header className="inicio-cabecalho">
        <p className="eyebrow">{TEXTOS_HOME.marca}</p>
        <h1 className="h1">{NOME_PAGINA.inicio}</h1>
        <p className="h2">{TEXTOS_HOME.titulo}</p>
        <p className="pagina-jornada-texto">{TEXTOS_HOME.lead}</p>
        <div className="acoes-linha">
          {cartao ? (
            <>
              <LinkInterno href="/minha-trilha" className="btn btn-primary btn-lg">
                <Icone nome="plano-de-carreira" tamanho={20} />
                <span>Continuar minha trilha</span>
              </LinkInterno>
              <LinkInterno href="/diagnostico" className="inicio-link">
                Refazer o consultor
              </LinkInterno>
            </>
          ) : (
            <LinkInterno href="/diagnostico" className="btn btn-primary btn-lg">
              <Icone nome="diagnostico" tamanho={20} />
              <span>Descobrir minha profissão</span>
            </LinkInterno>
          )}
        </div>
        <BotaoExperimentar />
        <p className="muted">{TEXTO_LIMITES_CURTO}</p>
      </header>

      {cartao && ultimaLocal && (
        <section className="secao-jornada" aria-labelledby="inicio-continuar-titulo">
          <h2 id="inicio-continuar-titulo" className="h2">
            Continuar missão
          </h2>
          <div className="certsim-cartao">
            <p className="eyebrow">Atendimento em andamento</p>
            <h3 className="h3">{ultimaLocal.missao.titulo}</h3>
            <p className="muted">Etapa: {ultimaLocal.etapa.nome} · Sessão salva neste navegador</p>
            <div className="acoes-linha">
              <LinkInterno
                href={enderecoDe({
                  pagina: 'mesa-de-trabalho',
                  missao: ultimaLocal.missao.id,
                  semente: null,
                  causa: null,
                  nova: false,
                })}
                className="btn btn-secondary"
              >
                <Icone nome="iniciar" tamanho={20} />
                <span>Continuar missão</span>
              </LinkInterno>
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
