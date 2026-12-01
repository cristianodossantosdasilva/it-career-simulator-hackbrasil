import { useEffect, useState } from 'react'
import { TelaProvaTeorica } from '../../teorico/TelaProvaTeorica'
import type { ConfigProva } from '../../teorico/estadoProva'
import { LeitorModulo, slugTopico, topicosDoModulo } from '../../teorico/modulos/LeitorModulo'
import { minutosDeLeitura, moduloDoDominio } from '../../teorico/modulos/catalogoModulos'
import '../../teorico/modulos/modulos.css'
import { Icone } from '../../ui/Icone'
import { PainelMentor } from '../mentor/PainelMentor'
import { NOME_PAGINA } from '../navegacao/rotas'
import { DOMINIOS_SIMULADO } from '../simulados/configSimulado'

type Tela =
  | { tipo: 'lista' }
  | { tipo: 'modulo'; dominio: string; topico: string | null }
  | { tipo: 'questoes'; dominio: string }

function configDoDominio(dominio: string): ConfigProva {
  return { formato: 'pratica', escopo: 'personalizado', topicos: [dominio], quantidade: 10, origem: 'pratica' }
}

/** Leitura do módulo teórico do domínio e, no fim, as questões com explicação de cada alternativa. */
function TelaModulo({
  dominio,
  topico,
  aoVoltar,
  aoResponder,
}: {
  dominio: string
  topico: string | null
  aoVoltar: () => void
  aoResponder: () => void
}) {
  const md = moduloDoDominio(dominio) ?? ''
  const topicos = topicosDoModulo(md).filter((t) => t !== 'Resumo do módulo')

  useEffect(() => {
    const alvo = topico ? document.getElementById(slugTopico(topico)) : document.getElementById('modulo-titulo')
    if (typeof alvo?.scrollIntoView === 'function') alvo.scrollIntoView({ block: 'start' })
    alvo?.focus()
  }, [topico])

  return (
    <div className="page pagina-jornada modulo">
      <header>
        <p className="eyebrow">Módulo teórico · cerca de {minutosDeLeitura(md)} min de leitura</p>
        <h1 className="h1" id="modulo-titulo" tabIndex={-1}>
          {dominio}
        </h1>
        <button type="button" className="btn btn-secondary btn-sm" onClick={aoVoltar}>
          <Icone nome="voltar" tamanho={16} />
          <span>Todos os módulos</span>
        </button>
      </header>

      <nav className="certsim-cartao modulo-indice" aria-label="Tópicos do módulo">
        <p className="eyebrow">Neste módulo</p>
        <ol>
          {topicos.map((t) => (
            <li key={t}>
              <a href={`#${slugTopico(t)}`}>{t}</a>
            </li>
          ))}
          <li>
            <a href="#modulo-questoes">Questões do módulo</a>
          </li>
        </ol>
      </nav>

      <LeitorModulo md={md} />

      <section className="certsim-cartao modulo-fim" id="modulo-questoes" aria-labelledby="modulo-questoes-titulo">
        <h2 id="modulo-questoes-titulo">Questões do módulo</h2>
        <p className="pagina-jornada-texto">
          Responda às questões de {dominio}. Em cada uma, você vê na hora por que a alternativa correta está certa e por
          que as outras estão erradas. No fim, o resultado mostra os tópicos para revisar.
        </p>
        <div className="acoes-linha">
          <button type="button" className="btn btn-primary" onClick={aoResponder}>
            <Icone nome="aprender" tamanho={20} />
            <span>Responder as questões</span>
          </button>
        </div>
      </section>
    </div>
  )
}

/** Página Aprender (Nível Teórico): módulos teóricos por domínio, cada um com questões explicadas no fim. */
export function PaginaAprender() {
  const [tela, setTela] = useState<Tela>({ tipo: 'lista' })

  if (tela.tipo === 'questoes') {
    return (
      <TelaProvaTeorica
        config={configDoDominio(tela.dominio)}
        titulo={`Questões: ${tela.dominio}`}
        aoSair={() => setTela({ tipo: 'modulo', dominio: tela.dominio, topico: null })}
        aoNovo={() => setTela({ tipo: 'lista' })}
        aoRevisarTopico={
          moduloDoDominio(tela.dominio) ? (topico) => setTela({ tipo: 'modulo', dominio: tela.dominio, topico }) : undefined
        }
      />
    )
  }

  if (tela.tipo === 'modulo') {
    return (
      <TelaModulo
        dominio={tela.dominio}
        topico={tela.topico}
        aoVoltar={() => setTela({ tipo: 'lista' })}
        aoResponder={() => setTela({ tipo: 'questoes', dominio: tela.dominio })}
      />
    )
  }

  return (
    <div className="page pagina-jornada">
      <header>
        <h1 className="h1">{NOME_PAGINA.aprender}</h1>
        <p className="pagina-jornada-texto">
          Nível Teórico: estude o módulo de cada área e, no fim, responda às questões com a explicação de cada alternativa.
        </p>
      </header>

      <div className="certsim-grade-3">
        {DOMINIOS_SIMULADO.map((dominio) => {
          const md = moduloDoDominio(dominio)
          const topicos = md ? topicosDoModulo(md).filter((t) => t !== 'Resumo do módulo') : []
          return (
            <article key={dominio} className="certsim-cartao">
              <h2 className="h3">{dominio}</h2>
              <p className="muted">
                {md
                  ? `${topicos.join(', ')}. Cerca de ${minutosDeLeitura(md)} min de leitura e questões no fim.`
                  : 'Questões objetivas de nível 1 a 3 com explicação imediata.'}
              </p>
              <div className="acoes-linha">
                {md && (
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => setTela({ tipo: 'modulo', dominio, topico: null })}
                  >
                    <Icone nome="aulas" tamanho={16} />
                    <span>Estudar o módulo</span>
                  </button>
                )}
                <button
                  type="button"
                  className={md ? 'btn btn-secondary btn-sm' : 'btn btn-primary btn-sm'}
                  onClick={() => setTela({ tipo: 'questoes', dominio })}
                >
                  <Icone nome="aprender" tamanho={16} />
                  <span>{md ? 'Ir direto às questões' : 'Praticar tópico'}</span>
                </button>
              </div>
            </article>
          )
        })}
      </div>

      <PainelMentor papel="consultor" pagina="aprender" />
    </div>
  )
}
