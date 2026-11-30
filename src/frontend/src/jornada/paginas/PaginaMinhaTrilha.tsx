import { Icone } from '../../ui/Icone'
import { type IdRota, rotaPorId } from '../catalogos/catalogoRotas'
import { TEXTOS_MOMENTO } from '../catalogos/catalogoVocacional'
import { useArmazenamentoJornada } from '../contextoArmazenamentoJornada'
import { LinkInterno } from '../navegacao/LinkInterno'
import { NOME_PAGINA, enderecoDe } from '../navegacao/rotas'
import '../minha-trilha.css'
import { PainelConsultorIA } from '../consultor/PainelConsultorIA'

type RotaPreviaId = Exclude<IdRota, 'suporte-ti'>

interface PassoPrevia {
  titulo: string
  temas: readonly string[]
}

const PASSOS_SUPORTE = [
  {
    titulo: 'Aprender',
    descricao: 'Estude os fundamentos de atendimento, redes, acessos e diagnóstico em microaulas curtas.',
    href: '/aprender',
    rotuloBotao: 'Ir para Aprender',
    icone: 'aprender',
  },
  {
    titulo: 'Simulados',
    descricao: 'Teste seus conhecimentos teóricos e identifique pontos a reforçar antes da prática.',
    href: '/simulados',
    rotuloBotao: 'Ir para Simulados',
    icone: 'simulados',
  },
  {
    titulo: 'Lab',
    descricao: 'Atenda chamados simulados na Mesa de Trabalho, do Help Desk N1 até a etapa N3.',
    href: '/plano-de-carreira',
    rotuloBotao: 'Ir para o Lab',
    icone: 'laboratorio',
  },
] as const

const PREVIAS_POR_ROTA: Record<RotaPreviaId, readonly [PassoPrevia, PassoPrevia, PassoPrevia]> = {
  'infraestrutura-nuvem': [
    {
      titulo: 'Aprender',
      temas: ['Redes corporativas e roteamento', 'Serviços em nuvem e contêineres', 'Monitoramento e disponibilidade'],
    },
    {
      titulo: 'Simulados',
      temas: ['Diagnóstico de conectividade e DNS', 'Arquitetura básica em nuvem', 'Resposta a incidentes de infraestrutura'],
    },
    {
      titulo: 'Lab',
      temas: ['Análise de latência e indisponibilidade', 'Verificação de serviços e logs de servidor'],
    },
  ],
  desenvolvimento: [
    {
      titulo: 'Aprender',
      temas: ['Lógica e estruturação de aplicações', 'Testes automatizados e depuração', 'Controle de versão e revisão de código'],
    },
    {
      titulo: 'Simulados',
      temas: ['Leitura de código e tratamento de erros', 'Boas práticas de API e contratos'],
    },
    {
      titulo: 'Lab',
      temas: ['Investigação de falhas em aplicação', 'Correção guiada com validação por testes'],
    },
  ],
  dados: [
    {
      titulo: 'Aprender',
      temas: ['Consultas SQL e modelagem relacional', 'Qualidade e leitura crítica de dados', 'Indicadores para tomada de decisão'],
    },
    {
      titulo: 'Simulados',
      temas: ['Filtros, agregações e junções em SQL', 'Interpretação de métricas e inconsistências'],
    },
    {
      titulo: 'Lab',
      temas: ['Auditoria de dados em ambiente controlado', 'Investigação de divergências em relatórios'],
    },
  ],
}

export function PaginaMinhaTrilha({ rota }: { rota: IdRota | null }) {
  const { cartao } = useArmazenamentoJornada()
  const idRota = rota ?? cartao?.rotaIndicadaId ?? null
  const dadosRota = idRota ? rotaPorId(idRota) : null

  if (!dadosRota) {
    return (
      <div className="page pagina-jornada">
        <header className="trilha-cabecalho">
          <h1 className="h1">{NOME_PAGINA['minha-trilha']}</h1>
          <p className="pagina-jornada-texto">
            Você ainda não escolheu uma profissão para montar sua trilha. Responda ao consultor vocacional para receber
            uma indicação.
          </p>
        </header>

        <section className="certsim-cartao" aria-label="Consultor vocacional">
          <p className="pagina-jornada-texto">
            Seus avanços ficam salvos neste navegador, sem necessidade de criar conta.
          </p>
          <div className="acoes-linha">
            <LinkInterno href={enderecoDe({ pagina: 'diagnostico', motivo: null, rapido: false })} className="btn btn-primary">
              <Icone nome="diagnostico" tamanho={20} />
              <span>Descobrir minha profissão</span>
            </LinkInterno>
          </div>
        </section>
      </div>
    )
  }

  const ehSuporte = dadosRota.id === 'suporte-ti'
  const passosPrevia = !ehSuporte ? PREVIAS_POR_ROTA[dadosRota.id as RotaPreviaId] : null

  return (
    <div className="page pagina-jornada">
      <header className="trilha-cabecalho">
        <div className="trilha-cabecalho-topo">
          <h1 className="h1">{NOME_PAGINA['minha-trilha']}</h1>
          <span className={`selo-status ${ehSuporte ? 'selo-status-disponivel' : 'selo-status-em-preparacao'}`}>
            {ehSuporte ? 'Disponível' : 'Em construção'}
          </span>
        </div>
        <p className="h2">{dadosRota.nome}</p>
        <p className="pagina-jornada-texto">{dadosRota.descricao}</p>
        {cartao?.respostas.momento && TEXTOS_MOMENTO[cartao.respostas.momento] && (
          <p className="pagina-jornada-texto">{TEXTOS_MOMENTO[cartao.respostas.momento]}</p>
        )}
      </header>

      {ehSuporte ? (
        <section className="secao-jornada" aria-labelledby="trilha-passos-titulo">
          <h2 id="trilha-passos-titulo" className="h2">
            Três passos em ordem
          </h2>
          <ol className="trilha-passos">
            {PASSOS_SUPORTE.map((passo, indice) => (
              <li key={passo.titulo} className="trilha-passo">
                <div className="trilha-passo-topo">
                  <span className="trilha-passo-numero dado-mono" aria-hidden="true">
                    {indice + 1}
                  </span>
                  <h3 className="h3">{passo.titulo}</h3>
                </div>
                <p className="pagina-jornada-texto">{passo.descricao}</p>
                <div className="acoes-linha">
                  <LinkInterno href={passo.href} className="btn btn-primary">
                    <Icone nome={passo.icone} tamanho={20} />
                    <span>{passo.rotuloBotao}</span>
                  </LinkInterno>
                </div>
              </li>
            ))}
          </ol>
        </section>
      ) : (
        <section className="secao-jornada" aria-labelledby="trilha-previa-titulo">
          <h2 id="trilha-previa-titulo" className="h2">
            Prévia dos três passos
          </h2>
          <p className="pagina-jornada-texto">
            Esta trilha ainda está em construção e não libera missões nesta edição. Enquanto ela não abre, você pode
            experimentar a trilha completa de Suporte de TI.
          </p>
          <ol className="trilha-passos">
            {passosPrevia?.map((passo, indice) => (
              <li key={passo.titulo} className="trilha-passo">
                <div className="trilha-passo-topo">
                  <span className="trilha-passo-numero dado-mono" aria-hidden="true">
                    {indice + 1}
                  </span>
                  <h3 className="h3">{passo.titulo}</h3>
                </div>
                <ul className="trilha-temas">
                  {passo.temas.map((tema) => (
                    <li key={tema}>{tema}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
          <div className="acoes-linha">
            <LinkInterno
              href={enderecoDe({ pagina: 'minha-trilha', rota: 'suporte-ti' })}
              className="btn btn-primary"
            >
              <Icone nome="rota" tamanho={20} />
              <span>Experimentar a trilha de Suporte de TI</span>
            </LinkInterno>
          </div>
        </section>
      )}

      <p className="muted">
        Seu progresso e suas indicações ficam salvos neste navegador, sem necessidade de conta.
      </p>
      <PainelConsultorIA carreira={dadosRota.id} />
    </div>
  )
}
