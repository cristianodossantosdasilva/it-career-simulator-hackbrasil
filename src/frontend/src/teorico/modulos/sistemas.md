# Sistemas e ERP

Neste módulo você vai entender como funciona o sistema que sustenta a rotina de uma empresa: o ERP, o banco de dados que guarda tudo o que ele registra e as integrações que fazem sistemas diferentes conversarem entre si. Você vai aprender a ler uma reclamação vaga e transformá-la em informação útil, a reconhecer causas comuns de lentidão e de erro, a interpretar códigos como 401 e 429 e a proteger dados antes de qualquer alteração. Isso importa no Suporte porque, quando o ERP para, o financeiro não fecha o mês, o estoque não sai e a expedição fica parada. O técnico de suporte raramente conserta o sistema sozinho, mas é ele quem recebe o primeiro chamado, coleta as evidências certas e leva o problema para a pessoa certa sem perder tempo. Quem sabe fazer essa ponte vale muito para a equipe.

## Banco de dados e integrações

### O que é um banco de dados e por que o ERP depende dele

Todo sistema de gestão guarda informações: clientes, notas fiscais, pedidos, lançamentos contábeis, usuários. Essas informações ficam em um banco de dados, que é um programa especializado em armazenar, organizar e devolver dados com rapidez e segurança. O ERP é a parte que as pessoas enxergam, com telas e botões. O banco é a parte que guarda tudo, e quase todo problema de desempenho ou de perda de informação passa por ele.

Em um banco relacional, os dados ficam em tabelas, parecidas com planilhas. Cada linha é um registro, como um pedido, e cada coluna é uma característica desse registro, como a data ou o valor. Tabelas se relacionam entre si: um pedido aponta para o cliente que o fez, e cada item do pedido aponta para o produto vendido. Essa organização evita repetir o mesmo dado em vários lugares e reduz divergências.

### Chave primária e chave estrangeira

Para que um registro nunca seja confundido com outro, cada tabela tem uma **chave primária**. É uma coluna, ou um conjunto de colunas, cujo valor identifica de forma única cada linha. O número do pedido, por exemplo, não se repete. Nenhum valor da chave primária pode ficar em branco, e é por meio dela que outras tabelas apontam para aquela linha.

Quando uma tabela guarda o número de um registro de outra tabela, esse campo se chama **chave estrangeira**. O pedido que guarda o código do cliente usa uma chave estrangeira. O banco pode impedir que se cadastre um pedido para um cliente que não existe e que se apague um cliente que ainda tem pedidos. Essa proteção mantém os dados coerentes, e entendê-la ajuda a interpretar mensagens de erro que mencionam "violação de restrição".

### Lendo dados com SELECT

A linguagem usada para conversar com bancos relacionais se chama SQL. O comando mais importante para o suporte é o `SELECT`, que apenas **consulta** dados e não altera nada. Um exemplo simples seria pedir os pedidos de um cliente em um período, usando `WHERE` para filtrar as linhas desejadas. Como a consulta não modifica informação, ela é a ferramenta natural para investigar: você olha o que existe antes de tirar conclusões.

Os comandos que alteram dados são outros:

- `INSERT` cria linhas novas.
- `UPDATE` modifica linhas existentes.
- `DELETE` remove linhas, mas a tabela continua existindo.
- `DROP TABLE` remove a própria tabela, com a estrutura e todos os dados.

A diferença entre `DELETE` e `DROP TABLE` é um clássico. O primeiro trabalha sobre linhas, geralmente acompanhado de um `WHERE` que diz quais apagar. O segundo elimina a estrutura inteira. Em produção, os dois exigem autorização, planejamento e um caminho de volta.

> Na Aurora Logística: a analista Maria Souza, do financeiro, pede para saber quantos pedidos de aurora.local ficaram sem nota fiscal no mês, e o técnico responde com um SELECT de leitura, sem alterar nenhuma linha.

> Erro comum: executar um comando de alteração para "ver o que acontece", sem antes consultar quais linhas serão afetadas.

### Cuidados antes de alterar dados em produção

Em alguns casos o suporte, com autorização, precisa corrigir um dado: um cadastro duplicado, um status travado. O risco de um `UPDATE` sem o filtro certo é enorme, porque ele pode alterar a tabela inteira. Por isso valem duas práticas:

1. **Conferir o filtro com um SELECT equivalente.** Escreva primeiro uma consulta com a mesma cláusula `WHERE` e veja quantas linhas aparecem e se são exatamente as esperadas. Só depois troque a consulta pelo comando de alteração.
2. **Ter um caminho de volta.** Isso significa ter um backup recente ou executar a alteração dentro de uma transação que possa ser desfeita com `ROLLBACK`. Se o resultado não for o esperado, você desfaz, e nada foi gravado de forma definitiva.

Registrar no chamado o que foi feito, por quem e com qual aprovação completa o cuidado. Mudança em dado de produção sem registro é uma fonte de problemas futuros.

### Transações e atomicidade

Uma **transação** é um conjunto de operações que o banco trata como uma unidade. Pense em um lançamento contábil: ele tem uma parte de débito e outra de crédito. Se o sistema gravar o débito e cair antes de gravar o crédito, a contabilidade fica desequilibrada. Por isso as duas partes precisam ser gravadas juntas ou nenhuma delas pode ser gravada. Essa propriedade se chama **atomicidade**.

Ela faz parte de um conjunto de garantias conhecido pela sigla ACID: atomicidade, consistência, isolamento e durabilidade. Consistência quer dizer que a transação leva o banco de um estado válido a outro estado válido. Isolamento quer dizer que transações simultâneas não enxergam resultados parciais umas das outras. Durabilidade quer dizer que, depois de confirmada, a informação não se perde mesmo que o servidor reinicie. Você não precisa decorar a teoria, mas deve saber explicar por que o banco não deixa "meio lançamento" gravado.

### Bloqueios e deadlock

Para manter o isolamento, o banco usa **bloqueios**: quando uma transação altera uma linha, outras que precisem da mesma linha esperam até que ela termine. Normalmente a espera é curta e ninguém percebe. Quando muitas pessoas trabalham ao mesmo tempo, porém, as esperas se acumulam e o usuário sente o sistema "travado".

O **deadlock** é um caso especial e mais grave: duas transações ficam esperando uma pela outra, e cada uma segura um recurso de que a outra precisa. A transação A segura a linha 1 e quer a linha 2, enquanto a B segura a linha 2 e quer a linha 1. Nenhuma avança. Os bancos modernos detectam esse ciclo e encerram uma das transações com um erro, permitindo que a outra termine. A aplicação deve tentar de novo a operação que foi abortada. Para o suporte, a pista é uma mensagem de erro citando deadlock ou "transação cancelada", em geral de forma intermitente, e a resposta correta é registrar o horário e a operação envolvida e acionar quem administra o banco, em vez de mandar o usuário insistir repetidamente.

### Índices e consultas lentas

Imagine procurar um assunto em um livro de 800 páginas sem sumário: você teria de ler tudo. Um **índice** de banco de dados faz o papel do sumário. Quando uma coluna muito usada em filtros, como o número do pedido, tem um índice, o banco encontra as linhas sem varrer a tabela inteira. O custo é espaço extra e gravações um pouco mais lentas, porque o índice precisa ser atualizado a cada inserção ou alteração. Por isso não se cria índice em tudo, só onde ele ajuda.

Uma consulta mal escrita ou sem índice adequado pode consumir muito tempo e muita memória, e, quando várias delas rodam juntas, o ERP inteiro desacelera. Identificar essas consultas lentas é tarefa de quem administra o banco, mas o técnico de suporte ajuda muito ao informar horário, tela e operação em que a lentidão aparece.

### Investigando a lentidão que aparece todo dia no mesmo horário

Quando o ERP fica lento todos os dias por volta das 9 horas, o padrão por horário é uma pista valiosa. Ele sugere **concorrência**: muita gente entrando ao mesmo tempo, relatórios pesados programados para essa hora ou rotinas de integração disparando juntas. A investigação sensata observa, no horário do problema:

- a quantidade de conexões simultâneas ao banco;
- as consultas mais lentas e os bloqueios em andamento;
- o uso de processador, memória e disco do servidor no mesmo intervalo.

Reiniciar o computador do usuário ou pedir que ele "tente mais tarde" não resolve um problema que tem causa no servidor. Coletar evidências do horário certo é o que permite ao especialista achar o gargalo. Quando a evidência mostra consultas pesadas e bloqueios, a solução costuma ser reagendar relatórios, criar um índice ou ajustar a consulta. Quando mostra falta de recursos do servidor, a solução pode ser ampliar capacidade.

> Na Aurora Logística: o ERP da expedição fica lento todo dia às 9h, e o técnico anota que o relatório de estoque do almoxarifado também está agendado para esse horário, o que explica o pico de carga no banco.

> Erro comum: tratar a lentidão como defeito do computador do usuário e trocar a máquina, quando o padrão por horário aponta para o servidor.

### Integrações: sistemas que conversam entre si

Poucas empresas usam um sistema só. O ERP se comunica com a loja virtual, com o sistema da transportadora, com o banco e com o emissor de notas fiscais. A forma moderna de fazer isso é por **API**, uma interface que permite a um programa pedir ou enviar dados a outro de modo padronizado, geralmente por meio de requisições HTTP. A alternativa antiga é exportar uma planilha de um sistema e importá-la em outro, à mão.

A integração por API traz vantagens claras. Há menos retrabalho e menos erro de digitação, porque ninguém copia dados manualmente. Os dados chegam atualizados, sem esperar o próximo ciclo de exportação. E cada troca fica registrada, o que facilita descobrir quando e por que uma informação divergiu. A desvantagem é que, quando a integração quebra, dois sistemas ficam desencontrados, e é preciso saber ler os sinais.

### Lendo os códigos de status HTTP

Cada resposta de uma API traz um código numérico que resume o resultado. Para o suporte, alguns são especialmente úteis:

- **2xx** indica sucesso. O pedido foi aceito e processado.
- **401** significa não autorizado: quem chamou não apresentou uma credencial válida. Na prática, é um token expirado, uma senha de integração trocada ou uma chave revogada.
- **403** significa proibido: a credencial é válida, mas não tem permissão para aquela operação.
- **404** significa que o recurso procurado não foi encontrado, muitas vezes por endereço errado.
- **429** significa excesso de requisições: o sistema chamado limitou o ritmo porque recebeu pedidos demais em pouco tempo.
- **5xx** indica problema do lado do servidor que respondeu.

Quando a integração entre o ERP e a loja virtual passa a receber **401**, a causa mais provável é credencial ou token da integração inválido ou expirado. A conduta é verificar quando a credencial foi emitida ou trocada, renovar pelo processo definido e registrar a mudança. Não adianta reiniciar o ERP, e o pior caminho é compartilhar a senha do administrador para "fazer funcionar".

Já o **429** pede outra atitude. O servidor está dizendo que o ritmo está alto demais. O correto é reduzir a frequência das chamadas e usar novas tentativas com espera crescente, respeitando o cabeçalho `Retry-After` quando o servidor o informa, que indica quanto tempo aguardar. Insistir em disparar pedidos sem pausa só piora a situação e pode levar a um bloqueio mais longo.

> Na Aurora Logística: a integração entre o ERP e a loja virtual de aurora.local passou a devolver 401 depois que a senha do usuário técnico foi trocada, e a correção foi atualizar o token na configuração da integração.

> Erro comum: confundir 401 com 403 e pedir mais permissões ao usuário, quando o problema é uma credencial que expirou.

### Para revisar

- Qual a função da chave primária e o que a chave estrangeira faz?
- Por que o SELECT é a ferramenta natural para investigar, e qual a diferença entre DELETE e DROP TABLE?
- Quais dois cuidados valem antes de um UPDATE em produção?
- O que é atomicidade e por que um lançamento de débito e crédito precisa dela?
- O que é um deadlock e qual a conduta do suporte ao encontrá-lo?
- O que significam os códigos 401 e 429 e como reagir a cada um?

## ERP e processos

### O que é um ERP

A sigla ERP vem do inglês e significa planejamento dos recursos da empresa. Na prática, é um **sistema integrado** que reúne módulos como financeiro, estoque, compras, vendas, faturamento e recursos humanos em uma **base de dados comum**. A grande vantagem dessa integração é evitar planilhas soltas e cadastros duplicados. Quando o setor de compras registra a entrada de um produto, o estoque é atualizado e o financeiro já enxerga a conta a pagar, tudo a partir da mesma informação.

Um ERP não é um antivírus, não é um programa de edição e não é um protocolo de rede. É um sistema de gestão. Entender isso parece básico, mas ajuda o técnico a falar a mesma língua da área de negócio e a perceber o impacto de cada falha: parar o ERP é parar a empresa inteira, e não apenas uma tela.

### Módulos e processos de negócio

Cada módulo cuida de uma parte do negócio, e os módulos se conectam em **processos**. Um processo é uma sequência de passos que começa em um evento e termina em um resultado. O processo de compra, por exemplo, vai do pedido ao fornecedor até o pagamento da nota. O de venda vai do pedido do cliente até a entrega e o recebimento. Quando um passo falha, os seguintes ficam parados, e é por isso que um erro aparentemente pequeno em uma tela pode travar o fechamento do mês.

Conhecer o processo ajuda o suporte a localizar o problema. Se a nota fiscal não sai, o técnico pergunta em que etapa do processo isso aconteceu: o pedido foi aprovado, o estoque foi baixado, o cadastro fiscal do cliente estava completo? A pessoa que entende o processo faz perguntas melhores.

### O usuário-chave

Em muitas empresas existe a figura do **usuário-chave**: uma pessoa da área de negócio que conhece a fundo o processo de um módulo e faz a ponte com a TI. Ela explica como o trabalho realmente acontece, valida a configuração, ajuda a definir e executar os testes e orienta os colegas. O usuário-chave do financeiro, por exemplo, sabe o que precisa acontecer para que um lançamento seja aceito.

Para o suporte, conhecer quem é o usuário-chave de cada módulo é um atalho precioso. Em dúvidas sobre regra de negócio, como o motivo de um imposto ser calculado de certa forma, a pessoa certa para responder é ela, e não a TI. O técnico cuida do ambiente, do acesso e do funcionamento técnico. O usuário-chave cuida do significado do processo.

### Perfis de acesso e segregação de funções

Nem todo mundo pode fazer tudo no ERP. Os **perfis de acesso**, também chamados de papéis, agrupam permissões por função: quem trabalha no contas a pagar tem um perfil, quem aprova pagamentos tem outro, quem consulta relatórios tem um terceiro. Em vez de dar permissões uma a uma para cada pessoa, a empresa atribui o perfil adequado ao cargo, o que facilita a manutenção e reduz erros.

Os perfis também servem para aplicar a **segregação de funções**: dividir etapas críticas entre pessoas diferentes, para que ninguém controle sozinho um processo do início ao fim. Quem cadastra um fornecedor não deve ser quem aprova o pagamento a ele. Assim, uma fraude passa a exigir que duas pessoas combinem entre si, o que a torna muito mais difícil. O suporte deve respeitar essa regra: atender a um pedido de "me dá o mesmo acesso da fulana" sem passar pela aprovação do gestor pode criar justamente a combinação de permissões que o desenho do perfil quis evitar.

> Na Aurora Logística: o gestor Paulo Andrade pede que o novo analista receba os perfis de cadastro e de aprovação de fornecedores, e o técnico explica que a segregação de funções exige dois perfis em pessoas diferentes.

> Erro comum: copiar todas as permissões de um colega para agilizar o acesso, sem verificar se o conjunto fere a segregação de funções.

### Como receber e classificar um chamado sobre o ERP

Reclamações como "o sistema não funciona" são comuns e inúteis se ficarem assim. O primeiro trabalho do técnico é transformá-las em informação concreta. A pergunta mais útil costuma ser: o que exatamente você tentou fazer, em qual tela, e qual mensagem apareceu? Ela leva à causa e evita um vaivém de mensagens.

Quando uma usuária relata erro no fechamento mensal, a melhor primeira coleta registra:

1. a **mensagem exata** do erro, de preferência com uma captura de tela;
2. o **módulo** e a tela em que ocorreu;
3. o **horário** do problema, para cruzar com os registros do sistema;
4. os **passos** que levaram ao erro, para tentar reproduzi-lo.

Mensagem, módulo, horário e passos permitem reproduzir o problema e buscar a causa nos logs. Reinstalar o computador da usuária, culpar o usuário ou fechar o chamado sem contato são o oposto de suporte. Com essas quatro informações, o chamado chega ao especialista pronto para ser analisado, e o tempo de resolução cai bastante.

### Atualizações e janela de manutenção

Atualizar o ERP corrige falhas e traz recursos novos, mas também pode quebrar algo que funcionava. Por isso a mudança em sistema crítico não acontece a qualquer hora. O momento adequado é uma **janela de manutenção** combinada com a área de negócio, de preferência em horário de menor uso, como à noite ou no fim de semana, com **comunicação prévia** aos usuários e com um **plano de retorno** caso algo dê errado.

Aplicar uma atualização no meio da manhã de segunda-feira, sem aviso, no sistema que a empresa inteira usa, é uma receita de transtorno. A comunicação deve dizer quando haverá indisponibilidade, quanto tempo deve durar e a quem recorrer.

### Ambientes: desenvolvimento, homologação e produção

Empresas organizadas separam o ERP em ambientes. A **produção** é o ambiente real, usado no dia a dia, com dados verdadeiros. A **homologação** é uma cópia fiel da produção, preenchida com dados de teste, onde as atualizações e correções são validadas antes de chegar à produção. Em algumas empresas há também um ambiente de desenvolvimento, onde as mudanças são construídas.

O papel da homologação é **testar atualizações e correções antes de levá-las à produção**, sem risco para o negócio. Se a atualização do módulo fiscal tem um defeito, é melhor descobri-lo na homologação, com o usuário-chave conferindo as notas de teste, do que no meio do faturamento do mês. Nunca se testa uma mudança direto em produção "só para ver".

> Na Aurora Logística: antes de atualizar o módulo fiscal do ERP, a equipe aplica o pacote na homologação, o usuário-chave confere três notas de teste e só então a janela de sábado à noite é confirmada.

> Erro comum: aplicar uma correção diretamente em produção porque "é rápida", sem testar em homologação e sem plano de retorno.

### Gestão de mudanças

Toda alteração no ambiente de produção, seja uma atualização, uma nova configuração ou uma correção de dados, deve seguir um processo de **gestão de mudanças**. Duas práticas se destacam:

- **Registrar a mudança com aprovação.** Fica escrito o que será feito, por quê, quando e quem autorizou. Isso dá rastreabilidade: se algo falhar, a equipe sabe o que mudou.
- **Ter um plano de retorno testado, o rollback.** É o caminho para voltar ao estado anterior se a mudança der problema. Um plano de retorno que nunca foi testado pode falhar justamente quando for necessário.

Essas práticas reduzem o tempo de indisponibilidade quando algo falha, porque a equipe não precisa improvisar sob pressão. O técnico de suporte contribui ao abrir e acompanhar os registros de mudança e ao comunicar os usuários.

### Integração por API e planilhas

Voltando à comparação do tópico anterior: muitos processos ainda dependem de exportar planilhas de um sistema e importá-las em outro. Isso funciona, mas é frágil: alguém precisa lembrar de fazer, o arquivo pode ser editado no meio do caminho, e os dados ficam desatualizados entre uma exportação e outra. A integração por API elimina grande parte desses riscos, porque a troca é automática, consistente e registrada. Para o suporte, ela traz um ganho adicional: quando algo diverge, existe um registro de cada troca para consultar.

### Evidências para analisar uma lentidão

Quando o problema é lentidão, as evidências mais úteis vêm de dois lugares. De um lado, o banco de dados: consultas lentas e bloqueios no horário do problema. De outro, o servidor: uso de processador, memória e disco no mesmo horário. A lentidão costuma nascer de consultas pesadas, de bloqueios ou de falta de recursos, e os dados do mesmo horário mostram onde está o gargalo.

Já a opinião do tipo "acho que está lento por causa da internet" não ajuda sem medição. O técnico bom evita palpites e traz números: quando começou, em quais telas, para quantas pessoas, com que frequência. Essas respostas dizem se o problema é de um usuário, de um grupo ou de todos.

### Comunicação com o usuário durante o incidente

Um ERP indisponível gera ansiedade. O técnico deve manter o usuário informado com clareza: o que se sabe, o que se está fazendo e quando haverá nova atualização. Não se prometem prazos que não se pode cumprir. Registrar no chamado cada contato e cada passo também protege o próprio técnico e ajuda quem assumir o caso depois. Quando a causa está fora da alçada do suporte, o chamado é escalado com todas as evidências, para que o especialista não precise refazer as perguntas.

### Para revisar

- O que é um ERP e que vantagem ele traz em relação a planilhas separadas?
- Qual o papel do usuário-chave e quando recorrer a ele?
- Para que servem os perfis de acesso e o que é segregação de funções?
- Quais quatro informações o técnico deve coletar em um chamado de erro no ERP?
- Qual a diferença entre produção e homologação e por que testar na homologação?
- Que práticas compõem uma mudança bem gerida em produção?

## Resumo do módulo

- O ERP integra os processos da empresa em uma base de dados compartilhada, e parar o ERP é parar o negócio.
- O banco guarda os dados em tabelas, com chave primária para identificar cada linha e chave estrangeira para ligar tabelas.
- O SELECT apenas consulta; DELETE remove linhas e DROP TABLE remove a tabela inteira, por isso exigem autorização e caminho de volta.
- Antes de um UPDATE em produção, confira o filtro com um SELECT equivalente e tenha backup ou ROLLBACK.
- Transações garantem atomicidade: as duas partes de um lançamento são gravadas juntas ou nenhuma é.
- Deadlock é espera circular entre transações; o banco aborta uma delas e a aplicação tenta de novo.
- Lentidão em horário fixo aponta para concorrência: verifique conexões, consultas lentas, bloqueios e recursos do servidor no horário do problema.
- Na integração por API, 401 indica credencial inválida ou expirada e 429 indica excesso de requisições, que se resolve reduzindo o ritmo e respeitando o Retry-After.
- Coletar mensagem exata, módulo, horário e passos transforma um chamado vago em um chamado resolvível.
- Mudanças em produção pedem janela combinada, comunicação prévia, registro com aprovação, teste em homologação e plano de retorno testado.
