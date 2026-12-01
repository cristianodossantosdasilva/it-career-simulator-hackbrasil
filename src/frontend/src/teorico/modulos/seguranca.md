# Segurança

Neste módulo você vai aprender os fundamentos de segurança que o técnico de Suporte de TI precisa dominar no dia a dia: quais controles técnicos protegem uma empresa, como as pessoas são enganadas por golpes que não envolvem nenhuma falha de software e o que fazer nos primeiros minutos de um incidente. Isso importa porque o suporte é, quase sempre, o primeiro lugar para onde alguém liga quando clicou em algo estranho, quando um arquivo sumiu ou quando o computador começou a se comportar de forma esquisita. A forma como o técnico reage nesses minutos decide se o problema fica restrito a uma máquina ou se alcança a empresa inteira. Segurança não é tarefa de um departamento isolado: é uma postura de todos, e quem atende chamados está na linha de frente.

## Controles técnicos

### Vulnerabilidade, ameaça e risco

Três palavras aparecem o tempo todo e são frequentemente confundidas. A **vulnerabilidade** é uma fraqueza em um sistema, em uma configuração ou em um processo: um programa desatualizado, uma senha fraca, uma porta aberta sem necessidade. A **ameaça** é algo ou alguém capaz de explorar essa fraqueza, como um criminoso, um programa malicioso ou até um erro humano. O **risco** nasce da combinação das duas: quanto mais grave a vulnerabilidade e quanto mais provável a ameaça, maior o risco.

Uma porta destrancada é uma vulnerabilidade. Um ladrão que passa pela rua é a ameaça. O risco é a chance de o ladrão entrar por aquela porta, e o prejuízo que isso causaria. Os controles técnicos existem para reduzir esse risco, fechando vulnerabilidades ou dificultando a ação das ameaças.

### Defesa em profundidade

Nenhum controle é perfeito. Por isso a prática recomendada é a **defesa em profundidade**: usar várias camadas de proteção, de modo que a falha de uma não exponha tudo. As camadas se combinam em níveis diferentes:

- na **rede**, com firewall e separação entre áreas;
- na **estação de trabalho**, com antivírus, atualizações e criptografia de disco;
- na **identidade**, com senhas fortes, autenticação em dois fatores e privilégios mínimos;
- nos **dados**, com permissões corretas e cópias de segurança;
- nas **pessoas**, com treinamento e canais claros para reportar suspeitas.

Se um e-mail malicioso passa pelo filtro, o antivírus pode bloquear o anexo. Se o antivírus falha, a conta com privilégios mínimos limita o estrago. Se o estrago acontece, o backup permite recuperar. Cada camada cobre a falha da anterior.

### Atualizações e correções

Fabricantes descobrem falhas em seus programas continuamente e publicam **correções**, também chamadas de patches. Muitos ataques bem-sucedidos exploram falhas que já tinham correção disponível há meses, e que a vítima não aplicou. Por isso manter sistemas operacionais, navegadores, aplicativos e equipamentos de rede atualizados é uma das medidas mais eficazes e baratas de segurança. Aplicar a correção fecha a porta que o atacante conhece.

Isso não significa instalar tudo sem pensar. Em sistemas críticos, as atualizações passam por teste e por uma janela de manutenção combinada, como se vê na gestão de mudanças. Mas adiar para sempre é um erro, porque a lista de vulnerabilidades conhecidas só cresce.

> Na Aurora Logística: o técnico percebe que três notebooks do setor de logística de aurora.local estão meses sem atualização do sistema e agenda a instalação das correções fora do horário de expedição.

> Erro comum: desativar as atualizações automáticas porque "o computador reinicia na hora errada", em vez de ajustar o horário de manutenção.

### Firewall

O **firewall** é um controle que filtra o tráfego de rede conforme regras, permitindo ou bloqueando conexões. Ele decide, por exemplo, que o servidor de arquivos só aceita conexões vindas da rede interna e que a porta de administração remota não pode ser acessada de fora. Quanto menos serviços ficam expostos, menor a superfície de ataque. Há firewalls em equipamentos de rede e também em cada computador, e os dois se complementam.

Uma boa regra de firewall segue o princípio de liberar somente o necessário. Abrir uma porta "só para testar" e esquecer aberta é um dos erros mais comuns, e o técnico deve registrar e desfazer esse tipo de liberação temporária.

### Criptografia em trânsito: TLS e HTTPS

Quando você acessa um site com o cadeado no navegador, a comunicação usa **TLS**, o protocolo por trás do HTTPS. O TLS protege o **conteúdo da comunicação em trânsito** contra leitura e alteração por terceiros: ele cifra os dados entre o cliente e o servidor e garante sua integridade. Sem isso, qualquer pessoa na mesma rede, como em um Wi-Fi público, poderia ler senhas e mensagens.

É importante saber o que o TLS **não** faz. Ele não garante que o site seja honesto: um site de golpe também pode ter cadeado. Ele também não protege o dado depois de chegar ao destino. O cadeado diz que a conversa é privada, não que o interlocutor é confiável.

### Privilégio mínimo e segregação de funções

O **princípio do privilégio mínimo** diz que cada pessoa e cada programa deve ter somente o acesso de que precisa para trabalhar. Um usuário comum não precisa ser administrador do computador. Quando uma conta com poderes demais é comprometida, o dano é muito maior.

A **segregação de funções** complementa a ideia: divide as etapas críticas de um processo entre pessoas diferentes, para que ninguém o controle sozinho do início ao fim. Quem cadastra um fornecedor não deve aprovar o pagamento a ele. Assim, uma fraude exige que duas pessoas combinem entre si. Uma conta administrativa separada da conta de uso diário também é uma aplicação desse espírito: navegar na internet e ler e-mails com a conta de administrador é arriscado.

### Bloqueio de tela

Parece detalhe, mas é um controle importante. Uma sessão aberta dá a qualquer pessoa que passe pela mesa o seu acesso. Bloquear a tela ao se afastar, por exemplo com as teclas Win e L, impede que outra pessoa use a sessão e aja em seu nome. Em escritórios, recepções e espaços compartilhados isso evita desde brincadeiras de mau gosto até acessos indevidos a dados sensíveis.

### Acesso remoto seguro por VPN

Com o trabalho remoto, muita gente acessa a rede da empresa de fora. A **VPN** cria um canal cifrado entre o equipamento da pessoa e a rede corporativa. Mas uma VPN mal protegida é uma porta de entrada. Dois controles tornam o acesso muito mais seguro:

1. **Autenticação multifator (MFA) para todos os usuários.** Mesmo que a senha seja roubada, o criminoso precisa de um segundo fator.
2. **Verificação do estado do dispositivo antes de liberar o acesso.** O equipamento precisa estar atualizado e com proteção ativa. Um computador comprometido não deve entrar na rede.

### Medidas contra ransomware

O **ransomware** é um programa malicioso que criptografa os arquivos da vítima e exige pagamento para devolvê-los. Não existe medida única contra ele, mas algumas se destacam:

- **backups offline ou imutáveis e testados**, que permitem recuperar os dados sem pagar o resgate;
- **correções aplicadas em dia**, para fechar as brechas que o ataque explora;
- **privilégios limitados**, para que, se uma conta for atingida, o programa não consiga alcançar tudo;
- **treinamento das pessoas**, porque a maioria dos ataques começa com um e-mail ou um anexo.

Repare como a defesa em profundidade aparece de novo: cada medida cobre a falha de outra.

> Na Aurora Logística: depois de um alerta de ransomware em outra empresa do setor, o time de aurora.local confere se os backups do servidor de arquivos têm uma cópia desconectada da rede e se a última restauração de teste foi bem-sucedida.

> Erro comum: acreditar que o antivírus sozinho basta e deixar de manter backups e correções.

### Para revisar

- Qual a diferença entre vulnerabilidade, ameaça e risco?
- O que é defesa em profundidade e quais camadas ela combina?
- Por que atualizar sistemas e aplicativos reduz o risco?
- O que o TLS protege e o que ele não garante?
- Que controles tornam a VPN mais segura?
- Quais medidas reduzem o risco de ransomware?

## Engenharia social

### O que é engenharia social

A **engenharia social** é a manipulação de pessoas para que revelem informações ou façam algo que beneficie o atacante. Em vez de invadir um sistema, o criminoso convence alguém a abrir a porta. Funciona porque explora sentimentos humanos normais: vontade de ajudar, respeito à autoridade, medo, curiosidade e pressa. O técnico de suporte é um alvo atraente, porque tem poder de redefinir senhas e liberar acessos, e porque a profissão o ensina a ser prestativo.

### Phishing

O **phishing** é a forma mais comum: uma mensagem, normalmente um e-mail, que se passa por uma pessoa ou empresa confiável para levar a vítima a clicar em um link, abrir um anexo ou informar dados. Os sinais clássicos aparecem em combinação:

- **remetente com domínio parecido** com o da empresa, mas com pequenas diferenças nas letras;
- **link para um site estranho**, que não corresponde ao endereço que o texto sugere;
- **tom de urgência**, como "sua conta expira em uma hora";
- **pedido de senha ou de dados** por mensagem, algo que serviços sérios não fazem;
- erros de linguagem ou saudações genéricas.

A conduta correta diante de uma suspeita é simples: **não clicar, não informar nada e reportar** à equipe de segurança pelo canal definido. Reportar é importante porque a mesma mensagem costuma chegar a várias pessoas, e a equipe pode bloqueá-la antes que alguém caia.

### Golpes por telefone e por mensagem

O mesmo princípio vale em outros canais. Em ligações e mensagens, o golpista finge ser um executivo, um colega de outro setor ou um funcionário de fornecedor, e pede algo "urgente" que pula o processo. Quando alguém liga dizendo ser o chefe e exige a liberação imediata de acesso remoto à própria máquina, a atitude correta é **exigir a validação de identidade pelo processo, recusar até confirmar e registrar a tentativa**. Uma ação sensível sem identidade validada não deve acontecer, por mais convincente que seja a voz ou por mais importante que seja o cargo.

Registrar a tentativa tem valor: ajuda a perceber campanhas, porque o mesmo golpista costuma tentar vários colaboradores.

### Mídia abandonada

Outra técnica antiga e eficaz é deixar um pen drive em um local de grande circulação, como o estacionamento, e esperar que a curiosidade faça o resto. Ao ser conectada, a mídia pode instalar programas maliciosos. A conduta é **não conectar** e entregar a mídia à segurança ou à TI, que a examina em ambiente isolado. A regra vale para qualquer dispositivo desconhecido, inclusive cabos de carregamento e brindes.

### Fraude do falso executivo

Em uma fraude muito frequente, o criminoso envia um e-mail que parece vir do diretor, pedindo uma transferência urgente e sigilosa. O golpe depende de pressa e de um único canal de comunicação. A defesa mais eficaz é **confirmar por um segundo canal já conhecido**, como o telefone cadastrado, e **exigir dupla aprovação** para pagamentos fora do padrão. Quebrar a pressa e acrescentar uma segunda pessoa no processo desmonta a fraude.

> Na Aurora Logística: o técnico recebe uma ligação de alguém que diz ser o diretor e pede a nova senha do e-mail dele na hora, e responde que o procedimento exige a confirmação pelo ramal cadastrado antes de qualquer reset.

> Erro comum: ceder porque a pessoa é "importante" ou está "com muita pressa", pulando a verificação de identidade.

### O papel do técnico

O técnico tem duas responsabilidades. A primeira é **não ser a brecha**: seguir sempre o processo de verificação antes de redefinir senhas, liberar acessos ou instalar programas, mesmo sob pressão. A segunda é **ajudar os colegas**: tratar quem relata um e-mail suspeito com agradecimento, e nunca com bronca, porque uma cultura em que as pessoas têm medo de reportar é a que mais demora a descobrir os problemas. Quem clicou e avisou rápido merece apoio, pois cada minuto ganho reduz o estrago.

### Para revisar

- O que é engenharia social e por que funciona?
- Quais sinais, juntos, indicam um e-mail de phishing?
- Qual a conduta ao receber uma mensagem suspeita?
- O que fazer com um pen drive desconhecido encontrado na empresa?
- Como reagir a uma ligação em que alguém exige acesso imediato dizendo ser o chefe?
- Qual a melhor defesa contra a fraude do falso executivo?

## Resposta a incidentes

### O que é um incidente

Um **incidente de segurança** é um evento que compromete, ou ameaça comprometer, a confidencialidade, a integridade ou a disponibilidade de informações ou sistemas. Pode ser um malware em uma estação, uma conta invadida, um vazamento de dados ou um ataque de ransomware. Ter um **processo de resposta a incidentes** significa que, quando acontece, ninguém precisa decidir tudo na hora do susto: há papéis, passos e canais combinados.

### O ciclo do NIST

O NIST, instituto de normas dos Estados Unidos, publicou um guia amplamente usado para tratar incidentes. Em sua descrição clássica, o ciclo tem fases que se repetem:

1. **Preparação.** Antes de qualquer problema: ferramentas, inventário, treinamento, contatos e procedimentos definidos.
2. **Detecção e análise.** Perceber que algo está errado e entender o que é, até onde vai e qual a gravidade.
3. **Contenção, erradicação e recuperação.** Impedir que o problema se espalhe, remover a causa e voltar à operação normal.
4. **Lições aprendidas.** Depois que tudo passa, revisar o que aconteceu e melhorar.

Entender o ciclo ajuda o técnico a saber em que ponto está. Ao receber o primeiro chamado, ele está na detecção. Ao isolar uma máquina, está na contenção.

### Primeira conduta diante de um malware

Quando o antivírus detecta um malware em uma estação, a conduta inicial adequada é **isolar a máquina da rede, preservar evidências e acionar o processo de incidente**. Isolar contém a propagação: um programa malicioso pode usar a rede para alcançar compartilhamentos e outros computadores. Preservar evidências permite entender o que aconteceu, e por isso não se formata o equipamento às pressas nem se apagam os arquivos suspeitos. Acionar o processo garante que quem decide e quem investiga sejam envolvidos.

Isolar não é o mesmo que desligar a todo custo. Em alguns casos, manter o equipamento ligado, porém desconectado da rede, preserva informações úteis para a análise. Siga o procedimento da empresa e, na dúvida, pergunte ao responsável pelo incidente.

### Ransomware: o que fazer primeiro

Quando arquivos de uma estação aparecem criptografados e surge uma mensagem exigindo resgate, a primeira ação é **desconectar a estação da rede e acionar o processo de incidente**. Desconectar evita que o programa chegue a compartilhamentos e a outras máquinas. A decisão sobre pagar ou não o resgate não cabe ao técnico: pertence à gestão, com base no processo, no apoio jurídico e na análise de riscos. Em geral, especialistas desaconselham pagar, porque não há garantia de recuperação e o pagamento incentiva novos ataques. A melhor resposta é ter backups íntegros, o que torna o resgate desnecessário.

> Na Aurora Logística: ao ver uma mensagem de resgate na estação do almoxarifado, o técnico desconecta o cabo de rede, fotografa a tela, avisa o responsável pelo incidente e não toca em mais nada.

> Erro comum: reiniciar e tentar limpar a máquina por conta própria, o que apaga evidências e atrasa a contenção.

### Credenciais comprometidas

Se um colaborador clicou em um link de phishing e digitou a senha, a credencial deve ser considerada **comprometida**. O que fazer primeiro:

- **trocar a senha** da conta;
- **revogar as sessões ativas**, porque o atacante pode já estar logado e a troca de senha sozinha nem sempre derruba essas sessões;
- **verificar acessos suspeitos**, como logins de lugares incomuns, regras de encaminhamento de e-mail criadas e arquivos acessados;
- **abrir um incidente** formalmente.

A ordem importa: cortar o acesso primeiro e investigar em seguida. Se a mesma senha era usada em outros serviços, eles também precisam de atenção, e é um bom momento para explicar à pessoa a importância de senhas diferentes e do segundo fator.

### Logs e relógios sincronizados

Para entender um incidente, é preciso reconstruir a **linha do tempo**: quem fez o quê, em que ordem. Isso só é possível se os **registros (logs)** foram preservados e se os **relógios dos sistemas estão sincronizados**, normalmente pelo protocolo NTP. Se o servidor A marca 10h00 e o servidor B marca 10h17 para o mesmo evento, é impossível saber o que veio antes. Registros alterados ou apagados também comprometem a investigação, e em casos formais podem tirar o valor de prova.

Por isso, em um incidente, o técnico evita mexer nos arquivos de registro, copia o que for necessário seguindo o procedimento e anota o horário de cada ação que ele mesmo executar.

### Lições aprendidas

Depois que o incidente é resolvido, vem a etapa de **lições aprendidas**. Seu objetivo é **identificar causas e falhas de processo e ajustar os controles para reduzir a chance de repetição**. A revisão é feita sem caça a culpados: pergunta-se o que falhou, o que funcionou, o que demorou e o que deve mudar. Talvez falte um alerta, um treinamento, uma regra de firewall ou um backup que não foi testado. Sem essa etapa, a empresa paga o preço do incidente e não aprende nada com ele.

### Comunicação durante o incidente

A comunicação é parte da resposta. O técnico informa quem precisa saber, pelos canais definidos, e evita divulgar detalhes em conversas informais ou em grupos abertos, onde o atacante poderia estar observando. Usuários afetados recebem orientações claras e curtas, como não usar a máquina ou aguardar contato. Informações para a imprensa ou para clientes não são responsabilidade do suporte: ficam com a gestão e com as áreas responsáveis. Tudo o que o técnico fizer deve ser registrado no chamado, com horário.

### Para revisar

- Quais são as fases do ciclo de tratamento de incidentes do NIST?
- Qual a conduta inicial diante de um malware detectado em uma estação?
- Qual a primeira ação diante de arquivos criptografados e uma mensagem de resgate?
- O que fazer quando alguém digitou a senha em uma página de phishing?
- Por que preservar logs e sincronizar relógios importa?
- Qual o objetivo das lições aprendidas?

## Resumo do módulo

- Vulnerabilidade é a fraqueza, ameaça é quem pode explorá-la e o risco nasce da combinação dos dois.
- Defesa em profundidade combina várias camadas, de modo que a falha de uma não exponha tudo.
- Manter sistemas atualizados fecha falhas que os atacantes já conhecem.
- O TLS protege a comunicação em trânsito contra leitura e alteração, mas não garante que o site seja confiável.
- Privilégio mínimo, segregação de funções, bloqueio de tela e MFA reduzem o estrago quando algo dá errado.
- Phishing combina domínio parecido, link estranho e urgência: não clique, não informe e reporte.
- Ações sensíveis exigem identidade validada pelo processo, e o falso executivo se desfaz com confirmação por um segundo canal e dupla aprovação.
- Diante de malware ou ransomware, isole a máquina da rede, preserve evidências e acione o processo de incidente.
- Se uma credencial foi entregue, troque a senha, revogue sessões, verifique acessos e abra um incidente.
- Logs íntegros e relógios sincronizados permitem montar a linha do tempo, e as lições aprendidas transformam o incidente em melhoria.
