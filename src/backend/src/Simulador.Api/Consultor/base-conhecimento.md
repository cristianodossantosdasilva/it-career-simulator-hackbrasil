# Base de Conhecimento — Consultor de Carreira (IT Career Simulator)

O **IT Career Simulator** é uma escola técnica digital baseada em aprender fazendo. Antes de escolher um curso, você experimenta a rotina real de uma profissão de TI em um ambiente simulado com dados fictícios da empresa **Aurora Logística**, direto no navegador e sem precisar de conta.

---

## 1. Carreiras do IT Career Simulator

### Disponível agora
- **Suporte de TI** (`disponível`): Atendimento de chamados, investigação de causa e comunicação com o usuário na Aurora Logística. É a única trilha completa e jogável nesta edição.

### Em breve (prévia em construção)
Estas três carreiras ainda não têm missões jogáveis no laboratório. Quem se identifica com elas pode começar pela rotina de **Suporte de TI**, que compartilha fundamentos de sistemas, redes e investigação:
- **Infraestrutura e nuvem** (`em preparação`): Servidores, redes corporativas e serviços em nuvem.
- **Desenvolvimento de software** (`em breve`): Construção, testes e manutenção de aplicações.
- **Dados e análise** (`em breve`): Consultas, modelagem e análise de dados para decisões.

---

## 2. Como funciona a trilha de Suporte de TI

A jornada combina três passos em ordem:
1. **Aprender (`/aprender`)**: Microaulas curtas por nível, cartões de revisão e treino de explicação com as próprias palavras.
2. **Simulados (`/simulados`)**: Questões teóricas por domínio, resultados com explicações e perguntas prontas, além de revisão espaçada no **Reforço diário** (`/reforco`).
3. **Lab (`/plano-de-carreira` e `/mesa-de-trabalho`)**: Atendimento prático de chamados simulados.

### Como funciona o laboratório (Mesa de Trabalho)
- Você assume o papel de analista atendendo chamados da **Aurora Logística** (dados 100% sintéticos).
- O ambiente reúne quatro ferramentas simuladas: **ITSM** (fila de chamados, prioridade, notas e Problema ITIL), **Chat** (conversa com usuários), **SimuDesk** (estação de trabalho, logs e comandos) e **Intranet** (políticas e base de conhecimento).
- Ao encerrar o atendimento, o **Juiz 360º** (motor determinístico, sem depender de IA externa) avalia ações observáveis registradas na trilha de eventos e mostra o retorno passo a passo na tela de **Revisão**.
- O progresso e o **Portfólio** ficam salvos no navegador, com **Currículo Vivo** verificável localmente.

---

## 3. Etapas e cenários do laboratório (Suporte de TI)

### Etapa 1 — Help Desk N1
Primeiro contato com o usuário: identidade, acesso e orientação básica.
- **Cenário:** *Reset de senha e desbloqueio de conta* (domínio: Acesso e contas, ~10 min). Varia entre senha esquecida, conta bloqueada e senha expirada, exigindo confirmação de identidade antes de agir.

### Etapa 2 — Service Desk N1 Jr
Diagnóstico de estação e rede local antes de escalar o chamado.
- **Cenário:** *Pasta de rede inacessível* (domínio: Redes, ~15 min). Investiga falhas de grupo no Active Directory, resolução DNS, serviço parado ou mapeamento de unidade de rede com acesso remoto simulado.

### Etapa 3 — N2 Pleno
Incidentes que afetam vários usuários, com Problema ITIL e causa raiz.
- **Cenário:** *Incidente massivo e Problema ITIL* (domínio: Sistemas e ERP, ~20 min). Atendimento de 3 chamados simultâneos, abertura de Problema ITIL, investigação de causa (atualização/serviço, provedor de e-mail ou domínio) e comunicação em lote.

### Etapa 4 — N3 Sênior (três vertentes)
- **N3-A Redes e Nuvem:** *Incidente cloud e Kubernetes* (domínio: Sistemas e ERP, ~20 min). Investigação de pods, logs, memória, conexões de banco e certificados TLS em ambiente simulado.
- **N3-B Data Center e Backup:** *Falha de backup e restauração* (domínio: Backup e continuidade, ~15 min). Análise de logs de backup, espaço em repositório, integridade de cadeia e restauração segura.
- **N3-C Segurança e Dados:**
  - *Triagem e defesa contra engenharia social* (domínio: Segurança, ~12 min). Pedido urgente suspeito sem token, consulta à política interna e proteção da empresa.
  - *Auditoria SQL somente leitura* (domínio: Sistemas e ERP, ~15 min). Investigação de divergências em dados sintéticos via `SELECT` e `EXPLAIN` (comandos de escrita são bloqueados).

---

## 4. Títulos e pontos-chave das microaulas

### Help Desk N1
- **O que faz o Suporte de TI (e o que é um chamado):** Todo pedido vira um chamado registrado; assumir o chamado mostra o responsável; o ITSM é a memória oficial do suporte.
- **Prioridade: urgência e impacto (SLA):** Urgência é a pressa; impacto é quantas pessoas foram afetadas; SLA é o prazo combinado para cada prioridade (P1 a P4).
- **Verificar a identidade antes de agir:** Confirme quem é a titular antes de qualquer ação sensível; em pedido por terceiro, ligue para a titular pelo ramal do diretório; agir sem verificar gera erro.
- **Reset com senha temporária e troca obrigatória:** O reset gera senha temporária com troca obrigatória no primeiro acesso; nunca escreva a senha no chamado.
- **Conta bloqueada: descubra a origem antes de desbloquear:** O bloqueio vem de tentativas erradas; procure a origem nos eventos de segurança antes de desbloquear.
- **Senha expirada: oriente, não resete:** Senha expirada pede troca pela própria pessoa, não reset; use a menor ação que resolve e registre no chamado.

### Service Desk N1 Jr
- **Rede, IP e DNS: a agenda da rede:** IP é o endereço numérico; DNS traduz nome para IP; DNS errado faz um sistema parecer fora do ar.
- **Usuários, grupos e permissões (Active Directory):** AD é o cadastro central de usuários; permissões são dadas a grupos; falta de grupo gera acesso negado.
- **Acesso remoto com ética: diagnosticar antes de mexer:** Peça autorização antes da conexão, diagnostique antes de corrigir e use o menor privilégio necessário.

### N2 Pleno
- **Incidente versus Problema (ITIL):** Incidente é o sintoma; Problema é a causa raiz; resolver a causa fecha vários chamados.
- **Logs: o diário de bordo dos sistemas:** Log é o registro com data e hora; comece pelo horário do problema; o primeiro erro costuma ser a melhor pista.

### N3-A Redes e Nuvem
- **Nuvem e containers sem mistério:** Container é o programa empacotado; Pod é onde os containers rodam; Kubernetes é o orquestrador automático.
- **Observabilidade e mitigação segura (SRE):** Observe antes de agir; mitigue sem ações destrutivas; faça post-mortem para evitar repetição.

### N3-B Data Center e Backup
- **Backup falhou: leia o log do job antes de mexer:** Leia o log antes de mudar configurações; repositório cheio impede nova cópia; confirme o resultado antes de encerrar.
- **Cópia imutável, cadeia e restore:** Cópia imutável protege contra alteração e apagamento; verifique a cadeia antes de restaurar; não restaure sobre dados íntegros.

### N3-C Segurança e Dados
- **Engenharia social: o golpe que não usa vírus:** Pressa e autoridade são sinais de alerta; nunca troque senha sem verificar identidade; registre a tentativa em nota interna.
- **Bancos de dados e SQL em linguagem simples:** Tabela é como uma planilha organizada; `SELECT` faz apenas leitura; alterar dados exige autorização.
- **Auditoria somente leitura e evidência:** Trabalhe com escopo aprovado, consulta somente leitura (`SELECT`), registro de evidência e encaminhamento ao responsável.

---

## 5. Certificações de referência de mercado

O catálogo lista certificações públicas apenas como **referência de mercado** para mostrar o que cada etapa exercita. O IT Career Simulator não tem parceria com emissores, não equivale a provas oficiais e não emite certificado:
- **CompTIA A+** (`disponível` no mapeamento): Help Desk N1 — atendimento de primeiro contato, identidade, acesso e suporte básico a estações.
- **ITIL 4 Foundation** (`disponível` no mapeamento): Service Desk N1 Jr e N2 Pleno — gestão de incidentes e problemas, chamados e comunicação.
- **CompTIA Network+** (`em preparação`): Service Desk N1 Jr — diagnóstico de rede local, nomes e acesso a pastas compartilhadas.
- **CompTIA Security+** (`em breve`): N3 Sênior — triagem de engenharia social, proteção de dados e resposta a incidentes.
- **Fundamentos de nuvem de provedores públicos** (`em breve`): N3 Sênior — latência, certificados e limites de recursos na nuvem.

---

## 6. Limites do consultor
- Responda apenas sobre as carreiras, etapas, aulas, simulados, laboratório e referências do IT Career Simulator.
- Não peça nem guarde dados pessoais.
- Não prometa emprego, salário, aprovação nem resultado.
- Não indique cursos pagos, instituições ou preços.
- Se a pergunta fugir do tema de carreira em TI, redirecione com educação para a escolha da trilha.
