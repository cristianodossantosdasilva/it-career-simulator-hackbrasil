# Acesso e contas

Neste módulo você vai aprender como funcionam as contas de usuário, a organização de acessos em diretórios corporativos, as permissões em pastas e os controles de autenticação com senhas e múltiplos fatores. No Suporte de TI, grande parte dos chamados diários envolve alguém que não consegue entrar no sistema, precisa de acesso a uma pasta ou teve a conta bloqueada. Dominar esses fundamentos evita falhas graves de segurança e garante que a pessoa certa tenha exatamente o acesso necessário para trabalhar.

## Ciclo de vida da conta

Toda conta corporativa nasce, muda ao longo do tempo e precisa ser encerrada quando deixa de ser necessária. Esse conjunto de etapas forma o **ciclo de vida da conta** (admissão, movimentação e desligamento). Quando uma empresa não controla esse ciclo, acumula contas esquecidas de ex-colaboradores ou permissões antigas que ninguém mais usa, criando portas de entrada para incidentes.

### Admissão e criação de contas

Quando um novo colaborador entra na empresa, a criação da conta não deve ser feita de forma improvisada ou copiando permissões aleatórias de um colega antigo. A prática correta ao criar uma conta na admissão é seguir uma solicitação formal (aprovada pelo gestor ou pelo setor de Recursos Humanos), conceder apenas os acessos básicos do cargo e garantir que a pessoa defina uma senha própria no primeiro acesso.

- **Identificador único e nominativo:** cada pessoa deve ter seu próprio usuário (por exemplo, `ana.costa@aurora.local`), nunca compartilhando login com colegas. Sem contas individuais, é impossível saber quem realizou uma ação em caso de auditoria.
- **Menores privilégios desde o início:** a conta nova começa com o mínimo necessário para a função. Acessos extras são solicitados e aprovados separadamente.
- **Padronização de atributos:** preencher departamento, cargo e gestor no diretório facilita automações, listas de distribuição e futuras revisões de acesso.

> Na Aurora Logística: antes da segunda-feira em que um novo analista de logística começa, o RH abre um chamado vinculado ao fluxo de admissão, o suporte cria a conta nominal `lucas.lima@aurora.local` com troca obrigatória de senha no primeiro logon e vincula apenas os grupos padrão da equipe de expedição.

### Movimentação interna e mudança de função

Pessoas mudam de setor, recebem promoções ou assumem projetos temporários. Um dos problemas mais comuns nas empresas é o chamado **acúmulo de privilégios**: a pessoa muda do Financeiro para Compras, ganha as permissões de Compras, mas ninguém remove os acessos antigos do Financeiro.

Quando ocorre uma transferência de área, o procedimento correto envolve duas ações simultâneas: **adicionar** os grupos da nova função e **remover** os grupos da função anterior que não fazem mais sentido. Se houver necessidade de transição por alguns dias, o acesso antigo deve ter data para expirar.

- **Aprovação do novo gestor:** quem responde pelo setor de destino valida quais sistemas e pastas o colaborador passa a precisar.
- **Limpeza do setor de origem:** o acesso a pastas financeiras, planilhas de folha de pagamento ou módulos restritos do ERP deve ser revogado na mudança.

### Desligamento e encerramento de acessos

O desligamento é o momento mais crítico do ciclo de vida da conta. Se um colaborador sai da empresa e continua com acesso ao e-mail, à VPN ou a pastas na nuvem, os dados corporativos ficam expostos. Em desligamentos planejados ou imediatos, o suporte atua junto ao pedido formal de desligamento para executar um roteiro seguro.

1. **Desativar ou bloquear imediatamente a conta no diretório:** impedir novos acessos sem apagar o histórico de registros.
2. **Revogar sessões ativas e tokens:** encerrar sessões abertas no navegador, celular, VPN e aplicativos de e-mail, pois uma sessão já autenticada pode continuar funcionando por horas mesmo após a troca de senha.
3. **Remover acessos externos e encaminhar pendências:** transferir a caixa de e-mail ou arquivos de trabalho para o gestor responsável, quando previsto na política interna, e desativar chaves de acesso ou dispositivos vinculados.

A conta não deve ser excluída imediatamente no mesmo dia. Mantê-la **desativada** por um período definido em política preserva o histórico de auditoria, evita que o identificador seja reutilizado rapidamente e permite recuperar documentos vinculados ao usuário antes da remoção definitiva.

### Contas de serviço e contas privilegiadas

Nem toda conta pertence a uma pessoa. Sistemas, integrações e rotinas automáticas usam **contas de serviço** para conversar entre si, ler bancos de dados ou enviar relatórios. Já as **contas privilegiadas** pertencem a administradores que configuram servidores, diretórios e políticas de segurança.

Boas práticas para **contas de serviço** incluem:
- **Privilégio mínimo:** a conta de serviço de um sistema de backup só deve ler os diretórios que precisa copiar, nunca ter poder de administrador total do domínio.
- **Sem login interativo:** contas de serviço não devem permitir que alguém entre na área de trabalho do servidor digitando usuário e senha manualmente.
- **Inventário e responsável:** toda conta de serviço precisa ter um dono documentado e finalidade clara para que o time saiba o impacto antes de alterar ou desativar.

Para **contas privilegiadas**, toda ação administrativa gera impacto alto. Por isso, exige **registro de auditoria** completo contendo **quem** executou a ação (a conta nominal do administrador), **o que** foi alterado, **quando** ocorreu (data e hora sincronizadas) e **em qual recurso** ou origem.

### Revisão periódica de acessos e resposta a pedidos suspeitos

Mesmo com bons processos de admissão e movimentação, exceções acontecem. A **revisão periódica de acessos** (também chamada de **recertificação**) é a conferência regular em que gestores e donos de sistemas revisam a lista de usuários com permissão e confirmam se cada pessoa ainda precisa daquele acesso. O que não é mais necessário é revogado.

No dia a dia do atendimento, também surgem pedidos fora do padrão. Imagine receber um e-mail urgente assinado por um suposto diretor pedindo o reset imediato da senha de uma conta administrativa, sem abrir chamado e sem passar pela verificação normal. Nunca execute esse pedido. Urgência extrema, apelo à autoridade e tentativa de pular o processo são sinais clássicos de fraude. O correto é recusar a execução pelo e-mail, validar a solicitação por um canal oficial e conhecido (como o ramal interno do diretório ou o fluxo formal de chamados) e registrar a tentativa para a equipe de segurança.

> Erro comum: atender um pedido urgente de reset ou desbloqueio recebido por e-mail ou mensagem sem confirmar a identidade da pessoa solicitante, abrindo caminho para invasões por engenharia social.

### Para revisar
- O ciclo de vida da conta cobre admissão, movimentação interna e desligamento, mantendo os acessos alinhados à função atual.
- Na admissão, cria-se conta nominal única com menor privilégio; na transferência de setor, adicionam-se os novos acessos e removem-se os antigos.
- No desligamento, é essencial bloquear a conta no diretório e revogar sessões e tokens ativos, mantendo o histórico antes de excluir.
- Contas de serviço devem ter privilégio mínimo e não permitir login interativo; ações de contas privilegiadas precisam de auditoria com autor, ação, horário e recurso.
- Recertificação é a revisão periódica dos acessos pelos gestores, e pedidos urgentes fora do processo oficial devem ser bloqueados e verificados.

## Diretório e permissões

Em uma empresa com dezenas ou milhares de computadores, seria inviável criar usuários e senhas manualmente em cada máquina. Para centralizar identidades, computadores, grupos e políticas de segurança, as organizações usam um **serviço de diretório**, como o **Active Directory** (AD). Quando o colaborador troca a senha no diretório, a mudança passa a valer para todos os recursos integrados a ele.

### Como funciona o diretório e a gestão por grupos

No diretório, os usuários são organizados em **grupos**. Em vez de abrir a pasta do Financeiro e adicionar o nome da Maria, do João e da Carla um por um, o suporte adiciona um grupo (por exemplo, `GRP_FINANCEIRO_LEITURA`) à pasta e coloca os colaboradores dentro desse grupo.

Atribuir permissões a **grupos**, e não diretamente a cada usuário, traz três vantagens diretas:
- **Padronização:** quem entra no departamento recebe os mesmos acessos ao entrar no grupo certo.
- **Facilidade de manutenção:** quando uma pessoa muda de área, basta removê-la do grupo antigo e colocá-la no grupo novo, sem caçar permissões espalhadas por dezenas de pastas.
- **Clareza na auditoria:** fica simples responder quem tem acesso a um recurso consultando os membros de cada grupo.

### Princípio do menor privilégio

O **princípio do menor privilégio** determina que cada usuário, grupo ou sistema receba apenas a permissão estritamente necessária para cumprir seu trabalho, pelo menor tempo possível. Se um estagiário precisa apenas consultar relatórios mensais na pasta do Financeiro, ele deve receber permissão de **Leitura** (`Read`), e não de **Gravação** ou **Controle total**.

Dar permissões amplas demais "para evitar chamados futuros" cria riscos silenciosos: alguém pode apagar arquivos essenciais por acidente, alterar planilhas oficiais sem perceber ou, caso sua máquina seja infectada por um ransomware, criptografar todo o servidor de arquivos em poucos minutos.

> Na Aurora Logística: um estagiário do setor fiscal solicita acesso à pasta `\\fileserver.aurora.local\Financeiro\Relatorios` para conferir números mensais; o analista de suporte o inclui no grupo `GRP_FIN_RELATORIOS_RO`, que concede apenas permissão de leitura nessa subpasta específica.

### Permissões NTFS e permissões de compartilhamento

Em ambientes Windows com servidores de arquivos, existem duas camadas de permissão que trabalham juntas quando alguém acessa uma pasta pela rede: a **permissão de compartilhamento** (Share) e a **permissão NTFS** (do sistema de arquivos no disco).

Para entender qual acesso vale na prática, o técnico precisa aplicar duas regras fundamentais:

1. **Na combinação entre compartilhamento e NTFS, vale a mais restritiva:** quando o usuário entra pela rede, o Windows verifica a permissão do compartilhamento e a permissão NTFS, aplicando o menor conjunto comum entre elas. Por exemplo, se o compartilhamento dá **Leitura** para o grupo e o NTFS dá **Controle total**, quem acessa pela rede terá efetivamente apenas **Leitura**.
2. **Dentro do NTFS, a negação explícita vence a permissão:** se um usuário pertence a dois grupos, sendo que o Grupo A concede **Escrita** na pasta e o Grupo B tem **Negação explícita** (`Deny`) de escrita na mesma pasta, o resultado final é **acesso negado para escrita**. Na avaliação de permissões NTFS, `Deny` sempre tem prioridade sobre `Allow`.

Por causa dessa prioridade absoluta da negação explícita, o uso de `Deny` deve ser evitado na rotina comum. A maneira limpa de impedir um acesso é simplesmente não conceder a permissão (não incluir no grupo que permite), deixando a negação explícita apenas para casos muito específicos de contenção.

### Contas administrativas e separação de uso

Um erro clássico em equipes de TI é usar a mesma conta privilegiada de administrador para navegar na internet, abrir e-mails e gerenciar servidores. Boas práticas para **contas administrativas** exigem:
- **Separação de contas:** o técnico possui uma conta comum para e-mail, chat e tarefas cotidianas, e uma **conta administrativa separada** (por exemplo, `adm.carlos@aurora.local`) usada somente quando precisa elevar privilégios ou administrar sistemas.
- **Uso sob demanda e menor privilégio:** atuar com privilégios elevados apenas durante a tarefa administrativa necessária, evitando manter sessões de administrador abertas sem motivo.

### Bloqueio de conta por tentativas erradas

Quando uma conta é bloqueada após várias tentativas incorretas de senha, apenas clicar em "Desbloquear" resolve o sintoma por alguns minutos, mas o bloqueio volta logo depois. Antes de desbloquear, o analista deve **investigar a origem do bloqueio** nos registros de eventos de segurança do diretório.

Muitas vezes o bloqueio é causado por um celular antigo tentando sincronizar o e-mail com uma senha velha, uma tarefa agendada com credenciais desatualizadas, um mapeamento de rede guardado em cache ou até uma tentativa real de ataque por força bruta tentando adivinhar senhas. Descobrir o equipamento ou serviço de origem resolve o problema pela raiz.

> Erro comum: desbloquear uma conta repetidamente sem consultar o log de origem das falhas, deixando o usuário preso em um ciclo infinito de bloqueios ou ignorando uma tentativa de invasão ativa.

### Para revisar
- Permissões devem ser atribuídas a grupos no diretório, nunca diretamente a usuários individuais.
- Pelo princípio do menor privilégio, quem só precisa consultar arquivos recebe apenas permissão de Leitura.
- No acesso em rede, entre a permissão de compartilhamento e a permissão NTFS, prevalece a mais restritiva.
- No NTFS, uma negação explícita (`Deny`) sempre se sobrepõe a permissões concedidas (`Allow`).
- Administradores devem separar a conta de uso diário da conta administrativa, e bloqueios de conta exigem checar a origem antes de desbloquear.

## Senhas e MFA

Mesmo com permissões bem desenhadas, tudo desmorona se alguém descobrir ou roubar a senha do usuário. Por isso, a forma como a organização verifica quem está entrando — a **autenticação** — evoluiu muito nos últimos anos.

### Verificação de identidade no atendimento

Antes de redefinir qualquer senha, remover bloqueio ou alterar o segundo fator de autenticação de um colaborador, o primeiro passo do suporte é **verificar a identidade** do solicitante de acordo com a política da empresa. Um invasor pode abrir um chat se passando por um colega para pedir uma senha temporária.

Confirmar matrícula, ramal interno, dados cadastrais ou validar por um canal secundário confiável garante que o suporte não entregue a chave da empresa para a pessoa errada. Se o pedido vier de um terceiro (como um gestor pedindo pela colaboradora), o analista deve confirmar diretamente com a titular pelo contato oficial do diretório.

### Diretrizes atuais para senhas (NIST SP 800-63B)

Durante décadas, as empresas obrigavam os usuários a criar senhas curtas com símbolos complicados e a trocá-las a cada 30 ou 90 dias. Hoje sabemos que essa prática piora a segurança: as pessoas criam padrões previsíveis (como `Empresa@01`, `Empresa@02`, `Empresa@03`) ou anotam em papéis colados no monitor.

As diretrizes atuais do **NIST SP 800-63B** recomendam uma abordagem mais inteligente e humana:
- **Priorizar comprimento em vez de complexidade artificial:** frases-senha longas (como 12, 15 ou mais caracteres) são muito mais difíceis de quebrar do que senhas curtas cheias de símbolos.
- **Comparar contra listas de senhas comprometidas e comuns:** bloquear o uso de senhas que já apareceram em vazamentos públicos ou palavras óbvias como `123456` ou `aurora2026`.
- **Não exigir troca periódica arbitrária:** só forçar a troca de senha quando houver indício de comprometimento ou vazamento.
- **Permitir colar senhas nos campos de login:** isso incentiva o uso de **gerenciadores de senhas**, que são a melhor forma de guardar muitas senhas fortes, longas e exclusivas para cada serviço, sem que o usuário precise memorizar dezenas delas ou repetir a mesma senha em vários sites.

> Na Aurora Logística: ao ajudar uma colaboradora que esqueceu a senha, o analista confirma a identidade pelo protocolo interno, define uma senha temporária com troca obrigatória no primeiro acesso, nunca registra a senha em texto no chamado e orienta o uso de uma frase-senha longa salva no gerenciador corporativo.

### Autenticação multifator (MFA)

Uma senha sozinha pode vazar, ser adivinhada ou capturada em um site falso. A **autenticação multifator (MFA)** exige a combinação de pelo menos **dois fatores de categorias diferentes** para provar a identidade:

1. **Algo que você sabe:** senha, PIN ou frase-senha.
2. **Algo que você tem:** aplicativo autenticador no celular, chave de segurança física USB ou NFC, token de hardware.
3. **Algo que você é:** biometria, como impressão digital ou reconhecimento facial.

É importante não confundir MFA real com duas verificações da mesma categoria. Pedir uma senha e logo depois uma pergunta secreta ("qual o nome do seu primeiro animal?") usa dois fatores do tipo "algo que você sabe" — portanto, não é MFA verdadeiro. Combinar **senha + código no aplicativo autenticador** ou **senha + chave física FIDO2** sim é autenticação multifator real.

### Resistência a phishing e fadiga de MFA

Nem todo segundo fator oferece o mesmo nível de proteção. Códigos enviados por SMS ou e-mail podem ser interceptados ou redirecionados, e até notificações de aprovação por push ("Clique em Sim para entrar") sofrem com dois ataques frequentes:

- **Fadiga de MFA (MFA bombing):** o invasor já tem a senha da vítima e dispara dezenas de pedidos de aprovação push seguidos, esperando que o colaborador clique em "Aprovar" por cansaço ou distração. Se um usuário relatar várias notificações de MFA que ele não iniciou, o suporte deve orientá-lo a **negar todas as solicitações**, **trocar a senha imediatamente** (pois ela já foi descoberta) e registrar um incidente de segurança para revisão de sessões.
- **Phishing com proxy em tempo real:** páginas falsas que capturam senha e código temporário digitado pelo usuário ao mesmo tempo.

O segundo fator que resiste melhor a phishing é a **chave de segurança física baseada em FIDO2/WebAuthn** (ou passkeys vinculadas ao domínio). Esse método valida criptograficamente o endereço real do site antes de liberar o acesso; se o usuário cair em um site falso com domínio parecido, a chave simplesmente não assina o login.

### Login único (SSO)

À medida que a empresa adota ERP, e-mail, sistema de chamados e ferramentas na nuvem, gerenciar dezenas de senhas diferentes vira um caos. O **login único (SSO — Single Sign-On)** permite que o usuário se autentique uma única vez em um provedor de identidade central (aplicando MFA e políticas de segurança em um só ponto) e acesse todos os aplicativos autorizados sem digitar a senha novamente em cada um.

Os principais benefícios do SSO para o usuário e para o Suporte de TI são:
- **Menos senhas para lembrar e menos chamados de reset.**
- **Aplicação uniforme de MFA e bloqueio centralizado:** ao desligar a conta no provedor central, o acesso a todos os sistemas integrados cai junto.
- **Melhor experiência de uso** com segurança consistente.

> Erro comum: achar que uma segunda pergunta secreta conta como MFA ou instruir o usuário a aprovar notificações de login no celular quando ele mesmo não tentou entrar no sistema.

### Para revisar
- Antes de qualquer reset de senha, o primeiro passo é confirmar a identidade do solicitante pelo procedimento oficial.
- O NIST SP 800-63B recomenda senhas/frases longas, bloqueio de senhas vazadas, permissão de gerenciadores de senhas e troca apenas quando houver comprometimento.
- MFA verdadeiro combina fatores de categorias distintas (saber, ter, ser), e chaves físicas FIDO2/passkeys são as mais resistentes a phishing.
- Várias notificações de MFA não solicitadas indicam que a senha vazou: negar os pedidos, trocar a senha imediatamente e acionar segurança.
- O login único (SSO) centraliza a autenticação, reduz o número de senhas e facilita aplicar MFA e revogar acessos no desligamento.

## Resumo do módulo

- O ciclo de vida da conta envolve admissão com menor privilégio, remoção de acessos antigos na movimentação interna e bloqueio com revogação de sessões no desligamento.
- Contas de serviço devem ter privilégio mínimo e sem login interativo; ações de contas privilegiadas precisam de auditoria detalhada (quem, o quê, quando e onde).
- A recertificação (revisão periódica de acessos) evita o acúmulo de privilégios ao longo do tempo.
- Pedidos urgentes fora do fluxo formal, mesmo em nome de diretores, devem ser recusados e verificados por canal oficial para evitar engenharia social.
- No diretório (como Active Directory), permissões devem ser aplicadas a grupos, nunca a usuários avulsos.
- Entre compartilhamento e NTFS vale a permissão mais restritiva; dentro do NTFS, a negação explícita (`Deny`) sempre vence a permissão (`Allow`).
- Contas administrativas devem ser separadas da conta de uso diário, e bloqueios de conta exigem investigar a origem nos logs antes de desbloquear.
- Conforme o NIST SP 800-63B, comprimento e bloqueio de senhas comprometidas valem mais que trocas frequentes ou regras artificiais; gerenciadores de senhas são recomendados para manter senhas fortes e únicas.
- Autenticação multifator (MFA) exige categorias distintas de fator; FIDO2/WebAuthn oferece a maior resistência contra phishing, e fadiga de MFA exige negação e troca imediata de senha.
- O login único (SSO) simplifica a vida do usuário e fortalece o controle centralizado de identidade na organização.
