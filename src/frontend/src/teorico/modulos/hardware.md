# Hardware

Neste módulo você vai compreender o funcionamento da memória e do armazenamento, aprender a identificar sinais de falha física em discos e memórias, aplicar um roteiro lógico de diagnóstico em computadores que não ligam ou travam e cuidar corretamente de energia e periféricos. No Suporte de TI, saber diferenciar um problema de software de um defeito físico evita formatações inúteis, protege dados dos usuários e reduz o tempo de máquina parada.

## Armazenamento e memória

Computadores e servidores dependem de dois tipos principais de memória com papéis bem distintos: a **memória principal (RAM)**, rápida e temporária, e o **armazenamento persistente** (SSD ou HD), onde os arquivos e o sistema operacional ficam gravados mesmo quando o equipamento é desligado.

### Memória RAM e sintomas de insuficiência

A **memória RAM (Memória de Acesso Aleatório)** é o espaço de trabalho imediato do processador. Quando você abre o sistema operacional, o navegador e uma planilha, esses programas e os dados em uso são carregados na RAM porque ela é centenas de vezes mais rápida que um disco. Porém, ela é **volátil**: tudo o que está na RAM se perde quando a energia é cortada.

Quando uma estação de trabalho tem pouca RAM para a carga de trabalho do usuário, o sistema operacional recorre ao disco para simular memória extra (arquivo de paginação ou swap). Os sintomas típicos de falta de memória RAM são:
- **Lentidão extrema ao alternar entre programas ou abrir várias abas.**
- **Uso constante do disco próximo de 100%** mesmo sem copiar arquivos grandes.
- **Engasgos e travamentos momentâneos** na interface.

### SSD versus HD mecânico

O **HD mecânico (Disco Rígido)** armazena dados em pratos magnéticos giratórios lidos por uma agulha móvel. Já o **SSD (Unidade de Estado Sólido)** grava informações em chips de memória flash, sem nenhuma peça móvel.

As vantagens típicas do SSD sobre o HD mecânico incluem:
- **Velocidade muito superior** de leitura, gravação e tempo de resposta (latência), acelerando a inicialização do sistema e a abertura de programas.
- **Maior resistência a choques mecânicos e vibrações**, característica essencial em notebooks transportados diariamente.
- **Menor consumo de energia e funcionamento silencioso.**

### Sinais de falha em discos: cliques e SMART

Como o HD mecânico tem partes móveis, ele sofre desgaste físico. Se um disco rígido começa a emitir **cliques repetidos** (o famoso "tec-tec") acompanhados de travamentos no sistema, isso indica falha mecânica iminente na cabeça de leitura ou no motor. A atitude mais segura diante desse sintoma é **parar de forçar o disco com testes pesados ou reinicializações repetidas, fazer backup imediato apenas dos dados críticos ainda acessíveis e providenciar a substituição do disco**.

Mesmo antes de fazer barulho, um disco costuma dar avisos eletrônicos pelo sistema **SMART (Self-Monitoring, Analysis and Reporting Technology)**. Um dos indicadores mais importantes do SMART é o contador de **setores realocados**. Todo disco possui setores extras de reserva para substituir áreas defeituosas. Se o contador de setores realocados está **crescendo semana a semana**, significa que a superfície do disco está se degradando continuamente e a falha definitiva pode acontecer a qualquer momento — é hora de fazer backup e planejar a troca imediata.

> Na Aurora Logística: durante uma verificação preventiva na estação da recepção, o técnico consulta a leitura SMART do HD e observa que os setores realocados subiram de 4 para 38 em duas semanas; ele faz a cópia dos arquivos da usuária no mesmo dia e agenda a troca por um SSD antes que o computador pare no meio do expediente.

### Níveis de RAID e troca segura de discos

Em servidores e sistemas de armazenamento corporativo, múltiplos discos trabalham juntos por meio do **RAID (Conjunto Redundante de Discos Independentes)** para aumentar desempenho, tolerância a falhas ou ambos. É essencial conhecer os níveis mais cobrados em suporte e infraestrutura:

- **RAID 0 (Striping / Distribuição):** divide os dados em blocos espalhados por dois ou mais discos para somar velocidade e capacidade total. **Não oferece nenhuma redundância**: se um único disco falhar, todo o volume e os dados são perdidos.
- **RAID 1 (Mirroring / Espelhamento):** grava uma cópia exata dos dados simultaneamente em dois discos. Oferece **tolerância à falha de um disco** (o sistema continua operando pelo espelho), com capacidade útil equivalente a um único disco (50% do total bruto).
- **RAID 5 (Paridade distribuída):** requer no mínimo 3 discos e distribui dados e informações de paridade entre todos eles. Tolera a falha de **1 disco** sem perder dados. A capacidade utilizável aproximada equivale à soma de `(N - 1)` discos. Por exemplo, em um servidor com **4 discos de 2 TB em RAID 5**, um disco equivale ao espaço de paridade, resultando em aproximadamente **6 TB utilizáveis**.

Quando um disco falha em um array redundante (como RAID 1 ou RAID 5), o volume entra em estado degradado. Para substituir o disco com segurança, o técnico deve seguir duas práticas essenciais:
1. **Identificar o disco exato pelo indicador luminoso do controlador ou pela baia e número de série** antes de puxar a gaveta, evitando remover um disco saudável por engano (o que derrubaria o volume inteiro).
2. **Confirmar que existe backup atualizado antes da intervenção e acompanhar o processo de reconstrução (rebuild)** até que o array volte ao estado íntegro.

> Erro comum: considerar que RAID substitui backup ou remover um disco do servidor sem confirmar pela controladora qual é a unidade defeituosa.

### Para revisar
- A memória RAM é a memória de trabalho rápido e volátil; falta de RAM provoca lentidão, paginação intensa em disco e travamentos ao abrir múltiplos aplicativos.
- SSDs não têm partes móveis e oferecem menor latência e maior velocidade que HDs mecânicos.
- Cliques repetidos em HD ou aumento contínuo de setores realocados no SMART exigem backup imediato e substituição do disco.
- RAID 0 prioriza desempenho sem tolerância a falhas; RAID 1 espelha dados tolerando 1 falha; RAID 5 usa paridade distribuída, tolerando 1 falha com capacidade útil de `(N - 1)` discos.
- Na troca de disco em RAID, confirme o disco certo pelo indicador do controlador, garanta backup recente e acompanhe o rebuild.

## Diagnóstico de equipamentos

Quando um computador apresenta defeito físico, abrir o gabinete às cegas e começar a desmontar peças desperdiça tempo e pode criar novos problemas. O diagnóstico eficiente segue uma sequência lógica: observar os sintomas externos, isolar alimentação e vídeo, interpretar alertas da placa-mãe e testar componentes suspeitos um de cada vez.

### Equipamento não liga ou não dá vídeo

Se um **desktop não liga e nenhuma luz acende**, o primeiro passo não é trocar a fonte nem abrir a máquina. Confira do lado de fora: o cabo de força está firme na fonte e na tomada? A tomada tem energia (teste com outro aparelho)? O filtro de linha ou nobreak está ligado? A chave geral atrás da fonte está na posição ligada (`I`)? Só depois de validar a energia externa faz sentido investigar botão de ligar, fonte interna e placa-mãe.

Outro cenário clássico é o computador **ligar (ventoinhas giram e LEDs acendem), mas o monitor ficar sem imagem**. Novamente, comece pelo simples antes de desmontar o PC:
- Verifique se o monitor está ligado na tomada e com o botão de energia ativo.
- Confira se o cabo de vídeo (HDMI, DisplayPort ou VGA) está bem encaixado nas duas pontas e conectado na saída correta do computador (placa de vídeo dedicada, se houver, em vez da saída desativada da placa-mãe).
- Confirme no menu do próprio monitor se a **fonte de entrada** selecionada corresponde ao cabo usado.

### Bipes na inicialização (POST) e erro de disco de boot

Logo ao ser ligado, antes mesmo de carregar o sistema operacional, o computador executa o **POST (Power-On Self-Test)** — um autoteste rápido conduzido pelo firmware (BIOS ou UEFI) para verificar se processador, memória RAM e vídeo respondem. Quando algo grave impede a inicialização do vídeo, a placa-mãe emite uma **sequência de bipes** (ou pisca LEDs de código de erro). Como o padrão de bipes varia conforme o fabricante da placa-mãe ou do BIOS, a atitude correta é **anotar a sequência exata de bipes e consultar a documentação do fabricante** para identificar o componente com falha (como memória mal encaixada ou erro de vídeo) antes de trocar peças aleatoriamente.

Se o computador passa pelo POST, mostra a tela inicial e exibe a mensagem de que **o disco de inicialização não foi encontrado** (*Boot device not found* ou *No bootable device*), as verificações mais lógicas são:
- Conferir se há um pendrive ou mídia externa espetada atrapalhando a ordem de inicialização.
- Entrar no setup da BIOS/UEFI para verificar se o disco (SSD/HD) está sendo reconhecido e se a **ordem de boot** aponta para a unidade correta.
- Caso o disco não apareça na BIOS/UEFI, verificar se os cabos de dados e energia (em discos SATA) ou o encaixe M.2 estão firmes, ou testar se o armazenamento falhou.

### Superaquecimento e telas azuis após troca de memória

Em notebooks, um sintoma frequente é o equipamento **esquentar muito, acelerar a ventoinha ao máximo e desligar sozinho** durante tarefas pesadas como videoconferências ou planilhas grandes. Isso é uma proteção térmica automática do processador para evitar danos permanentes. A causa mais comum é o **acúmulo de poeira obstruindo o cooler e as saídas de ar** (muitas vezes somado à pasta térmica ressecada ou ao uso do notebook sobre superfícies macias que tampam a ventilação). Limpar o sistema de refrigeração e desobstruir o fluxo de ar costuma resolver o problema.

Já quando **telas azuis aleatórias (BSOD)** ou travamentos súbitos começam logo após a instalação de novos pentes de memória RAM, o suspeito imediato é defeito físico em um dos módulos ou incompatibilidade entre os pentes. O teste mais indicado é rodar uma ferramenta dedicada de verificação — como o **Diagnóstico de Memória do Windows** ou o **MemTest86** — e testar os **pentes um a um** nos slots para isolar exatamente qual módulo ou encaixe está gerando erros.

> Na Aurora Logística: um analista instala dois novos módulos de RAM em uma estação de engenharia e o Windows passa a exibir telas azuis intermitentes; o suporte executa o teste de memória com um pente por vez, identifica erros de leitura no segundo módulo e aciona a garantia do fornecedor sem precisar formatar o sistema.

> Erro comum: formatar o sistema operacional diante de telas azuis logo após uma troca de hardware ou ignorar superaquecimento achando que o desligamento súbito é culpa de vírus.

### Para revisar
- Quando um desktop não liga e não acende nenhum LED, verifique primeiro tomada, filtro de linha/nobreak, cabo de força e chave da fonte.
- Quando o computador liga mas o monitor fica sem imagem, cheque alimentação do monitor, cabo de vídeo e entrada selecionada antes de abrir o gabinete.
- Sequências de bipes no POST devem ser interpretadas consultando a documentação do fabricante da placa-mãe/BIOS.
- Mensagens de disco de inicialização não encontrado pedem verificação da ordem de boot, reconhecimento do disco na BIOS/UEFI e conexões físicas da unidade.
- Superaquecimento com desligamento em notebooks pede limpeza de ventilação/cooler e uso em superfície rígida; telas azuis após upgrade de RAM exigem teste de memória e isolamento pente a pente.

## Periféricos e energia

Mesmo o melhor servidor ou estação de trabalho depende de energia elétrica estável e de periféricos funcionando bem para manter a operação da empresa. Além disso, o técnico precisa seguir cuidados básicos de segurança física e eletrostática antes de tocar nos componentes internos.

### Segurança antes de abrir o computador

Antes de abrir qualquer gabinete de desktop ou notebook para manutenção, limpeza ou troca de peças, duas regras são obrigatórias para proteger tanto o técnico quanto os componentes eletrônicos:
1. **Desligar completamente o equipamento e desconectar o cabo de força da tomada** (em notebooks, também remover ou desconectar a bateria quando aplicável), pressionando o botão de energia por alguns segundos para descarregar capacitores.
2. **Controlar a energia estática (ESD):** usar pulseira antiestática aterrada ou descarregar a eletricidade estática tocando em uma superfície metálica aterrada antes de segurar placas, processadores e pentes de memória, segurando sempre pelas bordas sem tocar nos contatos dourados.

### Nobreaks em salas de servidores: offline versus online

Quedas de energia e picos de tensão corrompem bancos de dados, danificam fontes e interrompem o trabalho de dezenas de pessoas. A função principal do **nobreak (UPS)** em uma sala de servidores é **fornecer energia temporária por bateria quando falta luz e proteger os equipamentos contra oscilações elétricas**, garantindo tempo suficiente para acionar um gerador ou executar um desligamento seguro dos servidores sem perda de dados.

No suporte a ambientes corporativos, é importante distinguir dois tipos principais de nobreak:
- **Nobreak offline (standby):** em operação normal, a energia da rede elétrica passa diretamente para a carga ligada nele; quando ocorre uma queda, uma chave aciona a bateria e o inversor em poucos milissegundos (**existe um curto tempo de transferência**). É mais simples e econômico, adequado para estações comuns ou periféricos menos críticos.
- **Nobreak online (dupla conversão):** a energia da rede é convertida continuamente para corrente contínua (carregando a bateria) e reconvertida pelo inversor para alimentar os servidores **o tempo todo**. Por isso, o tempo de transferência na falta de luz é **zero** e os equipamentos ficam totalmente isolados de ruídos, picos e variações de frequência da rede elétrica, sendo a escolha ideal para servidores e ativos críticos.

### Cuidados com notebooks e impressoras

No ambiente de trabalho ou remoto, alguns hábitos simples aumentam muito a vida útil dos notebooks corporativos:
- **Usar o equipamento em superfícies rígidas e planas**, evitando camas, sofás ou panos que bloqueiam as entradas e saídas de ar na parte inferior.
- **Evitar líquidos próximos ao teclado, quedas e exposição a calor intenso** (como dentro de carros fechados ao sol).
- **Transportar com proteção adequada** (mochila ou pasta acolchoada) e utilizar o carregador compatível especificado pelo fabricante.

Entre os periféricos de escritório, a **impressora compartilhada** é uma campeã de chamados. Um caso típico ocorre quando a impressora aparece como **online**, tem papel e toner, mas nada sai no papel e a **fila de impressão está travada** com um documento preso. A primeira ação mais segura e rápida no Windows é **reiniciar o serviço de spooler de impressão (`Print Spooler`)** e limpar os trabalhos travados na fila antes de tentar reinstalar drivers ou desligar o equipamento da rede.

> Na Aurora Logística: a impressora do setor de expedição aparece online, mas acumula 14 etiquetas travadas na fila; o analista interrompe o serviço `Spooler`, remove o arquivo corrompido preso na fila e reinicia o serviço, liberando as impressões seguintes em menos de dois minutos.

> Erro comum: abrir o gabinete com o cabo de força conectado na tomada "só para olhar rápido" ou ligar servidores críticos em estabilizadores comuns e nobreaks subdimensionados.

### Para revisar
- Antes de abrir um computador, desligue-o, retire o cabo da tomada e adote cuidados contra descarga eletrostática (ESD).
- O nobreak mantém servidores ligados na queda de energia para desligamento seguro ou entrada do gerador e protege contra oscilações.
- Nobreak offline alimenta a carga pela rede e comuta para bateria na falta de energia; nobreak online (dupla conversão) alimenta a carga o tempo todo pelo inversor, com transferência zero e energia condicionada.
- Para prolongar a vida útil de notebooks, mantenha as saídas de ar livres sobre superfícies planas e evite calor extremo, líquidos e impactos.
- Em impressoras online com fila travada, a primeira medida segura é limpar a fila e reiniciar o serviço de spooler de impressão.

## Resumo do módulo

- A memória RAM é o espaço de trabalho volátil e rápido; pouca RAM gera lentidão intensa, paginação excessiva e travamentos.
- SSDs superam HDs mecânicos em velocidade, latência e resistência a impactos por não possuírem peças móveis.
- Cliques repetidos em HDs ou crescimento constante de setores realocados no SMART exigem backup imediato e substituição da unidade.
- RAID 0 não tem redundância; RAID 1 espelha dados tolerando 1 falha; RAID 5 usa paridade distribuída, tolera 1 falha e oferece capacidade aproximada de `(N - 1)` discos.
- Na troca de disco em RAID, identifique a unidade correta pelo controlador, confirme o backup e acompanhe a reconstrução (rebuild).
- Diagnósticos de equipamento que não liga ou não dá vídeo começam por tomada, cabos, energia e seleção de entrada antes de desmontar o hardware.
- Bipes do POST são consultados no manual do fabricante; erros de disco de boot exigem checar ordem de boot, reconhecimento na BIOS/UEFI e cabos; telas azuis pós-upgrade de RAM pedem teste de memória pente a pente.
- Superaquecimento com desligamento súbito em notebooks normalmente vem de ventilação obstruída e poeira no sistema de arrefecimento.
- Antes de abrir um computador, desconecte da tomada e proteja contra estática; em salas de servidores, prefira nobreaks online de dupla conversão pela energia condicionada e transferência zero.
- Em impressoras online com fila travada, reinicie o serviço de spooler e limpe a fila de impressão antes de mexer em drivers.
