# Redes

Neste módulo você vai entender como os equipamentos recebem endereços na rede, como nomes de servidores são traduzidos em endereços numéricos e qual é o método mais eficiente para diagnosticar falhas de conectividade. No Suporte de TI, problemas como "a internet caiu", "não consigo abrir a pasta da rede" ou "o sistema interno não carrega" aparecem todos os dias. Saber isolar a camada exata da falha economiza tempo e evita trocas desnecessárias de cabos ou equipamentos.

## DNS

Os computadores e servidores se comunicam na rede usando endereços IP numéricos, mas as pessoas trabalham muito melhor com nomes fáceis de lembrar, como `intranet.aurora.local` ou `fileserver.aurora.local`. O **DNS (Sistema de Nomes de Domínio)** funciona como a agenda telefônica da rede: ele traduz um nome amigável para o endereço IP correspondente.

### Registros e tradução de nomes

Dentro de um servidor DNS existem diferentes tipos de registros, cada um com um papel específico. Para o dia a dia do suporte, o registro mais comum é o **registro A**, que associa um nome de host a um **endereço IPv4** (por exemplo, ligar `fileserver.aurora.local` ao IP `10.10.20.15`). Existem também registros `AAAA` para IPv6, `CNAME` para apelidos de um nome que aponta para outro nome, e `MX` para indicar servidores de e-mail.

Quando o DNS falha, o sintoma clássico engana muita gente: o usuário diz que "o servidor caiu". No entanto, quando o analista testa o comando `ping` diretamente para o endereço IP do servidor, o servidor responde normalmente, mas o `ping` pelo nome falha. Se o IP responde, a placa de rede, o cabo e a rota estão funcionando; o que quebrou foi exclusivamente a tradução do nome para o IP.

### DNS interno, encaminhadores e cache

Em redes corporativas, existe um servidor DNS interno responsável por responder pelos nomes da própria empresa, como `erp.aurora.local`. Mas e quando um colaborador abre um site na internet, cujo nome não pertence ao domínio interno?

Se o servidor DNS interno consegue resolver os nomes da empresa, mas não resolve nenhum endereço da internet, o problema costuma estar na falta de **encaminhadores (forwarders)** configurados ou no bloqueio de consultas externas (recursão) no servidor DNS. Sem um encaminhador válido apontando para o DNS do provedor ou da borda, o servidor interno não sabe a quem perguntar pelos domínios públicos.

Outro caso muito frequente no atendimento ocorre quando o IP de um servidor muda após uma migração. Mesmo depois de atualizar o registro `A` no servidor DNS, alguns usuários continuam caindo no endereço antigo. A causa provável é o **cache DNS**: tanto o sistema operacional do computador quanto roteadores ou navegadores guardam respostas antigas na memória durante um tempo definido pelo parâmetro **TTL (Time to Live)**. Limpar o cache local na estação com `ipconfig /flushdns` força o computador a consultar o servidor DNS novamente e obter o endereço atualizado.

> Na Aurora Logística: usuários conectados ao Wi-Fi corporativo acessam sites externos sem dificuldade, mas recebem erro ao tentar abrir `intranet.aurora.local`, enquanto quem está no cabo acessa normalmente; o analista confere o `ipconfig /all` de uma estação no Wi-Fi e descobre que o DHCP dessa rede sem fio está entregando um DNS público externo em vez do DNS interno da empresa.

### Ferramentas para investigar nomes

Para não depender de suposições, o suporte usa comandos simples no terminal:
- `nslookup`: consulta diretamente o servidor DNS configurado e mostra qual servidor respondeu e qual IP foi retornado para determinado nome. Também permite testar outro servidor DNS pontualmente (por exemplo, comparar o DNS interno com um DNS público) para isolar se a falha está na estação ou no servidor.
- `dig` (comum em Linux e macOS): exibe detalhes completos da consulta DNS, incluindo o tipo de registro retornado, o tempo de resposta e o TTL restante na resposta.
- `ipconfig /all` (no Windows): exibe quais servidores DNS a placa de rede recebeu via DHCP ou configuração manual, além do sufixo DNS da conexão.
- `ipconfig /flushdns` (no Windows): limpa o cache de resolução de nomes da própria estação quando um registro foi alterado recentemente.

Ao investigar falhas de nome, vale observar também o **sufixo DNS**. Em redes corporativas, um usuário pode tentar acessar apenas `intranet` em vez de `intranet.aurora.local`. Se o sufixo DNS `aurora.local` estiver configurado corretamente via DHCP, o sistema completa o nome curto automaticamente; quando falta o sufixo, apenas o nome completo (FQDN) funciona.

> Erro comum: reiniciar o servidor ou trocar o cabo de rede do usuário quando o sistema não abre pelo nome, sem antes testar o `ping` por IP ou consultar o `nslookup` para confirmar se a falha está apenas no DNS.

### Para revisar
- O DNS traduz nomes amigáveis em endereços IP; o registro `A` associa um nome a um endereço IPv4.
- Quando o `ping` por IP funciona e o `ping` por nome falha, a conectividade existe e o problema está na resolução DNS.
- Se o DNS interno resolve nomes da empresa mas não resolve sites da internet, verifique os encaminhadores (forwarders) e a saída para consultas externas.
- Respostas antigas após a mudança de IP de um servidor costumam vir de cache DNS (local ou em intermediários) aguardando o fim do TTL ou limpeza com `ipconfig /flushdns`.
- Diferenças entre Wi-Fi e rede cabeada na resolução de nomes internos geralmente indicam que o Wi-Fi está entregando outro servidor DNS aos clientes.

## Diagnóstico de conectividade

Diagnosticar uma rede sem método faz o técnico pular de uma hipótese para outra sem comprovar nada. A abordagem mais segura e rápida no Suporte de TI é o **diagnóstico de baixo para cima** (inspirado nas camadas do modelo de rede): começar pela camada física e ir subindo até a aplicação.

### O método de baixo para cima

1. **Camada física (enlace):** o cabo está bem encaixado, o LED da porta acende, a interface Wi-Fi está ligada e conectada ao SSID correto? Em cabos danificados, a placa pode mostrar "cabo desconectado" ou negociar velocidade muito abaixo do normal.
2. **Pilha TCP/IP local:** testar `ping 127.0.0.1` (endereço de loopback) confirma que o protocolo TCP/IP da própria estação está funcionando antes mesmo de olhar para a rede externa.
3. **Configuração de IP local:** a máquina recebeu IP, máscara de sub-rede e gateway padrão válidos? O comando `ipconfig` no Windows (ou `ipconfig /all` para detalhes completos, incluindo DNS e endereço MAC) mostra exatamente esses parâmetros.
4. **Alcance na rede local e gateway:** o computador consegue fazer `ping` para o próprio IP e para o gateway padrão? Se não alcança o gateway, o problema está dentro da rede local, na VLAN da porta ou na configuração de IP.
5. **Roteamento e caminho até o destino:** o tráfego atravessa os roteadores até outra sub-rede ou servidor? Aqui entram `ping` para o IP remoto e `tracert` (no Windows) ou `traceroute` (no Linux).
6. **Resolução de nomes (DNS):** o nome do serviço resolve para o IP esperado?
7. **Aplicação, porta e certificado:** o serviço está escutando na porta esperada (por exemplo, **porta 443** para HTTPS e **porta 80** para HTTP), há algum firewall bloqueando a conexão e o certificado é confiável?

Seguindo essa ordem, você nunca perde tempo investigando navegador ou certificado enquanto o cabo está solto ou a estação está sem gateway.

### Interpretando `tracert`, VLANs e portas

O comando `tracert` (ou `traceroute`) envia pacotes com tempo de vida crescente para listar cada roteador (salto) no caminho até o destino. Uma dúvida clássica de iniciantes acontece quando um salto intermediário mostra apenas asteriscos (`* * *`), mas os saltos seguintes e o destino final respondem normalmente. Isso não significa que o link caiu naquele ponto: muitos roteadores e firewalls são configurados para **não responder** a pacotes de diagnóstico ICMP ou de tempo expirado, embora continuem encaminhando o tráfego normal para frente.

Outro conceito fundamental em redes corporativas são as **VLANs (Redes Locais Virtuais)**. Uma empresa separa computadores de colaboradores, câmeras, telefonia IP e servidores em VLANs diferentes para organizar o tráfego e aumentar a segurança. Como cada VLAN forma um domínio de broadcast isolado (em geral associado a uma sub-rede IP própria), dois dispositivos em VLANs diferentes **não conversam diretamente** pela camada 2; eles precisam de **roteamento entre VLANs**, realizado por um roteador ou por um switch de camada 3.

> Na Aurora Logística: uma impressora de etiquetas foi movida para a VLAN de dispositivos industriais e parou de responder aos computadores da expedição na VLAN de estações; o técnico confirma que ambos têm IP válido e solicita a liberação do roteamento e da regra de firewall entre as duas VLANs.

### Segurança na navegação e administração remota

Na camada de aplicação, grande parte dos sistemas internos e portais web usa o protocolo **HTTPS**, que roda por padrão na **porta 443** e protege a comunicação com criptografia TLS. Quando um usuário tenta abrir um portal interno por HTTPS e o navegador exibe um aviso de que o **certificado não é confiável**, as causas mais prováveis são:
- O certificado do servidor foi **autoassinado** ou emitido por uma autoridade certificadora interna que ainda não foi instalada como confiável na estação.
- O **certificado expirou** e precisa ser renovado.
- O endereço digitado pelo usuário **não corresponde** ao nome registrado dentro do certificado.

Já na administração remota de servidores Linux, switches e roteadores, nunca se deve usar **Telnet**, pois ele trafega usuário, senha e comandos em texto puro pela rede, podendo ser interceptado facilmente. O protocolo seguro que substitui o Telnet é o **SSH (Secure Shell)**, que criptografa toda a sessão administrativa.

> Erro comum: ignorar o aviso de certificado inválido dizendo ao usuário para "clicar em avançado e aceitar mesmo assim" sem investigar se o certificado venceu, se o servidor foi configurado errado ou se há interceptação na rede.

### Para revisar
- O diagnóstico de baixo para cima verifica primeiro cabo e enlace, depois IP e gateway (`ipconfig`), em seguida roteamento (`ping` e `tracert`), depois DNS (`nslookup`) e por fim porta e aplicação.
- No `tracert`/`traceroute`, asteriscos em um salto intermediário com resposta nos saltos seguintes indicam que aquele equipamento apenas não responde a sondas de diagnóstico, sem bloquear o tráfego.
- Dispositivos em VLANs distintas precisam de um roteador ou switch de camada 3 para se comunicar.
- O HTTPS usa por padrão a porta `443`; avisos de certificado não confiável em sites internos costumam envolver certificado autoassinado, expirado, CA interna ausente ou divergência de nome.
- Para administração remota via terminal em equipamentos e servidores, usa-se SSH no lugar de Telnet por conta da criptografia.

## Endereçamento e DHCP

Para que um computador converse na rede, ele precisa de uma identidade numérica única naquele segmento: o **endereço IPv4**, acompanhado da **máscara de sub-rede** e, quase sempre, do **gateway padrão**.

### Endereços privados (RFC 1918) e NAT

Os endereços IPv4 públicos são escassos e únicos em toda a internet. Para que empresas e residências possam conectar milhares de equipamentos sem precisar de um IP público para cada máquina, a **RFC 1918** reservou três faixas exclusivas para **redes privadas** (internas):

- `10.0.0.0/8` (de `10.0.0.0` até `10.255.255.255`)
- `172.16.0.0/12` (de `172.16.0.0` até `172.31.255.255`) — atenção: `172.32.x.x` já fica fora dessa faixa e é público!
- `192.168.0.0/16` (de `192.168.0.0` até `192.168.255.255`)

Endereços privados não são roteados diretamente na internet. Quando um computador da Aurora Logística com IP `192.168.10.45` precisa acessar um site externo, o roteador de borda realiza o **NAT (Tradução de Endereços de Rede)**. A finalidade do NAT é traduzir os endereços privados internos para um ou poucos endereços IP públicos na saída para a internet (e devolver a resposta para a máquina certa na volta), economizando IPs públicos e ocultando a estrutura interna.

### Máscara de sub-rede e cálculo de hosts

A **máscara de sub-rede** define qual parte do endereço IP identifica a rede e qual parte identifica o equipamento (host). Em toda sub-rede IPv4 comum, dois endereços não podem ser entregues a computadores: o primeiro endereço (identificador da **rede**) e o último endereço (endereço de **broadcast**).

Veja os dois cálculos mais cobrados em suporte e infraestrutura:
- **Rede `/24` (máscara `255.255.255.0`):** restam 8 bits para hosts (`2` elevado a `8` = `256` endereços no total). Descontando rede e broadcast, sobram **254 endereços utilizáveis** para equipamentos.
- **Rede `/26` (máscara `255.255.255.192`):** restam 6 bits para hosts (`2` elevado a `6` = `64` endereços no total). Descontando rede e broadcast, sobram **62 endereços utilizáveis** para equipamentos.

### Gateway padrão

O **gateway padrão** (geralmente a interface do roteador naquela sub-rede) é a porta de saída da rede local. Quando um computador quer falar com outro na mesma sub-rede, ele envia os quadros diretamente na rede local. Quando o destino está em **outra sub-rede** ou na internet, o computador entrega o pacote ao gateway padrão para que o roteador encaminhe o tráfego adiante. Sem gateway padrão configurado, a máquina até conversa com vizinhos da mesma rede local, mas não alcança nenhuma outra rede.

### DHCP, APIPA (`169.254.x.x`) e conflito de IP

Configurar IP, máscara, gateway e DNS manualmente em centenas de notebooks seria impraticável. O **DHCP (Protocolo de Configuração Dinâmica de Host)** automatiza essa entrega: ao conectar na rede, o equipamento passa por quatro mensagens rápidas (conhecidas como **DORA**: *Discover*, *Offer*, *Request* e *Acknowledge*) para descobrir o servidor DHCP, receber uma oferta e confirmar o empréstimo de um IP disponível por um tempo determinado (concessão ou *lease*).

Quando um computador com Windows exibe um endereço na faixa `169.254.0.0/16` (por exemplo, `169.254.20.5`), isso é sinal claro de **APIPA (Automatic Private IP Addressing)**. O equipamento enviou o pedido inicial de DHCP, não recebeu resposta e se autoconfigurou com um endereço de emergência local. Com APIPA, a máquina não tem gateway nem DNS válidos e não acessa a rede corporativa nem a internet. As causas comuns são cabo desconectado, falha no servidor DHCP, porta em VLAN errada ou falta de encaminhamento DHCP (*DHCP relay*) quando o servidor DHCP fica em outra sub-rede.

Já o **conflito de endereço IP** acontece quando dois equipamentos na mesma rede tentam usar o mesmo endereço IP ao mesmo tempo, causando quedas intermitentes de conexão em ambos. Uma causa muito comum em escritórios é alguém configurar um **IP fixo manualmente** em uma impressora ou computador usando um número que ainda faz parte da faixa distribuída pelo servidor DHCP, sem criar uma exclusão ou reserva. Para impressoras, servidores e câmeras, a prática recomendada é configurar uma **reserva DHCP** associando o endereço físico (**MAC**) do equipamento a um IP fixo fora da faixa dinâmica, evitando duplicidades.

> Na Aurora Logística: um técnico instala uma câmera IP com endereço estático `192.168.10.50` e, na manhã seguinte, o notebook de uma analista acusa conflito de IP ao ligar; o suporte verifica que a faixa `192.168.10.20` até `192.168.10.200` pertence ao escopo do DHCP e corrige movendo a câmera para fora do escopo ou criando uma reserva por endereço MAC.

> Erro comum: tentar liberar o acesso à internet de uma máquina com IP `169.254.x.x` mexendo em configurações do navegador, quando a falha está na comunicação com o servidor DHCP.

### Para revisar
- As três faixas privadas da RFC 1918 são `10.0.0.0/8`, `172.16.0.0/12` e `192.168.0.0/16`; o NAT traduz esses IPs privados para IPs públicos na saída para a internet.
- Uma rede `/24` tem 254 hosts utilizáveis (máscara `255.255.255.0`), e uma rede `/26` tem 62 hosts utilizáveis (máscara `255.255.255.192`).
- O gateway padrão é o caminho usado pelo equipamento para enviar pacotes para fora da sua sub-rede local.
- O endereço `169.254.x.x` (APIPA) indica que o computador não conseguiu resposta do servidor DHCP.
- Conflitos de IP costumam surgir quando um IP estático é configurado dentro da faixa ativa do DHCP sem reserva.

## Resumo do módulo

- O DNS traduz nomes para IPs (como o registro `A` para IPv4); se o `ping` por IP responde e por nome falha, o problema está no DNS.
- Alterações recentes de IP podem demorar a aparecer por causa do cache DNS local (`ipconfig /flushdns`) e do TTL; DNS interno sem encaminhadores não resolve nomes da internet.
- O diagnóstico de baixo para cima segue a ordem: enlace físico, IP e gateway (`ipconfig`), roteamento (`ping` e `tracert`), DNS (`nslookup`) e aplicação/porta.
- Asteriscos no meio de um `tracert` com resposta nos saltos posteriores indicam apenas bloqueio de resposta ICMP/TTL no salto intermediário.
- Comunicação entre VLANs diferentes exige roteamento (roteador ou switch de camada 3).
- O HTTPS usa a porta `443`, avisos de certificado em sites internos indicam problema de confiança, validade ou nome, e o SSH substitui o Telnet por criptografar o acesso remoto.
- As faixas privadas RFC 1918 são `10.0.0.0/8`, `172.16.0.0/12` e `192.168.0.0/16`, e o NAT permite que elas acessem a internet usando IPs públicos.
- Redes `/24` oferecem 254 hosts utilizáveis e redes `/26` (`255.255.255.192`) oferecem 62 hosts utilizáveis, sempre descontando rede e broadcast.
- O gateway padrão encaminha pacotes para fora da sub-rede local, enquanto o endereço `169.254.x.x` (APIPA) revela falha na obtenção de IP via DHCP.
- Reservar IPs estáticos fora do escopo ou por endereço MAC no DHCP evita conflitos de IP na rede.
