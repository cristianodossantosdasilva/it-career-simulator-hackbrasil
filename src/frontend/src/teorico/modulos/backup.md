# Backup e continuidade

Neste módulo você vai aprender a pensar em backup como parte de uma ideia maior: manter a empresa funcionando quando algo dá errado. Vai entender o que são metas de recuperação como RPO e RTO, como o plano de continuidade organiza prioridades, quais estratégias de cópia existem e por que cada uma tem vantagens e limites, e como restaurar dados com cuidado e de forma comprovada. Isso importa no Suporte porque os pedidos de recuperação chegam todos os dias: um arquivo apagado por engano, uma planilha sobrescrita, um servidor que não liga. Em situações mais graves, como um ataque de ransomware ou um incêndio, a diferença entre uma empresa que se recupera em horas e outra que fecha as portas está no que foi preparado antes. O técnico que entende backup de verdade atende melhor o usuário e protege o negócio.

## Continuidade

### Backup não é o mesmo que continuidade

O **backup** é uma cópia dos dados guardada para o caso de eles serem perdidos. A **continuidade** é mais ampla: é a capacidade de manter ou retomar os processos importantes da empresa depois de um evento grave, como falta de energia prolongada, falha de equipamento, ataque cibernético, incêndio ou inundação. O backup é uma peça dessa capacidade, mas sozinho não basta. De pouco adianta ter os dados guardados se não há servidor para onde restaurá-los, rede para acessá-los ou pessoas que saibam o que fazer.

Duas siglas costumam aparecer juntas. O **plano de continuidade de negócios** descreve como a empresa continua operando seus processos críticos durante a crise. O **plano de recuperação de desastres** descreve como restabelecer a tecnologia, como sistemas, redes e dados, depois do evento. Ambos definem prioridades, responsáveis e passos, e só funcionam se forem **testados periodicamente e mantidos atualizados**. Um plano que ninguém leu há três anos e que cita um servidor que já foi desligado é um documento, e não um plano.

### RPO e RTO

Dois números orientam toda a estratégia de proteção de dados.

O **RPO**, objetivo de ponto de recuperação, é a **perda máxima de dados aceitável, medida em tempo**. Se o RPO de um sistema é de quatro horas, a empresa aceita perder, no pior caso, o que foi registrado nas últimas quatro horas antes do problema. Isso significa que o backup, ou a replicação, precisa acontecer pelo menos a cada quatro horas.

O **RTO**, objetivo de tempo de recuperação, é o **tempo máximo para restabelecer o serviço**. Se o RTO é de duas horas, o sistema precisa estar funcionando de novo em até duas horas depois da falha. Isso influencia a escolha da solução: restaurar de fita guardada em outro prédio leva muito mais tempo do que ativar um ambiente que já está pronto.

Uma forma fácil de lembrar: o RPO olha para o **passado** e pergunta quanto dado podemos perder. O RTO olha para o **futuro** e pergunta em quanto tempo precisamos voltar. Os dois são definidos pelo negócio, não pela TI. Quem sabe quanto custa uma hora parada do faturamento é a área responsável por ele, e a TI traduz a necessidade em solução técnica.

Para definir o RPO de um sistema, ajudam duas perguntas. Quanto tempo de dados o negócio aceita perder? Com que frequência os dados desse sistema mudam? Um cadastro que muda uma vez por semana tolera um RPO longo. Um sistema de pedidos que recebe dezenas de registros por minuto exige um RPO curto.

> Na Aurora Logística: o diretor da expedição afirma que perder mais de uma hora de pedidos do ERP seria inaceitável, e a TI registra RPO de uma hora e RTO de duas horas para esse sistema.

> Erro comum: a TI decidir sozinha o RPO e o RTO, sem consultar a área de negócio que sente o prejuízo.

### Inventário e prioridade dos sistemas críticos

Um bom plano de recuperação de desastres começa por saber **o que existe e o que é mais importante**. O inventário lista os sistemas, os dados, os equipamentos e as dependências entre eles, com uma prioridade para cada um. Nem tudo precisa voltar ao mesmo tempo: o sistema de faturamento pode ser mais urgente do que o portal de notícias internas.

Cada sistema crítico recebe seu **RTO e seu RPO definidos**, porque sistemas diferentes têm necessidades diferentes. Saber o que é crítico e qual a meta de recuperação de cada um orienta a ordem e o esforço da recuperação. Também é essencial mapear as dependências: de nada serve restaurar o ERP se o serviço de diretório, que autentica os usuários, ainda não voltou.

### Cópia fora do local

Se todas as cópias de segurança ficam no mesmo prédio dos servidores, um único evento pode destruir tudo de uma vez: incêndio, inundação, roubo, queda de raio. Por isso é fundamental manter uma cópia **fora do local**, chamada de off-site. Pode ser em outra unidade da empresa, em um cofre de terceiros ou na nuvem. O objetivo é sobreviver a eventos que atingem o local inteiro. Quando todos os ovos estão na mesma cesta, uma queda da cesta basta para perder tudo.

### Sites de contingência

Para o RTO muito baixo, algumas empresas mantêm um **site de contingência**, um ambiente alternativo para assumir a operação. Existem níveis diferentes:

- **Hot site:** um ambiente alternativo já equipado e com dados atualizados, pronto para assumir com pouca interrupção. Permite RTO muito baixo, ao custo de manter dois ambientes funcionando.
- **Warm site:** um ambiente parcialmente preparado, com equipamentos instalados, mas que precisa receber os dados mais recentes e algumas configurações antes de assumir.
- **Cold site:** apenas o espaço e a infraestrutura básica, como energia e conectividade. Tudo precisa ser instalado e restaurado, e por isso o tempo de recuperação é longo, porém o custo é baixo.

A escolha depende do RTO exigido e do orçamento. Uma empresa que não pode parar por mais de alguns minutos investe em hot site. Outra, que tolera dias, pode se contentar com um cold site ou com a restauração em nuvem.

### Plano de continuidade na prática

Quando o desastre acontece, o plano precisa responder rapidamente a perguntas simples: quem declara o desastre, quem avisa os usuários, onde está a lista de contatos, em que ordem os sistemas voltam, e como as pessoas trabalham enquanto isso, talvez com processos manuais. Testes periódicos, como simulações de mesa e exercícios de restauração, revelam as falhas do plano em um ambiente seguro. Descobrir que o telefone do responsável mudou durante um teste é um aborrecimento. Descobrir isso no meio de um desastre é um problema.

### Para revisar

- Qual a diferença entre backup e plano de continuidade?
- O que significam RPO e RTO e quem os define?
- Que perguntas ajudam a definir o RPO de um sistema?
- Por que guardar uma cópia fora do local?
- O que caracteriza um hot site?
- Por que um plano de continuidade precisa ser testado e atualizado?

## Estratégias de backup

### A regra 3-2-1 e suas evoluções

A regra mais conhecida de proteção de dados é a **3-2-1**: ter **3 cópias** dos dados, em **2 tipos de mídia** diferentes, com **1 cópia fora do local**. A cópia de produção conta como uma das três. Em seguida vêm duas cópias de backup, em mídias diferentes, como um disco de rede e a nuvem, ou um disco e uma fita. A cópia externa garante a sobrevivência diante de um desastre local, e as mídias diferentes reduzem a chance de um defeito comum às duas.

Com o aumento dos ataques de ransomware, a regra ganhou uma versão ampliada, a **3-2-1-1-0**. O primeiro 1 adicional pede uma cópia **offline, isolada ou imutável**, que um invasor não consiga apagar nem criptografar. O 0 final pede **zero erros** na verificação, o que significa que os backups são conferidos e testados para garantir que realmente podem ser restaurados. Esse 0 liga a estratégia ao tópico de restauração: sem teste, não há certeza.

### Backup completo

O **backup completo**, ou full, copia todos os dados selecionados, independentemente de backups anteriores. Tem a vantagem de ser o mais simples de restaurar, porque uma única cópia contém tudo. A desvantagem é que ocupa mais espaço e leva mais tempo para ser feito. Por isso, em geral, não se faz um completo a cada hora. Costuma-se fazer um completo em intervalos maiores, como semanal, e combinar com outros tipos nos intervalos.

### Backup incremental

O **backup incremental** copia somente o que mudou desde o último backup, **de qualquer tipo**. É rápido e econômico, porque cada execução guarda pouca coisa. A contrapartida aparece na restauração: é preciso a **cadeia inteira**, ou seja, o último backup completo e todos os incrementais feitos depois dele, aplicados na ordem. Se um elo dessa cadeia estiver corrompido ou ausente, os incrementais seguintes ficam inúteis.

### Backup diferencial

O **backup diferencial** copia tudo o que mudou desde o **último backup completo**. A cada dia ele fica um pouco maior, porque acumula as mudanças desde o completo. Para restaurar, bastam **dois conjuntos**: o último completo e o diferencial mais recente. Por isso a restauração é mais simples e menos sujeita a falhas de cadeia do que a do incremental. Em contrapartida, ocupa mais espaço e leva mais tempo para ser feito do que o incremental.

Comparando os três de forma qualitativa:

- O completo é o mais lento de fazer, o mais pesado em espaço e o mais simples de restaurar.
- O incremental é o mais rápido de fazer e o mais leve, mas o mais trabalhoso de restaurar.
- O diferencial fica no meio: restaura com apenas dois conjuntos e pesa mais do que o incremental.

A escolha depende do volume de dados, da janela disponível para o backup e do RTO desejado.

> Na Aurora Logística: o servidor de arquivos de aurora.local recebe um backup completo no domingo, diferenciais de segunda a sábado, e uma cópia semanal enviada para a nuvem, de modo que restaurar a quarta-feira exige apenas o completo de domingo e o diferencial de quarta.

> Erro comum: perder um incremental da cadeia, ou não guardá-lo junto com os demais, e descobrir na hora de restaurar que os arquivos posteriores não podem ser recuperados.

### Proteção contra ransomware

Os criminosos sabem que o backup é a salvação da vítima e, por isso, tentam **criptografar ou apagar também as cópias acessíveis**. Se o backup fica em uma pasta de rede acessível com as mesmas credenciais do dia a dia, o ransomware o alcança junto com o resto. Para proteger as cópias:

- **Cópias imutáveis ou desconectadas.** Armazenamento que não aceita alteração ou exclusão por um período definido, ou mídia que fica fisicamente fora da rede, como uma fita no cofre.
- **Credenciais separadas.** A conta que gerencia os backups não deve ser a mesma usada em tarefas comuns nem ter acesso a outras áreas. Se o invasor roubar a conta do usuário, não deve conseguir apagar os backups.
- **Monitoramento e alertas.** Mudanças repentinas, como exclusões em massa, devem gerar aviso.

### Sincronização não é backup

Ferramentas que sincronizam uma pasta com a nuvem em tempo real são muito úteis, mas **não substituem um backup**. A sincronização **espelha o estado atual**: se um arquivo é apagado, a exclusão é replicada. Se um ransomware criptografa os arquivos, as versões criptografadas também são sincronizadas. Sem versões anteriores e sem retenção, não há para onde voltar. Alguns serviços oferecem histórico de versões e lixeira, que ajudam, mas é preciso conferir por quanto tempo guardam e se atendem à política da empresa.

> Na Aurora Logística: a usuária do financeiro apaga por engano uma pasta que estava sincronizada com a nuvem, e o técnico explica que a exclusão foi replicada e que só o backup com histórico permite recuperar a versão de ontem.

> Erro comum: acreditar que a pasta sincronizada com a nuvem é um backup e deixar de ter cópias com versões e retenção.

### Retenção das cópias

A **política de retenção** define por quanto tempo cada tipo de dado é guardado. Documentos fiscais e contábeis têm prazos legais que a empresa precisa respeitar. Dados de projetos podem ter prazos internos. Guardar tudo para sempre custa caro e aumenta o risco de vazamento, e guardar de menos pode violar exigências legais ou deixar a empresa sem uma versão antiga de que precisa.

Duas práticas fortalecem a política:

1. **Definir por quanto tempo cada tipo de dado é guardado**, conforme exigências legais e do negócio.
2. **Descartar de forma segura as cópias cujo prazo venceu**, para que mídias antigas não se tornem fonte de vazamento. Isso envolve apagar ou destruir os dados de modo que não possam ser recuperados.

Retenção também considera as leis de proteção de dados pessoais: informações pessoais não devem ser mantidas além do necessário, o que reforça a importância do descarte.

### Para revisar

- O que diz a regra 3-2-1 e o que acrescenta a 3-2-1-1-0?
- O que o backup incremental copia e o que é preciso para restaurá-lo?
- O que o diferencial copia e por que restaurá-lo exige só dois conjuntos?
- Como proteger as cópias contra ransomware?
- Por que a sincronização com a nuvem, sozinha, não é um backup?
- Que práticas fortalecem a política de retenção?

## Restauração

### O backup só vale se restaurar

Um erro perigoso é considerar que o backup está bom porque o job terminou com a mensagem de sucesso. Um job concluído pode ter gravado dados corrompidos, incompletos ou impossíveis de ler. **Um backup só pode ser considerado confiável quando a restauração é testada periodicamente e funciona.** O teste de restauração é o único modo de provar que a cópia é utilizável. É comum que empresas descubram, no pior momento possível, que os backups feitos durante anos não abriam.

Em um teste, escolhe-se uma amostra, restaura-se em um ambiente separado e confere-se se os dados abrem e estão íntegros. Se o banco restaurado não abre, o teste revelou exatamente o que devia: **o backup, apesar de concluído, não é utilizável**, e a cópia ou o procedimento precisa ser corrigido. Descobrir isso em um teste é um sucesso do processo. Descobrir em um desastre é uma tragédia. Um backup que não restaura não protege nada.

### Quando o job falha

Imagine que o job de backup noturno falhou por duas noites seguidas. Ignorar e esperar a próxima noite é a pior reação, porque falhas repetidas indicam um problema real e deixam o RPO descoberto: se algo acontecer hoje, a empresa perde os dados de dois dias. A conduta adequada é:

1. **Investigar o log** do job para ver o motivo da falha.
2. Verificar causas comuns: **espaço disponível** no destino, **credenciais** expiradas ou alteradas, conectividade com o destino e arquivos abertos ou bloqueados.
3. **Corrigir** a causa e **reexecutar** o backup para fechar a lacuna.
4. **Registrar o incidente**, com o período descoberto e a ação tomada.

Se a causa não estiver ao alcance do suporte, o chamado é escalado com as evidências já coletadas.

> Na Aurora Logística: o painel mostra que o backup do servidor de arquivos falhou duas noites seguidas, e o técnico descobre que a senha da conta de serviço expirou, renova a credencial, reexecuta o job e registra o intervalo sem proteção.

> Erro comum: ver a falha, supor que foi um problema passageiro e não olhar o log até a falha se repetir por uma semana.

### Restaurar um arquivo apagado

O pedido mais frequente é recuperar um arquivo apagado ontem. A abordagem prudente é **restaurar a versão em um local alternativo, conferir o conteúdo e só então devolvê-la ao destino**. Restaurar direto sobre o local original pode sobrescrever dados mais novos, como alterações feitas depois do backup, ou substituir a pasta inteira por uma versão antiga. Em um local alternativo, o usuário confere se é o arquivo certo e na versão desejada, e a TI combina como entregar.

Antes de restaurar, vale confirmar com o solicitante: qual o nome do arquivo, em que pasta estava, quando foi visto pela última vez e se houve alterações depois disso. Essas respostas apontam para a cópia correta e evitam restaurações repetidas.

> Na Aurora Logística: a analista Maria Souza apagou uma planilha na terça e pede a recuperação na quarta, e o técnico restaura a versão de segunda em uma pasta temporária para que ela confira antes de copiar de volta.

> Erro comum: restaurar por cima da pasta original sem conferir, perdendo as alterações feitas desde o backup.

### O que significa restaurar

Restaurar um backup é **recuperar os dados da cópia, no local original ou em um local alternativo**. A escolha do destino depende da situação. No local original faz sentido quando se substitui um disco perdido ou quando o destino foi totalmente comprometido. Em local alternativo faz sentido para recuperar itens avulsos, para testes e para investigar sem risco. Também se pode restaurar em um servidor novo, quando o original foi perdido.

### Restauração depois de um desastre de grande porte

Quando um desastre derruba boa parte do ambiente, a ordem da restauração importa. A ordem sensata é **restaurar primeiro o que sustenta os demais e o que o negócio mais precisa, conforme o plano**. Isso costuma significar:

1. a **infraestrutura básica**, como energia, rede e conectividade;
2. os **serviços de base**, como o diretório que autentica os usuários, o DNS e o DHCP;
3. os **sistemas críticos de negócio**, como o ERP e o faturamento, conforme as prioridades e os RTO definidos;
4. os **sistemas menos urgentes**, como compartilhamentos de arquivos secundários.

Sem rede e sem diretório, por exemplo, os demais sistemas não funcionam, mesmo que sejam restaurados. Por isso o inventário e o mapa de dependências do plano de continuidade são tão importantes. Durante a recuperação, o técnico segue o plano, registra o que foi restaurado e a que horas, e comunica aos usuários o andamento.

### Validação depois da restauração

Restaurar não termina com o término da cópia. É preciso validar: os arquivos abrem? O banco inicia e as consultas básicas funcionam? Os usuários conseguem entrar? Os dados mais recentes estão presentes, dentro do RPO prometido? Só depois dessa verificação o serviço é liberado. Anotar o tempo total gasto na restauração também é valioso, porque mostra se o RTO foi cumprido e orienta melhorias.

### Para revisar

- Quando um backup pode ser considerado confiável?
- O que revela um teste de restauração em que o banco restaurado não abre?
- Qual a conduta quando o job de backup falha em noites seguidas?
- Por que restaurar em local alternativo antes de devolver o arquivo?
- O que significa restaurar um backup?
- Qual a ordem sensata de restauração após um desastre de grande porte?

## Resumo do módulo

- Backup é a cópia dos dados; continuidade é a capacidade de manter ou retomar os processos críticos, e ambos precisam de teste periódico.
- RPO é a perda máxima de dados aceitável, em tempo, e RTO é o tempo máximo para restabelecer o serviço, ambos definidos com o negócio.
- Um bom plano de recuperação tem inventário dos sistemas críticos com prioridade, e RTO e RPO definidos por sistema.
- Uma cópia fora do local protege contra eventos que atingem o prédio inteiro, e o hot site entrega RTO muito baixo ao custo de manter dois ambientes.
- A regra 3-2-1 pede três cópias, em duas mídias, com uma fora do local, e a 3-2-1-1-0 acrescenta uma cópia imutável ou offline e zero erros na verificação.
- O backup completo é simples de restaurar; o incremental exige toda a cadeia; o diferencial exige só o último completo e o último diferencial.
- Cópias imutáveis ou desconectadas e credenciais separadas protegem os backups contra ransomware.
- Sincronização com a nuvem espelha exclusões e criptografia, e por isso não substitui backup com versões e retenção.
- Um backup só é confiável se a restauração é testada, e falhas repetidas de job devem ser investigadas e registradas.
- Restaure em local alternativo, confira o conteúdo e siga a ordem do plano: base primeiro, depois o que o negócio mais precisa.
