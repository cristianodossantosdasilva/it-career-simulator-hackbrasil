/**
 * Conteúdo do Início e do Diagnóstico. Tudo aqui é texto escrito e estático: sem rede, sem IA, sem motor,
 * sem Event Store e sem Juiz 360º. O Mentor explica e encaminha; quem avalia o aluno é o motor
 * determinístico do backend.
 *
 * Os textos de apresentação (`TEXTOS_HOME`, `JORNADA`, `RESPOSTAS_FOCO`) vêm do catálogo da home
 * vocacional. O roteiro do diagnóstico é novo e soma pontos fixos por resposta.
 */
import type { PerguntaDiagnostico as IdPerguntaDiagnostico } from '../armazenamento/cartaoPerfil'
import type { IdRota } from './catalogoRotas'

export const TEXTOS_HOME = {
  marca: 'IT Career Simulator',
  contexto: 'Aurora Logística, empresa fictícia com dados sintéticos',
  titulo: 'Descubra uma profissão fazendo o trabalho',
  lead:
    'Antes de escolher uma formação, experimente a rotina de uma profissão em um ambiente simulado, com chamados, ferramentas e decisões que você revê depois.',
  comecar: 'Começar a experiência de Suporte Técnico',
  irDireto: 'Ir direto ao laboratório',
  jornadaTitulo: 'Uma jornada em cinco passos',
  areasTitulo: 'Áreas e níveis',
  areasTexto:
    'Nesta edição, o primeiro percurso disponível é Suporte Técnico em TI. As demais áreas ainda não estão disponíveis.',
  guiaTitulo: 'Guia de orientação',
  guiaRotulo: 'Respostas escritas para esta plataforma. Não é um chat de IA nem um teste vocacional.',
  limitesTitulo: 'O que este guia não faz',
  limites: [
    'Não faz diagnóstico psicológico nem decide a carreira por você.',
    'Não promete emprego, salário nem resultado.',
    'Não avalia o seu desempenho. A avaliação técnica vem de critérios observáveis calculados pela plataforma.',
    'Não substitui um orientador humano.',
  ],
} as const

export interface PassoJornada {
  id: string
  titulo: string
  texto: string
}

export const JORNADA: readonly PassoJornada[] = [
  { id: 'descobrir', titulo: 'Descobrir', texto: 'Entenda o que a plataforma oferece e como a experiência funciona.' },
  {
    id: 'escolher',
    titulo: 'Escolher uma experiência',
    texto: 'Nesta edição, o primeiro percurso disponível é Suporte Técnico em TI.',
  },
  {
    id: 'experimentar',
    titulo: 'Experimentar o trabalho',
    texto: 'Atenda um chamado da Aurora Logística com ITSM, chat com usuários simulados e acesso remoto simulado.',
  },
  {
    id: 'orientacao',
    titulo: 'Receber orientação',
    texto:
      'Revise suas decisões na Revisão. O Juiz 360º avalia por critérios observáveis e o Portfólio registra o que você fez.',
  },
  {
    id: 'decidir',
    titulo: 'Decidir o próximo passo',
    texto: 'Com o que você observou, escolha o que estudar a seguir. A decisão continua sendo sua.',
  },
]

export interface OpcaoDemonstracao {
  id: string
  rotulo: string
}

export interface PerguntaDemonstracao {
  id: 'foco'
  enunciado: string
  opcoes: readonly OpcaoDemonstracao[]
}

/** Pergunta de exemplo do Início. A resposta é só leitura: nada é gravado. */
export const PERGUNTA_FOCO: PerguntaDemonstracao = {
  id: 'foco',
  enunciado: 'O que você quer entender primeiro?',
  opcoes: [
    { id: 'rotina', rotulo: 'Como é a rotina de quem trabalha com suporte técnico' },
    { id: 'competencias', rotulo: 'Quais competências a experiência exercita' },
    { id: 'avaliacao', rotulo: 'Como a plataforma mostra o que eu fiz' },
  ],
}

export const RESPOSTAS_FOCO: Readonly<Record<string, string>> = {
  rotina:
    'Em Suporte Técnico você recebe pedidos de usuários, confere a política da empresa, investiga com cuidado e registra o que fez. Na Mesa de Trabalho isso acontece em um chamado simulado da Aurora Logística.',
  competencias:
    'A experiência exercita a leitura do chamado, a comunicação com o usuário, a verificação de identidade, a investigação antes de alterar qualquer coisa e o registro claro do que foi feito.',
  avaliacao:
    'Ao final da missão você vê a linha do tempo das suas decisões e a avaliação por critérios. Quem avalia é o Juiz 360º da plataforma, não este guia.',
}

/** Versão gravada no Cartão_de_Perfil. Muda quando perguntas, opções ou pesos mudam. */
export const VERSAO_ROTEIRO = 'consultor-v2'

export interface OpcaoDiagnostico {
  id: string
  rotulo: string
  pesos: Partial<Record<IdRota, number>>
}

export interface PerguntaRoteiro {
  id: IdPerguntaDiagnostico
  enunciado: string
  opcoes: readonly OpcaoDiagnostico[]
}

export const ABERTURA_CONSULTOR = 'Vou te fazer algumas perguntas sobre você. Não tem resposta certa.'

/** Cada opção soma 1 ponto para uma carreira. A última pergunta não pontua: só ajusta o texto da trilha. */
export const ROTEIRO_DIAGNOSTICO: { versao: string; perguntas: readonly PerguntaRoteiro[] } = {
  versao: VERSAO_ROTEIRO,
  perguntas: [
    {
      id: 'papel-grupo',
      enunciado: 'Num trabalho em grupo da escola, que papel você costuma assumir?',
      opcoes: [
        { id: 'suporte-ti', rotulo: 'Explico para quem ficou com dúvida', pesos: { 'suporte-ti': 1 } },
        { id: 'desenvolvimento', rotulo: 'Faço a parte criativa: slides, vídeo ou site', pesos: { 'desenvolvimento': 1 } },
        { id: 'dados', rotulo: 'Pesquiso, organizo as fontes e monto as tabelas', pesos: { 'dados': 1 } },
        { id: 'infraestrutura-nuvem', rotulo: 'Garanto que computador, projetor e som funcionem na hora', pesos: { 'infraestrutura-nuvem': 1 } },
      ],
    },
    {
      id: 'materias',
      enunciado: 'De quais matérias você mais gosta, ou com quais sofre menos?',
      opcoes: [
        { id: 'suporte-ti', rotulo: 'Português, redação e as de conversa e debate', pesos: { 'suporte-ti': 1 } },
        { id: 'desenvolvimento', rotulo: 'Matemática e desafios de lógica', pesos: { 'desenvolvimento': 1 } },
        { id: 'dados', rotulo: 'Matemática com gráficos, porcentagens e estatística', pesos: { 'dados': 1 } },
        { id: 'infraestrutura-nuvem', rotulo: 'Física e as coisas práticas de montar e testar', pesos: { 'infraestrutura-nuvem': 1 } },
      ],
    },
    {
      id: 'tempo-livre',
      enunciado: 'No tempo livre, o que te prende por horas?',
      opcoes: [
        { id: 'suporte-ti', rotulo: 'Ajudar família e amigos com celular, apps e contas', pesos: { 'suporte-ti': 1 } },
        { id: 'desenvolvimento', rotulo: 'Criar coisas: mods de jogo, edição, sites, automações', pesos: { 'desenvolvimento': 1 } },
        { id: 'dados', rotulo: 'Acompanhar estatísticas, rankings e comparar números', pesos: { 'dados': 1 } },
        { id: 'infraestrutura-nuvem', rotulo: 'Montar ou melhorar PC, configurar rede, console ou servidor de jogo', pesos: { 'infraestrutura-nuvem': 1 } },
      ],
    },
    {
      id: 'elogio',
      enunciado: 'Qual elogio te deixa mais orgulhoso?',
      opcoes: [
        { id: 'suporte-ti', rotulo: '"Obrigado pela paciência, você me salvou."', pesos: { 'suporte-ti': 1 } },
        { id: 'desenvolvimento', rotulo: '"Que ideia boa! Foi você que fez?"', pesos: { 'desenvolvimento': 1 } },
        { id: 'dados', rotulo: '"Como você percebeu isso?"', pesos: { 'dados': 1 } },
        { id: 'infraestrutura-nuvem', rotulo: '"Com você cuidando, nada dá errado."', pesos: { 'infraestrutura-nuvem': 1 } },
      ],
    },
    {
      id: 'dia-trabalho',
      enunciado: 'Como você imagina um bom dia de trabalho?',
      opcoes: [
        { id: 'suporte-ti', rotulo: 'Falando com muita gente, cada hora um problema diferente', pesos: { 'suporte-ti': 1 } },
        { id: 'desenvolvimento', rotulo: 'Concentrado num projeto, vendo ele crescer', pesos: { 'desenvolvimento': 1 } },
        { id: 'dados', rotulo: 'Investigando informações e apresentando conclusões', pesos: { 'dados': 1 } },
        { id: 'infraestrutura-nuvem', rotulo: 'Cuidando de equipamentos e sistemas, com planejamento', pesos: { 'infraestrutura-nuvem': 1 } },
      ],
    },
    {
      id: 'incomodo',
      enunciado: 'O que mais te incomodaria num trabalho?',
      opcoes: [
        { id: 'suporte-ti', rotulo: 'Passar o dia sozinho, sem falar com ninguém', pesos: { 'suporte-ti': 1 } },
        { id: 'desenvolvimento', rotulo: 'Repetir sempre a mesma coisa, sem poder criar', pesos: { 'desenvolvimento': 1 } },
        { id: 'dados', rotulo: 'Decidir no achismo, sem dados', pesos: { 'dados': 1 } },
        { id: 'infraestrutura-nuvem', rotulo: 'Ver coisa quebrada e mal organizada', pesos: { 'infraestrutura-nuvem': 1 } },
      ],
    },
    {
      id: 'momento',
      enunciado: 'Qual é o seu momento?',
      opcoes: [
        { id: 'trabalhar-logo', rotulo: 'Quero começar a trabalhar logo', pesos: {} },
        { id: 'estudar-mais', rotulo: 'Vou fazer curso técnico ou faculdade', pesos: {} },
        { id: 'conhecendo', rotulo: 'Ainda estou conhecendo as opções', pesos: {} },
      ],
    },
  ],
}

/**
 * Diagnóstico_Rápido: respostas padrão que indicam Suporte de TI, a rota disponível. Os identificadores
 * existem em ROTEIRO_DIAGNOSTICO. Quem confirma não escolhe nada, e o texto abaixo diz isso.
 */
export const DIAGNOSTICO_RAPIDO: {
  respostas: Readonly<Record<IdPerguntaDiagnostico, string>>
  explicacao: string
} = {
  respostas: {
    'papel-grupo': 'suporte-ti',
    materias: 'suporte-ti',
    'tempo-livre': 'suporte-ti',
    elogio: 'suporte-ti',
    'dia-trabalho': 'suporte-ti',
    incomodo: 'suporte-ti',
    momento: 'trabalhar-logo',
  },
  explicacao:
    'O diagnóstico rápido usa as respostas padrão abaixo para levar você a uma missão em um passo. Você pode refazer o consultor quando quiser, e o cartão novo substitui este.',
}

/** Nome curto da carreira, usado na frase do resultado. */
export const JUSTIFICATIVAS: Readonly<Record<IdRota, string>> = {
  'suporte-ti': 'Suporte de TI atende pessoas, investiga a causa de um problema e registra o que foi feito.',
  'infraestrutura-nuvem': 'Infraestrutura e nuvem cuida de servidores, redes e serviços que precisam ficar no ar.',
  desenvolvimento: 'Desenvolvimento de software cria e automatiza programas.',
  dados: 'Dados e análise procura padrões e explicações em números e registros.',
}

/** Frase da trilha conforme o momento escolhido na última pergunta. */
export const TEXTOS_MOMENTO: Readonly<Record<string, string>> = {
  'trabalhar-logo': 'Você quer começar a trabalhar logo: comece pelo Lab, que mostra a rotina real da profissão.',
  'estudar-mais': 'Você vai fazer curso técnico ou faculdade: use a trilha para chegar à aula já sabendo como é o trabalho.',
  conhecendo: 'Você ainda está conhecendo as opções: experimente uma missão antes de decidir.',
}

export const TEXTO_EM_CONSTRUCAO =
  'Essa carreira chega em breve. Enquanto isso, comece pela rotina real da profissão em Suporte de TI, que tem muito em comum com ela.'

export const TEXTO_REGRA_INDICACAO = 'A indicação é uma orientação, não um teste psicológico. A decisão é sua.'

export const TEXTO_PONTO_DE_PARTIDA = 'Esta indicação é um ponto de partida. A decisão de por onde seguir continua sendo sua.'

/** Rótulo da opção escolhida, ou nulo quando o identificador não existe nesta versão do roteiro. */
export function rotuloDaResposta(pergunta: IdPerguntaDiagnostico, opcaoId: string): string | null {
  const alvo = ROTEIRO_DIAGNOSTICO.perguntas.find((item) => item.id === pergunta)
  return alvo?.opcoes.find((opcao) => opcao.id === opcaoId)?.rotulo ?? null
}

/** Convite_Mentor: bloco informativo do Plano de Carreira, sem formulário e sem envio de dados. */
export const CONVITE_MENTOR = {
  titulo: 'Seja mentor do projeto',
  texto:
    'O IT Career Simulator procura pessoas que queiram ajudar a escrever cenários, revisar textos e testar missões. Este convite é só informativo: não há formulário e nada sai deste navegador.',
} as const
