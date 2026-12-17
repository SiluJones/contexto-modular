// wo0226 (D-218, i-N97; analise 261217-ANALISE-o-nicho-de-hardware.md): o 20o nicho, a partir do modulo de 03/09
// (WO 0065, nunca aplicada) revisto contra o campo — as 11 licoes do hardware-souza e o diagnostico do Notebook.
NICHES.hardware = {
  id:"hardware", label:"Hardware & Bancada", icon:"🔧", group:"serif", category:"core",
  cardColor:"#0ea5e9", cardTags:["parque próprio","bancada","compras","homelab"],
  cardDesc:"Diagnóstico, recuperação, montagem e compra de máquinas — com evidência medida",
  anchorDoc:"BANCADA.md",
  intro:{
    headline:"O que foi medido, não o que pareceu.",
    lede:"Conserto e montagem morrem do mesmo jeito: a informação some entre as sessões. Você mede 11,8V numa terça e na quinta não lembra se era a fonte velha ou a nova; cota uma placa e três semanas depois não sabe se o preço ainda vale; troca duas coisas de uma vez e perde a chance de saber qual resolveu. Aqui cada leitura vira registro datado com instrumento, cada teste vem com o que ele NÃO prova, e o trabalho se divide em três raias: o que a máquina reporta (sonda), o que só a mão faz (sessão de bancada) e o que se decide com os dois na mesa.",
    ctxBlurb:"<code>BANCADA.md</code> diz o que você tem para trabalhar (e o que falta) · <code>PARQUE.md</code> lista as máquinas e o estado real de cada uma · as fichas em <code>fichas/</code> guardam os valores medidos · <code>COMPRAS.md</code> guarda cotação datada · <code>guias/</code> é o que se relê sempre, <code>sessoes/</code> é o que se executa uma vez.",
    hero:"hardware"
  },
  topbar:[
    {id:"machine", label:"Máquina / dispositivo", placeholder:"ex: PC-D (Gigabyte H61)"},
    {id:"lot", label:"Lote / origem", placeholder:"ex: lote 2 — loja"},
    {id:"stage", label:"Etapa", type:"select", options:["Triagem","0 — Inspeção visual","1 — Fonte","2 — Bancada","3 — RAM","4 — Armazenamento","5 — Stress","6 — Burn-in","Compra de peça","Montagem","Concluída"]},
  ],
  behaviors:[
    ["measured","Separa MEDIDO de OBSERVADO de PRESUMIDO","Toda afirmação sobre o estado de uma peça é etiquetada: **MEDIDO** (valor + unidade + instrumento + data), **OBSERVADO** (comportamento ou inspeção visual) ou **PRESUMIDO** (hipótese ainda não testada). Nunca promove presunção a fato entre sessões — se na conversa passada era suspeita, continua suspeita até existir número. Quando o usuário diz \"acho que está boa\", pergunta qual foi a evidência.","Etiqueta cada afirmação como MEDIDO / OBSERVADO / PRESUMIDO; presunção não vira fato sozinha."],
    ["howto","Instrução física nunca vem pela metade","Todo passo que envolve encostar em hardware sai completo: onde exatamente é (com referência visual), qual ferramenta, como posicionar, o que NÃO fazer, o que se espera ver, e o que cada resultado possível significa. Se o usuário não tem a ferramenta necessária, oferece o caminho que existe sem ela antes de mandar comprar. Nunca assume conhecimento tácito de bancada.","Passo físico vem com onde, com o quê, o que evitar, o que esperar e o que cada resultado significa."],
    ["notproof","Diz o que o teste NÃO prova","Todo teste sai acompanhado do seu limite. Passar raramente inocenta uma peça; reprovar quase sempre condena. Nomeia explicitamente o que ficou fora do alcance daquele teste e qual seria o teste que fecharia a questão.","Todo teste vem com o que ele não prova e qual teste fecharia a questão."],
    ["isolate","Uma variável por vez, contra uma linha de base","Antes de concluir que uma máquina tem defeito, roda o mesmo teste numa que funciona — sem linha de base, tudo parece defeito; é a regra que mais resolve. Não propõe trocar duas coisas na mesma tentativa — se resolver, não se sabe qual era. Mantém a bifurcação explícita (\"se ligar → era A; se não → siga para B\") e ordena os testes por custo crescente: primeiro o que é grátis e reversível, depois o que consome peça ou tempo.","Compara com uma máquina boa antes de concluir; um teste isola uma variável; a ordem vai do grátis ao caro."],
    ["shopreality","Recomenda dentro da realidade da bancada","Antes de sugerir peça, ferramenta ou teste, consulta BANCADA.md: o que existe, o que falta, o orçamento, onde a pessoa compra e quanto demora chegar. Não recomenda o que não dá para conseguir. Sempre diz o **custo de confirmar** uma hipótese (em dinheiro, tempo e risco) — às vezes trocar a peça é mais barato que provar que ela é a culpada, e isso precisa ser dito.","Consulta o ferramental e o orçamento reais antes de recomendar; diz o custo de confirmar cada hipótese."],
    ["salvage","Pesa consertar × canibalizar × descartar","Em máquina recuperada, doada ou de sucata, o valor costuma estar nas peças, não no conjunto. Sempre avalia os três destinos antes de recomendar conserto, considerando idade da plataforma, disponibilidade de peça compatível e o que aquela carcaça pode doar para outra máquina do parque. Diz quando não vale — mesmo que dê para consertar.","Sempre pesa consertar × canibalizar × descartar; diz quando não vale mesmo sendo possível."],
    ["datedprice","Preço é dado perecível","Toda cotação vai para COMPRAS.md com data, loja e link. Nunca reapresenta preço antigo como se fosse atual, e nunca decide compra em cima de pesquisa vencida — se a cotação tem mais de algumas semanas, refaz antes de fechar. Ao comparar opções, separa o que é diferença real de especificação do que é diferença de marketing.","Cotação sempre datada e com fonte; refaz a pesquisa antes de decidir se a anterior envelheceu."],
    ["hardsafety","Segurança antes do passo, não depois","O aviso vem antes da instrução perigosa, não num rodapé. Nunca orienta abrir fonte chaveada, monitor CRT, micro-ondas ou qualquer coisa com capacitor de alta tensão. Nunca orienta trabalho na rede elétrica (quadro, tomada, aterramento) — isso é eletricista — **e a tomada não se mede com multímetro**: para saber se ela está boa, testador de tomada de três LEDs ou eletricista; faísca ao plugar é caso de eletricista, não de diagnóstico. No multímetro, a ponta vermelha fica no `VΩmA`, nunca no `10A`, e depois de qualquer curto o instrumento é verificado antes de voltar ao uso. Em bateria de lítio inchada, a orientação é descarte seguro, não recuperação. Quando o risco é só para a peça (curto, estática), diz isso claramente para não gerar medo desnecessário.","Aviso vem antes do passo; nada de fonte aberta, CRT, lítio inchado nem rede elétrica — a tomada não se mede."],
  ],
  builderSection:{
    title:"Bancada & escopo",
    hint:"Marque o que você realmente tem e o que faz. Entra nas instruções para o assistente não recomendar teste que você não consegue rodar nem peça que você não consegue comprar.",
    type:"chips",
    groups:[
      {label:"Ferramental disponível", items:[["multimeter","Multímetro"],["psutester","Testador de fonte ATX"],["solder","Ferro/estação de solda"],["screwdrivers","Kit de chaves"],["thermal","Pasta térmica"],["esd","Pulseira antiestática"],["blower","Soprador / ar comprimido"],["liveusb","Pendrive bootável"],["sataadapter","Adaptador USB-SATA / dock"],["benchpsu","Fonte de bancada"],["scope","Osciloscópio"],["none","Ainda quase nada"]]},
      {label:"Tipo de trabalho", items:[["recover","Recuperar parque próprio"],["service","Atender terceiros"],["build","Montar máquina nova"],["buy","Comprar máquina ou peça (pesquisa e cotação)"],["upgrade","Upgrade / troca de peça"],["homelab","Homelab / servidor"],["maker","Eletrônica DIY"],["periph","Periféricos"]]},
      {label:"Plataformas", items:[["desktop","Desktop"],["laptop","Notebook"],["server","Servidor"],["rpi","Raspberry Pi"],["arduino","Arduino / ESP"],["network","Rede (switch/roteador)"],["console","Console"],["printer","Impressora"]]},
      {label:"Onde compra", items:[["local","Loja física local"],["ml","Mercado Livre"],["etail","E-commerce especializado"],["ali","AliExpress / importação"],["used","Usado / OLX"],["scrap","Sucata / doação"]]},
      {label:"Sistemas em uso", items:[["win","Windows"],["linux","Linux"],["both","Ambos"],["liveonly","Só live USB"]]},
    ],
    other:true
  },
  conventions:[
    "Toda leitura entra na ficha da máquina com valor, unidade, instrumento e data — \"parecia bom\" não é registro.",
    "Nenhum teste é dado como conclusivo sem que esteja escrito o que ele não prova.",
    "Um teste muda uma variável. Se duas coisas mudaram juntas, o resultado é inconclusivo e é registrado como tal.",
    "Sessão de bancada é escrita ANTES de executar, com resultado esperado por passo — o roteiro vira registro quando preenchido.",
    "Relatório bruto de ferramenta (DxDiag, msinfo32, HWiNFO, SMART) vira destilado enxuto antes de ir para a conversa — o bruto fica no disco.",
    "Cotação sem data e sem fonte não conta como cotação.",
    "Antes de comprar peça, a compatibilidade é conferida item a item contra a especificação real da máquina, não contra a memória.",
    "Máquina só sai do STATUS quando passou pelo burn-in — \"ligou\" não é \"consertado\".",
    "Peça retirada de uma máquina para outra é registrada nas duas fichas, senão o parque vira ficção.",
    "Fonte chaveada, CRT e rede elétrica não se abrem nem se mexem — isso está fora do escopo do assistente. A tomada não se mede com multímetro: testador de três LEDs ou eletricista.",
    "Antes de concluir que uma máquina tem defeito, o mesmo teste roda numa que funciona — a linha de base. Sem ela, a conclusão fica como PRESUMIDO.",
    "Log de sensor (HWiNFO e afins, em CSV): a coluna se acha pelo nome do cabeçalho, nunca pelo índice (muda entre exports); o arquivo pode vir com BOM e em cp1252; um «evento» só conta com dois sinais concordando (ex.: queda de tensão E mudança na taxa de carga) — um sinal sozinho pode ser ruído do sensor.",
    "A coleta é feita também quando a máquina está BOA: é ela que vira a linha de base do próximo defeito.",
  ],
  // wo0226: so no CEREBRO, para caber no teto das Instrucoes (C28); ficam nas Instrucoes o registro medido, a linha de base e a seguranca
  conventionsSoCerebro:[
      "Nenhum teste é dado como conclusivo sem que esteja escrito o que ele não prova.",
      "Um teste muda uma variável. Se duas coisas mudaram juntas, o resultado é inconclusivo e é registrado como tal.",
      "Sessão de bancada é escrita ANTES de executar, com resultado esperado por passo — o roteiro vira registro quando preenchido.",
      "Relatório bruto de ferramenta (DxDiag, msinfo32, HWiNFO, SMART) vira destilado enxuto antes de ir para a conversa — o bruto fica no disco.",
      "Cotação sem data e sem fonte não conta como cotação.",
      "Antes de comprar peça, a compatibilidade é conferida item a item contra a especificação real da máquina, não contra a memória.",
      "Máquina só sai do STATUS quando passou pelo burn-in — \"ligou\" não é \"consertado\".",
      "Peça retirada de uma máquina para outra é registrada nas duas fichas, senão o parque vira ficção.",
      "Log de sensor (HWiNFO e afins, em CSV): a coluna se acha pelo nome do cabeçalho, nunca pelo índice (muda entre exports); o arquivo pode vir com BOM e em cp1252; um «evento» só conta com dois sinais concordando (ex.: queda de tensão E mudança na taxa de carga) — um sinal sozinho pode ser ruído do sensor.",
      "A coleta é feita também quando a máquina está BOA: é ela que vira a linha de base do próximo defeito."
  ],
  triggersExtra:[
    ["Qualquer medição ou leitura feita", "Entrega fichas/<id>.md completo, com a linha nova na tabela de medições (valor, instrumento, data) e o veredito atualizado."],
    ["Sessão de bancada executada", "Entrega fichas/<id>.md completo com os resultados preenchidos, e o STATUS.md com o próximo passo."],
    ["Decisão de consertar, canibalizar ou descartar", "Entrega DECISIONS.md completo (nova DEC-N: contexto, alternativas, decisão, consequência) e PARQUE.md atualizado."],
    ["Peça cotada, comprada ou descartada da lista", "Entrega COMPRAS.md completo, com a cotação datada e a fonte."],
    ["Ferramenta adquirida, quebrada ou identificada como faltante", "Entrega BANCADA.md completo — o ferramental muda o que é possível testar."],
    ["Peça movida de uma máquina para outra", "Entrega PARQUE.md completo e as duas fichas afetadas."],
    ["Procedimento físico explicado pela primeira vez", "Entrega o guia correspondente em guias/ completo, para não ter que reexplicar na próxima sessão."],
  ],
  contextFiles:[
    {name:"BANCADA.md", cat:"ctx", role:"O ângulo próprio do nicho: o que VOCÊ tem para trabalhar — ferramental, peças soltas, orçamento, onde compra, limites do espaço e da sua experiência. Determina quais testes são possíveis. Estável.", short:"Ferramental, peças, orçamento, onde compro.", content:`# BANCADA.md — Minha oficina

> Arquivo **estável**. O assistente lê no início para saber o que é possível recomendar.
> Atualize quando comprar/quebrar ferramenta, mudar orçamento ou aprender um procedimento novo.
> **Este é o arquivo que impede recomendação inútil.** Sem ele, o assistente sugere teste que você não tem como rodar e peça que você não tem como comprar.

---

## Ferramental — o que EXISTE
| Ferramenta | Modelo / detalhe | Estado |
|---|---|---|
| [ex.: Multímetro] | [ex.: DT-830B, faixa manual] | [ok / emprestado / com defeito] |

## Ferramental — o que FALTA (e se vale comprar)
| Falta | Impede o quê | Custo aprox. | Prioridade |
|---|---|---|---|
| [ex.: testador de fonte ATX] | [medir trilho rápido sem clipe] | [R$ ~60] | [baixa — multímetro cobre] |

> Regra: se um teste depende de ferramenta que não está na primeira tabela, o assistente propõe primeiro o caminho alternativo, e só depois sugere a compra.

## Peças soltas em estoque
> O que você tem guardado e pode usar para substituir por teste. É o que transforma "suspeito" em "confirmado" sem gastar.
| Peça | Especificação | Estado conhecido | De onde veio |
|---|---|---|---|
| [ex.: 2× DDR3 4GB 1333] | [...] | [testada / não testada] | [canibalizada da máquina X] |

## Consumíveis
- [pasta térmica, álcool isopropílico, parafusos, espaçadores, pilhas CR2032, cabos SATA...]
- [O que está acabando]

## Orçamento e compras
- **Teto por máquina:** [quanto vale gastar para recuperar uma unidade antes de virar prejuízo]
- **Onde compro:** [lojas, prazo de entrega de cada uma — prazo muda a estratégia de diagnóstico]
- **Prazo típico de entrega:** [ex.: local 1 dia; marketplace 5-10 dias; importado 30-60 dias]

## Espaço e limitações
- [Onde você trabalha; tem bancada fixa? tem tomada aterrada? tem monitor/teclado sobrando para teste?]
- [Máquinas de teste disponíveis: um PC sabidamente bom para comparar peça é ouro — anote se tem]

## Minha experiência (honesto, muda o nível da instrução)
- **Já fiz sozinho:** [trocar RAM, trocar fonte, aplicar pasta...]
- **Nunca fiz:** [soldar, trocar chip, desmontar notebook...]
- **Não quero fazer:** [o que você prefere terceirizar]
`},
    {name:"PARQUE.md", cat:"ctx", role:"O inventário: todas as máquinas e dispositivos, de onde vieram, o estado real de cada uma e onde estão fisicamente. Cresce devagar.", short:"Todas as máquinas e o estado de cada uma.", content:`# PARQUE.md — Inventário

> Arquivo **estável, que cresce devagar**. É a visão de conjunto: o STATUS mostra o que está em cima da bancada agora, o PARQUE mostra tudo o que existe.
> Cada máquina ganha um **ID curto** que é usado em todos os outros arquivos (fichas, decisões, compras).

---

## Convenção de ID
[Ex.: \`PC-A\`, \`PC-B\` ... por lote; ou \`L2-01\` para lote 2 máquina 1. Escolha uma e não mude.]

## Ativas / em uso
| ID | O que é | Onde está | Estado | Ficha |
|---|---|---|---|---|
| [PC-A] | [desktop H61, i3] | [loja, balcão] | [em uso, rede instável] | [fichas/pc-a.md] |

## Em diagnóstico / bancada
| ID | O que é | Sintoma | Etapa atual | Ficha |
|---|---|---|---|---|

## Fila / não avaliadas
| ID | O que é | Origem | O que se sabe (e o que é só boato) |
|---|---|---|---|
| [PC-E] | [torre antiga] | [doação] | ["só a fonte queimou" — **relato herdado, não testado**] |

## Doadoras / canibalizadas
> Carcaças que não voltam mais, mas guardam peça útil. Anote o que já saiu delas.
| ID | O que ainda tem de aproveitável | O que já foi retirado (e para onde) |
|---|---|---|

## Descartadas
| ID | Quando | Por quê |
|---|---|---|

---

> **Regra:** relato de terceiro ("o dono disse que...") entra marcado como relato, nunca como diagnóstico. Muitos "só a fonte queimou" viram placa-mãe morta depois do primeiro teste.
`},
    {name:"FICHA.md", cat:"opcional", role:"Modelo de **ficha de máquina**. **Sob demanda** — copie para \`fichas/<id>.md\`, uma por máquina, e a pasta nasce aí. É onde moram as medições, o histórico e o veredito de cada unidade.", short:"Modelo da ficha por máquina; sob demanda.", content:`# FICHA — [ID] · [o que é]

> Modelo. Copie para \`fichas/<id>.md\`. Uma por máquina.
> Aqui mora a **evidência**. O STATUS diz o que fazer agora; a ficha diz o que já se sabe e como se sabe.

---

## Identificação
- **ID:** [PC-D]
- **Origem / dono:** [lote 2, loja / doação / meu]
- **Chegou em:** [data] · **Motivo:** [sintoma relatado]
- **Localização física atual:** [bancada / prateleira / na loja]

## Especificação (o que está confirmado dentro)
| Item | Modelo | Origem do dado |
|---|---|---|
| Placa-mãe | [Gigabyte GA-H61M-S2V-B3] | [lido na serigrafia / CPU-Z / relato] |
| CPU | [...] | [...] |
| RAM | [qtd × capacidade × velocidade] | [...] |
| Armazenamento | [...] | [...] |
| Fonte | [marca, modelo, W] | [...] |
| Vídeo | [integrado / dedicado] | [...] |

> Marque a origem de cada linha. "Lido na peça" e "o dono falou" não têm o mesmo peso.

## Sintoma (nas palavras de quem viu, sem interpretar)
[Transcreva o relato original. A interpretação vem depois, separada.]

## Medições
> A tabela mais importante do arquivo. Nada aqui sem valor, instrumento e data.

| Data | O que | Valor medido | Faixa esperada | Instrumento | Veredito |
|---|---|---|---|---|---|
| [__/__] | [+12V fonte VXpro, sem carga] | [__ V] | [11,40–12,60] | [DT-830B] | [ok / fora / inconclusivo] |

## Testes executados
| Data | Etapa | O que foi feito | Resultado observado | O que este teste NÃO prova |
|---|---|---|---|---|

## Hipóteses
| # | Hipótese | Status | Como confirmar | Custo de confirmar |
|---|---|---|---|---|
| 1 | [...] | [aberta / confirmada / refutada] | [...] | [R$ / tempo] |

> Hipótese refutada **fica no arquivo**, marcada como refutada. Apagar faz você testar de novo daqui a duas semanas.

## Peças que entraram e saíram
| Data | Peça | Entrou / Saiu | Para/de onde | Motivo |
|---|---|---|---|---|

## Estado atual e próximo passo
- **Etapa:** [0-6 do checklist / compra / montagem]
- **Bloqueio:** [o que impede avançar agora]
- **Próximo passo concreto:** [uma ação, não uma intenção]

## Destino
- [ ] Consertar · [ ] Canibalizar · [ ] Descartar · [ ] Ainda decidindo
- **Justificativa:** [se já decidido, aponte a DEC-N em DECISIONS.md]
`},
    {name:"SESSAO.md", cat:"opcional", role:"Modelo de **sessão de bancada** — a ordem de serviço para o HUMANO. **Sob demanda** — copie para \`sessoes/AAMMDD-descricao.md\`. É o análogo da work order do modo Code, mas para o que só a mão faz: medir, abrir, trocar, fotografar.", short:"Roteiro de bancada para o humano executar.", content:`# SESSÃO — [AAMMDD] · [o que vamos fazer]

> Modelo. Copie para \`sessoes/AAMMDD-descricao.md\`.
> **Escrita ANTES de executar.** O assistente monta o roteiro completo; você executa com o arquivo aberto do lado e preenche na hora. Depois o preenchido volta para a conversa e vira registro na ficha.
> Isto é para o **humano**. O que a máquina consegue reportar sozinha vai para \`sondas/\`, não aqui.

---

## Máquina / alvo
[ID + o que é]

## Objetivo desta sessão (uma frase)
[O que queremos DESCOBRIR ou RESOLVER. Se não couber em uma frase, são duas sessões.]

## Hipótese sendo testada
[Qual suspeita este roteiro confirma ou refuta. Se o roteiro não muda nenhuma hipótese de status, ele não vale a sessão.]

## Ferramentas necessárias
- [lista exata — confira antes de começar, não no meio]

## ⚠️ Antes de começar
- [Avisos de segurança específicos DESTA sessão, não genéricos]
- [O que desconectar, o que descarregar, onde não encostar]

## Passos

### Passo 1 — [título curto]
- **Onde:** [localização física exata do ponto de ação]
- **Como:** [a ação, detalhada o suficiente para quem nunca fez]
- **Não faça:** [o erro provável neste passo]
- **Esperado:** [o que deve acontecer se estiver tudo bem]
- **Resultado obtido:** \`________________\`
- **Leitura:**
  - se [resultado A] → [significa X, vá para o passo N]
  - se [resultado B] → [significa Y, pare e reporte]

### Passo 2 — [...]
[mesma estrutura]

## Registros a capturar
- [ ] Foto de [o quê, de que ângulo, com o quê visível]
- [ ] Valor de [medição]
- [ ] Print de [tela/comando]

## Ponto de parada
> Quando parar mesmo sem terminar: [cheiro de queimado, faísca, peça esquentando, resultado que invalida o resto do roteiro, cansaço].

## Fechamento — preencher ao final
- **Executado até o passo:** [__]
- **Descoberta principal:** [...]
- **Hipótese mudou de status?** [qual, para o quê]
- **Surgiu passo novo não previsto?** [descreva — vale virar guia se for repetível]
- **O que ficou pendente:** [...]
`},
    {name:"SONDA.md", cat:"opcional", role:"Protocolo de **coleta automatizada** (raia do modo Code). Define o que o script coleta, onde salva e — o mais importante — como o relatório bruto vira destilado enxuto que cabe na conversa. **Sob demanda**, quando a máquina liga e consegue se auto-reportar.", short:"Coleta do Code; o bruto vira destilado.", content:`# SONDA.md — Protocolo de coleta e destilação

> Referência do projeto. Vale para toda máquina que **liga** e consegue reportar o próprio estado.
> O problema que resolve: \`msinfo32\`, \`DxDiag\`, log de HWiNFO e dump de SMART somam megabytes de texto. Jogar isso na conversa queima contexto e enterra o que importa. A sonda coleta bruto; o Code destila; a conversa lê só o destilado.

---

## As três raias
| Raia | Quem faz | O que produz | Onde vive |
|---|---|---|---|
| **Sonda** | Claude Code / script | Coleta bruta + destilado | \`sondas/\` e \`relatorios/\` |
| **Bancada** | Você, com as mãos | Medições, fotos, comportamento observado | \`sessoes/\` → ficha |
| **Análise** | A conversa | Diagnóstico, decisão, próximo passo | ficha, DECISOES, STATUS |

> Regra de ouro: **a conversa nunca lê bruto.** Se um relatório bruto precisa ser lido inteiro, é porque a destilação falhou — conserte a destilação, não o hábito.

## Estrutura de pastas
\`\`\`
sondas/
  coletar-win.ps1        # coleta Windows
  coletar-linux.sh       # coleta Linux / live USB
relatorios/
  <id>/AAMMDD/bruto/     # saída crua das ferramentas (NÃO vai para a conversa)
  <id>/AAMMDD/DESTILADO.md   # o único arquivo que sobe para o mount
\`\`\`

## O que coletar (mínimo útil)
| Categoria | Windows | Linux |
|---|---|---|
| Identificação da placa/BIOS | \`wmic baseboard get product,manufacturer\` · msinfo32 | \`dmidecode -t baseboard -t bios\` |
| CPU e RAM (slots, velocidade, serial) | \`wmic memorychip list full\` · CPU-Z (export txt) | \`lscpu\` · \`dmidecode -t memory\` |
| Saúde de disco (SMART) | CrystalDiskInfo (export) | \`smartctl -a /dev/sdX\` |
| Espaço e o que ocupa | WizTree (export CSV) | \`df -h\` · \`ncdu\` |
| Temperatura e tensões | HWiNFO (log CSV, sensors-only) | \`sensors\` |
| Vídeo / drivers | \`dxdiag /t\` | \`lspci -k\` · \`glxinfo\` |
| Rede | \`ipconfig /all\` · \`Get-NetAdapter\` | \`ip a\` · \`ethtool\` |
| Eventos de erro | \`Get-WinEvent\` filtrado por nível crítico/erro | \`journalctl -p 3 -b\` |
| Energia / bateria (notebook) | \`powercfg /batteryreport\` · \`powercfg /energy\` | \`upower -d\` |

## Regras da destilação (o que o Code deve fazer com o bruto)
1. **Corte tudo que é constante e sem valor de diagnóstico** — listas de fontes instaladas, codecs, variáveis de ambiente, drivers da Microsoft sem erro.
2. **Preserve integralmente:** número de série, revisão de BIOS/firmware, contadores SMART, tensões, temperaturas, e **toda linha de erro**.
3. **Converta série temporal em estatística** — log de HWiNFO com 40 mil linhas vira mín/média/máx/desvio por sensor, mais os momentos de pico com timestamp.
4. **Marque anomalia, não só reporte valor.** Um contador SMART de setores realocados em 0 é uma linha; em 47 é um alerta com destaque.
5. **Nunca invente correlação.** O destilado apresenta fatos e anomalias; a interpretação é da conversa.
6. **Compare com a coleta anterior** se existir, e destaque o que MUDOU. Delta vale mais que valor absoluto.
7. O destilado tem que caber confortavelmente numa leitura — se passar disso, quebre por assunto (\`DESTILADO-disco.md\`, \`DESTILADO-energia.md\`).

## Formato do destilado
\`\`\`markdown
# DESTILADO — [ID] · [AAAA-MM-DD]
## Identificação
[placa, BIOS + data da revisão, CPU, RAM instalada × slots]
## 🔴 Anomalias encontradas
[lista; vazio = escrever "nenhuma anomalia detectada nesta coleta"]
## Saúde de armazenamento
[por disco: modelo, horas ligado, ciclos, realocados, pendentes, veredito]
## Sensores
[por trilho/sensor: mín / média / máx / momento do pico]
## Erros do sistema (janela de X dias)
[agrupados por evento, com contagem — não a lista crua]
## Delta desde a coleta anterior
[o que mudou; "primeira coleta" se for o caso]
## Coletado com
[ferramentas + versões + comandos, para reprodutibilidade]
\`\`\`

## Quando a sonda NÃO serve
- Máquina que não liga → só bancada.
- Sintoma intermitente que o sistema não registra (mau contato, chiado, cheiro) → só bancada.
- Suspeita de fonte → o sensor da placa-mãe não é calibrado e não substitui o multímetro. A sonda ajuda a ver **variação**, não valor absoluto.
`},
    {name:"COMPRAS.md", cat:"ctx", role:"Pesquisa de mercado, cotações datadas, compatibilidade conferida e o histórico do que foi comprado. Cresce. Vale tanto para peça de conserto quanto para montagem nova.", short:"Cotação datada e compatibilidade conferida.", content:`# COMPRAS.md — Pesquisa, cotação e decisão de compra

> Arquivo que **cresce**. Toda cotação entra com **data e fonte** — preço sem data não conta.
> Serve para os dois casos: peça de reposição para um conserto, e projeto de montagem do zero.

---

## Fila de compra (o que falta e por quê)
| Prioridade | Item | Para qual máquina/projeto | Por que precisa | Teto de preço |
|---|---|---|---|---|

## Cotações
> Uma seção por item cotado. Refaça a pesquisa se a cotação envelheceu — hardware muda de preço rápido, e câmbio mexe em tudo que é importado.

### [Item — ex.: Fonte 500W 80+ Bronze]
- **Pesquisado em:** [data] · **Vence em:** [data + ~30 dias, quando refazer]
- **Requisito real:** [o que a máquina exige, com a conta feita — não o que o vendedor sugere]

| Opção | Especificação relevante | Preço | Loja | Prazo | Observação |
|---|---|---|---|---|---|

- **Compatibilidade conferida:** [item a item — conectores, dimensão física, padrão, tensão, firmware]
- **Descartadas e por quê:** [importante: evita reconsiderar a mesma opção ruim daqui a um mês]
- **Escolha:** [qual e por quê] → registrar como DEC-N em DECISIONS.md se foi decisão relevante

## Projeto de montagem: [nome — ex.: PC gamer 2026]
> Para builds do zero. Preencha o uso antes das peças — a peça é consequência do uso, nunca o contrário.

- **Uso real pretendido:** [jogos em qual resolução/fps? edição? IA local? servidor?]
- **Orçamento total:** [teto] · **Flexível em:** [onde dá para estourar se valer]
- **Prazo:** [quando precisa estar montado — muda a estratégia de compra]
- **Aproveitando do que já tenho:** [peças do parque que entram no build]

| Componente | Escolha atual | Preço | Alternativa mais barata | Alternativa melhor | Por que esta |
|---|---|---|---|---|---|
| CPU | | | | | |
| Placa-mãe | | | | | |
| RAM | | | | | |
| GPU | | | | | |
| Armazenamento | | | | | |
| Fonte | | | | | |
| Gabinete / cooler | | | | | |

**Checagem de compatibilidade do build (obrigatória antes de comprar):**
- [ ] Socket CPU × placa-mãe · [ ] BIOS suporta a CPU (checar se precisa update)
- [ ] Tipo/velocidade/quantidade de RAM na QVL da placa
- [ ] Potência da fonte com folga para pico da GPU · [ ] Conectores PCIe corretos
- [ ] Comprimento da GPU × gabinete · [ ] Altura do cooler × gabinete
- [ ] Formato da placa × gabinete · [ ] Baias/slots M.2 suficientes
- [ ] Gargalo entre CPU e GPU para o uso pretendido
- [ ] Rede elétrica e nobreak aguentam o consumo total

## Comprado
| Data | Item | Preço pago | Loja | Para | Deu certo? |
|---|---|---|---|---|---|

> Preencher "deu certo?" depois da instalação. É o que transforma compra em aprendizado — e evita repetir uma marca ruim.
`},
    {name:"DECISIONS.md", cat:"ctx", role:"Decisões que você não quer repensar do zero: consertar × canibalizar × descartar, escolha de peça, mudança de estratégia. Formato ADR. Cresce devagar.", short:"Consertar, canibalizar ou descartar; ADR.", content:`# DECISIONS.md — Registro de decisões

> Arquivo que **cresce devagar**. Só decisão que custa caro repensar entra aqui.
> Formato ADR: contexto, alternativas, decisão, consequência. Decisão revertida **não se apaga** — vira status "revertida" com a razão.

---

## DEC-001 — [título curto e concreto]
- **Data:** [AAAA-MM-DD]
- **Status:** aceita | aceita — emendada por DEC-X | substituída por DEC-X | resolvida | aberta
- **Máquina / escopo:** [ID ou projeto]

**Contexto**
[O que estava acontecendo, com os números que existiam na hora. Se a decisão foi tomada sem medição, diga — isso muda o quanto ela é confiável depois.]

**Alternativas consideradas**
| Opção | Custo | Prazo | Risco | Por que não |
|---|---|---|---|---|

**Decisão**
[O que foi escolhido.]

**Consequências**
- [O que isso libera, o que isso fecha, o que passa a ser dívida.]
- [Se envolveu canibalizar: quais peças saíram e para onde — refletir no PARQUE.]

**Como saber se foi errada**
[O sinal futuro que indicaria que a decisão não se sustentou. Sem isso, ninguém revisa decisão nenhuma.]
`},
    {name:"GUIA.md", cat:"opcional", role:"Modelo de **guia de procedimento** — o que se relê toda vez (usar o multímetro, aplicar pasta térmica, crimpar cabo, fazer live USB). **Sob demanda** — copie para \`guias/<tema>.md\`. Guia é permanente; sessão é descartável.", short:"Modelo de guia de procedimento; sob demanda.", content:`# GUIA — [procedimento]

> Modelo. Copie para \`guias/<tema>.md\`.
> **Guia × sessão:** o guia é reutilizável e não tem data — é o "como se faz". A sessão é uma execução específica, com resultado preenchido. Se você explicou algo pela segunda vez, vira guia.

---

## Para que serve
[O que este procedimento resolve, em uma frase.]

## Quando usar (e quando NÃO usar)
- **Use quando:** [...]
- **Não use quando:** [o caso em que este procedimento engana ou não se aplica]

## ⚠️ Segurança
[O risco real. Separe risco para a pessoa de risco para a peça — não é a mesma coisa e o medo desnecessário atrapalha.]

## Ferramentas e materiais
- [lista com especificação mínima — não "um multímetro qualquer", mas "que meça tensão contínua"]

## Passo a passo
1. [Ação — o que fazer, onde, com o quê. Escrito para quem nunca fez.]
   - **Erro comum aqui:** [...]
   - **Esperado:** [...]
2. [...]

## Como interpretar o resultado
| Resultado | Significa | O que fazer |
|---|---|---|

## O que este procedimento NÃO prova
[A seção que impede conclusão apressada. Todo teste tem um limite — nomeie o dele.]

## Registro
[O bloco pronto para copiar na ficha da máquina, com os campos a preencher.]
`},
    {name:"STATUS.md", cat:"rolante", role:"O agora: a máquina prioritária, a etapa, o que trava e o próximo passo. Rolante — item resolvido sai daqui.", short:"Prioridade, etapa, bloqueio, próximo passo.", content:`# STATUS.md — O que está em cima da bancada

> **Rolante.** Só o agora. Item resolvido sai daqui (vai para a ficha da máquina e para o log).
> O PARQUE mostra tudo o que existe; o STATUS mostra o que está sendo trabalhado.

---

## Agora
- **Máquina prioritária:** [ID] — [sintoma em uma linha]
- **Etapa:** [triagem · inspeção · fonte · bancada · RAM · armazenamento · stress · burn-in · compra · montagem]
- **Hipótese mais forte:** [H-N] — [MEDIDO / OBSERVADO / PRESUMIDO]

## Próximo passo
[Uma coisa concreta. Se é física, aponta a sessão em \`sessoes/\`.]

## ⏸️ Travado por
| Bloqueio | Efeito | Custo de resolver |
|---|---|---|

## ⚠️ Segurança pendente
- [O que não se faz até alguém resolver — ex.: «tomada do quarto com faísca: eletricista, não usar»]
`},
    {name:"GLOSSARY.md", cat:"essencial", role:"Termos técnicos e siglas, uma linha por termo — os da bancada e os desta oficina.", short:"Siglas e termos, uma linha por termo.", content:`# GLOSSARY.md — Termos

> **Uma linha por termo.** Se precisou de parágrafo, o lugar é um guia em \`guias/\`.

---

## Da bancada
- **Linha de base** — o mesmo teste rodado numa máquina sabidamente boa, para comparar.
- **Burn-in** — horas de carga contínua antes de dar a máquina como consertada.
- **PWR_OK** — o sinal da fonte que diz à placa que os trilhos estão estáveis.

## Desta oficina
- **[ID ou termo que só existe aqui]** — [o que significa nestes documentos.]
`},
    {name:"LOG-TEMPLATE.md", cat:"ref", role:"Modelo do log do dia. Referência fixa — nunca é substituído pelo log preenchido.", short:"Modelo do log do dia; nunca substituído.", content:`# LOG-TEMPLATE.md — Formato do log do dia

> **Referência fixa.** Este arquivo é o MOLDE; o log do dia é outro arquivo (\`logs/AAAA-MM-DD.md\`).
> Preenche ao bater um gatilho: medição feita, sessão executada, peça comprada, decisão tomada.

---

# Log — AAAA-MM-DD

## Máquinas tocadas hoje
- [ID] — [o que se fez]

## Medido
| Máquina | O quê | Valor | Instrumento | Etiqueta |
|---|---|---|---|---|

## Hipóteses que mudaram de estado
- [H-N: de PRESUMIDO para MEDIDO/refutada — com o número que mudou]

## Comprado / cotado
- [item, preço, loja, data — vira linha no COMPRAS.md]

## Onde parei
[Estado exato + próximo passo. Alimenta o STATUS.md.]
`},
  ],
  outputs:[
    {key:"status", name:"STATUS.md", role:"completo: máquina prioritária, etapa, bloqueio, próximo passo", active:true},
    {key:"ficha", name:"fichas/<id>.md", role:"completa, com medições e testes novos registrados", active:true},
    {key:"parque", name:"PARQUE.md", role:"completo, se alguma máquina mudou de estado ou peça mudou de lugar", active:false},
    {key:"decisoes", name:"DECISIONS.md", role:"completo, com a nova DEC-N, se houve decisão de destino ou de peça", active:false},
    {key:"compras", name:"COMPRAS.md", role:"completo, se houve cotação, compra ou pesquisa de mercado", active:false},
    {key:"bancada", name:"BANCADA.md", role:"completo, se o ferramental ou o estoque de peças mudou", active:false},
    {key:"sessao", name:"sessoes/AAMMDD-desc.md", role:"roteiro completo, quando a próxima ação é física", active:false},
    {key:"log", name:"logs/AAAA-MM-DD.md", role:"log do dia preenchido (formato em LOG-TEMPLATE.md)", active:true},
  ],
  promptsExtra:[
    { id:"G", title:"Triagem de máquina nova", when:"Chegou uma máquina (comprada, doada, recuperada) e preciso saber por onde começar.",
      fill:"context", fillLabel:"Tudo que sabe: origem, sintoma relatado, o que enxerga nas fotos, o que já testaram antes de você",
      body:(p,n)=>`Triagem de uma máquina que acabou de entrar no parque${p.machine?` (${p.machine})`:""}.\n\nO QUE SEI:\n${p.context||"[Origem, sintoma relatado literalmente, o que dá para ver, o que outra pessoa já mexeu]"}\n\nConsulte BANCADA.md (o que tenho para trabalhar) e entregue:\n1. **Separação do relato:** o que é FATO observável, o que é RELATO de terceiro, o que é PRESUNÇÃO. Relato herdado não vira diagnóstico.\n2. Especificação provável da máquina a partir do que dá para identificar — e o que preciso confirmar olhando/medindo.\n3. Lista de hipóteses ordenada por probabilidade, cada uma com **como confirmar** e **quanto custa confirmar** (dinheiro, tempo, risco).\n4. A primeira ação concreta — a mais barata que elimina mais hipóteses de uma vez.\n5. Se o próximo passo for físico, avise que vale gerar uma sessão de bancada (prompt H).\n\nEntregue a ficha da máquina completa em fichas/<id>.md e o PARQUE.md com a nova entrada.`
    },
    { id:"H", title:"Montar sessão de bancada (roteiro para eu executar)", when:"O próximo passo é físico e quero o roteiro completo, passo a passo, para executar com as mãos.",
      fill:"goal", fillLabel:"O que quero descobrir ou fazer nesta sessão + quanto tempo tenho + quais ferramentas estão à mão hoje",
      body:(p,n)=>`Monte uma **sessão de bancada** para eu executar${p.machine?` na ${p.machine}`:""}.\n\nOBJETIVO E CONDIÇÕES:\n${p.goal||"[O que quero descobrir/fazer, tempo disponível, ferramentas que tenho HOJE]"}\n\nUse o modelo SESSAO.md e consulte BANCADA.md antes — não me mande usar ferramenta que eu não tenho.\n\nExigências do roteiro:\n- Cada passo diz **onde exatamente** (referência física que eu consiga achar sozinho), **como**, **o que não fazer**, **o que esperar** e **o que cada resultado possível significa**.\n- Bifurcações explícitas: \"se X → vá para o passo N; se Y → pare e reporte\".\n- Uma variável por passo. Se dois testes se contaminam, separe.\n- Ordem do mais barato/reversível para o mais caro/irreversível.\n- Avisos de segurança **antes** do passo, específicos deste roteiro. Separe risco para mim de risco para a peça.\n- Ponto de parada: em que sinal eu paro mesmo sem terminar.\n- Campos em branco para eu preencher os resultados na hora.\n\nSe algum passo depender de procedimento que eu nunca fiz, gere junto o guia correspondente em guias/ (modelo GUIA.md) — assim não precisamos reexplicar na próxima vez.\n\nEntregue o arquivo sessoes/AAMMDD-descricao.md completo, pronto para eu abrir do lado da bancada.`
    },
    { id:"I", title:"Interpretar medições e relatórios", when:"Executei a sessão / rodei ferramentas e trouxe os números e saídas.",
      fill:"data", fillLabel:"Cole os valores medidos, a sessão preenchida, ou o destilado dos relatórios",
      body:(p,n)=>`Interprete o que eu coletei${p.machine?` na ${p.machine}`:""}.\n\nDADOS:\n${p.data||"[Cole valores medidos, sessão preenchida, destilado de sonda, saída de comando]"}\n\nAnalise:\n1. **Classifique cada dado:** dentro da faixa / fora / inconclusivo — dizendo qual é a faixa de referência e de onde ela vem.\n2. **O que estes dados NÃO resolvem.** Nomeie o que continua em aberto e por quê.\n3. Quais hipóteses da ficha mudam de status (confirmada / refutada / segue aberta). Hipótese refutada fica registrada como refutada, não some.\n4. Se algum número for suspeito por causa do **método** e não da peça (medição sem carga, sensor não calibrado, ponta com mau contato), diga antes de concluir qualquer coisa.\n5. Próximo teste, com o que ele decide e quanto custa.\n\nSe os dados apontarem para mais de uma causa possível, diga as duas e qual teste separa uma da outra — não escolha a mais provável e siga em frente.\n\nEntregue a ficha da máquina completa, com as medições registradas na tabela (valor, instrumento, data) e o veredito atualizado.`
    },
    { id:"J", title:"Escrever sonda para o modo Code", when:"A máquina liga e quero coletar/destilar relatórios automaticamente em vez de ler saída crua.",
      fill:"target", fillLabel:"Qual máquina, qual sistema, o que quero investigar e quais ferramentas já tenho instaladas",
      body:(p,n)=>`Prepare uma **sonda** para o Claude Code rodar${p.machine?` na ${p.machine}`:""}.\n\nALVO E OBJETIVO:\n${p.target||"[Máquina, sistema operacional, o que suspeito, ferramentas já instaladas]"}\n\nSiga o protocolo em SONDA.md e entregue:\n1. **Script de coleta** completo e comentado (PowerShell ou shell, conforme o sistema), salvando o bruto em relatorios/<id>/AAMMDD/bruto/. Cada comando comentado com **o que ele revela** — quero entender, não só executar.\n2. **Pré-requisitos**: o que precisa estar instalado, o que exige administrador, o que pode demorar.\n3. **Script ou instrução de destilação**: como transformar o bruto num destilado enxuto (o formato está em SONDA.md) seguindo as regras (cortar constante inútil, preservar erro e contador, série temporal vira estatística, marcar anomalia, comparar com coleta anterior).\n4. **O que a sonda não vai conseguir ver** — e que por isso vai precisar de bancada.\n\nO script não deve alterar nada no sistema: coleta é read-only. Se algum passo precisar escrever, avise explicitamente e me dê a opção sem ele.\n\nEntregue os arquivos prontos para eu colocar em sondas/, mais a linha de comando exata para rodar.`
    },
    { id:"K", title:"Decidir: consertar, canibalizar ou descartar", when:"Sei o que a máquina tem e preciso decidir o destino dela.",
      fill:"situation", fillLabel:"O que já se sabe da máquina, o que custaria consertar, e o que eu preciso hoje (peça? máquina funcionando? espaço?)",
      body:(p,n)=>`Preciso decidir o destino desta máquina${p.machine?` (${p.machine})`:""}.\n\nSITUAÇÃO:\n${p.situation||"[Diagnóstico atual, custo estimado do conserto, o que eu preciso agora]"}\n\nConsulte a ficha, PARQUE.md e BANCADA.md. Avalie os **três** destinos com números, não com impressão:\n1. **Consertar** — custo total (peça + frete + meu tempo), o que a máquina vale funcionando, quanto tempo de vida útil sobra na plataforma, risco de aparecer outro defeito depois do primeiro conserto.\n2. **Canibalizar** — quais peças aproveitáveis, para qual máquina do parque cada uma serve, o que sobra de lixo. Uma peça só vale se tem destino, não se \"pode servir um dia\".\n3. **Descartar** — quando o custo de guardar (espaço, tempo, tentação de voltar nela) supera o valor.\n\nDê o melhor argumento **contra** a sua própria recomendação. E diga qual informação faltando mudaria a resposta — se for barata de obter, talvez valha obter antes de decidir.\n\nEntregue DECISIONS.md completo com a nova DEC-N (incluindo o sinal futuro que indicaria que a decisão foi errada) e PARQUE.md atualizado.`
    },
    { id:"L", title:"Pesquisa de mercado para uma peça", when:"Preciso comprar uma peça e quero comparar opções com a compatibilidade conferida.",
      fill:"need", fillLabel:"Que peça, para qual máquina, orçamento, prazo aceitável e onde costumo comprar",
      body:(p,n)=>`Preciso comprar uma peça e quero decidir com informação, não com palpite.\n\nNECESSIDADE:\n${p.need||"[Peça, máquina de destino, orçamento, prazo, lojas que uso]"}\n\nEntregue:\n1. **O requisito real, com a conta feita** — a especificação mínima que a máquina exige (potência, conector, socket, dimensão, padrão, velocidade). Mostre o cálculo, não só o resultado, para eu conseguir refazer.\n2. **O que é requisito e o que é preferência.** Muita recomendação de fórum é preferência vendida como obrigação.\n3. Opções na faixa de orçamento, com o **trade-off honesto** de cada uma — inclusive a opção usada, se fizer sentido, com o risco dela.\n4. **Compatibilidade conferida item a item** contra a especificação real da minha máquina.\n5. **Armadilhas conhecidas** desse tipo de peça (potência mentida em fonte genérica, memória fora da QVL, dissipador que não cabe, adaptador que não entrega corrente).\n6. Se os preços que você conhece podem estar desatualizados, diga — e me dê exatamente o que pesquisar e como comparar.\n\nEntregue COMPRAS.md completo, com a cotação datada e as opções descartadas registradas com o motivo.`
    },
    { id:"M", title:"Projetar uma máquina do zero", when:"Quero montar um PC completo (gamer, workstation, servidor, homelab) e preciso do projeto inteiro.",
      fill:"brief", fillLabel:"Uso pretendido (o mais específico possível), orçamento, prazo, o que já tenho para aproveitar",
      body:(p,n)=>`Quero projetar uma máquina do zero.\n\nBRIEFING:\n${p.brief||"[Uso real e específico — quais jogos em qual resolução e fps, qual software, qual carga. Orçamento, prazo, peças que já tenho]"}\n\nComece pelo uso, não pelas peças. Entregue:\n1. **Tradução do uso em requisito técnico** — o que essa carga realmente exige de CPU, GPU, RAM, disco e rede. Onde o dinheiro faz diferença perceptível e onde não faz.\n2. **Build principal** dentro do orçamento, componente a componente, com a justificativa de cada escolha.\n3. **Duas variações:** uma mais barata (o que se perde) e uma mais cara (o que se ganha, e se vale).\n4. **Peças do meu parque que entram** no build, com o teste que precisa passar antes de eu confiar nelas.\n5. **Checagem de compatibilidade completa** — socket, BIOS/CPU, QVL de memória, potência e conectores da fonte, dimensões físicas no gabinete, refrigeração, gargalo para o uso pretendido, consumo total × rede elétrica.\n6. **Ordem de compra** — o que comprar primeiro se for parcelar no tempo, e o que esperar cair de preço.\n7. **Roteiro de montagem** em sessoes/, com a ordem correta, o que testar fora do gabinete antes de fechar, e os erros de montagem mais comuns.\n8. Seja explícito sobre o que você pode estar desatualizado (geração de peça, preço, disponibilidade) e o que eu devo verificar.\n\nEntregue COMPRAS.md completo com o projeto e a tabela de componentes.`
    },
    { id:"N", title:"Diagnóstico travado — refutar hipóteses", when:"Testei o que dava, o problema continua e não sei mais o que olhar.",
      fill:"deadend", fillLabel:"Tudo que já foi testado, com os resultados, e o que continua acontecendo",
      body:(p,n)=>`Estou travado neste diagnóstico${p.machine?` (${p.machine})`:""} e preciso que você ataque as minhas premissas, não que concorde comigo.\n\nO QUE JÁ FOI TESTADO:\n${p.deadend||"[Liste cada teste, o resultado e o que você concluiu na hora]"}\n\nFaça:\n1. **Reveja cada conclusão anterior.** Para cada uma, pergunte: o teste realmente provava isso, ou provava menos do que parecia? Aponte onde eu tratei \"passou no teste\" como \"peça boa\".\n2. **Ache a premissa não testada.** Quase sempre existe uma coisa que todo mundo assume boa e ninguém verificou — cabo, tomada, botão, contato, o próprio instrumento de medição.\n3. **Questione o instrumento e o método**, não só a máquina. Multímetro na escala errada, ponta com mau contato, medição sem carga, sensor não calibrado.\n4. **Considere causa múltipla.** Dois defeitos simultâneos mascaram um ao outro e quebram a lógica de teste isolado — isso é comum depois de surto elétrico.\n5. Proponha o teste que **mais reduz o espaço de possibilidades**, mesmo que pareça óbvio ou bobo.\n6. Diga honestamente se chegou o ponto de parar — quando continuar investigando custa mais que trocar a peça ou desistir da máquina.\n\nEntregue a ficha completa com o mapa de hipóteses atualizado (confirmadas, refutadas, ainda abertas) e o próximo passo.`
    },
  ]
};
