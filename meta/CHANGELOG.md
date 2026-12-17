# CHANGELOG — Kit de Contexto Universal

> Histórico de versões. Versão atual: **v1.172.0**.
> (v1.54–v1.66 reconstruídas a partir de `meta/DECISIONS.md`/`meta/STATUS.md` na spec0045 — i-N47.
> **Não existe v1.64.0**: houve um salto real de numeração no histórico, de v1.63.0 para v1.65.0.
> **v1.102–v1.119 reconstruídas na wo0178** (`i-N59`) a partir de `meta/DECISIONS.md` (`D-115` a `D-134`, uma decisão por versão) e das datas do `meta/STATUS.md`:
> o CHANGELOG tinha parado de ser mantido depois da v1.101.0. Cada uma ganhou só o título, a data, o harness e o elo para a decisão — o detalhe segue lá.)

## v1.174.0 — O nicho Hardware & Bancada, o 20º (wo0226, D-218)
- **O nicho novo `hardware`** («Hardware & Bancada»): diagnosticar, consertar, montar e comprar máquinas com evidência medida. Nasce do módulo de 03/09 (a WO 0065, nunca aplicada) revisto contra o campo: os 8 comportamentos (MEDIDO/OBSERVADO/PRESUMIDO; instrução física completa; o que o teste não prova; uma variável por vez **contra uma linha de base**; a bancada real; consertar × canibalizar × descartar; preço perecível; segurança antes do passo, **a tomada não se mede**); os arquivos BANCADA (a âncora), PARQUE, FICHA, SESSAO, SONDA, COMPRAS, DECISIONS, GUIA, STATUS, GLOSSARY, LOG-TEMPLATE; os prompts G a N (da triagem ao «projetar uma máquina do zero»).
- **Do campo:** a linha de base (a F-001 e a L-005 do hardware-souza), «a tomada não se mede» (a L-009: um curto em 10/09), a coleta também com a máquina boa (a L-004), o log de sensor em CSV (coluna pelo nome, BOM e cp1252, o evento com dois sinais — o diagnóstico do Notebook). Dez das treze convenções ficam só no CEREBRO, para caber no teto das Instruções.
- **A casa:** 20 nichos na prosa viva (o CEREBRO, o `CLAUDE.md`, as Instruções, o README, o CONTEXT, o MAPA, o BUILD). **As Instruções da casa mudaram: recolar no painel.**
- **Para projetos instalados, nada muda.** **`C149` novo** (150 → 151); o `G1` e o check do shim contam 20. Harness **20/20 · 151/151**.

## v1.173.1 — A ponte ora grava, ora recusa `.claude/`: a correção da v1.173.0; a ponte que recusa sobrescrever o não lido e a ordem dos `##` no `_DELTA.md` (wo0225, D-217)
- **A correção (`i-N125`):** a v1.173.0 dizia que a ponte do chat recusa gravar em `.claude/` de propósito. Os avisos de lido de treze projetos de pixel (01 a 12/12) mediram o contrário em oito deles: a ponte gravou; recusou no pixel-interface, no Mapoteca e no GameDataHub. A linha do CEREBRO volta a «tente gravar no lugar e releia; recusou, pasta-pai + a cópia do dono», com os dados; fica da v1.173.0 que o executor (o Claude Code) nunca grava em `.claude/` e que a WO do merge não instala as skills. O prompt do update diz o mesmo.
- **O GUIA, «Método C — como gravar»:** a ponte pode recusar sobrescrever um arquivo que a conversa não leu por ela — traga-o antes (`device_stage_files`) e grave com o `expectedMtimeMs` (pixel-arquiteto, pixel-duble, Mapoteca).
- **O `_DELTA.md`:** compare também a ordem das seções `##`, que o delta não mostra (pixel-engenheiro, pixel-mestre).
- **Para projetos instalados:** a linha do `.claude/` no CEREBRO, o GUIA (troca inteiro) e o prompt do update. **`C148` novo** (148 → 149); o `C146`, o `C147` e o `C140` com a frase corrigida. Harness **19/19 · 149/149**.

## v1.173.0 — A recusa em `.claude/` como o padrão, o painel pela ferramenta do Projeto e a âncora da inserção pura no `_DELTA.md` (wo0224, D-216)
- **`.claude/` (`i-N124`):** a ponte do chat («Writing to .claude is not permitted via remote tools», medido desde 20/11) e o Claude Code (diretório protegido desde a v2.1.77/78, que regra de permissão nenhuma libera) recusam gravar ali, de propósito. A linha do CEREBRO passa a mandar as skills e o `settings.json` INTEIROS para a pasta-pai, com a cópia do dono no fecho; a WO só confere o `sha1`; gravar no lugar vira exceção (uma tentativa por conversa, sem contornar). Sai «três projetos mediram que grava»: as gravações eram todas anteriores às recusas. O prompt do update deixa de mandar a WO do merge instalar as skills, porque o Code também é barrado: o chat as prepara na pasta-pai e dá um `copy /Y` por arquivo.
- **O painel (`i-N123` item 4):** o prompt do update e o GUIA mandam ler o painel pela ferramenta do Projeto (`project_info`) quando a conversa a tiver — a mensagem seguinte já chegou com o texto velho depois de o dono dizer que colou (pixel-character, carta 05).
- **O `_DELTA.md` (`i-N123` itens 1 e 2):** o trecho só de inserção traz no cabeçalho `@@` a linha depois da qual ele entra (o SNeL e o CDC perderam a âncora do trecho do `/wrap`); nas seções que o perfil liga, compara-se a seção inteira do pacote com a do vivo, não só o título (a nota do sistema operacional que o pixel-character nunca teve).
- **O item 3 da `i-N123`** (técnicas que se contradizem no formulário) já estava resolvido desde a v1.171.0 (`D-213`): «Sem outline» saiu das técnicas e o contorno virou escolha única.
- **Para projetos instalados:** a linha do `.claude/` no CEREBRO, o GUIA (troca inteiro) e o prompt do update chegam pelo update. A base do CEREBRO 71.262 → 71.142 bytes; as Instruções não mudam. **`C147` novo** (147 → 148); o `C140` e o `C146` acompanham a frase nova. Harness **19/19 · 148/148**.

## v1.172.0 — Os perfis versionados e a leva, a 1ª leva da E3, e os pedidos dos avisos de lido (wo0223, D-215)
- **Os perfis dos vizinhos no repositório:** `tools/perfis/<projeto>.json` (30) com a pasta-pai, o nicho, o Code, a versão fundida e a enviada, e o perfil com que o pacote se gera; **`tools/leva.js`** gera a leva inteira (pacote + `_DELTA.md` por vizinho atrasado), pula quem tem a versão fundida a confirmar e, sem `--saida`, só lista. O `pacote-delta.js` exporta o `gerar()`, reaproveita o `index.html` já carregado e usa o fuso de Brasília por padrão.
- **A E3 do enxugamento, 1ª leva:** o detalhe de duas regras longas de higiene (a anatomia do bloco gerado; a contrapartida e a falsa confirmação de «a sua cópia não é a fonte da verdade») vai para uma seção nova do GUIA, «Higiene — o detalhe das regras longas»; no CEREBRO ficam a regra e o ponteiro. A base do CEREBRO: 72.438 → 71.262 bytes (teto 72.500).
- **O update:** o painel que já chega no contexto não se pede ao dono (o CDC, o SNeL, o PixelStudio e três dos de pixel); a mensagem que traz o pacote e outro pedido faz o merge antes; o grep do carimbo deixa as WOs de fora; o `_DELTA.md` avisa do trecho que já existe com outras palavras e da linha de contexto vazia sem o espaço; o GUIA pede a conferência independente do transplante.
- **O método C:** o `/wrap` não escreve doc; a linha do `.claude/` sem o «muda por WO»; o molde de WO com o «estado de partida»; o `numstat` da VM com `core.autocrlf=true`; o teste de gravação da ponte (criar e apagar no mesmo lugar); o `CLAUDE.md` com «gera o build (se houver)».
- **O bloco de terminal que não é de git** abre com `pushd "<pasta>"` no Windows (roda igual no CMD e no PowerShell e troca de drive). **O custom composto** acha o `CONTEXT.md` como âncora, e o compositor avisa do peso com três nichos ou mais.
- **Para projetos instalados:** as linhas do CEREBRO (a higiene, o `.claude/`, o bloco de terminal), o GUIA (troca inteiro), as skills `wrap`, o molde e o `CLAUDE.md` chegam pelo update; o merge **não** transplanta de volta o detalhe que foi para o GUIA. **`C146` novo** (146 → 147); o `C33` e o check da anatomia acompanham. Harness **19/19 · 147/147**.

## v1.171.1 — A cópia dos prompts A, B e F sem o «---» solto (wo0222, D-214)
- **O defeito da v1.171.0:** com o campo vazio, a regex nova do marcador do meio rodava antes da do fim, levava só o «[SUA SOLICITAÇÃO]» e deixava o «---» no fim da cópia — 57 de 203 cópias (os prompts A, B e F nos 19 nichos), medido pelo Code na conferência da wo0221. Agora o marcador do fim sai primeiro, com o «---», e o do meio depois.
- **O `C145` passa a conferir a cópia de todo prompt com campo, nos 19 nichos** (nenhuma termina em «---» nem no marcador), e o «Os dois» do «Quem desenha».
- **Para projetos instalados, nada muda** (só a tela do KCM; `D-199`). Harness **19/19 · 146/146**.

## v1.171.0 — O nicho Pixel Art pela família: a fase de arranque, quem desenha, o contorno único, o cenário opcional, o marcador fora da cópia (wo0221, D-213)
- **O formulário separa o campo do projeto do campo do dono:** o nome novo repõe a fase no começo (a fase do Pixel Art ganha «Arranque / pesquisa» como primeira opção); o sistema operacional escolhido vale para todo nicho, não só para o que estava aberto.
- **Pixel Art:** «Cenário/livre» vira «Variável (por família/porte)»; o contorno sai dos chips e vira escolha única (seletivo, preto, colorido, sem); **«Quem desenha»** (o assistente, o artista, os dois) escolhe o princípio 20 e a convenção; **«Faz cenário?»** com «não» tira o `TILESET.md`; o `TECNICAS.md` entra como opcional do nicho; o CEREBRO ensina as pastas que nascem no primeiro uso (`meta/specs`, o `TECNICAS.md`); o SPRITES cataloga asset, peça ou família. Sem escolha, o nicho fica como o molde.
- **Todo nicho:** o `CLAUDE.md` lê o arquivo-âncora do nicho (não mais «ex.: `meta/CONTEXT.md`»); o README do projeto novo sem a data e sem «zip»; o ritual das Instruções manda pedir a pasta-pai quando ela não está concedida; no canal pasta com o Code, o prompt de fecho e a nota do CEREBRO seguem o método do CEREBRO (no método C, o chat escreve por troca exata).
- **A cópia do prompt:** com o campo vazio, o marcador do meio do corpo («SOBRE O PROJETO:» + «[Escreva tudo…]») sai junto com o rótulo, como o do fim já saía.
- **Para projetos instalados:** no Pixel Art, as linhas novas do construtor e o `TECNICAS.md` chegam pelo update; o princípio 20 só muda para quem escolher «quem desenha»; em todo nicho com o Code, a linha do `CLAUDE.md`, a do ritual e as do fecho.
- **`C145` novo** (145 → 146). **Origem:** a análise `261130-ANALISE-o-nicho-pixel-pela-familia.md` (`i-N121`), aprovada pelo dono, e a nota `261129-1431`. Harness **19/19 · 146/146**.

## v1.170.0 — O bloco que se cola sem olhar: o `git -C` em cada linha, só o que roda, sem o shell na 1ª linha; a data local (wo0220, D-212)
- **O bloco de git:** cada linha com `git -C "<caminho completo do repositório>"` — `add`, `commit`, `push` —, no lugar do `cd` que abria o bloco. O `cd` que falha não para o bloco, e o resto commitava onde o terminal estava (em 27/11, um bloco da Camada Zero commitou no repositório do CDC, `i-N116`); com o `-C`, a pasta errada é erro em cada linha. Pasta sem `.git`: o primeiro bloco é o do `git init`. O bloco que não é de git segue abrindo com o `cd` (`D-208`).
- **No bloco, só o que roda:** sem comentário (`REM`, `#`, o nome do shell), sem comando que o usuário não pediu, sem nada para ele editar; a explicação vai fora do bloco. **Revoga** o «todo bloco diz na 1ª linha para qual shell foi escrito» (`D-206`): o `REM` quebra no PowerShell e o `#` no CMD. Com CMD e PowerShell: só comandos que rodam iguais nos dois, um por linha, sem encadeamento, e o `npm.cmd` no lugar do `npm` — também com o PowerShell só.
- **A data local:** o carimbo dos pacotes, do manifesto e dos templates sai da data local, não da UTC (`i-N115`).
- **A conferência de volta olha o `push`** (`git status -sb` sem «ahead», no GUIA): a última linha é a que fica parada sem o Enter final. **O `timeout` 124** no canal pasta. **O `_DELTA.md`** manda comparar os títulos `##` do pacote novo com os do vivo e lista as seções novas (`i-N117` item 1; o ponto cego do perfil, `i-N118`). **O `CLAUDE.md` do kit** restringe à WO de edições o Code que escreve STATUS e DECISIONS (`i-N118`).
- **Para projetos instalados:** as linhas do commit no CEREBRO e nas Instruções, a do terminal (CMD e PowerShell, ou PowerShell), a do canal pasta, a do `CLAUDE.md` e as do GUIA chegam pelo update; o projeto que já tirou o `REM` por decisão própria (o CDC, a Camada Zero, o pixel-desenhista) é reconhecido, não reaplicado.
- **A casa:** o CEREBRO e as Instruções com o `git -C`. **O dono recola as Instruções no painel.**
- **`C144` novo** (144 → 145); o `C140` e o `C141` acompanham. Harness **19/19 · 145/145**.

## v1.169.0 — O update focado: o `_DELTA.md` diz só o que mudou desde a versão do projeto (wo0219, D-211)
- **O `tools/pacote-delta.js`** (ferramenta de dev, fora do produto): gera o pacote de update da versão atual e, junto, o `_DELTA.md` — o diff, arquivo por arquivo, entre o pacote da versão do projeto (o `index.html` tirado do git) e o de agora, com o mesmo nicho, os mesmos modos e o mesmo perfil; o carimbo de versão não conta. Acima de 400 linhas a fundir, o `_DELTA.md` manda o merge completo.
- **O prompt do update e o GUIA** mandam começar pelo `_DELTA.md` quando ele vier: fundir só os trechos dele, sem comparar os arquivos iguais.
- **Medido:** v1.162.0 → v1.168.0 no `narrative` com o Code: 8 de 29 arquivos, 113 linhas; v1.130.0 → v1.168.0 no `dev`: 15 de 23, 422 linhas (acima do teto: merge completo).
- **Para projetos instalados:** o próximo pacote que o chat do KCM gerar pode vir com o `_DELTA.md`; a linha nova do prompt e do GUIA chega pelo update.
- **`C143` novo** (143 → 144). **Origem:** a análise `261126-ANALISE-o-update-focado.md` (`i-N114`). Harness **19/19 · 144/144**.

## v1.168.0 — O método C no kit: no canal pasta com o Code, o chat grava tudo e a WO só vem quando se paga (wo0218, D-210)
- **O teste de quando a WO se paga** (`D-209`), no CEREBRO gerado, na seção «Desenvolvimento no Claude Code» reescrita para o canal pasta com o Code: só com pelo menos um de quatro motivos, escrito na primeira linha da WO — um passo que o chat não roda e que não é um comando curto para o usuário colar; uma operação de git arriscada; um lote grande; um caminho onde a ponte do chat não grava (`.claude/`). Fora disso, o bloco de git do chat e a conferência de volta no turno seguinte. Ligar o Code não é motivo.
- **Um escritor por documento, o chat:** STATUS e DECISIONS inclusive; o Code gera o build, confere, publica e relata. **O alarme permanente:** um erro no commit, ou duas WOs seguidas paradas por conteúdo, suspende o método. Adotar ou voltar atrás é decisão escrita.
- **A troca exata no canal pasta, com e sem o Code:** o que já existe muda por script, ocorrência única, sobre o arquivo lido no turno, no fim de linha dele — nunca regerado inteiro.
- **O «como» no GUIA,** seção nova «Método C — a WO de conferência e o bloco»; **a forma «conferencia» no molde de WO e na `apply-wo`,** com as lições do My Little Lady (`i-N111`): o `git diff --cached --stat` contra o inventário antes do commit (a caixa do caminho no Windows), o «sim» do dono num arquivo, a troca de seção entre âncoras, o fim de linha por `git ls-files --eol`, nada de checkout. O `settings.json` libera o `git pull`.
- **As Instruções com o Code** trocam «doc grande por WO» pela regra nova (o orçamento do modo, `C28`, foi de 544 para 538/550).
- **O mount fica na forma «edições»** (reserva).
- **Para projetos instalados:** o update **propõe** a troca de método — só funde com o sim do dono, registrado em DECISIONS; quem já adotou por decisão própria (a Carreira, o GameDataHub) é reconhecido, não reaplicado. Sem o Code, muda só a frase da troca exata no «Canal do chat».
- **`C142` novo** (142 → 143). **Origem:** a análise `261126-ANALISE-quando-a-wo-se-paga.md` e o pixel-artista (13 commits pelo bloco; com o Code ligado, 5 WOs de edições seguidas). Harness **19/19 · 143/143**.

## v1.167.0 — O `cd` da pasta abre o bloco de comandos, e o comando do «Próximo» vai num bloco só dele (wo0215, D-208)
- **O `cd` no bloco:** o bloco de commit que o CEREBRO e as Instruções mandam entregar abre com `cd "<caminho completo do repositório>"`, entre aspas; depois `git add`, `git commit` e `git push`, um por linha. O usuário cola o bloco de qualquer pasta, no CMD ou no PowerShell, e ele roda certo. O CEREBRO estende a regra a todo bloco de terminal que o usuário roda (instalar, rodar script, build).
- **O fecho:** a linha «Ação» do esqueleto do «Próximo» diz que o comando para colar vai num bloco de código só dele, logo abaixo.
- **As Instruções com o Modo Code** encurtam a linha do commit para caber no orçamento do modo (`C28`: +544/550).
- **A casa:** as Instruções e o CEREBRO da casa ganham o mesmo `cd`. **O dono recola as Instruções no painel.**
- **Para projetos instalados:** o próximo update troca a frase do commit no CEREBRO, a linha do commit nas Instruções e a linha «Ação» do esqueleto.
- **`C141` novo** (141 → 142). **Origem:** o pixel-projetista (o `cd` no bloco, commit `97f645a` dele) e as notas do dono `261126-1047` e `261126-1626` (`i-N113`); o fecho da wo0213 (`i-N112`). Harness **19/19 · 142/142**.

## v1.166.0 — As sobras do update, numa versão só: o painel no STATUS, as citações conferidas, o terminal duplo, a ponte sem `.claude/`, o projeto novo avisado e o GUIA no painel de saída (wo0213, D-206)
- **O painel no STATUS:** o prompt do update e o GUIA mandam a pendência «colar as Instruções no painel» para o STATUS do projeto até o dono confirmar, não só para o log (o I will die a perdeu ao reescrever o STATUS).
- **As citações conferidas:** antes de fechar o merge, toda seção que as skills e o CEREBRO citam pelo nome precisa existir no `meta/`; a que falta nasce pela WO do merge, ou a citação sai (o I will die tinha skills apontando para duas seções de CONTINUIDADE que nunca nasceram).
- **O terminal duplo:** o campo de sistema operacional ganha «Windows — CMD e PowerShell». Com ela, as Instruções e o CEREBRO mandam todo bloco de terminal dizer na primeira linha para qual dos dois foi escrito.
- **A ponte que não grava em `.claude/`:** com o Code, o prompt do update dá a saída medida no My Little Lady — preparar as skills do pacote na pasta-pai e a primeira edição da WO do merge instalá-las.
- **O projeto novo avisado:** o README do zip de projeto novo abre dizendo que pasta com `meta/` usa o pacote de atualização (↻); o botão ↓ diz «projeto NOVO»; o GUIA diz que zip sem `_UPDATE-MANIFEST.md` não é update (o Coral Island recebeu o projeto completo no lugar do pacote).
- **O GUIA no painel de saída:** uma terceira aba mostra, copia e baixa o `GUIA-DO-KIT.md`, ao lado das Instruções e do CEREBRO.
- **O CEREBRO base não muda** (71.610 bytes no `custom` padrão; pior 92.864). **Para projetos instalados:** o próximo update troca o GUIA inteiro; quem usa os dois terminais escolhe a opção nova ao gerar o pacote.
- **`C140` novo** (140 → 141). **Origem:** `i-N109` itens 1 e 2, `i-N108` item 2, `i-N110` itens 1 e 6, `i-N99` item 2; a lista do dono `261125-1857`. Harness **19/19 · 141/141**.

## v1.165.0 — O bloco de git para o usuário: um bloco só, um comando por linha (wo0211, D-205)
- **O commit que o usuário roda:** o CEREBRO («Commit pronto ao final») e as Instruções mandam entregar `git add`, `git commit` e `git push` **num bloco de código só, um comando por linha**: o usuário copia uma vez e cola. Antes, o CEREBRO mandava três linhas «para colar uma a uma», e o assistente as entregava em três blocos.
- **Para projetos instalados:** o próximo update troca a frase no CEREBRO e a linha do commit nas Instruções.
- **`C139` novo** (139 → 140). **Origem:** a nota do dono `261125-1734`. Harness **19/19 · 140/140**.

## v1.164.0 — O CEREBRO mais leve: o «como» da Análise e do Refino vai para o GUIA, e a base ganha teto (wo0210, D-204)
- **A Análise antes do compromisso:** no CEREBRO ficam a regra, os dois testes que dizem se é análise mesmo, onde ela mora, o funil e o gatilho do formato; o «como» — o que vai dentro, medir antes de propor, o risco que se confere por comando, o desfecho no DECISIONS, abandonar no meio, a convenção de outro nome e o modelo — vai para a seção «Análise antes do compromisso — como escrever» do `GUIA-DO-KIT.md`, e o CEREBRO a aponta.
- **O Refino das Instruções:** no CEREBRO ficam o dever (com o gatilho), os dois tetos e o registro; o «como» — o que merece texto integral, o feedback ao kit, o que migra para os meta/, cortar, especializar, não confundir encurtar com esquecer, não inchar, o gatilho de princípio, a sincronia, uma regra por linha — vai para «Refino das Instruções — como refinar», no GUIA.
- **Nada se apaga:** o texto muda de lugar, não de forma. O manifesto e o prompt do update dizem que esse «como» não volta ao CEREBRO pelo transplante.
- **O CEREBRO encolhe** cerca de 5,3 KB em todos os nichos: o `custom` padrão de 76.737 para 71.402 bytes; o maior (`narrative`, mount com o Code) de 97.991 para 92.656.
- **O teto da base:** um check novo trava o CEREBRO do `custom` padrão em 72.500 bytes e a pior configuração em 94.000. Subir o teto passa a ser decisão escrita.
- **Para projetos instalados:** o próximo update troca o GUIA inteiro e encurta duas seções do CEREBRO; o merge não transplanta o «como» de volta.
- **`C138` novo** (138 → 139); dez checks mudam de fonte para o GUIA. **Origem:** a análise `261118-ANALISE-o-enxugamento-do-cerebro.md` (a WO B), destravada pelos três merges conferidos (`i-N99`). Harness **19/19 · 139/139**.

## v1.163.0 — O update enxuto: menos varredura, sem parada por campo vazio (wo0209, D-203)
- **As linhas revogadas filtram pela versão:** o manifesto e o prompt do update mandam varrer só as linhas que o kit apagou depois da versão do seu projeto (o carimbo «Gerado pelo Kit»). A mais nova da tabela é a v1.106.0: projeto nessa versão ou depois pula a seção inteira. No caso que motivou a mudança, era um turno inteiro para zero correções.
- **O perfil não para o merge por campo vazio:** campo vazio no formulário (`(vazio)`, `(nao escolhido)`, `(nao informado)`) vale o do projeto, por transplante, sem pergunta. Só campo preenchido e diferente vira pergunta, e no inventário da fusão, nunca antes de comparar. Regerar o pacote passa a ser uma das respostas, não a regra (revê a `D-200`).
- **A tela avisa o vazio antes de baixar:** o diálogo «Atualizar projeto existente» lista os campos vazios do formulário, para você preencher ali se quiser.
- **O kit sem três contradições que os merges achavam:** as skills `apply-wo` e `wrap` não mandam mais com «sessão»; a `wrap` e o `CLAUDE.md` tratam o STATUS como rolante, não como append; o `CLAUDE.md` fecha o caso vermelho pelo `AskUserQuestion`, como as skills.
- **Para projetos instalados:** o pacote de update fica mais curto de aplicar; as skills do Code e o `CLAUDE.md` mudam três frases cada.
- **`C137` novo; `C134` revisto** (137 → 138). **Origem:** a nota do dono `261125-1321` e a análise `261125-ANALISE-o-update-que-cansa.md` (opção B). Harness **19/19 · 138/138**.

## v1.162.1 — Os blocos das Convenções e do nicho voltam a recolher (wo0207, D-202)
- **As Convenções do nicho:** ao trocar de nicho, o bloco era pintado depois de o recolher ser ligado, e ficava preso, fechado e sem responder ao clique (no primeiro nicho, nem entrava no recolher). Agora ele religa o recolher depois de se pintar.
- **O bloco do nicho («A obra», «Stack»…):** clicar num rádio ou chip reescrevia o bloco e levava junto o clique do título e a contagem. Agora ele religa o recolher a cada clique, e o clique mora no grupo, que não é reescrito.
- **Para projetos instalados, nada muda:** o gerado é idêntico (Instruções, CEREBRO e pacote de update dos 19 nichos, com e sem o Modo Code, conferidos um a um).
- **`C136` novo** (136 → 137). **Origem:** a nota do dono `261123-0948` («o colapsar do bloco Convenções do nicho não está funcionando»). Harness **19/19 · 137/137**.

## v1.162.0 — O rádio que você não tocou nasce sem marca, e o perfil do pacote diz «(nao escolhido)» (wo0204, D-201)
- **O rádio sem escolha:** o bloco do nicho marcava a primeira opção de cada rádio, mas esse valor nunca entrou nas Instruções nem no CEREBRO (as Instruções só levam o que você marcou; o CEREBRO não lê o bloco). Quem o levava adiante era a tabela do perfil do pacote (v1.161.0), que o carimbava como escolhido. Agora o rádio nasce sem marca, e o perfil diz «(nao escolhido)», com uma linha dizendo que o campo não entrou nas Instruções e que o valor do projeto continua valendo. Vale para os 25 rádios de 13 nichos.
- **O nome no upload com subpasta:** quando o pacote tem arquivo em subpasta (o `companion`: `mecanicas/`, `rotas/`), o manifesto avisa que quem descompacta à mão ou grava por script cria a pasta antes.
- **Para projetos instalados:** as Instruções e o CEREBRO gerados não mudam; muda o manifesto do pacote de update. Um pacote gerado sem marcar um rádio dizia a primeira opção no perfil: regere-o para ver o que estava marcado.
- **`C135` novo** (135 → 136). **Origem:** os seis pacotes gerados pelo chat em 21/11 (`i-N107`). Harness **19/19 · 136/136**.

## v1.161.0 — O update olha o painel e o perfil do pacote, e o kit do Code indica o /doctor prompt-audit (wo0202, D-200)
- **O painel também é superfície:** o prompt do update pede, antes de comparar, o texto das Instruções que está no painel do Projeto (que é o que o assistente lê em toda mensagem) e varre as linhas revogadas nele também; o merge só fecha quando o dono recolar as Instruções fundidas e confirmar. O GUIA-DO-KIT diz o mesmo. Na Carreira, as Instruções fundidas em 07/11 nunca chegaram ao painel, que seguiu na v1.73.
- **O perfil com que o pacote foi gerado:** o manifesto ganha uma tabela com os campos que o dono preencheu (a barra de cima e o modal, o bloco do nicho, o sistema operacional). Campo diferente do projeto é pergunta ao dono antes de fundir; o remédio é regerar o pacote. Na Carreira, o pacote saiu com «Híbrido», sem fronteira e sem sistema operacional.
- **O `/doctor prompt-audit` no `CLAUDE.md` do kit do Code:** depois de fundir um pacote ou trocar de modelo, ele audita o `CLAUDE.md`, as regras e as skills e propõe as edições sem aplicar (Claude Code 2.1.283 ou mais novo); não lê o CEREBRO nem o GUIA.
- **`C134` novo** (134 → 135). **Origem:** o feedback da Carreira de 20/11 (`i-N106`) e as capturas do dono de 18/11 (`i-N100`). Harness **19/19 · 135/135**.

## v1.160.1 — As Instruções sem a margem a mais em cima, e cada aba lembra a própria rolagem (wo0198, D-198, D-199)
- **A margenzinha das Instruções:** em cima do construtor havia 58 px (38 da vista e 20 do construtor), e o preview foi feito para caber na tela a 14 px da barra; a página rolava 44 px à toa. Em tela larga, o topo da vista das Instruções fica em 14 px, e a página cabe inteira na tela até você abrir os blocos.
- **A rolagem por aba:** cada aba volta onde estava quando você retorna a ela; trocar de nicho volta todas ao topo; recarregar a página também (fica só na memória da página).
- **Primeiro patch pela regra nova (`D-199`):** a mudança é só de tela. **Para projetos instalados, nada muda:** o que o kit gera é o da v1.160.0, só com o carimbo novo.
- **`C133` novo** (133 → 134); o `C131` cobra também o topo. **Origem:** a nota do dono `261120-1617` e as duas capturas de 16h17. Harness **19/19 · 134/134**.

## v1.160.0 — Os zips dizem o nicho, a linha revogada se caça pelo comportamento, o PROTOTIPOS só para quem ainda escolhe, e o índice dos prompts legível (wo0197, D-197)
- **Os nomes dos zips:** sem o nome do projeto, o zip do projeto sai `projeto-<nicho>-v<versão>.zip` (antes, `projeto.zip` em todo nicho); com o nome, fica o nome. A pasta do pacote de update ganha o nicho, `AAMMDD-kcm-update-<nicho>-vX.Y.Z`, e não leva o nome do projeto.
- **A linha revogada caçada pelo comportamento:** a seção do manifesto abre mandando caçar o comportamento, com o caso real do Hey Mother; as colunas viram «Como o kit dizia (ponto de partida)» e «Por que saiu (o comportamento a caçar)»; a receita do `grep` diz que ele é o piso da varredura. O prompt do update e o GUIA-DO-KIT dizem o mesmo (o GUIA ainda mandava procurar cada texto listado).
- **O `PROTOTIPOS.md`** chega ao manifesto com a condição: só se o jogo ainda não foi escolhido; escolhido, a tabela mora no `PRODUCAO.md`. Um campo novo por arquivo de nicho (`respostaUpdate`) carrega a resposta própria.
- **O índice dos Prompts** passa de 230 para 280 px, com o nome maior (13,5 px), mais grosso e mais claro; a letra de cada prompt vai num selo de 14 px, em negrito e contornado, que se acende ao passar o mouse.
- **`C132` novo** (132 → 133); o `C111` espera o nicho no nome da pasta. **Origem:** o aviso de lido do Hey Mother, as notas do dono `261120-0910` e `261120-1425` e o pedido dele no chat (a letra do prompt). Harness **19/19 · 133/133**.

## v1.159.0 — O preview das Instruções não sobe mais para baixo da barra no fim da rolagem (wo0195, D-196)
- **O defeito da v1.158.0:** no fim da rolagem, a barra de cima ainda cobria o topo do preview (as abas e o copiar). Um elemento sticky não sai da caixa que o contém; a vista tinha 90 px de respiro abaixo do construtor, e no fim da página a caixa acabava antes da tela e empurrava o preview 76 px para cima.
- **O conserto:** em tela larga, o respiro abaixo do construtor das Instruções fica em 14 px, a mesma folga do sticky. O preview para sempre abaixo da barra.
- **`C131` ampliado** (cobra o respiro ≤ 14 px). **Origem:** o roteiro do dono da wo0194 (3/4) e duas capturas. Harness **19/19 · 132/132**.

## v1.158.0 — Nas Instruções, o título vai para a coluna dos blocos e o preview sobe, inteiro na tela (wo0194, D-195)
- **O título e o texto de abertura das Instruções** ocupam a coluna dos blocos, não a largura toda; o preview à direita começa na altura do título.
- **O preview acompanha a rolagem e cabe inteiro na tela:** a altura vem da tela menos a barra de cima (a mesma `--topo` do índice dos Prompts). Na v1.157.0 a barra cobria o topo do preview — as abas e o copiar.
- **O «abrir tudo»** vem logo depois do título. Abaixo de 700 px, tudo empilha e o preview rola por dentro até 70% da tela.
- **`C131` novo** (131 → 132). **Origem:** o pedido do dono de 20/11 e as capturas dele. Harness **19/19 · 132/132**.

## v1.157.0 — O prompt abre por baixo também, o «ver o prompt» se afasta do copiar, e o índice para abaixo da barra (wo0193, D-194)
- **O recolhido mostra o começo do corpo**, apagando para baixo, e o clique ali abre o prompt. Embaixo de cada card, uma faixa «ver o prompt inteiro» / «recolher o prompt»; recolher por ela devolve o topo do card à tela. O título também abre e recolhe.
- **O «ver o prompt» vai para junto do título**, à esquerda, e o copiar fica sozinho à direita.
- **O índice lateral e a rolagem do índice param abaixo da barra de cima** (a variável `--topo`, medida da barra). Na v1.156.0 a barra cortava o índice.
- **O «abrir tudo» das Instruções** guarda a chave de cada bloco no próprio bloco (o achado do relatório da wo0192, para blocos sem `id`).
- **`C130` ampliado** (sem check novo). **Origem:** o pedido do dono de 20/11 e as quatro capturas dele. Harness **19/19 · 131/131**.

## v1.156.0 — A interface, segunda parte: os prompts e os blocos das Instruções recolhem, e o índice lateral leva e copia (wo0192, D-193)
- **Os prompts vêm recolhidos.** À vista ficam a letra, o título, a linha «quando usar», o copiar e o campo da solicitação; o corpo abre no «ver o prompt». O campo começa com uma linha e cresce com o texto até 5 linhas; depois rola por dentro.
- **O índice lateral** da aba de Prompts lista a letra e o título de cada prompt; o clique leva até ele e já o copia, com o aviso «copiado». Em tela estreita, o índice vai para baixo.
- **Os blocos das Instruções** (Comportamento, o específico do nicho, Convenções, Saídas obrigatórias, Regras adicionais) vêm recolhidos, com a contagem no cabeçalho («18 de 20 marcados», «vazio») e um botão para abrir ou fechar todos.
- **`C130` novo** (130 → 131), rodando no DOM do jsdom.
- **Origem:** a nota do dono de 19/11 (`i-N102` itens 4, 6 e 7) e a análise `261119` da interface. Harness **19/19 · 131/131**.

## v1.155.0 — Os nichos salvos como o dono pediu: um card por nicho salvo ao lado do Custom, e o seletor de volta na barra do Custom (wo0191, D-192)
- **Na escolha de nicho, cada nicho salvo ganha o seu card** na seção «Personalizado», ao lado do Custom, separado pelo tracejado e pelo selo «salvo»; o clique ativa o nicho e fecha a tela. Sai o seletor que a v1.154.0 tinha posto abaixo do card do Custom.
- **O seletor «Nichos salvos» volta à barra de cima — só no Custom**, vazio ou com um nicho salvo ativo; os nichos prontos seguem sem ele.
- **`C129` corrigido** (130/130): a v1.154.0 tinha lido o pedido ao contrário, e o check cobrava a leitura errada.
- **Origem:** as duas capturas do dono de 19/11, 22h13 e 22h14 (`i-N102` item 2). Harness **19/19 · 130/130**.

## v1.154.0 — A interface, primeira parte: a rolagem que não vaza, a cópia sem o marcador vazio, o Engine na barra do jogo e os nichos salvos no card do Custom (wo0190, D-191)
- **A rolagem.** O modal de configuração contém a própria rolagem (`overscroll-behavior: contain` no modal e no fundo dele, a orientação do Chrome): a página de trás para de rolar. A tela de escolha de nicho trava a página enquanto está aberta — sumiu a segunda barra.
- **A cópia do prompt** deixa de levar o marcador do fim (`---` e `[SUA SOLICITAÇÃO]`, `[O QUE QUER FAZER HOJE]`) quando o campo está vazio; a tela continua mostrando onde se escreve. São 57 prompts.
- **O «Engine» do Game Design** sai do modal para a barra de cima, ao lado do nome do jogo — é ele que liga o Godot no que o kit gera.
- **«Nichos salvos»** sai da barra de cima de todo nicho e vira um seletor abaixo do card do Custom, na escolha de nicho; o formulário do Custom continua com o seu.
- **`C129` novo** (129 → 130); o `G17` passa a exigir o Engine fora do modal (a Fase segue nele).
- **Origem:** a nota do dono de 19/11 e quatro capturas de tela (`i-N102`), a análise `261119` da interface. A WO B (o que recolhe nos Prompts e nas Instruções, o índice lateral) vem depois. Harness **19/19 · 130/130**.

## v1.153.0 — A engine no nicho de jogo: o Godot no .gitignore, a checagem sem janela no CLAUDE.md e o teste de fumaça do chat (wo0188, D-190)
- **Com o «Engine» em Godot** (no `game`, e no `custom` que o carregue), o kit passa a usar o campo que o nicho tinha e nenhum texto lia:
  - o **`.gitignore`** ganha `.godot/` e `/android/`, o que o próprio Godot ignora no projeto novo;
  - o **`CLAUDE.md`** troca o build de exemplo pela seção do Godot: o executável de console desta máquina (a preencher na primeira conversa, sem adivinhar depois), a checagem sem janela (`--headless --path <projeto> --quit-after 2`) e como tirar do índice o cache já versionado — a forma que o Hey Mother tinha escrito à mão em julho;
  - no canal pasta, o **`GUIA-DO-KIT.md`** ganha «Teste de fumaça do Godot na VM do chat» (a mesma versão baixada do GitHub, numa cópia do projeto, `--import`, `--check-only`, um quadro gravado com `xvfb-run` e `--write-movie`, e a cena de teste que sai com código), com gatilho próprio na tabela do CEREBRO: «mudou código, cena ou mecânica»; o teste diz qual pergunta responde — «abre, desenha e não dá erro?», nunca «o feel está certo?»;
  - o **prompt do update** manda tirar com `git rm -r --cached` o `.godot/` que entrou antes do `.gitignore`.
- **Sem o Godot, nada disso aparece** — o Unity e as outras engines esperam um projeto com amostra.
- **`C128` novo** (128 → 129).
- **Origem:** a análise `261119` (o `game` antes do pacote do Hey Mother): o Hey Mother (a checagem por comando, o cache versionado), o Cinzeiro e a VM do chat (o teste de fumaça com screenshot, medido em 19/11 numa cópia do protótipo). Fecha a `i-N86` item 1 para o Godot e a `i-N98` item 7. Harness **19/19 · 129/129**.

## v1.152.0 — A recusa da apply-wo também grava o relatório, e o relatório abre dizendo o que entrou (wo0187, D-189)
- **A recusa grava o relatório em arquivo.** A skill `apply-wo` gerada recusava a WO sem «Âncoras lidas em» e só avisava na tela; a regra da parada (âncora não achada, hash diferente, validação vermelha, WO contraditória) gravava o relatório, mas a recusa não estava na lista. Agora a recusa entra nela, e a linha da recusa manda gravar.
- **A primeira linha do relatório de parada ou de recusa diz o que entrou:** `NADA FOI APLICADO — motivo: …`, ou `APLICADO ATE <a edição ou o passo N> — motivo: …`, com o commit, se houve.
- **A casa** ganhou a mesma regra na sua `apply-wo`, que não a tinha; o `C43` passa a conferir a cláusula nos dois lados (78 cláusulas), e o `C118`, a recusa e a primeira linha na skill gerada.
- **Origem:** a carta 04 do Negócios e Licitações (19/11): a recusa só na tela, o dono viu a sessão terminar e relatou a WO como aplicada; o chat deles achou o HEAD sem o commit. A skill é a mesma em todo nicho: não era diferença entre o `dev` e o `business`. Harness **19/19 · 128/128**.

## v1.151.0 — O GUIA-DO-KIT: o que tem gatilho observável sai do CEREBRO da abertura para um arquivo do kit (wo0185, D-188)
- **O CEREBRO encolhe um quinto sem perder regra.** Ele é lido inteiro na abertura de toda conversa e tinha triplicado desde julho. Quatro seções que só servem quando um evento acontece — chegou um pacote de update, chegou uma carta, é preciso medir, a conversa roda sem a pasta — mudam para `meta/GUIA-DO-KIT.md`, com o texto igual. O CEREBRO do `design` no canal pasta vai de 102.137 a 82.544 bytes; o do `custom` padrão, de 96.322 a 76.729; a pior configuração, de 115.987 a 97.978.
- **O que mudou de lugar:** «Ao receber um template-update do KCM» (no CEREBRO fica uma seção-ponteiro com o essencial), «Transferência — canal de reserva» (só no canal pasta; no CEREBRO ficam quatro linhas; no mount ela é o canal e continua inteira), «Sonda e exploração» e «Correspondência entre projetos». A Medição delegada fica no CEREBRO.
- **O CEREBRO aponta cada seção pelo nome:** os gatilhos da medição e da carta dizem qual seção do GUIA abrir, as duas seções-ponteiro também, e o índice do topo ganha a linha «No `GUIA-DO-KIT.md`». O GUIA tem índice e carimbo de versão próprios. As Instruções não mudam.
- **Natureza nova no pacote, `do-kit`:** o update troca o GUIA inteiro, sem fusão; a linha própria do projeto vai para «Técnicas específicas», no CEREBRO. O manifesto e o prompt avisam que as quatro seções aparecem no inventário como «do vivo ficou de fora» e não voltam pelo transplante. O GUIA vai também nos downloads (`meta/`).
- **`C127` novo** (127 → 128): o GUIA nos 19 nichos e quatro modos, os ponteiros, o índice, nenhuma linha repetida entre os dois arquivos, o pacote, o manifesto e o prompt. Treze checks que procuravam frase de seção movida passam a ler o CEREBRO e o GUIA juntos, e o `C114` aceita o GUIA como arquivo universal: muda a fonte, não a asserção.
- **Origem:** a análise `261118` (o enxugamento do CEREBRO, a WO A de duas), com as vozes do fileview, do got-legends, do cardápio e do Cinzeiro (`i-N92`, `i-N93`, `i-N95`, `i-N98`). A WO B (o «como» da Análise e do Refino, e o teto da base) espera dois eventos de vizinho com o GUIA aberto (`i-N99`). Harness **19/19 · 128/128**.

## v1.150.0 — O custom composto cabe no teto, e três nichos com dado de campo: o modelo financeiro por tipo de negócio, o que se perde no companion, o currículo na primeira conversa da carreira (wo0184, D-187)
- **O custom composto cabe no teto das Instruções.** A composição de nichos perdia o papel curto dos arquivos e dos comportamentos e a marca «só no CEREBRO» das convenções, e juntava as saídas pelo rótulo inteiro (o `STATUS.md` vinha uma vez por nicho). Com quatro nichos, as Instruções passavam de 16 mil caracteres (o Cinzeiro, `i-N98`). Agora o curto e a marca atravessam a composição, a saída se junta pelo nome do arquivo, e o custom — só ele — **encolhe por níveis** quando passa do teto: as convenções viram um ponteiro para o CEREBRO; depois os comportamentos do nicho e as saídas ficam só com o nome; por último, os arquivos. O composto do Cinzeiro vai de 16.358 a 6.117 caracteres (6.666 com o Code). Nicho pronto nunca encolhe.
- **Negócios:** o `MODELO-FINANCEIRO.md` traz um bloco por tipo de negócio — startup (unit economics), varejo (margem por categoria, ticket, preço mínimo por divisor; PME, giro e ciclo financeiro quando houver CMV) e fornecedor do governo (preço vencedor ÷ custo de reposição, a fatia de itens exclusivos de ME/EPP); o prompt H usa o bloco certo. O «Tipo de negócio» ganha varejo físico e B2G; as lentes, ciclo financeiro e curva ABC × PQR; o Escopo, a opção «Vários»; e a convenção do valor legal com data de vigência e fonte.
- **Companion:** o `ARMADILHAS.md` ganha «O que se perde se não for feito agora» (conteúdo com janela de estação, clima ou evento), e a rota abre por ele.
- **Carreira:** na primeira conversa, o assistente pede o currículo atual antes de perguntar a trajetória (gatilho e o `CONTEXT.md`).
- **`C126` novo** (126 → 127): as 57 composições de 2 a 6 dos seis nichos de Instruções mais pesadas, sem e com o Code, cabem no teto; a compactação não alcança nicho pronto. A base do CEREBRO não muda (a leva fecha em 1.166 dos 1.500 bytes).
- **Origem:** a análise `261117` (a frente K4) e a `i-N98` (o Cinzeiro, incluída pelo dono): o Negócios e Licitações (`i-N88` itens 3 a 6 e 9), o coral-island (`i-N84` item 3), a Carreira (`i-N82` item 4). Harness **19/19 · 127/127**.

## v1.149.0 — O update atrasado e o DECISIONS: um conjunto de Status, a resposta esperada por arquivo, as skills antes da WO, quatro crases e o prompt C sem molde a preencher (wo0183, D-186)
- **Um conjunto só de Status no DECISIONS** — `aceita · aceita — emendada por DEC-X · substituída por DEC-X · resolvida · aberta` — na regra de higiene do CEREBRO e nos 18 moldes (eram três conjuntos; o `career` não tinha Status). A higiene arquiva a decisão substituída e o evento fechado, e **a FIX fica enquanto a lição valer**; entrada antiga sem Status não se reescreve.
- **O manifesto do pacote ganha a coluna «Resposta esperada»**, por arquivo: fundir (CEREBRO, Instruções), guardar até a pasta nascer, fica o vivo (os `meta/` do nicho), ou comparar e adotar o novo sem apagar o que o projeto especializou. É o ponto de partida do merge, não a decisão.
- **Com o Code, o prompt do update manda instalar as skills do pacote antes de aplicar qualquer WO.**
- **O molde de WO usa cerca de quatro crases** nos blocos de âncora e de texto novo, e a skill `apply-wo` delimita por ela: texto novo com `##` ou com bloco de três crases dentro não quebra mais o aplicador.
- **O prompt C (projeto do zero) não manda preencher molde:** os moldes (o `LOG-TEMPLATE.md`) se copiam como estão, e os opcionais (o `SPEC.md`, o `PROCESSO.md`) só nascem se o projeto já os usa.
- **`C125` novo** (125 → 126) e um par novo no `C111`. A base cresce 226 bytes (na leva, 1.166 dos 1.500).
- **Origem:** a análise `261117` (a frente K2): Mapoteca, satelite-web, FrameMatch e o KCM (`i-N75` item 1); Cancioneiro (`i-N76` itens 2 e 3); PrintImposer (`i-N80` item 8); Observatório e CDC (`i-N85` item 3, `i-N91` item 9). Harness **19/19 · 126/126**.

## v1.148.0 — O trabalho por encomenda: as portas do Design Visual, o valor aceito à parte do escopo, e cinco linhas da base (wo0182, D-185)
- **`PROCESSO.md` opcional no Design Visual:** as seis portas (escopo aceito, **valor aceito**, conteúdo congelado, entrada paga, estrutura aprovada, arte aprovada), cada uma fechada por uma mensagem do cliente que se possa citar; as regras de conduta (rodada é lista, erro do material é rodada do cliente, sentido se pergunta com duas opções, desconto corta escopo, o material bruto vence o resumo) e os sinais de descarrilhamento. Escala com o trabalho: uma peça rápida usa as portas 1 a 3.
- **O comportamento «Valor aceito por escrito é porta própria»**, o gatilho «cliente aceitou escopo, valor ou conteúdo — ou só parte» e o `PROCESSO.md` nas saídas do nicho.
- **No Cliente (`client`):** o valor é acordo à parte do escopo — no comportamento «Confirma o combinado por escrito» e no `ACORDOS.md`.
- **Cinco linhas na base do CEREBRO.** Em todo nicho: a proposta do assistente ainda sem resposta leva `[proposto pelo assistente]`; nome de pasta ou de arquivo sem dado pessoal; o código de registro vem com o nome dele. Só no canal pasta: o insumo permanente (o material do cliente, as fontes brutas) numa subpasta da pasta-pai, fora do «Arquivar / Manter»; e a permissão pedida que expira sem resposta.
- **`C124` novo** (124 → 125), com duas provas negativas. A base cresce 940 bytes (o teto da leva é 1,5 KB, `D-185`).
- **Origem:** a análise `261117` (a frente K1): o primeiro cardápio do dono e o projeto novo, que já usava as portas dele (`i-N96`); o projeto novo (`i-N95`); o pedido do dono (`i-N94`); o satelite-web (`i-N77`). Harness **19/19 · 125/125**.

## v1.147.0 — As chaves do KCM no navegador: prefixo próprio, migração uma vez, e um botão para esquecer (wo0179, D-184)
- **Prefixo próprio:** o que o KCM guarda no navegador passa de `kit-…` a `kcm:…` — `kcm:niche`, `kcm:state:<nicho>`, `kcm:custom-presets`, `kcm:custom-current`, `kcm:hub-v1`. Aberto por `file://`, o navegador dá um armazenamento só a todas as páginas locais, e `kit-` era genérico demais para isso.
- **Migração automática, uma vez, na abertura:** cada chave antiga, pelo nome exato, vira a nova e sai; a nova nunca é sobrescrita. Quem já usava o KCM não perde o nicho, o que marcou, os presets do Custom nem o grupo.
- **«Esquecer o que o KCM guardou»**, na engrenagem (seção «Neste navegador»): apaga só as chaves do KCM, pela lista exata, e recomeça do zero. Até aqui, um estado por nicho aberto ficava para sempre.
- **A regra de toda limpeza, escrita no código e cobrada pelo harness:** nunca o `clear()` do armazenamento, nunca laço por índice ou prefixo.
- **`C123` novo** (123 → 124): roda a migração e o esquecer no armazenamento do JSDOM com chaves de outras páginas em volta; cinco provas negativas (sobrescrever a nova; não apagar a antiga; o prefixo antigo; laço por índice; `clear()`).
- **Origem:** a carta 02 do Cancioneiro (05/11), a sonda que listou as chaves no Chrome do dono; a `i-N81`. Harness **19/19 · 124/124**.

## v1.146.0 — A palavra de andamento na `macetes-suno`: a carta 07 do Cancioneiro (wo0176)
- **A `macetes-suno` copiada do `e13b9d9` deles** (a WO 0045, «docs: i-029 fechada»), byte a byte: a §5 ganha a linha da palavra de andamento — ela acompanha o número («slow tempo» com 70, «uptempo» com 128); ao mudar o BPM, reveja a palavra; «fast» e «slow» que falam do canto ou do arranjo não são andamento — e o cabeçalho da skill registra a data. Carimbo novo: commit `e13b9d9`, sha1 `6d756b8`.
- **Só o texto que muda troca de carimbo**, como o prompt-modelo, que segue no `110e0ba`: a Parte 2, a `revisar-faixa`, a `escrever-letra-suno` e a `conceber-album` são iguais nos dois commits e seguem no `94235bd`. O script da cópia conferiu antes: desde o `94235bd`, um commit só tocou o `kit-musica` deles, e só esse arquivo.
- **Sem check novo:** o `C119` recalcula o sha1 de cada skill; prova negativa na réplica (um byte mudado na `macetes-suno` → vermelho).
- **Origem:** a carta 07 do Cancioneiro (a `D-179`; o procedimento da `D-183`). Harness **19/19 · 123/123**.

## v1.145.0 — O Suno no nicho Música, na leva 2 do Cancioneiro: o v6 e quatro skills (wo0174, D-183)
- **A cópia do Cancioneiro atualizada** do commit `110e0ba` (14/11) para o `94235bd` deles (16/11), byte a byte, com o carimbo novo (commit, data e sha1 de cada texto): a **Parte 2** do `BLOCO-SUNO.md` (o «Ciclo de uma faixa» cita as duas skills novas); a **`macetes-suno`** (o v6: o Variety em Off como padrão para style escrito à mão, as Voices e o Letrista, a faixa que segue tocando → Recortar) e a **`revisar-faixa`** (o rótulo também chega pelo style salvo numa Voice).
- **Duas skills novas** no pacote da variante Suno, provadas pelo Cancioneiro no Rainha da Preguiça: **`escrever-letra-suno`** (a cena antes da rima, o orçamento da letra, as tags, a pronúncia em pt-BR) e **`conceber-album`** (o estilo-base fixo, a voz, a faixa-piloto, o arco, a bíblia do projeto). Quatro skills no `skillsPack`.
- **Sem mudança:** a Parte 1 (as Instruções do Música com o Suno seguem em 5.580 / 6.129 / 6.501) e o prompt-modelo — o script da cópia confere os dois iguais nos dois commits.
- **`C119`** passa a esperar as quatro skills; duas provas negativas (um byte mudado na skill nova; a skill renomeada).
- **Origem:** as cartas 05 e 06 do Cancioneiro (a `D-179`: mudança chega por carta e vira WO do KCM). A carta 07 (uma linha na `macetes-suno` §5, a WO 0045 deles) espera o commit dela. Harness **19/19 · 123/123**.

## v1.144.0 — O nicho `dev`: a rede de cada projeto e o alvo que não roda, o SETUP para o humano, três gatilhos e quatro lugares (wo0173, D-182)
- **A rede deste projeto**, seção nova do CEREBRO do `dev`: todo projeto declara a sua no CONTEXT (o comando sem argumentos com código de saída, a linha de base reexecutável, o roteiro do dono para a tela); quando o alvo não roda no ambiente do chat, o assistente constrói o que roda (o núcleo separado da tela, o espelho executável com paridade, a checagem de sintaxe e de nomes) e **diz o que ficou sem verificar**; quando a máquina do dono não compila, é ambiente (vai para o SETUP), e trocar de stack é DEC; convenção de sinal ou ângulo nunca de memória. O CONTEXT do `dev` ganha «Build e validação (a rede deste projeto)».
- **README e LICENSE**, seção curta: o README é do projeto; repositório público pede LICENSE, e quem escolhe é o dono.
- **`SETUP.md` opcional** (desligado no fecho): o guia de ambiente para o humano — instalar, rodar, configurar, o que já deu errado —, fora do ritual de leitura.
- **Três gatilhos novos:** log ou traceback colado sem descrição; projeto existente com os documentos no molde (ler o código antes); a mesma fórmula em dois módulos.
- **Quatro lugares:** o LOG-TEMPLATE com «Entregas»; o HISTORY também para a pesquisa densa da partida; e o `.gitignore` gerado com `.claude/settings.local.json` quando o Code está ligado (em todos os nichos: o `.gitignore` é um só).
- **`C122` novo** (122 → 123), com cinco provas negativas. O `C107` pegou os papéis curtos do SETUP e do HISTORY acima de 45 caracteres. Instruções do `dev`: 5.305 → 5.456 com o Code (o SETUP na lista); o pior nicho segue em 5.985/6.900. O CEREBRO do `dev` com o Code: 105.646 → 108.336 bytes.
- **Origem:** a WO B da análise `261115-ANALISE-o-nicho-dev.md` (V1, V2, V3, V8, V9), decidida pelo dono; as `i-N89`, `i-N90`, `i-N92` e `i-N93`. Harness **19/19 · 123/123**.

## v1.143.0 — O protocolo do kit: as permissões que as skills pedem, o git sem lock no update, a sobra de modo só sem artefato, e o índice do CEREBRO (wo0172, D-181)
- **O `settings.json` do kit do Code libera o que as skills mandam rodar:** `git log`, `git show`, `git ls-files`, `git cat-file`, `date`, `sha1sum`, `wc`, `grep` e `head` entram no `allow` (antes: só `git status/diff/add/commit/push`). Cada relatório pedia aprovação pelo `date`, e o 1b da `wrap` pelo `git log`. O `git stash` do molde de WO segue pedindo aprovação, de propósito (muda a árvore).
- **O prompt do update roda o git com `GIT_OPTIONAL_LOCKS=0`**, e diz por quê: o CEREBRO novo ainda não foi lido, e um `git status` comum grava o `.git/index.lock`, que o chat não consegue apagar.
- **Sobra de modo, só sem artefato:** marcador presente e modo `nao` continua sendo sobra — salvo se o projeto ainda usa o modo (a pasta `meta/ASU/` e as instruções `.yaml`, a seção de projeto em grupo, as skills do nicho); com artefato, é pergunta ao dono. No CEREBRO, no prompt e no manifesto.
- **Três coisas que o update de projeto atrasado esquece**, no prompt: conferir o topo do STATUS contra o disco antes de comparar; fundir o CEREBRO e as Instruções não fecha o update (os carimbos dos portadores dizem quando); trocar de modo deixa sobras fora do repositório, listadas e não apagadas.
- **O CEREBRO abre com o índice das próprias seções**, gerado do texto (uma linha por seção de nível 2 fora de bloco de código), antes do primeiro divisor. O do `dev` com o Code: 24 seções, 104.022 → 105.646 bytes.
- **`C121` novo** (121 → 122), com quatro provas negativas (o `date` fora do `allow`; o `git status` sem a variável; a ressalva fora do CEREBRO; o índice sem uma seção). O `G4` pegou a primeira redação, que citava o HUB no CEREBRO sem o modo grupo. Teto das Instruções inalterado.
- **Origem:** a WO A da análise `261115-ANALISE-o-nicho-dev.md` (V4, V5, V6 (b), V7 (b)), decidida pelo dono; os relatos do EditX, do fileview, do Vectorforge e do got-legends (`i-N92`, `i-N93`). Harness **19/19 · 122/122**.

## v1.142.0 — A fusão do CEREBRO e das Instruções parte do pacote (wo0169, D-180)
- **O pacote de update muda a direção da fusão:** nos dois arquivos `fusao` (CEREBRO, Instruções), a base é o arquivo do pacote, e o projeto transplanta para ela o que é dele — a seção «Técnicas específicas deste projeto», seção sem par no pacote, regra local com DEC, colisão já julgada. Antes, o kit dizia «compare e proponha o merge», sem dizer de onde partir, e quem partia do vivo enxertava o novo bloco a bloco: o merge só soma.
- **Antes de gravar, o inventário:** o que foi transplantado, o que do vivo ficou de fora, e **toda linha do pacote que falta no resultado**, com o motivo — o usuário decide. Nas Instruções, o que sai para caber no teto sai do transplante, nunca de uma regra do pacote. Vale no prompt do update, no manifesto e no CEREBRO gerado dos 19 nichos; a regra de que template genérico não substitui o `meta/` especializado ganha a exceção escrita: o CEREBRO é `fusao`.
- **`C120` novo** (120 → 121), com três provas negativas (o prompt, o manifesto, o CEREBRO na forma antiga). Teto das Instruções inalterado (o texto novo mora no prompt, no manifesto e no CEREBRO).
- **Origem:** o update v1.73 → v1.138 do got-legends (`i-N92`): 13 turnos, duas WOs, e a terceira fatia planejava fundir 50 blocos de um CEREBRO de 104 KB num vivo de 55 KB; a fusão das Instruções perdeu a linha `Git só leitura (GIT_OPTIONAL_LOCKS=0)` do pacote, e o turno seguinte rodou `git add` pelo chat. Os outros projetos do dono já partiam do pacote `[relatado pelo dono]`, e o próprio CEREBRO gerado já dizia que tudo fora das «Técnicas específicas» é substituído quando o kit evolui. Harness **19/19 · 121/121**.

## v1.141.0 — Música gerada por IA: o Suno no nicho Música, copiado do Cancioneiro (wo0167, D-179)
- **Campo «Produção» no nicho Música:** Tocada · Gerada por IA (Suno). Com «Tocada», nada muda. Com o Suno, o projeto recebe, **copiado byte a byte do Cancioneiro** (commit `110e0ba`, 14/11) e com carimbo de origem (commit, data e sha1 do texto): a Parte 1 do `BLOCO-SUNO.md` nas Instruções, a Parte 2 no CEREBRO (o artefato é o pedido; o orçamento do Suno; a revisão antes de entregar; o ciclo de uma faixa; as tags de seção conforme o gênero; direito de uso e nome de artista perguntados, nunca supostos), as skills `macetes-suno` e `revisar-faixa` e o prompt-modelo do JSON (`PROMPT-PARA-CHATS.md`).
- **Do lado do KCM, com o Suno ligado:** o FAIXAS ganha a tabela «No Suno» (estado, última geração, o que o dono ouviu, o próximo ajuste) com o JSON como o copiável; o LOG-TEMPLATE ganha «Gerações no Suno» e «Medições pendentes»; um gatilho para quando o dono gera e relata o que ouviu (uma variável por vez); e o prompt «Gerar faixa para o Suno», que entrega o JSON e não pede fórmula de referência (é acervo do dono, DEC-038 do Cancioneiro).
- **Mecanismo novo, genérico:** a **variante de nicho ligada por um campo do construtor** (`variantes` no módulo do nicho, `nicheEfetivo` no gerador), aplicada na hora da geração sobre uma cópia do nicho normalizado. Uma skill copiada de outro projeto sai byte a byte (`raw`), com o carimbo no fim.
- **Teto:** com o Suno, as Instruções do Música ficam em 5.580 (padrão), 6.129 (Code) e 6.501 (Code + ASU) caracteres.
- **`C119` novo** (119 → 120): com o Suno, o gerado tem as cinco peças copiadas e o carimbo confere com o sha1 do texto; com «Tocada», nada delas. Três provas negativas (um byte mudado na skill copiada; a Parte 1 fora das Instruções; a variante ligada sem o campo). O `C15` (o nome antigo `meta/specs/`) passa a descontar o que está dentro de texto copiado de outro projeto: o prompt-modelo do Cancioneiro cita uma spec dele, e a cópia é byte a byte; fora das cópias, o nome antigo continua acusando (prova negativa feita).
- **Origem:** a `i-N25` (a ideia, de junho), a carta 01 do Cancioneiro (o kit de música, 31/10), o Album-Referencias (`i-N84`, item 1) e a análise `261114-ANALISE-musica-gerada-por-ia.md`, decidida pelo dono com a recomendação do Cancioneiro (carta 04). Harness **19/19 · 120/120**.

## v1.140.0 — Três defeitos pequenos do toolchain: a seção do ASU só com o ASU, o log por dia no README, e a parada que grava o relatório (wo0166, D-178)
- **IDEAS sem «Feedback para o ASU» quando o ASU está desligado:** o corte acontece no `effectiveFiles`, por onde passa todo download (templates, pacote novo, pacote de atualização); a marca de fim do IDEAS fica. Com o ASU ligado, a seção volta. Cinco projetos a apagavam à mão (CDC, ClearDrop, FrameMatch, Lunoda, PrintImposer).
- **O README do pacote diz log por DIA** («duas conversas no mesmo dia vão no mesmo arquivo»); dizia «um arquivo por sessão», contra o resto do kit.
- **A skill `apply-wo` gerada manda a parada também gravar o relatório em arquivo**, antes de perguntar ou de mostrar o menu, com o passo em que parou e a saída crua. O CDC parou numa WO e nada ficou gravado.
- **`C118` novo** (118 → 119), com três provas negativas; o `C31` passa a exigir a seção do ASU só com o ASU ligado.
- **Origem:** a `i-N91`, itens 1 a 3 (a área Arquiteturas: o CDC e o ClearDrop). Harness **19/19 · 119/119**.

## v1.139.0 — A incubadora e o escopo que vence a entrega (wo0164, D-177)
- **Incubadora, no `narrative` e no `game`:** o projeto que ainda está escolhendo a obra ganha um arquivo opcional — `PREMISSAS.md` (catálogo de premissas com estado e dossiê) e `PROTOTIPOS.md` (sistemas reaproveitáveis e protótipos, com o que cada um provou) — e um gatilho «Projeto em incubação»: os arquivos da obra (BIBLIA, PERSONAGENS, ENREDO, VOZ; JOGO, MECANICAS) ficam no molde até a escolha, sem ser preenchidos por inferência. Os dois arquivos entram no fecho desligados por padrão. Três projetos fizeram isso à mão: Otome Mob e Botsu Route no `narrative`, aevum no `game`.
- **O escopo vence a entrega**, em todo nicho: o princípio do pedido composto ganha, no CEREBRO, «quando uma parte restringe o escopo ("ainda não vamos preencher X") e outra pede uma entrega que a contradiz, a restrição vence: o assistente entrega o que cabe nela e diz o conflito numa linha». Nas Instruções o princípio sai só pelo nome, então o teto não muda por isso.
- **`C117` novo** (117 → 118), com quatro provas negativas (o arquivo fora de opcional, o gatilho renomeado, a frase sem o grifo, o arquivo ligado por padrão no fecho). As Instruções do pior nicho passam de 5.829 a 5.985 caracteres (os dois arquivos novos na lista), dentro dos 6.900.
- **De passagem:** duas linhas de gatilho com indentação de 2 espaços em vez de 4, deixadas pela wo0163 (achado do Code).
- **Origem:** a WO B da análise `261112-ANALISE-narrative-e-game.md` (N1 (b), N3 (b)). Harness **19/19 · 118/118**.

## v1.138.0 — `narrative` e `game` pelo que os projetos parados ensinaram: a concepção, a voz provisória, as invariantes de feel, o DEC num lugar só e o fim do IDEAS (wo0163, D-177)
- **`narrative` — sessão de concepção:** gatilho novo «Sessão de concepção concluída (decisões tomadas, nenhuma prosa escrita)» → cada decisão no DECISIONS, BIBLIA/ENREDO/PERSONAGENS no que mudou, e o log. A concepção não disparava nada: o gatilho de capítulo não vale para sessão sem prosa.
- **`narrative` — VOZ provisório:** o molde do VOZ ganha «Amostras propostas (NÃO aprovadas)», depois dos exemplos aprovados; o primeiro trecho aprovado pelo autor as tira. Em obra nova o VOZ ficava vazio quando mais importa.
- **`game` — invariantes de feel:** o MECANICAS ganha «Invariantes de feel (testáveis)» — uma frase por *feel* aprovado (o que fazer, o que tem de acontecer, como se vê que regrediu), lista que só cresce — e um gatilho que a alimenta quando um *feel* é aprovado ou uma regressão aparece depois de um patch. É o par da «Lista de invariantes» do CONTINUIDADE no `narrative`.
- **Um lugar só numera decisão:** quatro moldes (MECANICAS no `game`, ENREDO no `narrative`, ARRANJO no `music`, CAMPANHA no `rpg`) abriam entradas `### DEC-[N]` ao lado do DECISIONS — duas listas com o mesmo número. A seção vira um **índice** de uma linha por decisão, com o registro inteiro no DECISIONS.
- **O IDEAS termina numa marca de fim** nos 19 nichos (os três moldes: o universal, o do `dev` e o do `brainstorm`), e a regra de higiene «IDEAS nunca perde» ganha «acréscimo entra sob o título da seção certa, nunca no fim do arquivo»: o fim era a seção de feedback, e o que caía nela saía do lugar.
- **`C116` novo** (116 → 117), com quatro provas negativas: DEC fora do DECISIONS, IDEAS sem a marca, o gatilho da concepção e as invariantes de feel. O `C114` confere os nomes dos gatilhos novos (2.674 citações).
- **Origem:** a análise `261112-ANALISE-narrative-e-game.md` (N2, N4, N5, N6, N9), sobre a `i-N83`, a `i-N86` e a `i-N87`. A incubadora (N1) e o escopo que vence a entrega (N3) vêm na próxima WO. Harness **19/19 · 117/117**.

## v1.137.0 — O que o gerador não sabe não sai como placeholder de preencher (wo0162, D-176)
- **Sem nome do projeto no gerador**, as Instruções saíam com `# Projeto: [NOME]` e o `CLAUDE.md` com `# <NOME DO PROJETO> — guia para o Claude Code`. Agora o título das Instruções diz o domínio (`# Projeto — Negócios`) e o do `CLAUDE.md` é `# Guia para o Claude Code`; com nome, os dois o trazem como antes.
- **Idioma «Outro»:** «Respostas em o idioma escolhido» vira «Respostas no idioma do projeto — escreva qual aqui», nas Instruções e no CEREBRO.
- **Nicho sem código** (16 dos 19 — todos menos `dev`, `game` e `custom`): o `CLAUDE.md` não traz mais o build de exemplo (`npm run build`); diz que o projeto é só de documentos e que a validação é o `git diff`. Nos três de código, a linha do build ganha a ressalva «se ele for só de documentos, apague esta linha e a de testes».
- **`C115` novo** (115 → 116): nos 19 nichos, sem nome e com idioma «Outro», nada vaza nas Instruções, no CEREBRO e no `CLAUDE.md`; com nome, ele aparece nos dois títulos; nicho sem código valida pelo `git diff`. Quatro provas negativas, uma por conserto. O `G7` passa a aceitar o título novo do `CLAUDE.md`.
- **Origem:** a `i-N88`, item 2 (carta 01 do Negócios e Licitações, reproduzida no pacote v1.136.0 gerado na pasta deles) e a `i-N84`, item 1 (Album-Referencias, a primeira voz). Harness **19/19 · 116/116**.

## v1.136.0 — Todo arquivo que a tabela de gatilhos e os prompts citam existe no nicho (wo0160, D-175)
- **A linha de abertura da tabela de gatilhos lê o documento-âncora do nicho:** dizia «Lê CEREBRO.md → CONTEXT.md → STATUS.md» em todo nicho, e 16 dos 19 não têm `CONTEXT.md` (o `music` tem `PROJETO.md`, o `companion` tem `ALVO.md`, o `narrative` tem `BIBLIA.md`…). O ritual de início, logo acima na mesma página, já usava o documento certo; agora a tabela usa o mesmo. Vale nos dois canais (no canal pasta, a linha «Abertura de conversa»). O `custom`, sem documento-âncora, lê o CEREBRO e o STATUS.
- **`business` ganha o `PLANO.md` opcional:** o gatilho «Plano de ação montado/atualizado» e o prompt J mandavam entregar um `PLANO.md` que o nicho não criava. Agora ele existe — objetivo, premissas, movimentos em ordem, recursos, riscos e o que fica de fora —, desligado por padrão no fecho, como o MODELO-FINANCEIRO.
- **`C114` novo** (114 → 115): nos 19 nichos e em três modos (padrão, Code, mount), todo `X.md` citado na tabela de gatilhos do CEREBRO e nos prompts (base e do nicho) existe nos arquivos do nicho ou na camada universal; caminho com pasta casa pelo nome base. 2.659 citações conferidas. Duas provas negativas: sem o conserto da linha de abertura, e sem o `PLANO.md`.
- **Origem:** a `i-N84`, item 2 (o Album-Referencias, nicho `music`) e a `i-N88`, item 1 (a carta 01 do Negócios e Licitações, o primeiro uso real do `business`). Harness **19/19 · 115/115**.

## v1.135.0 — O roteiro do dono vai no chat, no mesmo turno da WO; e o `.claude/` se confere em vez de se supor (wo0150, D-173)
- **Molde de WO:** o roteiro do dono «vai **no chat, no MESMO turno que entrega a WO**, como bloco próprio — nunca só dentro do arquivo da WO, nunca no turno seguinte: nada nele depende do relatório». Antes dizia «vai para o fecho do chat», sem dizer qual, e o cabeçalho pedia o **Estado** com o commit — que só existe depois do relatório. Agora o Estado nomeia a WO («o commit da woNNNN»). Mesmo texto no molde da casa.
- **Instruções geradas com o Code:** «WO nunca vai sozinha: `/apply-wo <arquivo>` em bloco cercado; roteiro do dono, se houver, no chat» — dentro dos orçamentos das linhas de modo (`C26`, 950: 921) e do modo Code (`C28`, 550: 549). A linha mostrava o comando inline, contra a regra do bloco cercado do CEREBRO; o «mesmo turno» e o «não só no arquivo» ficam no molde de WO.
- **CEREBRO, `.claude/` no canal pasta:** o `settings.json` é gravado no lugar quando a ponte grava — e na primeira vez se confere, relendo o que gravou; se não gravar, vai para a pasta-pai com o comando de cópia. A frase «a ponte do chat também não grava em `.claude/`» sai: três projetos mediram que grava. O motivo de a permissão não passar pelo executor fica dito como é: divisão de raias, não impossibilidade técnica.
- **`C43`** ganha a cláusula «roteiro no mesmo turno» no molde de WO (o gerado e o da casa).
- **Origem:** `i-N79` (o roteiro em turno separado no FrameMatch, no PrintImposer e no GameDataHub, e o dono contando quatro projetos num dia) e `i-N78` (Mapoteca, FrameMatch, PrintImposer). Terceira WO de código do piloto do método C (`D-170`). Harness **19/19 · 114/114**.

## v1.134.0 — O manifesto do pacote conta e nomeia o que o pacote traz (wo0149, D-172)
- **A linha do carimbo sai da geração:** o manifesto dizia «Quatro arquivos deste pacote terminam em `Gerado pelo Kit…`: o CEREBRO, o modelo de WO e as duas skills» desde que a `sondar` entrou no kit do Code (v1.127.0) — eram cinco. Agora o número e a lista são os arquivos do pacote que trazem a linha: cinco com o Code (o CEREBRO, `apply-wo`, `wrap`, `sondar` e o modelo de WO), um sem ele, no singular.
- **As skills do Code numa lista só** (`CODE_KIT_SKILLS`), que empacota e escreve: a nota «As skills do modo Code — …» e o marcador do `skills-do-nicho` («além de …») passam a nomear as três. O marcador dizia «além de `apply-wo` e `wrap`», e um projeto com o Code lia a `sondar` como sinal de skill do nicho ligada.
- **`C113` novo** (113 → 114): nos 19 nichos, com o Code ligado e desligado, o número e os nomes da linha do carimbo batem com os arquivos que o trazem, e toda skill que só viaja com o Code está na nota e no marcador — sem copiar a lista do gerador (por diferença entre os dois pacotes). Duas provas negativas: o «Quatro» fixo de volta e a nota sem a `sondar` acusam.
- **Origem:** a `i-N76`, item 1 — o Cancioneiro mediu o número errado em três pacotes seguidos (v1.127.0, v1.131.0, v1.133.0). Segunda WO de código do piloto do método C (`D-170`). Harness **19/19 · 114/114**.

## v1.133.0 — A tabela de gatilhos para de se contradizer: o canal do documento com o Code, e o ritual em dois tempos no canal pasta (wo0146, D-171)
- **Com o Code ligado, a tabela de gatilhos não manda mais entregar documento «completo»** (`FK-BE` do Mapoteca): «Entrega o DECISIONS.md completo» e as outras linhas do mesmo molde — 123 nos 19 nichos (três da base em cada um, 66 próprias dos nichos) — passam a «Atualiza o DECISIONS.md pelo canal do documento» — e uma nota logo abaixo da tabela diz qual é o canal (documento grande e vivo por WO; inteiro só o arquivo novo, pequeno ou de curadoria), como a seção «Ao final da conversa». Sem o Code, a tabela fica como era: sem executor, o arquivo inteiro é a única entrega.
- **No canal pasta, a linha «Início de turno» se divide em duas** (`FK-BF` do Mapoteca): «Abertura de conversa» lê os arquivos de contexto; «Início de TODO turno» roda `git log` e `git status` (ou lista a pasta, sem o Code) e a pasta-pai — o ritual em dois tempos da seção «Canal do chat». No mount a linha fica como era (`D-111`).
- **`C111` 7 → 9 pares:** os dois, com prova negativa (desligada cada troca, o par acusa). O `C40` aceita a forma de duas linhas.
- **Origem:** o livro de leitura de 2026-10-27 (`i-N74`, itens 1 e 2); o item 3, o manifesto «mudou desde a vX» do GameDataHub, segue aberto. Primeira WO de código do piloto do método C (`D-170`). Harness **19/19 · 113/113**.

## v1.132.0 — O que o merge do v1.129.0 achou nos vizinhos: dois pares contraditórios, bullets fora do lugar, `.claude/`, `wc -m`, a pasta do histórico e o molde de WO (wo0142, D-169)
- **Dois pares contraditórios a menos, e no `C111`:** as Instruções diziam «se a PRÓXIMA etapa pedir config diferente» e o CEREBRO «a Config sai SEMPRE» — vale o CEREBRO, e as Instruções encolhem 36 caracteres; o texto diz «**Próximo** vem antes de um divisor» (`D-094`, a ordem que o dono aprovou) e o esqueleto abria com `---` acima do Próximo — o esqueleto passa a ter o divisor logo abaixo do «Peça», no kit e na casa. Os cinco bullets do refino das Instruções saem do fim do bloco de fecho e voltam à seção «Refino», com asserção de posição.
- **`.claude/` no canal pasta:** a skill muda por WO, como qualquer arquivo; o `settings.json` o chat entrega inteiro — no mount, para download; no canal pasta, gravado na pasta-pai com o comando de cópia no fecho, porque nem a ponte do chat nem o executor gravam a configuração de permissão do executor.
- **O tamanho das Instruções em caracteres, com o locale dito:** `len()` em UTF-8 ou `LC_ALL=C.UTF-8 wc -m` — sem o locale, `wc -m` conta bytes (no Git Bash do Code, 7.463 para 7.199 caracteres). No CEREBRO gerado, na skill `wrap` gerada e na casa.
- **A pasta do histórico das conversas**, se o dono mantiver uma, entra na seção «Canal do chat» do CEREBRO gerado: só leitura, fora do git e do «Arquivar», e o número da conversa vem dela.
- **Molde de WO (gerado e casa):** âncora e texto novo sem linha em branco nas bordas, com o saldo de linhas como VERMELHO; o teste novo roda contra o código de antes e tem de falhar; relatório e log pela ferramenta de escrita, nunca `echo -e`. O `C43` ganha as três cláusulas.
- **A idempotência da WO, corrigida (emenda a `D-163`):** «já aplicada» é o texto novo inteiro presente **e a âncora ausente** — salvo quando a âncora está dentro do texto novo (forma «trocar»). Só com o texto inteiro, a REMOÇÃO era pulada sem ser aplicada, porque o texto novo dela é um pedaço da âncora; achado na réplica desta WO, que tem duas remoções. No molde e na skill `apply-wo`, gerados e da casa; o `C43` ganha a cláusula (75 → 76).
- **Origem:** os três vizinhos, no merge do v1.129.0 (`FK-BC` do Mapoteca; a fusão do GameDataHub; o item de 23/10 do satelite-web), e a análise `meta/analises/261023-ANALISE-lacunas-do-pacote-e-metodo-c.md`. Harness **19/19 · 113/113**.

## v1.131.0 — No canal pasta, o CEREBRO deixa a língua do mount nas regras que disparam todo turno (wo0140, D-167)
- **Uma tabela de 39 trocas exatas** (`CANAL_PASTA`), aplicada ao CEREBRO gerado só com o Mount desligado: a abertura de turno roda `git log` e `git status` e lista a pasta-pai; a releitura é da pasta, e o desempate entre relatório e estado é o `git log`; o fecho fala de avulso na pasta-pai; P8 relê a pasta a cada turno e P11 compara com o disco; a entrega sem Code grava no lugar; o protocolo de atualização procura `AAMMDD-kcm-update-vX.Y.Z/` na pasta-pai; a medição delegada diz que o chat lê a pasta; e a seção de transferência ganha «canal de reserva» no título. O canal mount sai idêntico (741 de 741 textos), e as Instruções não mudam.
- **Check novo `C112`:** cada troca ainda acha o seu texto no CEREBRO do mount, e nenhum texto velho sobra no do canal pasta, em 19 nichos × quatro modos. Nove asserções antigas, que cobravam a frase do mount no CEREBRO padrão, passam a aceitar a frase de qualquer um dos dois canais (`C14`, `C19`, `C29`, `C33`, `C41`, `C55`). A cláusula «ressalva tem custo» do `C43` passa a «é proibido para o que está ao seu alcance», no gerado e na casa.
- **A casa:** `meta/CEREBRO.md` acompanha a frase da ressalva; a skill `wrap` deixa de mandar o Code atualizar o status da análise — a análise é do chat, e o Code relata a mudança de estado.
- **Origem:** `i-N70` e a análise `meta/analises/261020-ANALISE-contradicoes-do-cerebro-gerado.md` (WO-2). Harness **19/19 · 113/113**.

## v1.130.0 — O que o kit gera para de se contradizer, e o pacote diz a própria versão e a própria pasta (wo0139, D-166)
- **Quatro contradições consertadas pelo lado velho:** «a entrega é por ARQUIVO COMPLETO» passa a valer sem executor, e com executor remete ao teste do parágrafo seguinte; o gatilho «Fim da conversa» aponta para a seção do modo em vez de mandar entregar arquivos completos; o CEREBRO diz o que o manifesto já dizia desde a `D-137` — o marcador decide a sobra, e só o modo esquecido de LIGAR fica para o dono; o pedido de medição vai como arquivo, nunca colado; e, com o Code, a linha de commit das Instruções diz que havendo WO o bloco é dela (+14 caracteres; incremento do Code 526 → 540/550).
- **Check novo `C111`, de pares:** cinco pares de regras que não podem coexistir no mesmo texto lido pelo assistente (Instruções + CEREBRO + manifesto + prompt de atualização), varridos em 19 nichos × quatro modos × dois canais. Semeado com as quatro do GameDataHub; par novo entra quando alguém achar. O `C38` passa a cobrar a regra decidível do carimbo.
- **O pacote (`i-N72`):** no canal pasta, o zip se chama `AAMMDD-kcm-update-vX.Y.Z.zip` e traz o conteúdo dentro de uma pasta com o mesmo nome, que é a que o `_UPDATE-PROMPT.md` cita; e o prompt abre mandando conferir a versão do manifesto contra a anunciada — diferente, PARE. No mount, o zip continua como era.
- **Origem:** o item de 2026-10-19 do GameDataHub e a análise `meta/analises/261020-ANALISE-contradicoes-do-cerebro-gerado.md`. O CEREBRO no canal pasta (`i-N70`) é a WO seguinte. Harness **19/19 · 112/112**.

## v1.129.0 — No canal pasta, o prompt de atualização, o `CLAUDE.md`, o molde de WO e o prompt C param de falar a língua do mount (wo0137, D-164)
- **Prompt de atualização, canal pasta:** o pacote mora na pasta-pai do projeto, em `AAMMDD-kcm-update-vX.Y.Z/`, fora do repositório e nunca versionado; o estado do projeto sai de `git log` e `git status`, e não de «liste o mount»; a superfície que falta é «o repositório não tem»; fechado o merge, a pasta é **movida** para `notas-arquivadas/`. O papel do `.flatdropignore` no pacote passa a dizer que é canal de reserva.
- **`CLAUDE.md` gerado, canal pasta:** «Eu leio só o que chega pelo mount» vira «Eu leio a pasta com teto de contexto e de tempo por comando; você lê o repositório inteiro».
- **Molde de WO, gerado e da casa:** neutro de canal — o FlatDrop vira canal de reserva, e a leitura vale para «a pasta (ou o mount, no canal de reserva)». O `C43` ganha a cláusula (71 → 72).
- **Prompt C, canal pasta, sem Code nem ASU:** grava os arquivos direto na pasta.
- **O canal mount não muda:** cada frase antiga virou o ramo do mount. Check novo `C110`; `C25` e `C50` passam a aceitar o texto do canal pasta. O CEREBRO fica para a segunda etapa (`i-N70`). Origem: `meta/analises/261018-ANALISE-canal-pasta-no-resto-do-kit.md`. Harness **19/19 · 111/111**.

## v1.128.0 — A idempotência da WO se confere pelo texto novo inteiro, não por frase-chave (wo0136, D-163)
- **Molde de WO e skill `apply-wo` gerados:** «procure a frase-chave do texto NOVO» vira «procure o texto NOVO INTEIRO», com o porquê escrito: na forma «trocar», que o próprio molde ensina, o texto novo repete a âncora, e um trecho dele já existe antes de aplicar — a edição seria pulada em silêncio. A skill gerada não tinha regra de idempotência; passa a ter.
- **A casa:** o `_TEMPLATE.md` e a skill `apply-wo` instalados recebem a mesma regra. O `C43` ganha a cláusula nos dois lados (70 → 71) e uma conferência negativa: a frase antiga não volta em nenhuma das quatro superfícies.
- **Origem:** o GameDataHub mediu a edição pulada na wo0129 deles e mandou a regra na resposta à carta 01 (2026-10-16), lida no livro de leitura de 17/10. As Instruções não mudam. Harness **19/19 · 110/110**.

## v1.127.0 — No canal pasta, as Instruções e os prompts param de mandar baixar, colar e anexar (wo0135, D-162)
- **Instruções geradas, canal pasta:** o título vira «Arquivos de contexto», sem «(no Projeto)»; a linha dos logs perde «NÃO ficam no Projeto»; e, sem o modo Code, a entrega diz **grave cada documento direto no lugar dele** em vez de «arquivo novo para baixar e substituir». No canal pasta as Instruções ficam 22 caracteres menores, e 42 com Code; no mount, nada muda.
- **Prompts, canal pasta:** **A** lê a pasta pelo ritual; **D** lista a pasta em vez de pedir anexo e `_MANIFEST`, e grava os arquivos no lugar; **E** grava o `HANDOFF-BRIEF` na pasta-pai (nunca versionado) e o arquivo pequeno direto no lugar, com ou sem Code; **F** pede a pasta-pai e lê o brief lá.
- **O canal mount não muda:** cada frase antiga virou o ramo do mount, sem redigitar. Check novo `C109`: nada no canal pasta manda baixar, colar arquivo, anexar ou ler `_MANIFEST`, e o mount guarda a reserva.
- **Fica para análise:** os princípios universais P8 e P11 ainda falam a língua do mount no CEREBRO (`i-N70`). Origem: `i-N66`, achada ao colar o prompt E em 16/10. Harness **19/19 · 110/110**.

## v1.126.0 — A convenção que repete um princípio do nicho sai das Instruções e fica no CEREBRO (wo0134, D-161)
- **Instruções geradas:** 46 convenções, em 16 nichos, deixam de aparecer nas Instruções porque um princípio do próprio nicho, na mesma página, já diz a regra. Elas seguem inteiras no CEREBRO gerado, na mesma ordem, e na UI, marcadas «só no CEREBRO». Padrão máximo **6.034 → 5.852**; pior caso realista **7.380 → 7.198**.
- **Ficam 13**, decididas uma a uma, porque trazem regra que o princípio não tem: o carimbo de versão do `companion` (guardado pelo `C104`), segurança e parecer (`career`, `cuisine`), estimativa rotulada com faixa (`business`, `career`), o improvisado que vira cânone (`rpg`, `animation`, `comics`), prep leve, e ofício (`music`, `animation`, `comics`).
- **O mecanismo:** campo novo `conventionsSoCerebro`, com o texto exato da convenção; nada se move entre arrays. O construtor `custom` recebe a lista inteira, como antes. Check novo `C108`: a marca tem par, a marcada não está nas Instruções, e toda convenção continua no CEREBRO.
- Origem: análise `261016-ANALISE-teto-das-instrucoes-geradas.md`, frente 1-A (`i-N67`, agora resolvida). Harness **19/19 · 109/109**.

## v1.125.0 — O teto das Instruções passa a olhar os quatro eixos, e o papel de cada arquivo encurta nas Instruções (wo0133, D-160)
- **Instruções geradas:** cada arquivo de contexto aparece com uma frase curada de até 45 caracteres (campo `short`); o papel inteiro segue no CEREBRO gerado, na tabela de documentos, e no cabeçalho do template. A linha do `CEREBRO.md` também encurta. Padrão máximo **6.681 → 6.034**; pior caso realista (`narrative`, grupo + Code + ASU + a linha do Windows) **8.027 → 7.380**.
- **Teto por configuração:** o `C28` mede canal × grupo × Code × ASU — 16 configurações por nicho, 304 no total — e soma a linha do sistema operacional ao total dos combos. O grupo ganha orçamento próprio (**+250**), publicado no CEREBRO gerado junto dos outros três.
- **Reabre a `D-094`**, que manteve os papéis longos quando a folga era de 862 a 1.647. O teto **não sobe** (`D-103` confirmada) e o ramo do Code fica nas Instruções.
- Origem: análise `261016-ANALISE-teto-das-instrucoes-geradas.md` (`i-N67`). Harness **19/19 · 108/108** (entra o `C107`).

## v1.124.0 — A segunda leva do feedback dos vizinhos, e o livro de leitura que impede o atraso de se repetir (wo0131, D-159)
- **CEREBRO gerado:** instrução de edição manual entrega o comando que mostra o alvo · a sintaxe do comando é da raia que o roda, e comando do dono vai em bloco cercado · ao medir a ausência de um artefato, abra-o antes de concluir por quê · releia o IDEAS da frente antes de especificar · DECISIONS arquiva por evento, com `Status:` fechado · arquivar é mover · o handoff nunca é versionado · versionar uma sonda não é promovê-la (código de produção, oráculo) · sem mount, a ferramenta do Projeto entrega o arquivo inteiro · com Code, «arquivo inteiro» passa a valer só para o que o assistente autora, e arquivo com seção de outro autor nunca vai inteiro · o exemplo do fecho deixa de pedir o relatório colado · **livro de leitura** na correspondência entre projetos.
- **Instruções geradas:** a linha do fecho diz que o esqueleto tem cinco itens e manda abri-lo a quem não souber nomeá-los — sem listar os campos, que é o que a `D-142` proíbe. Custo medido no `C28`.
- **Prompt de atualização:** comparar por bloco, cobertura declarada por arquivo; vocabulário novo não renomeia arquivo antigo.
- **A casa:** as mesmas regras no `meta/CEREBRO.md`, o livro de leitura aberto no `meta/IDEAS.md`, a `i-N65` (rótulo de bug e idioma na montagem) registrada como produto, e duas correções na skill `apply-wo` que o relatório da wo0130 apontou.
- Origem: `FK-AH`, `FK-AI`, `FK-AJ`, `FK-AK`, `FK-AL`, `FK-AN`, `FK-AO`, `FK-AV` (Sand-Land-Map); 18/09, 25/09, 28/09 e 29/09 (GameDataHub); 11/07, 28/08, 21/09 e 07/10 (satelite-web). Análise `261015-ANALISE-feedback-dos-tres-projetos.md`.
- Harness **19/19 · 107/107** (entra o `C106`); `C43` de **62 para 70** cláusulas.

## v1.123.0 — A primeira leva do feedback dos vizinhos, e a regra que faltava para cortar versão (wo0130, D-158)
- **Por que esta entrada carrega mais que a própria WO:** a v1.122.0 (28/08) atravessou as wo0107 a wo0129 sem corte, embora várias mudassem o que o kit gera. O resumo abaixo sai do registro (`D-138` a `D-157`); o detalhe vive em `meta/DECISIONS.md`.
- **De 28/08 a 13/10, pelo registro:** relatório com ato e alvo no nome (`D-139`) · bloco de fecho com condição observável e esqueleto literal (`D-140`, `D-142`) · skill `sondar` gerada e o par sonda/exploração (`D-141`, `D-143`) · `/wrap` cita em vez de concluir sobre medição; armadilhas do `grep -c` e do fim de linha no molde (`D-144`) · `C43` conferindo as superfícies instaladas da casa, quatro e depois cinco (`D-145`, `D-151`) · `C102` e `C103`: prosa viva que não mente sobre contagem, e caminho citado que existe (`D-146`–`D-148`) · **19º nicho, companion de jogo** (`D-149`, `D-150`) · as catorze regras do Sand-Land-Map (`D-151`–`D-155`) · **o eixo canal: pasta vinculada por padrão, mount como reserva** (`D-156`, `D-157`).
- **Nesta WO — molde de WO (onze regras):** a string contada é exclusiva do texto inserido · comando não rodado no ambiente de quem aplica vai marcado «não testado» · esperado deduzido não manda parar · número absoluto como piso · rede já vermelha se mede por delta · referência cita trecho literal · simular a WO a partir do próprio texto · o bloco de commit não traz rodapé de coautoria · o banner decide quem aplica · inserção só com âncora de linha inteira · três regras de item de roteiro. Origem: `FK-AG`, `FK-AQ`, `FK-AS`, `FK-AU`, `FK-AR`, `FK-AT`, `FK-AW`, `FK-AX`, `IDEIA-084` (Sand-Land-Map); 02/10 e 18/09 (GameDataHub); 28/08 e 29/09 (satelite-web).
- **Nesta WO — skills:** `/apply-wo` para em banner contraditório e relata com corpo mínimo de oito partes (satelite-web, 06/10); `/wrap` conta a estrutura que editou antes do commit (`FK-AP` + `i-N64`) e mede o teto das Instruções quando as toca (GameDataHub, 02/10); as três skills dizem de onde nasce o `HHMM` (satelite-web, 21/09).
- **A regra do corte (`D-158`):** WO que muda o que o kit gera corta minor na mesma WO — `KIT_VERSION`, topo deste arquivo e «Versão atual» do STATUS.
- Harness **19/19 · 106/106**; `C43` de **46 para 62** cláusulas, todas conferidas nos dois lados.

## v1.122.0 — Os dois carimbos respondem sozinhos (wo0106, D-137)
- **Base:** itens (1) e (2) do feedback do satelite-web (registrados pela wo0104), o achado do dono em 28/08 sobre leitura adiada, e a medição do CHANGELOG feita no turno.
- **Carimbo de modos:** o `_UPDATE-MANIFEST` passa a publicar, por modo, o **marcador** — o cabeçalho que só existe no arquivo gerado quando aquele modo está LIGADO, derivado por diferença e não escolhido (Code: «Ao final da conversa, o assistente REGISTRA o que falta»; ASU: «Saída de código via ASU (patch)»; compartilhado: «Projeto em grupo (HUB compartilhado)»; skills-do-nicho: **não há**, e o manifesto diz que não há). «Sobra ou modo esquecido?» vira decidível pelo próprio projeto, e a frase falsa *«o kit nao tem como saber qual dos dois casos e»* sai — o kit sabe, pelo gate que gera a seção.
- A proibição de **remover sozinho** sobrevive, restrita à única hipótese que o arquivo não responde: **o dono esqueceu de LIGAR um modo**. O `_UPDATE-PROMPT` foi alinhado no mesmo commit, senão dois arquivos do mesmo pacote diriam o contrário.
- **Carimbo de versão:** de um carrier para **quatro** (CEREBRO, modelo de WO e as duas skills), declarado como **linha do KIT que não se funde**, com conferência pós-merge no manifesto — medido: o CEREBRO instalado do FlatDrop tinha zero ocorrências do carimbo, porque era a última linha do arquivo mais mesclado do pacote.
- **`HYGIENE_RULES`** ganha a regra do **arquivo avulso novo**: se lê no turno em que chega; «Manter: não li» carrega prazo, e **prazo vencido não rola** para o turno seguinte — medido, um arquivo esperou dois dias e sumiu do mount com o conteúdo.
- **`C54`** ganha o degrau que impede o próximo salto de versão: no release, o topo e a entrada anterior do CHANGELOG têm de ser minors consecutivos. Não reconstrói o passado — impede o próximo buraco.
- **Achado não previsto:** o `CHANGELOG.md` perdeu 18 versões (v1.102.0–v1.119.0), e a **i-N47** já tinha fechado o MESMO defeito. Reconstrução fica ABERTA como **i-N59**, com fonte disponível (D-115 a D-134).
- Check **C56** novo, com três provas negativas. Prova negativa do C54 rodada (troca de `## v1.120.0` por `## v1.117.0` → vermelho com a contagem de versões puladas, revertido).
- **`meta/ROADMAP.md`** revisado inteiro pela raia do chat neste ciclo — 87 versões de defasagem, nasce a Fase 6.
- `KIT_VERSION 1.122.0`. **Custo de teto: zero** (C28 idêntico). `index.html` de **833.401 → 836.117** bytes. Harness **18/18, 99/99 → 100/100, 0 erros**.

## v1.121.0 — A lista não perde item e o relatório não mente (wo0105, D-136)
- **Base:** achado do dono em 27/08 (a lista «exaustiva» perdeu um arquivo), a carta 04 do FlatDrop (§2, §4, §5), os achados do `FlatDrop_7.md`, e o erro de método do próprio chat neste turno.
- **Arquivar/Manter** passa a se montar a partir de uma **LISTAGEM do mount**, nunca da memória do turno, e ganha o terceiro estado obrigatório **«Já arquivado:»** — sem ele a lista não tem saída: ou cresce para sempre, ou os itens caem em silêncio.
- **P8** ganha a **quarta espécie** de afirmação verificável: a evidência com a **DATA errada**, que se disfarça de leitura porque a medição é real — o mount responde o AGORA, não o ENTÃO.
- **«O relatório lidera, sempre»** vira **«compare os dois carimbos de commit — manifesto e relatório — e o mais recente vence»**, com tabela de cinco diagnósticos (devolução da carta 04 do FlatDrop).
- **Passo `1b`** da skill `wrap`: ordena o relatório a abrir pelo **COMMIT MAIS NOVO**, não por data de arquivo (relatório reaberto tem data nova), e confere também qualquer relatório anterior que tenha declarado **PENDÊNCIA**.
- **O campo do push** se escreve com **RESULTADO REAL**, nunca «pendente» por antecipação; se ficar pendente, o relatório se **REABRE**; e o fecho confere que nenhum `.txt` ficou **DENTRO do repo**.
- **`HYGIENE_RULES`** ganha duas regras novas: arquivo sob `.claude/` o chat entrega **INTEIRO**, para download (configuração do executor não é aplicável pelo executor); e, havendo WO no turno, **o bloco de commit é de quem aplica** e cobre tudo.
- **Modelo de WO** ganha a cláusula **«Número de checklist é DERIVADO, nunca estimado»** — as contagens previstas saem de simular o texto final da própria WO.
- A casa (`.claude/skills/wrap/SKILL.md`) recebe as mesmas cláusulas do `1b`, do resultado real, da reabertura e do fora-do-repo — sem isso o **C43** fica vermelho.
- Check **C55** novo (com prova negativa), e três cláusulas novas no **C43**.
- *Nota de método:* a i-N56 disparou três vezes nesta leva (`C33`, `C53`, `C43` reprovando por frase literal); as três asserções foram remiradas ao **efeito**, não à frase — o oposto do que a wo0102 fez. A ideia segue ABERTA.
- `KIT_VERSION 1.121.0`. **Custo de teto: zero** (C28 idêntico). `index.html` de **828.852 → 833.401** bytes. Harness **18/18, 98/98 → 99/99, 0 erros**.

## v1.120.0 — A conferência sai de quem tem o viés (wo0102, D-135)
- **Base:** `meta/analises/260820-ANALISE-a-afirmacao-verificavel.md` (opções B1, B2, E) + os nove itens do `meta/IDEAS.md` (wo0101) + `260820-2247.txt` do Mapsmith.
- **Modelo de WO** ganha o campo obrigatório **«Âncoras lidas em»**, com **recusa por quem aplica** se vier vazio — mesmo desenho do «PARE e reporte» (zero falhas medidas neste projeto): a conferência sai de quem escreveu a WO (que tem o viés) e vai para quem aplica.
- **P8** passa a tipar a afirmação verificável em três espécies — o que uma FERRAMENTA faz, o que um SÍMBOLO/arquivo contém, em que ESTADO está o mount — e a dizer que **declarar «não li» não autoriza entregar em cima**.
- **`HYGIENE_RULES`** ganha a regra do comando entregue **INTEIRO**, com o **executor NOMEADO** (o kit não tinha regra nenhuma sobre isso — só a proibição de caminho ambíguo em comando destrutivo).
- **Item Estado** do bloco de fecho passa a **começar pelo manifesto** (a exceção do «commit não legível pelo mount» chegava tarde, escrita depois da instrução) e registra que **o mount zera a data por arquivo** — conferir mudança é conferência de conteúdo, nunca de data.
- **Arquivar/Manter** vira **exaustivo**, com «Arquivar» só para o lido inteiro no turno e **prazo** para «Manter: não li».
- **Próximo comando** enunciado **cru e sozinho** na última linha do caminho verde (modelo de WO + as duas skills geradas).
- **`AskUserQuestion`** ganha o limite medido: serve para ESCOLHER, não para DISPARAR — não contorna `disable-model-invocation`.
- **Passo `1b`** na skill `wrap`: confere o relatório mais recente contra `git status`/`git log` antes de escrever qualquer coisa.
- A casa (`.claude/skills/apply-wo/SKILL.md`, `.claude/skills/wrap/SKILL.md`) recebe as mesmas cláusulas — sem isso o **C43** fica vermelho.
- Check **C53** novo (duas provas negativas), e quatro cláusulas novas no **C43**.
- `KIT_VERSION 1.120.0`. **Custo de teto: zero** — C28 idêntico (`padrao 6605/6900 · +Code 514/550 · +ASU 372/400 · compart 372/450 · combo 7491/7600`). `index.html` de **823.845 → 828.852** bytes. Harness **18/18, 96/96 → 97/97, 0 erros**.
- **Correção do carimbo (wo0103):** a constante `KIT_VERSION` tinha ficado em `1.119.0` enquanto os documentos já declaravam v1.120.0 — todo artefato gerado sairia com a versão errada. Constante corrigida e amarrada por check: o **C54** confere `KIT_VERSION` contra o topo do `CHANGELOG.md` e o cabeçalho do `STATUS.md`, nos três lugares.

## v1.119.0 — Duas coberturas declaradas separadas; o esqueleto do relatório de sonda entra como FORMA; e o verde ganha o gatilho que o campo da FK-M não tinha (wo0100, D-134)
- 2026-08-18 · harness **18/18 · 96/96**. O detalhe vive em `D-134`, no `meta/DECISIONS.md`.

## v1.118.0 — O pacote descreve bem O QUE mudar e mal COMO conduzir a mudança: número como piso, regras do merge na frente, e o menu vira botão (wo0099, D-133)
- 2026-08-18 · harness **18/18 · 95/95**. O detalhe vive em `D-133`, no `meta/DECISIONS.md`.

## v1.117.0 — Varredura muda não é varredura limpa: o pacote confere se as superfícies chegaram antes de mandar varrê-las (wo0098, D-132)
- 2026-08-14 · harness **18/18 · 94/94**. O detalhe vive em `D-132`, no `meta/DECISIONS.md`.

## v1.116.0 — Fecha a FK-M: «existência não é aptidão» ganha a metade operacional — o relatório declara qual das duas perguntas o instrumento NÃO responde (wo0097, D-131)
- 2026-08-13 · harness **18/18 · 93/93**. O detalhe vive em `D-131`, no `meta/DECISIONS.md`.

## v1.115.0 — O pacote de update era a camada que nenhuma varredura alcançava: cada projeto nascia com a cadência errada e depois recebia um pacote mandando corrigi-la (wo0096, D-130)
- 2026-08-13 · harness **18/18 · 93/93**. O detalhe vive em `D-130`, no `meta/DECISIONS.md`.

## v1.114.0 — A refinaria MANDA × RELATA tem um terceiro caso: título que define a UNIDADE do documento muda junto. E a exceção de domínio sai da disciplina e entra no instrumento (wo0095, D-129)
- 2026-08-13 · harness **18/18 · 93/93**. O detalhe vive em `D-129`, no `meta/DECISIONS.md`.

## v1.113.0 — O kit aplica a própria revogação ao próprio gerado; a sonda ganha o terceiro estado (instrumento); e amostra deixa de passar por cobertura (wo0094, D-128)
- 2026-08-13 · harness **18/18 · 93/93**. O detalhe vive em `D-128`, no `meta/DECISIONS.md`.

## v1.112.0 — O primeiro merge real do pacote expôs três defeitos nossos: carimbo ambíguo, revogação sem escopo, e um diagnóstico refutado com evidência (wo0093, D-127)
- 2026-08-13 · harness **18/18 · 92/92**. O detalhe vive em `D-127`, no `meta/DECISIONS.md`.

## v1.111.0 — A skill de fecho escreve o log; medição não é WO mas é arquivo; ler antes de sobrescrever; e a correção obrigatória para de chegar cortada (wo0092, D-126)
- 2026-08-12 · harness **18/18 · 91/91**. O detalhe vive em `D-126`, no `meta/DECISIONS.md`.

## v1.110.1 — O gerado não pode conter a linha que ele mesmo revoga: a skill `wrap` publicada parava de se contradizer, e o C43 passa a cobrar isso pela lista de revogações (wo0091, D-125)
- 2026-08-12 · harness **18/18 · 90/90** · correção, não feature. O detalhe vive em `D-125`, no `meta/DECISIONS.md`.

## v1.110.0 — As revogações alcançam o instalado: três decisões entram na lista, e a varredura do update passa a ser pelo fato, começando pelas skills (wo0090, D-124)
- 2026-08-12 · harness **18/18 · 90/90**. O detalhe vive em `D-124`, no `meta/DECISIONS.md`.

## v1.109.0 — Correspondência entre projetos vira tipo nomeado (carta), com contador compartilhado e regra de descarte; e o instantâneo de dado derivável vira regra de higiene (wo0089, D-123)
- 2026-08-12 · harness **18/18 · 89/89**. O detalhe vive em `D-123`, no `meta/DECISIONS.md`.

## v1.108.0 — Sonda e exploração entram como PAR (uma produz evidência, a outra hipótese); quem abre fecha; e o gatilho de princípio passa a ser oportunista (wo0088, D-122)
- 2026-08-12 · harness **18/18 · 88/88**. O detalhe vive em `D-122`, no `meta/DECISIONS.md`.

## v1.107.1 — O KCM é usuário do próprio kit: o instalado deixa de ficar atrás do gerado, e um check passa a vigiar isso (wo0087, D-121)
- 2026-08-12 · harness **18/18 · 87/87** · correção, não feature. O detalhe vive em `D-121`, no `meta/DECISIONS.md`.

## v1.107.0 — A conferência sai do artefato: três campos por passo, inventário declarado e não truncado, e a frase pedida de volta só cobra o que o dono sabe produzir (wo0086, D-120)
- 2026-08-12 · harness **18/18 · 86/86**. O detalhe vive em `D-120`, no `meta/DECISIONS.md`.

## v1.106.0 — O fecho de conversa em modo Code registra em vez de listar; o log do dia ganha gatilho de evento; fato relatado carrega a origem (wo0085, D-119)
- 2026-08-11 · harness **18/18 · 85/85**. O detalhe vive em `D-119`, no `meta/DECISIONS.md`.

## v1.105.0 — Vocabulário decidido pelo autor (turno x conversa); o prompt de update passa a carregar as linhas revogadas e o carimbo de modos; o modelo de WO entra no próprio `git add` (wo0084, D-118)
- 2026-08-11 · harness **18/18 · 84/84** (entra o `C40`). O detalhe vive em `D-118`, no `meta/DECISIONS.md`.

## v1.104.0 — Quinta skill do pacote narrativo: `ficha-de-choque`, para extração de acervo pré-existente e choque de continuidade (wo0083, D-117)
- 2026-08-07 · harness **18/18 · 83/83** (entra o `C39`). O detalhe vive em `D-117`, no `meta/DECISIONS.md`.

## v1.103.0 — O protocolo de update é aditivo (o merge só compara o que é novo); registro `REVOCATIONS` publicado no manifesto do pacote + carimbo de modos completo com a regra de reportar e não remover; quatro regras de higiene universais nos 18 CEREBROs; gatilho do bloco de fecho entra na tabela de eventos (wo0082, D-116)
- 2026-08-07 · harness **18/18 · 82/82** (entra o `C38`). O detalhe vive em `D-116`, no `meta/DECISIONS.md`.

## v1.102.0 — O `.claude/settings.json` gerado é JSON válido; `Write` entra no allow; o kit do Code ganha a ordem do push; `CONTINUIDADE.md` deixa de ser rotulada como snapshot (wo0081, D-115)
- 2026-08-07 · harness **18/18 · 81/81** (entra o `C37`). O detalhe vive em `D-115`, no `meta/DECISIONS.md`.

## v1.101.0 — Modelo de análise no pacote, contagem repetida no STATUS e IDEAS por ID (wo0080, D-114)
- **Base:** `IDEAS-mapsmith.md` («Feedback para o Kit», levas C e D — as duas últimas do lote de quatro).
- **Natureza nova `modelo-em-espera` no pacote de update:** guarde o arquivo; só coloque no destino se a pasta já existir ali; se não existe, o arquivo não entra e isso NÃO é pendência. Preserva a regra de que `analises/` nasce no primeiro uso.
- **`buildUpdatePack` passa a levar `meta/analises/_TEMPLATE.md`** com essa natureza, fora do `if(codeOn)` (a convenção de análise é universal aos 18 nichos).
- **Skill `/wrap`** (kit gerado e deste próprio repo) passa a mandar procurar o valor ANTIGO no `STATUS.md` INTEIRO antes de atualizar uma contagem ou um estado — não só no cabeçalho.
- **Válvula de desvio registrado** ganha o exemplo nomeado: projeto que organiza o IDEAS por status + ID estável (porque roadmap/decisões referenciam por ID) está desviando legitimamente, não regredindo.
- Check **C36** novo.
- `KIT_VERSION 1.101.0`. **Custo de teto: zero** — C28 imprime os mesmos números da v1.100.0. Harness **18/18, 79/79 → 80/80, 0 erros**. **As quatro levas do feedback do Mapsmith estão fechadas.**

## v1.100.0 — Medição delegada: quem tem o disco mede, quem tem o contexto decide (wo0079, D-113)
- **Base:** `IDEAS-mapsmith.md` («Feedback para o Kit», item 5) + evidência de campo da frente irmã (três instruções erradas em dois dias por afirmar estado de arquivo em vez de mandar medir).
- **Seção «Medição delegada» no CEREBRO dos 18:** a regra (quem tem acesso ao disco mede, quem tem contexto decide — nunca afirme estado de arquivo não lido), o formato de retorno (número cru + comando que o produziu, sem interpretação), a permissão para ler fora da raiz (`permissions.additionalDirectories`) e onde o número pousa (relatório, registro de decisões, armadilhas da WO).
- **Gatilho nas Instruções**, condicionado ao Modo Code (sem executor não há a quem delegar): `Arquivo não lido não se deduz — mande o Code medir.`
- **Modelo de WO** ganha a seção opcional `## Medicao previa` — sem âncora, sem commit, sem arquivo — só para medir na hora de aplicar.
- **Kit do Code** aprende a responder um pedido de medição: não editar, não consertar, devolver número cru + comando.
- Parentesco com a D-111: mesma doença (estado deduzido apresentado como observado), superfícies diferentes (arquivo não lido vs. arquivo que não cabe no canal).
- Check **C35** novo.
- `KIT_VERSION 1.100.0`. **Custo de teto: negativo** — `+Code` 529→**522**/550, `compart` 435→**372**/450, combo 7519→**7512**/7600 (duas linhas enxugadas pagam o gatilho novo). Harness **18/18, 78/78 → 79/79, 0 erros**.

## v1.99.0 — Degrau de saída do funil de análise, saída do CRLF e mensagem entre frentes (wo0078, D-112)
- **Base:** `IDEAS-mapsmith.md` («Feedback para o Kit», itens 4 e 5-parcial) + decisão do usuário de 2026-08-03 sobre material trocado entre frentes. Evidência de campo: Mapsmith 2026-08-02.
- **Teste (1) do funil pergunta QUEM decide:** «Quem ainda decide? O dono já decidiu o QUÊ? Então isto é execução, não análise: o par de artefatos é decisão registrada + ordem de trabalho... Análise é para quando a pergunta ainda é dele.» Preserva a frase asserida pelo C30.
- **O achado ganha endereço:** o que a leitura de uma análise abandonada descobriu de bom não se perde — vai para as armadilhas da ordem de trabalho, como risco a tratar, e não volta como pergunta ao dono. Achado sem endereço vira pergunta.
- **Modelo de WO dá a saída do CRLF:** contra o fim de linha que não casa, a saída é sempre a mesma — âncora de uma linha não tem quebra dentro; para várias linhas, ancorar em uma só e dizer se o texto novo entra antes ou depois dela.
- **Mensagem entre frentes é nota, não artefato:** vive fora do repositório enquanto serve e vai para o arquivo morto depois — sem pasta versionada.
- **Convergência independente:** a frente irmã (Mapsmith, v1.94.0, sem a wo0074) chegou ao teste «quem decide» pelo próprio caminho.
- Check **C34** novo.
- `KIT_VERSION 1.99.0`. Harness **18/18, 77/77 → 78/78, 0 erros**. Teto (C28) inalterado da v1.98.0.

## v1.98.0 — Leitura antes do trabalho: abertura de turno, carimbo Base, falsa confirmação e canal rápido (wo0077, D-111)
- **Base:** falha real de 2026-08-02 — o assistente afirmou «a wo0076 você ainda não aplicou» quatro horas depois de ela ter sido aplicada (commit `d423747`, 22:39), sem ter listado o mount uma única vez naquele turno. As Instruções já mandavam reler o mount em dois lugares; mais exortação não resolve.
- **Releitura enxuta e antes das ferramentas:** o texto nas Instruções cai de 314 para 235 caracteres, preserva a frase do C25 (`Mensagem cheia de pedidos é onde essa releitura mais falha`) e passa a valer **antes de qualquer ferramenta**, não só «antes de responder».
- **Carimbo `Base:` no item Estado:** a linha abre com o arquivo lido NESTE turno, a data que ELE declara e o commit/versão que ELE traz — porque campo de verificação genérico é inauditável (quem lê não sabe se o assistente leu ou lembrou) e uma data gerada pelo usuário ele confere num olhar.
- **Nova regra de higiene — abertura de turno:** liste o mount, leia o cabeçalho da cópia achatada se houver, confira a versão viva do artefato — um passo, antes de QUALQUER outra ferramenta, com degradação explícita para projeto sem cópia achatada. Não é cerimônia de sessão; é de turno.
- **Aviso da falsa confirmação do sandbox:** reconstruir o projeto a partir da cópia que se tem NÃO é verificação de estado — âncora que ainda casa prova que a cópia é velha, não que o trabalho está pendente; se o trabalho tivesse sido aplicado a âncora estaria morta.
- **Canal rápido:** o relatório que a execução grava em arquivo nasce no instante da aplicação; a cópia achatada exige passo manual. O relatório lidera sempre — a listagem do mount é o único lugar onde a discordância aparece.
- Check **C33** novo: carimbo `Base:` e `NESTE turno` nas Instruções dos 18 nichos; abertura de turno, degradação sem cópia achatada, distinção sessão/turno, falsa confirmação, canal vencedor e razão do carimbo no CEREBRO dos 18.
- `KIT_VERSION 1.98.0`. **Custo de teto: negativo** — C28 cai de `padrao 6638/6900 · combo 7539/7600` para `padrao 6618/6900 · combo 7519/7600` (−20 líquido).
- Harness **18/18, 76/76 → 77/77, 0 erros**.

## v1.97.0 — Anatomia do bloco gerado, metade estrutural do P11 e Arquivos Críticos no CONTEXT (wo0076, D-110)
- **`HYGIENE_RULES` ganha a anatomia declarada do bloco gerado:** cinco regras (comentário FORA do bloco; regra DENTRO; UM bloco só; bloco é o ÚLTIMO conteúdo do arquivo; os marcadores **não se citam em comentário** — a quinta decorre da terceira, mas precisava ser dita em voz alta) + duas obrigações do lado da ferramenta (recusar diante de ambiguidade em vez de adivinhar; normalizar só o próprio bloco).
- **O `.flatdropignore` gerado e o `.flatdropignore` deste próprio repo param de citar os marcadores em comentário** — descrevem a convenção em vez de reproduzi-la. **Achado:** o defeito estava vivo no `.flatdropignore` da raiz — o cabeçalho que ensinava a convenção citava os dois marcadores dentro de um comentário, o mesmo erro que a anatomia agora proíbe.
- **Princípio 11 (`consistency`) ganha a metade estrutural do rename:** já ensinava concordância de gênero/número na prosa; passa a cobrir também caminho de pasta, nome de comando e identificador, com o rename real `meta/CLAUDE.md` → `meta/CEREBRO.md` como exemplo (o exemplo «spec → WO» é impossível aqui — o C15 bane as duas strings do `index.html` inteiro, por ter nascido daquele rename).
- **`📁 Arquivos Críticos` muda de endereço:** sai do `STATUS.md` (volátil) e vai para o `CONTEXT.md` (estável) do nicho `dev` — os três prompts (Debug, Plano, Auditoria) já mandavam procurá-lo «em CONTEXT», onde a seção não existia.
- Check **C32** novo: contagem de marcadores (exatamente 1 de cada, com e sem modo Code) + presença da anatomia/quinta regra/duas obrigações/metade estrutural do P11 nos 18 CEREBROs + `Arquivos Críticos` no CONTEXT e fora do STATUS do `dev`.
- `KIT_VERSION 1.97.0`. **Custo de teto: zero** — C28 com os mesmos números de v1.96.0 (`padrao 6638/6900 · +Code 529/550 · +ASU 372/400 · compart 435/450 · combo 7539/7600`).
- Harness **18/18, 75/75 → 76/76, 0 erros**.

## v1.96.0 — Paridade dos templates de nicho, formato legado e estado do repo pelo manifesto (wo0075, D-109)
- **IDEAS.md de `dev` e `brainstorm` ganham as seções «📮 Feedback para o Kit» e «📮 Feedback para o ASU»:** os dois nichos redefinem o `IDEAS.md` universal e o override não herdava o refinamento feito depois — o CEREBRO gerado manda escrever nessas seções em três lugares diferentes, mas os overrides não as tinham.
- **`.claude/commands/*.md` deixa de ser apresentado como alternativa válida:** instalação do kit do Code e README do zip diziam «também funcionaria, mas Skills é o recomendado»; agora dizem **«formato descontinuado»**, igual ao protocolo de update já dizia — sem contradição interna.
- **Log por dia passa a acumular sessões:** a tabela de documentos do CEREBRO gerado agora explica que duas sessões no mesmo dia são o MESMO arquivo `logs/AAAA-MM-DD.md`, com `## Sessão N` para cada uma.
- **Estado usa o repo quando o manifesto o traz:** o item «Estado» do bloco de fecho passa a usar commit/branch/limpo-sujo do manifesto da cópia achatada (contrato novo do FlatDrop), quando presente, em vez de pedir — acréscimo, não substituição; mounts de versões anteriores continuam pedindo uma vez.
- Check **C31** novo, `ok (2 nichos com IDEAS proprio)`. `KIT_VERSION 1.96.0`. **Custo de teto: zero** — C28 com os mesmos números de v1.95.0 (`padrao 6638/6900 · +Code 529/550 · +ASU 372/400 · compart 435/450 · combo 7539/7600`).
- Harness **18/18, 74/74 → 75/75, 0 erros**.

## v1.95.0 — Contrapeso do gatilho de análise + relatório do Code em arquivo (wo0074, D-108)
- **Ordem invertida na seção «Análise antes do compromisso»:** os dois testes baratos (o QUÊ já está decidido? cabe em meia página?) agora vêm ANTES do gatilho que alarga — o remédio é a posição, não o texto (achado de campo do ASU, 2026-07-30: o gatilho disparou, a leitura derrubou a premissa, e o assistente continuou escrevendo mesmo assim).
- **Gatilho concreto ganha o fecho** «é uma pergunta a refazer DEPOIS de ler a fonte, não uma senha para começar a escrever» + o limite «acrescentar a um formato já extensível não é mudar o formato».
- **Cláusula de abandono nova:** abandonar no meio é desfecho legítimo — o valor está em ler a fonte, não em escrever o documento; se a leitura derrubar a premissa, o assistente para, diz o que viu e vai trabalhar.
- **Kit do Code passa a gravar o relatório de trabalho em arquivo** (`../AAMMDD-HHMM-code-<slug>.txt`, pasta-pai do repo) a cada `/apply-wo`/`/wrap`, sem precisar pedir — `CLAUDE.md`, `settings.json` (`additionalDirectories`) e as duas skills do kit. Interruptor local («apague a seção para desligar»); se a escrita for negada, avisa e segue (o relatório no chat continua sendo a entrega).
- **Dogfood:** o próprio KCM adota a regra (slug `kcm`) — testado nesta sessão, gravação funcionou de primeira.
- **`.flatdropignore`:** análises Decidida/Implementada/Abandonada/Substituída deixam de subir ao mount — só a ABERTA sobe, reincluída nominalmente na leva em que nasce.
- Check **C30** novo. `KIT_VERSION 1.95.0`. **Custo de teto:** padrão sobe 10 chars pela Edição 1 (`padrao 6638/6900 · +Code 529/550 · +ASU 372/400 · compart 435/450 · combo 7539/7600`).
- Harness **18/18, 73/73 → 74/74, 0 erros**.

## (repo) Migracao de commands para skills (wo0073, D-107)
- Os tres comandos do KCM (`apply-wo`, `check-wo`, `wrap`) migram de `.claude/commands/*.md` para `.claude/skills/<nome>/SKILL.md`, cada um ganhando `name`/`description` no front-matter e `disable-model-invocation: true` — o que faz a skill se comportar como comando explicito, sem mudar a invocacao (`/apply-wo`, `/check-wo`, `/wrap` continuam iguais).
- O kit marca `commands/` como legado desde a wo0068/D-102; esta WO fecha o dogfood pendente no proprio KCM.
- **Sem bump de versao** — nada em `src/` foi tocado, produto inalterado. `KIT_VERSION` segue **v1.94.0**. Harness **18/18, 73/73, 0 erros** (conferencia, nao requisito).

## v1.94.0 — Fecho da leva sand-land (wo0072, D-106)
- **Gaveta «Adiadas» com gatilho de volta:** o template universal de IDEAS (`narrative`) e o IDEAS próprio do `dev` ganham a seção; o `brainstorm` já tinha «Em banho-maria» e recebe só a exigência do gatilho — cada nicho no seu vocabulário, a regra cobrada é a mesma (ideia adiada sem gatilho é ideia perdida).
- **`HISTORY.md` do `dev` e do `research` ganham dois tipos de seção:** pesquisa de convenções (o que já foi investigado antes de adotar um padrão externo) e autópsia (sintoma → causa raiz → correção → como evitar).
- **Protocolo de update:** o pacote de template-update fica no mount até o merge fechar (não sai antes); se já saiu, o assistente declara a cobertura de leitura (o que leu verbatim, o que não).
- **Correção de fato:** a wo0071 errou ao dizer que `validate.js` é CRLF — são LF (`validate.js`, `build.js`, `src/niches/*.js`); só `src/index.template.html` é CRLF. Registrado no `CONTEXT.md` §7.
- Check **C29** novo, `ok (18 IDEAS · 2 HISTORY)`. `KIT_VERSION 1.94.0`. **Custo de teto: zero** — C28 com os mesmos números do padrão (`padrao 6628/6900 · +Code 529/550 · +ASU 372/400 · compart 435/450 · combo 7529/7600`).
- Harness **18/18, 72/72 → 73/73, 0 erros**. **A leva sand-land fecha aqui.**

## v1.93.0 — Teto por configuracao (wo0071, D-105)
- **O 6900 passa a valer explicitamente para a configuração PADRÃO.** Ligar um modo de trabalho tem orçamento próprio: **Code +550** sobre o padrão, **ASU +400** marginal sobre o que o Code já custa, **compartilhado 450** para as linhas que qualquer modo de trabalho liga (achado da medição: elas ficavam sem dono no modelo de dois números), **total 7.600** nos combos. Trava o **incremento**, não o total — o `G16` não muda, segue medindo só o pior caso de conteúdo.
- **Check C28 novo:** mede os 18 nichos em quatro configurações (padrão/+Code/+ASU/+Code+ASU) e imprime os cinco números a cada rodada. `C26` passa a derivar o limite de vigilância do orçamento em vez do 950 fixo.
- **O CEREBRO gerado publica os três orçamentos e o total**, lendo das mesmas constantes que o harness cobra.
- `ok (padrao 6628/6900 · +Code 529/550 · +ASU 372/400 · compart 435/450 · combo 7529/7600)`.
- `KIT_VERSION 1.93.0`. **Custo de teto: zero** — `narrative` 6628, `game` 6536, `dev` 6084, todos inalterados.
- Harness **18/18, 71/71 → 72/72, 0 erros**.

## v1.92.0 — Leva sand-land (wo0070, D-104)
- **Molde de WO novo (FK-C do sand-land):** `buildWoTemplate()` gera `meta/workorders/_TEMPLATE.md` — sobe no zip estruturado, no kit do Code e no pacote de atualização, reincluído no `.flatdropignore` gerado (`meta/workorders/*` + `!meta/workorders/_TEMPLATE.md`, nessa ordem). O `.gitkeep` da pasta some, substituído pelo modelo.
- **Seção «Técnicas específicas deste projeto» oficial no CEREBRO gerado:** começa vazia, protegida do template-update, é onde vai o conhecimento operacional que só o projeto tem — o único conteúdo que sobrevive a um rebase do kit (DEC-018 do sand-land, confirmado 2×).
- **Campo Estado distingue não-verificado de não-legível pelo canal (FK-A):** mount sem `.git` não tem `git log` para ler — «commit não legível pelo mount» + pedir uma vez, em vez de repetir a ressalva todo turno.
- **Regra da cópia ganha a contrapartida (FK-B):** o que envelhece é o estado do repo e as âncoras, não o carimbo de emissão de um artefato — documento datado no dia 27 aplicado no dia 29 continua correto.
- **Pré-requisito do ASU corrigido:** só o `INSTRUCTION_GUIDE.md` — o `PROMPT_IA.md` semeia a diretriz em projetos sem o kit e diverge da diretriz curada no CEREBRO; duas instruções concorrentes no mesmo Projeto é sorteio.
- **Recusado com argumento:** tipo de artefato novo «proposta de fase» (análise + ROADMAP já cobrem); taxonomia estendida de IDEAS (fica só a gaveta «Adiadas com gatilho de volta», leva seguinte).
- Check **C27** novo. `KIT_VERSION 1.92.0`. **Custo de teto: zero** — `narrative` 6628, `game` 6536, `dev` 6084, todos inalterados.
- Harness **18/18, 70/70 → 71/71, 0 erros**.

## v1.91.0 — Curadoria das linhas de modo (wo0069, D-103)
- **Opção (D) da análise do teto aplicada:** a linha do ASU nas Instruções, a linha de feedback do ASU e as duas linhas de `.gitignore`+README perdem a duplicação com o que o CEREBRO gerado já detalhava por completo — versão curta na Instrução, definição completa no CEREBRO, mesma arquitetura da wo0056-A. A linha do commit perde «Não pule o commit» (redundante com «ENTREGUE»).
- **Informação nova do autor muda o texto do ASU no CEREBRO:** ele aplica pela **interface** do ASU e guarda o `.yaml` fora da raiz — o trabalho do assistente termina no `.yaml` **válido**; como o usuário aplica e onde guarda não é assunto da conversa, e o CEREBRO passa a proibir inventar instrução de execução ou pasta de destino.
- Nichos acima do teto no combo Code+ASU caem de **13 para 2**; incremento dos modos cai de **1469 para 901** (Code: 779→529, ASU: 690→372). Configuração padrão: `narrative`/`game` inalterados; `dev` cai para **6084** (folga 816).
- Check **C26** novo, provando as duas pontas (curto na Instrução, completo no CEREBRO) e vigiando o incremento (limite 950).
- `KIT_VERSION 1.91.0`. Harness **18/18, 69/69 → 70/70, 0 erros**.

## v1.90.0 — Protocolo de update + gatilho da releitura (wo0068, D-102)
- **A causa 1 do erro de releitura ganha antídoto:** o gatilho de releitura do mount nas Instruções perde a lista de exemplos de sinal («já subi», «veja o txt»...) — que ensinava a esperar o sinal — e ganha «inclusive, e principalmente, quando eu não sinalizo upload» + «mensagem cheia de pedidos é onde essa releitura mais falha». Os 66 chars economizados na troca pagam a maior parte dos 82 do gatilho novo (saldo universal **+16**).
- **Os quatro modos de falha da releitura** (trabalho pedido expulsa ritual não-pedido; previsão vestida de observação; campo obrigatório preenchido de memória; regra longe do ponto onde quebra) viram item novo nas `HYGIENE_RULES` do CEREBRO gerado.
- **`_UPDATE-PROMPT` passa a pedir o estado do repo** (versão/commit) antes de comparar qualquer arquivo. **Template genérico deixa de ser candidato a substituir arquivo vivo refinado** — `CLAUDE.md`, `.claude/*`, skills e os `meta/` já especializados caem por padrão em (c); única exceção é formato descontinuado, que sempre migra (hoje: `.claude/commands/` → `.claude/skills/<nome>/SKILL.md`). A mesma regra entra no CEREBRO gerado, na seção «Ao receber um template-update do KCM».
- **Manifesto do `SPEC.md`** (nicho `dev`) passa a dizer que é modelo de spec-de-feature (Spec-Driven Development), sob demanda, e **não** o modelo das WOs.
- **Campo Estado e bloco de fecho MANTIDOS** por decisão registrada (D-102): campo autodeclaratório («não verificado nesta rodada») torna a resposta honesta mais barata que a inventada.
- Check **C25** novo. `KIT_VERSION 1.90.0`. Teto: `narrative` 6612 → **6628** (folga 272), `game` 6520 → **6536** (folga 364), `dev` 6117 → **6334** (folga 566) — a Tarefa A pagou 66 dos 82 chars do gatilho.
- Harness **18/18, 68/68 → 69/69, 0 erros**.

## v1.89.0 — Convivencia gerado x manual + fim do HUB (wo0067, D-101)
- **`.flatdropignore` gerado ganha o bloco do editor:** marcadores `# >>> flatdrop-editor` / `# <<<` — regra dentro (some no próximo salvamento do editor do FlatDrop, que reescreve o bloco inteiro), comentário fora (sobrevive), nada depois do fim (vale a última regra que casa). Corrige `logs/` → `logs/*` e entrega o par completo `meta/analises/*` + `!meta/analises/_TEMPLATE.md` (bug apontado pelo FlatDrop 0.14.0). Explica o motivo real do `pasta/*`: a poda de diretório na varredura, além da regra normativa do git puro — as duas coisas, não uma no lugar da outra.
- **Campo Estado do bloco de fecho** exige leitura feita **neste turno** e admite «não verificado nesta rodada» como resposta de primeira classe, em vez de puxar a memória (que, logo após um trabalho, é a *expectativa* de que ele foi aplicado).
- **Gatilho concreto de análise:** mudar o **formato de um artefato que outra pessoa — ou o você do futuro — vai ler ou editar** pede análise, mesmo com diff pequeno.
- **Princípio novo nas `HYGIENE_RULES`:** artefato gerado que convive com edição humana precisa enxergar o que existe fora dele, ter precedência por posição, e nunca desfazer o que não é seu.
- **`HUB.md` de infraestrutura (toolchain KCM·ASU·FlatDrop) aposentado** — parado desde 2026-07-03; as três frentes coordenam bilateralmente pelo mount e pelo «Feedback para o Kit». Contratos preservados numa subseção nova ao final da §8 do `meta/CONTEXT.md`. `buildHub()` do produto (HUB para grupos de projetos de conteúdo) **inalterado**.
- Check **C24** novo. `KIT_VERSION 1.89.0`. Teto inalterado: `narrative` 6612, `game` 6520, `dev` 6117.
- Harness **18/18, 67/67 → 68/68, 0 erros**.

## v1.88.0 — A copia nao e a fonte da verdade (wo0066, D-100)
- **Regra de higiene nova nos 18 CEREBROs gerados:** «A sua cópia não é a fonte da verdade» — vale o arquivo do repo/mount AGORA, não o que foi lido/gerado/reconstruído antes na conversa; reentregar trabalho já aplicado custa mais caro que perguntar. Vive **só no CEREBRO** — check **C23** prova que não vazou para as Instruções (custo de teto zero: `narrative` 6612, `game` 6520, `dev` 6117, todos inalterados).
- **Dogfood — duas armadilhas novas no `meta/CONTEXT.md` §7** (15: tratar a própria cópia/sandbox como o estado do projeto; 16: comparar contra a cópia versionada das Instruções em vez do painel) e duas regras no `meta/CEREBRO.md` («a cópia não é a fonte da verdade» + «a instrução viva é a do painel», consequência de `437fd39`).
- **`meta/analises/*` volta a subir ao mount** (`.flatdropignore`): análise «Em discussão» que o chat não vê no turno seguinte não é discutida, é reescrita do zero.
- `KIT_VERSION 1.88.0`. Harness **18/18, 66/66 → 67/67, 0 erros**.

## v1.87.0 — Raia do bloco de fecho + disciplina de entrega + fim dos resíduos spec (wo0065, D-099)
- **O bloco de fecho de turno ganha dono:** é da raia de **planejamento** (chat) — o `meta/CEREBRO.md` e o `CLAUDE.md`/`INSTRUCOES-DO-PROJETO.md` do próprio KCM passam a dizer isso explicitamente. Quem **executa** no Claude Code fecha com **relatório de trabalho** (o que fez, achados/desvios do texto da WO, arquivos tocados, build/validação, commit) — o `CLAUDE.md` gerado e a skill `apply-wo` do kit-Code passam a mandar relatar; `.claude/commands/wrap.md` do próprio KCM idem.
- **Duas disciplinas de entrega reforçadas nas Instruções** (lidas em toda mensagem, não só no CEREBRO): **WO nunca vai sozinha** (linha `/apply-wo <arquivo>` junto, no modo Code) e **bloco `git` parcial (só `add`) não serve** — ou os três em ordem, ou só o `commit`.
- **9 resíduos do rename `spec`→WO (wo0053)** corrigidos na prosa do template e no kit do Claude Code (o check C15 vigiava caminhos e nome de comando, não a prosa): «doc por spec», «Specs só de doc», «Ao APLICAR uma spec», rótulo `Spec: $ARGUMENTS`, etc.
- Check **C22** novo. `KIT_VERSION 1.87.0`. Teto: padrão inalterado (`narrative` 6612, `game` 6520); `dev` 6038 → **6117** (folga 783).
- **Dogfood:** guia renomeado `_GUIA-doc-por-spec.md` → `_GUIA-doc-por-wo.md`; referências corrigidas em `.flatdropignore` e `meta/CEREBRO.md`.
- Harness **18/18, 65/65 → 66/66, 0 erros**.

## v1.86.0 — Bloco de fecho v2 + higiene dos docs-âncora (wo0064, D-098)
- **Próximo** ganha a segunda parte: **(a) Ação** (a próxima coisa concreta) + **(b) Peça no próximo turno** (a frase já redigida que o usuário devolve para retomar sem reconstruir contexto).
- **Arquivar / Manter** vira **lista** (uma linha **Arquivar:**, uma linha **Manter:**), como Config recomendada e Handoff.
- Check **C19** ganha **4 asserções novas**; nenhum check novo — segue **65/65**. **Custo de teto zero** (`narrative` segue 6612/folga 288, `game` segue 6520/folga 380).
- **Dogfood corrigido:** `meta/CEREBRO.md` do próprio KCM estava na versão **pré-wo0060** (ordem Estado→Próximo→Notas e o rótulo antigo «Notas») — alinhado ao formato atual do produto.
- **Higiene dos docs-âncora:** `CLAUDE.md` (raiz, lido pelo Claude Code em toda sessão) corrigido de **17/17** para **18/18 nichos**; `BUILD.md` corrigido de 17→18 em quatro pontos e `/check-spec` (comando inexistente desde a wo0053) trocado por `/check-wo`; `meta/CONTEXT.md` corrigido de 17→18 e do vocabulário `spec`→WO em nove pontos, preservando as linhas históricas que descrevem versões passadas.
- `INSTRUCOES-DO-PROJETO.md`: ordem do bloco de fecho corrigida para **Próximo → Estado → Arquivar/Manter → Config recomendada**.
- `KIT_VERSION 1.86.0`. Bump **patch** (texto de 2 itens do bloco de fecho + 4 asserções num check existente + higiene de docs, sem seção nova nem check novo).
- Harness **18/18, 65/65, 0 erros**.

## v1.85.0 — Análise antes do compromisso no produto (wo0063, D-097)
- Seção nova **«Análise antes do compromisso»** no CEREBRO gerado dos **18 nichos**: onde (`analises/AAMMDD-ANALISE-<assunto>.md`), o que tem dentro (Status/Problema/Restrições/Opções/Recomendação/Riscos/Ponto de decisão), medir antes de propor, a análise não decide sozinha, funil e cláusula de adoção (projeto que já usa `design/`/`estudos/`/`rfc/` não é renomeado por conta própria).
- Gatilho de **145 chars** nas Instruções + linha nova na tabela «Como manter os documentos».
- `analiseFunil()`: modo Code → aponta para a **WO** (`meta/workorders/`); nicho com modelo `SPEC.md` → também aponta para a **spec de feature** (`specs/AAMMDD-<nome>.md`) quando o trabalho é de produto.
- `.flatdropignore` gerado corrigido: `meta/workorders/*` (a receita antiga excluía a pasta inteira e o `!` não reincluía nada) + bloco comentado novo para `analises/`, com a regra «modelo e guia sempre sobem».
- README estruturado ganha a linha de `meta/analises/`. Zip **não** cria `meta/analises/.gitkeep` — a pasta nasce só no primeiro uso, e o check C21 trava essa ausência.
- Novo check **C21**.
- Teto medido (nenhum nicho estoura): `narrative` 6467→**6612** (folga 288); `game` 6375→**6520** (folga 380); `dev` 5893→**6038** (folga 862); `career` 5817→**5962** (folga 938).
- **Dogfood no próprio KCM:** `.flatdropignore` da raiz libera `meta/analises/_TEMPLATE.md`; `meta/CEREBRO.md` registra as duas regras (produto ensina a análise + higiene do FlatDrop); comandos `.claude/commands/{check-wo,apply-wo,wrap}.md` atualizados (vocabulário WO, caminho `src/`, 18/18, status das análises).
- `KIT_VERSION 1.85.0`. Bump **minor** (seção nova + gatilho + check novo + correção de comportamento gerado).
- Harness **18/18, 64/64 → 65/65, 0 erros**.

## v1.84.0 — Nome do handoff nos prompts de transferência e retomada (wo0061, D-095)
- O nome `AAMMDD-HANDOFF-BRIEF.md` — antes só no CEREBRO (bloco de fecho, wo0058/wo0060) — passa a constar nos **prompts E (transferir agora) e F (retomar após transferência)**: é o prompt que manda gerar o arquivo, então é ali que a convenção evita cada projeto inventar o próprio nome.
- **Prompt E:** «Gere um **`AAMMDD-HANDOFF-BRIEF.md`** (arquivo NOVO, ...)».
- **Prompt F:** «Leia o `AAMMDD-HANDOFF-BRIEF.md` da conversa anterior».
- Fecha a nota `260720-2129` e as ideias **i-N44/i-N45**.
- `UPDATE_PROTOCOL` revisado nesta passada e mantido como está — entrega arquivo inteiro, conjunto consistente na mesma leva, higiene aplicada na montagem.
- Novo check **C20** (nome presente ≥3× no CEREBRO + prompts E/F; prompt E sem o nome antigo sem convenção de data).
- `KIT_VERSION 1.84.0`. Bump **minor** (texto de 2 prompts + check novo, custo zero de teto).
- Harness **18/18, 64/64, 0 erros**.

## v1.83.0 — WO-C: correção do bloco de fecho + poda + migração para os `meta/` (wo0060, D-094)
- **Escopo reduzido por decisão do usuário:** papéis dos arquivos ficam como estão (folgas de 862–1647 tornavam a compressão desnecessária, e custaria clareza sem ganho necessário).
- **(a) Correção do bloco de fecho da wo0058:** ordem e rótulos corretos — **Próximo** (item 1, antes do divisor) → **Estado** → **Arquivar / Manter** → **Config recomendada** (lista, uma linha por raia) → **Handoff** (por último). Bloco declarado **personalizável**: o projeto pode acrescentar linha própria para dado recorrente ou propor remover a que nunca se aplica.
- **(b) Poda do cabeçalho auto-referencial** das Instruções (explicava o documento para quem já estava lendo o documento) — **−110 chars nos 18 nichos**.
- **(c) Regra nova de migração para os `meta/`:** personalização genérica vinda do formulário de montagem preenche os arquivos de contexto e, depois de aplicada, sai das Instruções — que guardam identidade do projeto, ritual, gatilhos e disciplina de entrega.
- **Check C19 atualizado:** rótulos do array + 4 asserções novas (ordem de «Próximo», frase «não uma jaula», regra de migração, poda do cabeçalho).
- **Teto medido:** `narrative` 6612→**6467** (folga 433); `game` 6520→**6375** (folga 525); `dev` 6038→5893 (folga 1007); `career` 6049→5817 (folga 1083). Nenhum nicho estoura.
- **Enxugamento A→B→C concluído** (D-090 motor, D-091/D-093 curadoria, D-094 papéis+migração).
- `KIT_VERSION 1.83.0`. Bump **minor** (correção de comportamento + regra nova + check atualizado).
- Harness **18/18, 63/63, 0 erros**.

## v1.82.0 — Enxugamento etapa B, 2ª e última leva: curadoria dos 13 nichos restantes (wo0059, D-093)
- **68 frases curadas no campo `short`** dos 13 nichos restantes: dev (3), design (5), client (5), marketing (5), research (6), product (4), business (3), pixel (5), brainstorm (6), music (6), cuisine (7), animation (7), comics (6); `custom` não tem comportamentos próprios. Definições integrais preservadas no CEREBRO.
- **WO-B concluída:** com os 28 da wo0057, totaliza **96 frases curadas nos 18 nichos**.
- **Teto medido:** dev 6170→6038; design 6151→**5714**; client 6069→5753; marketing 5620→5439; research 6151→**5732**; product 5564→5253; business 5398→5268; pixel 5844→5453; brainstorm 5908→**5411**; music 5769→5468; cuisine 5869→**5338**; animation 5962→5617; comics 5932→5563. Nenhum nicho estoura.
- **Regra de exceção aplicada:** 19 comportamentos ficaram sem `short` por já serem mínimos (≤80 chars), mecânica da D-090.
- Os dois mais apertados seguem `narrative` (6612, folga 288) e `game` (6520, folga 380) — inalterados nesta WO.
- Registrada em IDEAS a correção pendente do bloco de fecho de turno da wo0058 (ordem e rótulos).
- Nenhum check novo — **C18 passa a reportar `ok (96 curados)`**.
- `KIT_VERSION 1.82.0`. Bump **minor** (curadoria de conteúdo em 13 nichos).
- Harness **18/18, 63/63, 0 erros**.

## v1.81.0 — Bloco de fecho de turno padronizado e condicional (wo0058, D-092)
- **Formato fixo de encerramento de turno:** Estado · Próximo passo · Notas (arquivar/manter) · Config recomendada por raia · Handoff — emitindo só as linhas com conteúdo real (linha sem conteúdo não aparece; nunca escrever «nada a arquivar» nem inventar handoff).
- **Resolve duas dores observadas:** o usuário tinha de perguntar o que arquivar; e a config recomendada vinha sem dizer para qual raia.
- **Absorve i-N44/i-N45** e o nome `AAMMDD-HANDOFF-BRIEF.md` (nota 260720) — o nome vive no protocolo de fecho, não como arquivo obrigatório no CEREBRO.
- **Custo de teto:** gatilho de 159 chars nas Instruções («Feche o turno com o bloco padrão…»); a estrutura completa fica no CEREBRO, grátis.
- **Teto medido:** `narrative` 6453→**6612** (folga 288); `game` 6361→**6520** (folga 380); `career` **5962**; `rpg` **5813** — nenhum nicho estoura.
- **Dogfood:** `INSTRUCOES-DO-PROJETO.md` e `meta/CEREBRO.md` do próprio KCM adotam o bloco, com as raias **Chat** (planejamento) e **Code** (execução).
- Novo check **C19**.
- `KIT_VERSION 1.81.0`. Bump **minor** (comportamento novo + check novo).
- Harness **18/18, 63/63, 0 erros**.

## v1.80.0 — Enxugamento etapa B, 1ª leva: curadoria de game/narrative/career/rpg (wo0057, D-091)
- **28 frases curadas no campo `short`:** `game` (9), `narrative` (6), `career` (6), `rpg` (7); definições integrais preservadas no CEREBRO.
- **Correção de expectativa:** a análise de origem projetava ~2000–2775 chars/nicho de economia; o real foi **330–518**, porque a projeção comparava com a definição integral e não com o `shortDef` (1ª frase) que já estava em uso desde antes da wo0056.
- **Teto medido:** `game` 6879→**6361** (folga 21→**539**, 25× mais espaço — a parede que bloqueava novas frentes caiu); `narrative` 6783→**6453** (folga 447); `career` 6260→**5803** (folga 1097); `rpg` 6113→**5654** (folga 1246).
- **Regra de exceção aplicada:** `narrative/no_overdoc` e `rpg/pc_center` seguem sem `short` (já mínimos; não preencher é a exceção declarada, mecânica da D-090).
- **Curadoria também corrigiu linhas que eram afirmação, não regra** (ex.: `scope_killer` dizia «scope creep é a maior causa de jogos indie não terminados»; agora diz o que fazer).
- Nenhum check novo — **C18 passa a reportar `ok (28 curados)`**.
- `KIT_VERSION 1.80.0`. Bump **minor** (curadoria de conteúdo em 4 nichos).
- Harness **18/18, 62/62, 0 erros**.

## v1.79.0 — Enxugamento etapa A: motor do campo `short` curado (wo0056, D-090)
- **Mecânica, sem mudança de conteúdo:** instala o motor do enxugamento das Instruções — nenhum nicho tem `short` preenchido nesta etapa; saída dos 18 nichos byte-idêntica.
- **Comportamento de nicho ganha campo opcional `short`** (4º elemento do array, ou chave do objeto), com **precedência nas Instruções** sobre o corte automático (`shortDef`, 1ª frase, teto 180 chars).
- **`buildClaudeMd` (CEREBRO) inalterado:** segue emitindo a definição completa — a curadoria nunca perde informação, só decide o que fica sempre à vista.
- **Regra de exceção embutida na mecânica:** comportamento sem `short` mantém o corte automático — não preencher é a forma de dizer «este fica como está».
- **Achado que corrigiu a análise de origem:** as Instruções já cortavam pela `shortDef()` — o ganho não vem de *cortar*, vem de **curar** a frase que sobra (isso é a etapa B, parqueada).
- Novo check **C18** (motor instalado + contrato: nada some das Instruções, definição completa no CEREBRO, `short` comprime de fato) — reporta **0 curados** nesta etapa.
- `KIT_VERSION 1.79.0`. Bump **minor** (mecânica nova + check novo).
- **Teto:** custo zero — `game` inalterado (6879/6900, folga 21); nenhum nicho muda de tamanho.
- Harness **18/18, 62/62, 0 erros**.

## v1.78.0 — Auto-refino das Instruções vira dever proativo (wo0055, D-088/D-089)
- **Bloco «Refino das Instruções do Projeto» (G19) ganha dever proativo com gatilho:** o projeto deve propor o refino por conta própria — no fim da primeira sessão de trabalho real e, depois, a cada sinal de atrito (regra repetidamente descumprida, instrução que nunca se aplicou, atrito recorrente). Não mais conhecimento passivo à espera de pedido.
- **Liberdade de promover regra a texto integral:** o projeto decide o que é crítico o bastante para sair da forma curta e voltar ao texto completo nas Instruções — orçamento administrado por ele; encolher não é a meta.
- **Feedback ao kit como desfecho legítimo:** atrito sem solução local vira registro em `IDEAS.md`, não desculpa para não refinar.
- **`meta/analises/` confirmado (D-089)** como padrão RFC/design doc — campo **Status** e elos cruzados (análise → WO/spec → D-0XX); modelo novo em `meta/analises/_TEMPLATE.md`. Regra de proporção: só para mudança não-trivial.
- **Pré-condição do enxugamento das Instruções:** sem este dever, entregar Instruções mais curtas seria só perda; com ele, é troca de peso genérico por peso relevante.
- Novo check **C17**. `KIT_VERSION 1.78.0`. Bump **minor** (dever proativo novo no G19 + check novo).
- **Teto:** custo zero — `game` inalterado (6879/6900, folga 21); nenhum nicho muda (mudança 100% CEREBRO).
- Harness **18/18, 61/61, 0 erros**.

## v1.77.0 — SDD leve nos nichos dev e game (spec0054, D-087)
- **`dev` ganha o modelo `SPEC.md`** (opcional): problema, critérios de aceite (verificáveis), decisões de design, fora de escopo, passos — copiar para `specs/AAMMDD-nome.md`, uma por feature.
- **Prompt J (dev) e prompt H (game) exigem critérios de aceite:** «Planejar uma feature ou fase» e «Projetar / revisar uma mecânica» passam a pedir critérios de aceite verificáveis/observáveis antes de codar/implementar.
- **`game` NÃO ganha arquivo novo:** o teto medido não comporta (6976 > 6900, folga de só 21 chars); o reforço vai no prompt (custo zero no teto) — o nicho já tem `MECANICAS.md` como spec de mecânica.
- **Princípio `analyze` ganha cláusula de ambiguidade:** pedido ambíguo ou de escala de feature expõe lacunas e o que foi assumido ANTES de construir; tarefa pequena continua sendo fazer, não levantar bandeira. Cresce só o CEREBRO (custo zero nas Instruções).
- Importada a **espinha** do SDD (Spec-Driven Development), não a cerimônia: sem `constitution.md` separada, sem CLI, sem 6 arquivos por feature.
- Novo check **C16**. `KIT_VERSION 1.77.0`. Bump **minor** (comportamento novo em 2 nichos + princípio universal + check novo).
- **Teto:** `dev` 6011/6900 (era 5835, folga 889); **`game` 6879/6900 inalterado (folga 21) — nada novo cabe até enxugar as Instruções**.
- Harness **18/18, 60/60, 0 erros**.

## v1.76.0 — `spec` vira **Work Order (WO)** — vocabulário (spec0053, D-086)
- **⚠️ Mudança de vocabulário — os projetos-filhos vão precisar adotar.** O artefato de aplicação Chat→Code deixa de se chamar «spec» e passa a ser **Work Order (WO)**: nome `AAMMDD-woNNNN-desc.md`, pasta `meta/workorders/`, comandos `/check-wo` e `/apply-wo`, skill `apply-wo`. «Spec» fica reservado para a **spec-de-feature do SDD** (spec0054). Motivo: o que chamávamos «spec» é uma **instrução de aplicação** (edições exatas para um agente), não uma spec.
- **Gerador (`src/index.template.html`):** caminho `meta/workorders/`, comando `apply-wo`, identificador JS interno `applyWo`, padrão `AAMMDD-woNNNN-desc.md` e a prosa do fluxo («o chat entrega uma WO; o Code aplica»).
- **Sem find-replace cego:** preservados palavras pt-BR com «spec» (`específico`, `especial`… = 20), CSS `aspect-ratio` (3) e os comentários históricos `(specNNNN)` (14).
- **Dogfood:** o próprio KCM adota o WO — pasta `meta/specs/` → `meta/workorders/` (git mv, histórico preservado), comandos `.claude/commands/{check,apply}-wo.md`, `CEREBRO.md` e `INSTRUCOES-DO-PROJETO.md` com glossário «WO vs Spec». WOs antigas mantêm o nome; a numeração segue (próxima `wo0054`).
- Novo check **C15** (trava o rename **e** as três armadilhas); **G7** acompanhou o rename. `KIT_VERSION 1.76.0`. Bump **minor** (vocabulário + check novo).
- **Teto:** nenhum nicho estoura; **`game` segue em 6879/6900 (folga 21) — a vigiar**.
- Harness **18/18, 59/59, 0 erros**.

## v1.75.0 — Adesão ao ritual: mount-check por turno + memória×mount + fix vazamento ASU (spec0052, D-085)
- **C-a (P8 `check_before_ask`, só CEREBRO — sem teto):** o princípio universal ganha a lógica **mount-por-turno incondicional** — revisar o mount a CADA turno (novos `.txt`, `_MANIFEST`, arquivos mudados) antes de responder, **sem** depender de sinal do usuário (um «continuar», uma correção ou uma reclamação também pode vir com o mount atualizado) — mais a **comparação memória × mount**: nem tratar o mount como verdade absoluta nem confiar só na memória; se divergem, é provável atualização (estuda); se o mount bate com a memória mas o usuário afirma ter aplicado algo ausente, faz o que dá e AVISA («o mount não parece atualizado com X»), em vez de inferir cegamente ou regenerar. Origem: relatório 260722 (projetos ao vivo ignorando o ritual).
- **C-b (+81 chars em todos os nichos):** gatilho curto no ritual das Instruções (a superfície lida todo turno): «reveja o mount a cada turno».
- **C-c:** fim do **vazamento da nomeação ASU no modo Code** — a linha «Nomes padronizados» só cita `AAMMDD-asuNNNN.yaml` quando o modo ASU está ligado.
- **Dogfood:** as mesmas correções nos arquivos próprios do KCM (`INSTRUCOES-DO-PROJETO.md` item 4 + `CEREBRO.md` item 8).
- Novo check **C14**. `KIT_VERSION 1.75.0`. Bump **minor** (comportamento novo no CEREBRO/Instruções + check novo). **NÃO inclui** o «padrão de nome de spec nas Instruções» (o nome «spec» muda na spec0053).
- **Teto:** nenhum nicho estoura; **`game` em 6879/6900 (folga 21) — o mais apertado, a vigiar**.
- Harness **18/18, 58/58, 0 erros**.

## v1.74.0 — E-ASU (ASU não cobre binários) + B6 (Retcon no CONTINUIDADE) (spec0051, D-084)
- **E-ASU:** a seção «Saída de código via ASU» do CEREBRO passa a ensinar que o ASU opera **só em arquivos de texto** (patch por âncora) e **não cobre `.docx`/`.xlsx` nem outros binários** — um documento Word ou planilha sai inteiro para baixar, nunca como instrução ASU. Vale para qualquer nicho que use ASU. Origem: o KCM é quem ensina a usar o ASU (análise 260716 §E, decisão do usuário 260717-1313.txt).
- **B6:** o template do `CONTINUIDADE.md` da narrativa ganha a seção **opcional «Retcon»** (antes de «Inconsistências encontradas e resolvidas»): quando uma reescrita muda um fato canônico, a memória factual guarda só a **verdade atual**; o histórico da mudança (o que era antes, por que mudou) vai para ENREDO.md (trama) ou DECISIONS.md (craft). Enxuta de propósito — sem a tabela de «fontes brutas».
- **§D (modo de migração/extração) descartado:** não precisa de modo — era organização + script Python mal-implementado + leitura incompleta de caminhos, não uma lacuna de comportamento do kit.
- Novo check **C13**. `KIT_VERSION 1.74.0`. Bump **minor** (comportamento novo no CEREBRO/template + check novo).
- **Teto:** narrativa **inalterada** (6702 — ambas as mudanças são CEREBRO/template, fora das Instruções).
- Harness **18/18, 57/57, 0 erros**.

## v1.73.0 — Nomes com opções fundamentadas na ficção (spec0050, D-083)
- **C2 resolvido como comportamento de ficção, não universal** (análise 260716 §C, decisão do usuário 260717-1313.txt): dev/produto já resolvem com nome temporário e naming universal conflitaria com P2; o alvo é a ficção (muitos personagens/lugares, nomes temporários ruins que o autor quer trocar).
- **Narrativa:** a regra «nomear vem com 2–4 opções fundamentadas» sai do bloco Direção Criativa e passa a valer em **ambos os modos**, enriquecida — uma recomendação por opção, não precisa ser menu formal, nome temporário que valha manter é sinalizado (com alternativas mesmo assim).
- **game/rpg/comics:** novo behavior `naming` (mesmo caso: elenco e mundo com muitos elementos nomeáveis) — 2–4 opções fundamentadas, recomendação curta por opção, honra nome temporário.
- Extensão a **music/design/animation descartada** (naming lá é raro/próximo do dev); **§C da análise fechada por completo**. Novo check **C12**. `KIT_VERSION 1.73.0`.
- **Teto:** narrativa **inalterada** (6702 — o enriquecimento cresce só o CEREBRO); game 6798 (folga 102, o mais apertado — vigiar), rpg 6032, comics 5692 (todos < 6900).
- Harness **18/18, 56/56, 0 erros**.

## v1.72.0 — Universais da base: leva C (spec0049, D-082)
- **C1 — `cadence` ganha «pedido composto»:** quando vários pedidos vêm numa mensagem, enumerar as partes, executar o que não bloqueia e parar só na decisão que de fato trava (não deixar um pedido soterrar os outros nem transformar tudo em pergunta).
- **C4 — `consistency` ganha a armadilha de gênero em rename:** ao renomear um termo por busca-e-troca, conferir a concordância (gênero/número) no entorno (FIX-003 do projeto Rascunho: «o Assentamento» → «a Consolidação» sem ajustar artigos/adjetivos quebra o texto).
- **C5 — bloco «Refino das Instruções» (G19) ganha a sincronia Instr↔CEREBRO:** ao mexer no CEREBRO, checar se as Instruções curtas ainda batem e propor alinhar/regenerar a versão curta se divergirem.
- Todos crescem **só o CEREBRO** — teto dos 18 **inalterado** (a linha comprimida dos universais nas Instruções usa só o `label`, não a descrição). Nenhum princípio novo: **G2 segue 13**. `KIT_VERSION 1.72.0`. Novo check **C11**.
- **C3 (ideias do autor como conselho) já era coberto por P1 «Analisa antes de aceitar»** — não entra. **C2 (2–4 opções para nome) NÃO promovido a universal** (não se aplica a nichos não-criativos; conflita com P2) — fica para eventual passada nos criativos.
- IDEAS: §C (C1/C4/C5) INCORPORADA; C2 parqueada; C3 coberta por P1; B6/B7/D/E seguem abertos.
- Harness **18/18, 55/55, 0 erros**.

## v1.71.0 — Refino do nicho Narrativa a partir de feedback de 4 projetos reais (spec0048, D-081)
- **B1 — `checagem-continuidade`, 5 erros nomeados novos:** (1) **narração que hedgeia o próprio POV** (o personagem-foco sempre sabe o que ELE fez/disse/quis; incerteza só sobre o OUTRO); (2) **vazamento de familiaridade cedo demais** (capítulo-ponte pós-marco com linguagem de intimidade insustentável no tempo curto — variante temporal do capability bleeding); (3) **transição ausente disfarçada de economia** (cena nova sem a frase mínima de ambientação); (4) **eco não verificado** (mudar um fato canônico sem buscar as reafirmações parafraseadas nos outros arquivos; regra-mãe: fonte única, eco citado); (5) **craft afirmado sem verificação** (regra de ofício apresentada como consenso sem confrontar a prática — é o P13 dentro da escrita).
- **B2 — `escrita-serial`, passo PRÉ «a cena já existe?»:** antes de escrever, checar se a cena não foi já escrita e aprovada em algum arquivo do Projeto (reler o capítulo anterior não substitui a busca).
- **B3 — `escrita-serial`, bloco «processando notas de revisão do autor»:** interpretar antes de transcrever (não colar; separar cena × entendimento; nota longa = processar por inteiro; não dramatizar mecânica na ação).
- **B4 — gatilho «concluída OU revisada»:** a revisão de capítulo existente dispara o mesmo gatilho triplo (linha do `triggersExtra`, que vive no CEREBRO, + heading na `checagem-continuidade`).
- **B5 — `textura-mundo`, «eco físico vs. eco comportamental»:** para o reconhecimento tardio de parentesco/identidade, plantar os dois canais e deixar o comportamental (invisível) fazer o trabalho.
- Cada item vem de um FIX real de projeto em produção (análise 260716 §B): My Little Lady FIX-005/006/007/008, My mother FIX-001/DEC-007, I will die (princípios 21-23), P13. Teto **inalterado** (skills/CEREBRO); `N[narrative]` segue em 6702/6900. `KIT_VERSION 1.71.0`. Novo check **C10** (`triggersExtra` conferido no CEREBRO, não nas Instruções).
- IDEAS: §B (B1–B5) INCORPORADAS; B6/B7/C/D/E seguem abertos.
- Harness **18/18, 54/54, 0 erros**.

## v1.70.1 — Doc-âncora por nicho (`anchorDoc`) + fim do choque `CONTEXT` + G25 (spec0047, D-080)
- **i-N53 (D-080):** o resolvedor do «doc de contexto» deixa de adivinhar o arquivo-âncora por **regex de nome** (`/CONTEXT|PROJETO|JOGO|OBRA|PRODUTO|CONCEITO|TEMA|SÉRIE|SERIE/i`). Cada nicho **declara** `anchorDoc`; `buildInstr` e `buildClaudeMd` preferem a declaração e só caem na regex como retaguarda. Corrige a omissão do âncora no ritual (Instruções E CEREBRO) de **4 nichos** que a regex não casava — narrative/`BIBLIA.md`, marketing/`MARCA.md`, pixel/`ESTILO.md`, rpg/`MUNDO.md`, onde o ritual pulava o arquivo em torno do qual o nicho é construído. `custom` declara `anchorDoc:null` («sem âncora» explícito). Corrige também o **choque `CONTEXT`**: duas linhas do modo ASU e o `CLAUDE.md` do kit-Code deixam de cravar o literal `CONTEXT`/`CONTEXT.md` (arquivo inexistente em nichos como a narrativa) — viraram genéricas («o doc de contexto estável do projeto»). `KIT_VERSION 1.70.1`. Novo check **G25** (ritual cita o âncora de todo nicho; Instruções nunca citam um `.md` inexistente — testado com ASU on/off).
- IDEAS: i-N53 nascida e FECHADA.
- Harness **18/18, 53/53, 0 erros**.

## v1.70.0 — Prompts C/D mode+entrega-aware, `_MANIFEST` na retomada e `KIT_VERSION` exposto (spec0046, D-078/D-079)
- **i-N42 (D-078):** os prompts universais de setup deixam de ser cegos a modo e a formato de entrega. **Títulos** explícitos (a confusão que a ideia corrige): **C** «Começar um projeto do zero com o KCM» e **D** «Adotar o KCM num projeto já em andamento» — o eixo (projeto novo × projeto que já existe) fica no próprio rótulo. Os corpos ganham ramos `codeModeOn()` (repo é a verdade: árvore + commit em C; acrescenta, não reescreve, em D) e `asuModeOn()` (adoção sai como instrução `.yaml`; arquivos novos, inteiros). O **D** detecta `_MANIFEST.md` (pacote estruturado — download ↓ do KCM ou FlatDrop): lê pelo mapa, **não regenera o que já existe**; o **F** (retomada) começa pelo `_MANIFEST.md` antes de deduzir caminhos. Texto-guia da view Prompts reescrito (explica A–F). Nenhuma lógica de detecção nova — reusa a consciência que já vivia no CEREBRO. Novo check **G23**.
- **i-N10 (D-079):** o produto ganha `KIT_VERSION = "1.70.0"` (fonte única de versão, logo após `INSTR_TETO`). O rodapé da coluna esquerda mostra `Dev · v1.70.0` (antes um `v1` cravado); o helper `kitStamp()` carimba os READMEs (skills, kit do Code) e os demais downloads passam a citar `v${KIT_VERSION}` (Templates, estrutura de arranque, rodapé do `INSTRUCOES-DO-PROJETO`); o `_UPDATE-MANIFEST` ganha `- Kit: v1.70.0`. Espelha o que a spec0045 fez com `INSTR_TETO`. Novo check **G24**. **A partir daqui, todo bump de versão mexe em `KIT_VERSION`** (i-N50).
- IDEAS: i-N42 e i-N10 FECHADAS; i-N50/i-N51/i-N52 registradas.
- Harness **18/18, 52/52, 0 erros**.

## v1.69.0 — Contador de instrução na UI com `INSTR_TETO` como fonte única + CHANGELOG reconstruído (spec0045, D-076/D-077)
- **i-N46 (D-076):** o produto ganha a constante `INSTR_TETO` (6900) — antes o teto vivia cravado em **três literais `6900`** no `validate.js` (assert do check `N`, teto do career, rótulo do check `N`). UI e harness agora leem da constante; os três literais migraram (`grep 6900 validate.js` vazio), então mudar o teto num só lugar move UI + os checks juntos. Novo elemento na saída, ao lado de «Copiar»: contador «5754 / 6900 (83%)» que reage a cada chip marcado — verde até 90%, âmbar de 90–100%, vermelho cheio acima; na aba CEREBRO vira «CEREBRO · sem teto» (lido sob demanda, sem teto). Novo check **G22** (INSTR_TETO exposto + a UI lê dele).
- **i-N47 (D-077):** corpo do CHANGELOG reconstruído — v1.54 a v1.66 (12 entradas, a partir do DECISIONS/STATUS) preenchem o buraco entre v1.53.0 e v1.67.0. Registrado o salto real de numeração: **não existe v1.64.0** (v1.63.0 → v1.65.0).
- Harness **18/18, 50/50, 0 erros**.

## v1.68.1 — Paleta unificada dos 18 nichos: uma cor principal por nicho (spec0044, D-074/D-075)
- **D-074 — card == página:** o KCM tinha **duas fontes de cor por nicho** sem nada obrigando-as a concordar — `cardColor` (tela de escolha, `src/niches/<id>.js`) e `html[data-niche="<id>"]{ --amber }` (página, `src/index.template.html`). Onze nichos divergiam e o `career` **não tinha bloco `[data-niche]` nenhum**, herdando o âmbar do dev (a causa raiz do bug «carreira igual ao dev»). Agora há **uma cor principal por nicho**: o template ganha o 18º bloco `[data-niche="career"]` (novo, depois de `business`) e 11 `cardColor` foram realinhados à cor da página, com os matizes **redistribuídos** para dar separação real — pixel lima `#a3e635`, música ciano `#22d3ee`, cozinha laranja `#f97316`, animação índigo `#818cf8`, HQ fúcsia `#e879f9`, game esmeralda `#34d399`, rpg vermelho `#ef4444`, negócios bege `#d4b896`, narrativa azul `#7aa2f7`, marketing coral `#f87171`, brainstorm amarelo `#fbbf24`. Nenhuma cor principal repetida; cada nicho mantém a leitura semântica que já tinha.
- **G20/G21 — travam a invariante:** **G20** lê o `--amber` do CSS do `index.html` e exige `cardColor == página` em todos os nichos — nicho novo sem bloco `[data-niche]` agora **quebra o harness** em vez de herdar em silêncio (era o check que faltava desde sempre). **G21** proíbe cor principal repetida entre nichos.
- **D-075 — `.gitattributes`:** fixa LF no `.githooks/pre-commit` (`* text=auto`, `.githooks/pre-commit text eol=lf`, `*.sh text eol=lf` + `git add --renormalize`), evitando *bad interpreter* num clone novo com `core.autocrlf=true`.
- IDEAS: i-N49 FECHADA.
- Harness **18/18, 49/49, 0 erros**.

## v1.68.0 — Refino de instrução pela própria conversa, hook de pré-commit e `/check-spec` (spec0043, D-072/D-073)
- **CEREBRO (D-072, i-N48):** nova seção «Refino das Instruções do Projeto». As Instruções são lidas em toda mensagem, então a versão do kit é um **ponto de partida genérico** que o projeto deve encurtar e especializar **sem perder processo**. Seis regras: cortar o que não se aplica, especializar o que se aplica, **não confundir encurtar com esquecer** («mover é barato, apagar é caro» — regra que já evitou erro real, e está no DECISIONS, some ao CEREBRO em vez de sumir), não inchar, uma regra por linha no imperativo, **teto de ~6.900 caracteres** (dizer o tamanho antes/depois) + **registrar** toda mudança em DECISIONS e «Feedback para o Kit» no IDEAS. Novo check **G19**.
- **i-N38 — hook de pré-commit:** `.githooks/pre-commit` bloqueia qualquer commit que toque o produto (`src/`, `index.html`, `build.js`, `validate.js`, `build-manifest.json`) sem **build + harness verdes**, e garante que o `index.html` commitado é o do build atual. Bypass consciente por `git commit --no-verify` (emergência, não rotina). Liga-se por `git config core.hooksPath .githooks` (não viaja no clone; documentado no BUILD.md).
- **i-N39 — `/check-spec`:** comando read-only que, antes de aplicar uma spec, confere âncoras (0 = morta, 2+ = ambígua), pré-requisitos (versão/commit/árvore limpa/colisão de arquivo novo) e o estado verde do repo — não edita, não builda, não commita. Ciclo da spec agora: `/check-spec → aplicar → build → validate → commit`.
- IDEAS: i-N38/i-N39/i-N48 FECHADAS; i-N49 (paleta unificada dos nichos = spec0044) registrada.
- Harness **18/18, 47/47, 0 erros**.

## v1.67.1 — Correções do career, SO no modal, engine/fase na aba Nicho, teto real no harness (spec0042, D-070/D-071)
- **career:** cor do card `#84cc16` (lima, colidia com o âmbar do dev na grade) → `#4ade80` (verde inequívoco); **Área-alvo** vira `chips` (múltipla escolha) e amplia de 7 para 16 opções (transição de área é marcar duas); **Fronteiras** amplia para 13 opções (inclui `scopecreep`); hero do card genérico (não conta mais a vida do autor).
- **i-N36 fase C fechada:** o seletor de SO (`#g-os`) sai do painel esquerdo e vai para a seção «Ambiente» dentro do modal ⚙, antes da aba Nicho. JS inalterado (mesmo id/wiring/restore); DOM antes do `<script>` final (D-059).
- **game:** `engineSel` e `phase` ganham `panel:"modal"` → renderizam na aba Nicho do modal (muda só onde, não o que sai; `phase` segue na linha Estágio do `buildInstr`).
- **Harness:** o check de chips (FIX-004) estava **vácuo** (lia `norm.groups`, sempre `undefined` no formato normalizado `.items`) — corrigido, com assert de não-vazio. **D-070:** dois orçamentos de instrução — base ≤ 6900 (inalterado) e **pior caso ≤ 7600** (novo **G16**, todos os chips/multi marcados), porque o teto nunca fora medido sob escolha do usuário (narrative 7174, career 7009, game 6978 já furavam 6900). Novos checks **G17** (SO no modal + D-059 + engine/fase com panel:modal) e **G18** (chips do career amplos).
- IDEAS: i-N46 (contador de caracteres da instrução na UI), i-N47 (reconstruir o CHANGELOG v1.54–v1.66).
- Harness **18/18, 46/46, 0 erros**.

## v1.67.0 — Nicho `career` (Carreira & Trabalho), o 18º nicho (spec0041, D-069)
- Primeiro nicho de conteúdo novo desde o ciclo de refino de modos. Tese em cadeia: **fato datado + prova** (`EVIDENCIAS.md`, append-only) → **competência com lastro** (`DOSSIE.md`, derivado; toda linha aponta para um EV-xxx) → **artefato** (currículo/pitch/portfólio que nunca afirma o que não prova). Em paralelo `SITUACAO.md` mantém o **contratado × real** (linha do tempo do escopo, com data/quem-pediu/prova) e `DECISIONS.md` registra o porquê **com o melhor contra-argumento na mesa**.
- 6 behaviors: `evidence_first`, `scope_ledger`, `benchmark_sourced`, `counterargue_before_irreversible`, `mine_projects`, `vent_is_not_fact`. Campo **Fronteiras** no builder. Regra de privacidade: projeto do usuário versiona local/privado (nunca publica salário, terceiros ou dados da empresa); o template é público.
- Topbar `momentSel` (select) + `frentes` (multi, modal); 10 templates (CONTEXT/EVIDENCIAS/DOSSIE/SITUACAO/MERCADO/PLANO/ESTUDO/DECISIONS/STATUS/LOG-TEMPLATE); 6 prompts extras (G–L: minerar projeto, radiografia do escopo, faixa com fonte, conversa difícil, currículo com lastro, decidir).
- Template: marcador do módulo, hero `.hero-career` (dossiê/evidência), `NICHE_CODE` (CARR), CSS responsivo; `build-manifest.json` com 18 módulos.
- Harness: novo check **G15** (behaviors-chave + arquivos do dossiê + campos de topbar chegando ao `buildInstr` sob o teto 6900); G1 subiu para 18 nichos; linha final deixou de ser hardcoded. `N[career]` em 6179/6900.
- 7 análises antigas renomeadas para `AAMMDD-ANALISE-*.md` em `meta/analises/`; IDEAS: i-N42 reescrita + i-N43/44/45 novas.
- Base: `meta/analises/260713-ANALISE-NICHO-CARREIRA.md`.
- Harness **18/18, 43/43, 0 erros**.

## v1.66.0 — Prompts de transferência mode-aware; fim do "regenerar os meta no chat" (spec0040, D-068)
- **O achado:** os prompts A–F eram o último subsistema **mode-blind** do KCM. O prompt **E** («Conversa pesada — transferir agora») mandava *"gere todos os arquivos de contexto… o conteúdo COMPLETO de cada um"* — regenerar os meta grandes no pior momento da conversa. Isso já causara perda documentada (num projeto consumidor, uma regeneração do `IDEAS.md` comeu 33 bullets), é destrutivo no modo Code (repo é a verdade + Code faz append → dois escritores) e contradiz o CEREBRO no modo ASU (edições saem por `.yaml`).
- **Correção:** **E e F viram mode-aware.** E passa a gerar o **HANDOFF-BRIEF** (arquivo novo, atalho de arranque — não a memória) e trata o contexto por modo: Code → **não regenerar**, listar o append e exigir commit/push; ASU → edições por `.yaml`; vanilla → **só os arquivos que mudaram** + higiene P12; grupo → empilha o HUB. F vira **ritual de retomada** com precedência explícita: **os arquivos vencem o brief**.
- `PROMPTS_BASE` exposto no SHIM; novo check **G14** trava a regressão (E/F cientes de modo, brief não vence os arquivos).
- Prompts C/D (setup do projeto receptor) ficam para depois — viram a i-N42.
- Harness **17/17, 41/41, 0 erros**.

## v1.65.0 — FIX: ignores faltavam no pacote de atualização (spec0039, D-067)
- **Bug (achado pelo usuário):** `buildUpdatePack` (Fase A do Modo Atualização) empacotava `meta/*`, CEREBRO, INSTRUCOES, skills e kit-Code, mas **não incluía** o `.gitignore` nem o `.flatdropignore` que o download estruturado já gerava. Um projeto que se atualizasse pelo pacote nunca recebia melhorias nesses dois arquivos.
- **Correção:** os dois ignores passam a ser somados sempre, antes do manifesto, reusando `structuredGitignore`/`structuredFlatdropignore` (natureza `template`, nomes planos `gitignore__template-update` / `flatdropignore__template-update`). Downloads granulares seguem só com conteúdo.
- Novo check **G13** trava a presença dos ignores no update-pack.
- Harness **17/17, 40/40, 0 erros**.

## v1.63.0 — Modo Atualização Fase C: gatilho `UPDATE_PROTOCOL` no CEREBRO; fecha a i-N40 (spec0038, D-066)
- `buildClaudeMd` ganha uma seção **incondicional** «Ao receber um template-update do KCM», inserida antes de «Regras de higiene» — vale para **todo** projeto gerado, ligado ou não a modos. É a versão condensada e permanente do prompt da Fase B: ensina a IA-alvo a reconhecer o sufixo `__template-update` + o `_UPDATE-MANIFEST.md` e a rotina **comparar → reportar → nunca-sobrescrever** (novidade útil que falta · choque lado a lado, o usuário decide · o que o projeto tem e o template não cobre). Itens `fusao` (CEREBRO, INSTRUCOES) pedem merge proposto, nunca substituição cega.
- Novo check **G12** trava a presença (`template-update` + regra de não-sobrescrever + distinção `template`/`fusao`).
- **Fecha a i-N40 (Modo Atualização): Fases A + B + C completas.**
- Harness **17/17, 39/39, 0 erros**.

## v1.62.0 — FIX: CEREBRO/INSTRUCOES faltavam nos downloads; fonte única `generatedContextFiles` (spec0037, D-065)
- **Bug (do usuário):** CEREBRO e INSTRUCOES são **gerados** e não vivem em `contextFiles`, então `downloadZIP` / `downloadAllTemplates` / `downloadStructuredZIP` saíam sem eles — o download estruturado vinha sem `meta/CEREBRO.md`.
- **Correção:** helper `generatedContextFiles` vira a **fonte única** (CEREBRO → `meta/`, INSTRUCOES → raiz), consumida pelos três caminhos de download.
- Novo check **G11** trava a regressão.
- Harness **17/17, 38/38, 0 erros**.

## v1.61.0 — Modo Atualização Fase B: `buildUpdatePrompt` + UI (botão ↻ → `<dialog>` de duas saídas) (spec0036, D-064)
- `buildUpdatePrompt(niche)` monta o **disparo humano** que a conversa-alvo executa: compara cada arquivo do pacote com o vivo equivalente e **reporta** (novidade útil · choque lado a lado · o que o template não cobre); nunca sobrescreve conteúdo vivo por template vazio; itens `fusao` pedem merge. **Regra dura: o prompt jamais contém blocos de diff** — é orientação, não uma lista de edições para colar.
- `downloadUpdatePack()` zipa (JSZip) o pacote achatado + `_UPDATE-MANIFEST.md` + `_UPDATE-PROMPT.md` como `<nicho>-template-update.zip`. UI: botão **↻** (`#act-upd`) no cluster de ação abre `<dialog id="upd-dialog">` com a linha de status dos modos ligados no momento do clique e duas ações (baixar zip / copiar prompt). O `<dialog>` fica **antes do `<script>`** (lição D-059).
- Novo check **G10** trava a regra dura (prompt não vazio, com rotina de comparação e de não-sobrescrever, e **sem** bloco de código).
- Harness **17/17, 37/37, 0 erros**.

## v1.60.0 — Modo Atualização Fase A: motor `buildUpdatePack` (achatado + afixado + manifesto) (spec0035, D-063)
- Motor da i-N40: `buildUpdatePack` monta o pacote de atualização de um projeto KCM existente — arquivos **achatados** e **afixados** (`__template-update`) + `_UPDATE-MANIFEST.md`, com natureza `template`/`fusao`. Resolve a colisão real: `downloadZIP` já achatava+afixava os `meta/*.md`, mas skills/kit-Code saíam em subpastas sem afixo, colidindo quando o Projeto do Claude achata tudo (vários `SKILL.md` iguais).
- Novo check **G9**; Fases B (prompt + UI) e C (gatilho no CEREBRO) vêm nas specs seguintes.
- Harness **17/17, 36/36, 0 erros**.

## v1.59.0 — Campos de nicho entram na saída; bloco "Contexto do projeto" no `buildInstr` (spec0033, D-061)
- **Achado:** campos de nicho como `genreSel`/`engineSel`/`phase` eram preenchidos na UI mas **não moldavam a saída** — o gênero multi da spec0032 era só cosmético. `buildInstr` ganha um bloco **«Contexto do projeto»** que injeta os campos de topbar/builder preenchidos, guardado por presença de valor (topbar vazia não emite nada, o teto 6900 segue intacto).
- Conserta também o desencontro `phase`/`fase` — a Fase nunca aparecia na linha Estágio.
- **Fecha a i-N41.**
- Harness **17/17, 35/35, 0 erros**.

## v1.58.0 — Download estruturado (projeto novo): árvore de pastas ciente da config (spec0034, D-062)
- Novo botão **↓** (`#act-dl`) no cluster de ação chama `downloadStructuredZIP` — a intenção **"projeto novo"**: entrega o projeto já na árvore certa (raiz = slug do projeto) — `meta/` (nomes canônicos, sem afixo) + `INSTRUCOES-DO-PROJETO.md` na raiz + `logs/.gitkeep`; com Modo Code, soma `CLAUDE.md` + `.claude/…` + `meta/specs/.gitkeep`; skills do nicho conforme ligadas; `.gitignore` + `.flatdropignore` gerados na hora + `README.md`. O afixo **não** é aplicado (nomes limpos são a intenção de projeto novo).
- Os downloads granulares (aba Templates) ficam — são a intenção "peças avulsas".
- Harness **17/17, 35/35, 0 erros** (funções aditivas, verificadas no navegador com JSZip).

## v1.57.0 — Sistema de campos ganha `multi`/`segmented`, roteados ao modal (spec0032, D-060)
- Novos tipos de campo: **`multi`** (chips aditivos, valor-lista) e **`segmented`** (chip de escolha única), roteados ao modal por `panel:"modal"`. Pesquisa fixou que multi-seleção com opções visíveis pede chips, não dropdown, e que campos numerosos/defina-e-esqueça pertencem ao modal, não à topbar apertada.
- **Gênero de jogo** vira `multi`. Aplicada depois da spec0031 (modal/dialog já existente).
- Harness **17/17, 35/35, 0 erros** (campos de topbar ainda não entravam na saída — isso vem na spec0033).

## v1.56.0 — Cluster de ação no canto + modal `<dialog>` de configuração; afixo migra para o modal (spec0031, D-059)
- O canto do topbar vira **cluster de ação** (substitui o `.sync-note` redundante) com a engrenagem **⚙** abrindo um **modal `<dialog>`** de configuração; o **afixo** migra da aba Templates para a seção Projeto do modal.
- **D-059 (armadilha registrada):** a spec mandava inserir o `<dialog>` depois do `</script>` final; verificação no navegador expôs que isso quebra a fiação — `boot()` roda síncrono no fim do `<script>` e o `<dialog>`, por vir depois, ainda não existia no DOM, deixando listeners anexados em `null` (o Esc nativo do `<dialog>` mascarava o bug). Correção: o bloco foi movido para **antes** do `<script>`. É a lição que vira o futuro check G17.
- Harness **17/17, 35/35, 0 erros** (UI + realocação de HTML; nenhum `build*`/estado muda).

## v1.55.0 — Modos viram botões-toggle no topbar sticky; painel e selos saem (spec0030, D-058)
- Os 3 modos (`groupMode`/`codeMode`/`asuMode`) saem do painel `<details class="workmode">` (D-056) e dos selos perto da saída (D-057) e passam a viver como um **cluster de botões-toggle** (`.modebtn`, `aria-pressed`) dentro do `#topbar`, herdando o `position:sticky` — fixos ao rolar. Ativo, o botão enche com a cor do modo (Grupo verde, **Code laranja de verdade** via nova variável `--code:#e8823a`, ASU teal) + rótulo; lê em escala de cinza. Descrições viram tooltip própria (`.tip`, hover/focus, `pointer-events:none`, `aria-describedby` → `role="tooltip"`).
- Corrige três dores do feedback: selos invisíveis, «Code não ficou laranja», painel que sumia ao rolar. `workBadges()` passa a ler a fonte única `WORK_MODES`.
- Harness **17/17, 35/35, 0 erros** (check G8 mantido).

## v1.54.0 — Selos de estado multicanal e refino dos modos (spec0028/spec0029, D-056/D-057)
- **D-056:** os 3 modos universais migram do topbar para o painel global recolhível «Modo de trabalho» (`STATE.workmode`) — toggles soltos no topbar davam clique-errado; segmented control refutado (os modos coexistem).
- **D-057:** cada modo ligado ganha um **selo multicanal** acima do preview — nunca cor sozinha (WCAG 1.4.1): cor (`--sc`) + glifo (`.g`) + rótulo; contraste no contorno e texto (fundo transparente), ordem estável grupo → Code → ASU. `workBadges()` é a fonte pura (testável), `renderWorkBadges()` espelha no DOM.
- Novo check **G8**. *(Esta base foi logo revista pela spec0030/D-058, que devolveu os modos ao topbar como botões-toggle.)*
- Harness **17/17, 34/34, 0 erros**.

## v1.53.0 — Modo Code: kit de arranque vira download separado + formato Skills atual (i-N37, D-055)
- O apêndice inline «Apêndice — arquivos de arranque do Claude Code» sai do CEREBRO e vira **pacote `claude-code-kit.zip` separado** — novo botão «↓ Baixar kit do Claude Code (.zip)» na aba Templates, visível quando o Modo Code está ligado.
- Estrutura `claude-code-kit/CLAUDE.md` + `.claude/settings.json` + `.claude/skills/apply-spec/SKILL.md` + `.claude/skills/wrap/SKILL.md` + `README.md`, gerada por `buildCodeKitFiles`/`downloadCodeKitZIP` reusando o mesmo JSZip do `downloadZIP`.
- Comandos migrados do formato legado `.claude/commands/*.md` para o atual (2026) `.claude/skills/<nome>/SKILL.md`, com frontmatter `name`/`description`/`disable-model-invocation: true`.
- CLAUDE.md starter atualizado: regra «< 200 linhas», config Sonnet/Opus atual (substitui a regra obsoleta da i-N29).
- O CEREBRO.md gerado fica só com um **ponteiro curto** (tabela + instalação) — sem os arquivos inline e sem a instrução autodestrutiva «pode apagar este apêndice».
- Harness ganha o check **G7**.
- Base: `meta/ANALISE-MODO-CODE-REFINO.md`.
- Harness 17/17, 34/34, 0 erros.

## v1.52.0 — Refino das 4 skills de escrita: 10 tecnicas de campo (Q3, D-054)
- 10 técnicas concretas das skills provadas em campo (Novel 2/3) incorporadas aos `body` das 4 skills de escrita, ampliando o protocolo (spec0022) com o «como fazer».
- `escrita-serial` ganha «Técnicas de cena»: flag de uma frase para cena simples, informação de mundo como fala (não resumo do narrador), teste de imersão, ratio de diálogo ~40%, regra de ouro do POV paralelo.
- `checagem-continuidade` ganha a «Pergunta-oráculo»: teste operacional para prevenir capability bleeding a partir do estado, não do plano.
- `voz-calibragem` ganha a cura do drift cognitivo (verbo mental → gesto físico), o teste «ela-não-come», e a anti-correção (não trocar tique mental por sinônimo mental, nem eliminar toda cognição).
- `textura-mundo` ganha «Fazer o mundo respirar»: retecer fora de cena, revelar por atrito (não por palestra), checklist «pelo menos 1 dos 3 por capítulo».
- Sem custo de contexto: as técnicas engordam o `SKILL.md` do `skills.zip` (spec0023); o ponteiro no CEREBRO não muda.
- Base: `meta/ANALISE-CEREBRO-MODOS-E-SKILLS.md` (Q3).
- Harness 17/17, 33/33, 0 erros. `N[narrative]` segue em 6688/6900.

## v1.51.0 — Controle de skills vai do topbar para o builder «A obra», default ligado (D-053)
- O toggle `skillsMode` («Gerar skills de escrita?») sai do topbar (onde disputava clique com os 3 universais de grupo/ASU/Code) e passa a viver dentro do painel «A obra» do nicho `narrative`, ao lado de Gênero/Formato/Colaboração — seção «Skills de escrita» com o mesmo switch visual, já **LIGADO por padrão**.
- Estado migra de `STATE.topbar.skillsMode` para `STATE.builder.skillsMode`; `skillsPackOn()` passa a ser default-ON (ausência OU `"yes"` = ligado; só `"no"` explícito desliga).
- Harness G6 reescrito: prova o default LIGADO (builder vazio → seção de skills presente), o round-trip `no`/`yes`, e que `skillsMode` NÃO aparece mais no `topbar` normalizado do narrative.
- Base: `meta/ANALISE-CEREBRO-MODOS-E-SKILLS.md` (Q2, opção (a)).
- Harness 17/17, 33/33, 0 erros. `N[narrative]` segue em 6688/6900.

## v1.50.0 — Skills de escrita viram pacote skills.zip separado + ponteiro no CEREBRO (D-052)
- As 4 skills de escrita (`escrita-serial`, `checagem-continuidade`, `voz-calibragem`, `textura-mundo`) saem do apêndice inline do CEREBRO e passam a sair como **pacote `skills.zip` separado** — novo botão «↓ Baixar skills (.zip)» na aba Templates, visível só quando o nicho tem `skillsPack` E o modo skills está ligado.
- Estrutura fiel `skills/<nome>/SKILL.md` × 4 + `skills/README.md` (instruções de instalação + cláusula anti-`.gitignore` de `.claude/`), gerada por `buildSkillMd`/`downloadSkillsZIP` reusando o mesmo JSZip do `downloadZIP`.
- O CEREBRO.md gerado fica só com um **ponteiro curto**: intro + tabela de gatilhos + instalação — sem o corpo das skills e sem a instrução autodestrutiva «pode apagar este apêndice». Inchaço cai de **+29% para +4,4%**.
- Harness G6 reescrito para provar que o corpo NÃO vaza pro CEREBRO (sem frontmatter, sem stub, sem instrução de apagar) e que o ponteiro aponta o `skills.zip`.
- Base: `meta/ANALISE-CEREBRO-MODOS-E-SKILLS.md` (Q1, Nível 2).
- Harness 17/17, 33/33, 0 erros. `N[narrative]` segue em 6688/6900.

## v1.49.0 — Nicho narrativa, fase B: switch skills-pack de escrita (i-N35, D-051)
- Novo toggle **niche-scoped** no topbar, `skillsMode` ("Gerar skills de escrita?") — só aparece em nichos que declaram `skillsPack` (hoje so `narrative`); ausente nos outros 16.
- Ligado, o CEREBRO.md gerado ganha o **Apêndice — skills de escrita (Agent Skills)**: 4 skills (`escrita-serial`, `checagem-continuidade`, `voz-calibragem`, `textura-mundo`) derivadas das skills provadas em campo nos 3 projetos de novel, cada uma com frontmatter `name`/`description` oficial (Agent Skills), corpo do protocolo, e seção «Aplicação neste projeto» em branco para o projeto preencher.
- Mesmo padrão arquitetural do Modo Code: pacote vive no CEREBRO sob demanda, **sem impacto no teto das Instruções por-turno** (`N[narrative]` segue em 6688/6900).
- Harness ganha o check **G6** (round-trip do switch + niche-scoping: narrative tem o toggle, dev não tem).
- Base: `meta/ANALISE-REFINO-NICHO-NARRATIVO.md` (Fase B).
- Harness 17/17, 33/33, 0 erros.

## v1.48.0 — Nicho narrativa, fase A: colaboracao como escolha, disciplina-sanduiche, templates (D-050)
- `never_writes` removido (contradizia `writes_prose`); modelo de colaboracao vira escolha de fundacao no builder — grupo «Colaboracao» com «Rascunho dirigivel» (padrao) e «Direcao criativa» (IA escreve versao final, autor dirige e reage).
- Novo behavior `write_discipline`: protocolo-sanduiche pre -> durante -> pos, com 6 erros nomeados (capability bleeding, vazamento de metadado estrutural, vocabulario de mecanica na diegese, metafora repetida em POV paralelo, drift cognitivo, beat silencioso sem fechamento) e a «Lista de invariantes» que so cresce.
- Gatilho triplo de capitulo concluido (STATUS/ENREDO + busca ativa de rotulos «Estado atual» + fatos novos em CONTINUIDADE); gatilho novo de erro apontado -> vira invariante permanente + espelho em VOZ.md.
- Templates: CONTINUIDADE.md ganha «Estado atual» + «Lista de invariantes» no topo; PERSONAGENS.md ganha interior/tell fisico e 3 camadas de elenco; BIBLIA.md ganha teto de poder; CRONOLOGIA.md ganha tempo relativo decorrido; GLOSSARY.md ganha equacao de mecanica; VOZ.md ganha refresh por arco + espelho de erros.
- Base: meta/ANALISE-REFINO-NICHO-NARRATIVO.md (feedback de campo dos 3 projetos de novel + ConStory-Bench 2026).
- Harness 17/17, 32/32, 0 erros. `N[narrative]` instr 6688/6900.

## v1.47.0 — Afixo prefixo e sufixo independentes e simultaneos (i-N34, D-049)
- Afixo no download deixa de ser escolha exclusiva (none/prefix/suffix) e passa a ter prefixo E sufixo INDEPENDENTES: dois toggles + duas caixas de texto, combinando numa unica passada de renomeio.
- Cobre os 4 casos: nenhum (`STATUS.md`), so prefixo (`projeto__STATUS.md`), so sufixo (`STATUS__v1.8.md`), ambos (`projeto__STATUS__v1.8.md`). Preview do nome final atualiza ao vivo.
- Mesma sanitizacao (nome de arquivo seguro) e separador `__`; vale para baixar todos, ZIP e o CEREBRO.md.
- Harness 17/17, 0 erros.

## v1.46.0 — Layout desktop: paineis lado a lado, nav fixa e sem layout shift (D-048)
- `.builder` (2 colunas) so colapsa a partir de 700px (antes 900px) — novo `@media (max-width: 700px)`, aproveitando o espaco horizontal ate telas mais estreitas.
- `.rail` vira barra superior sticky (nao mais static) em `<=900px`, com fundo semi-opaco + blur para legibilidade sobre o conteudo que rola por baixo.
- `.out` ganha `min-height:340px` (antes `height:fit-content`) e `@keyframes fade` perde o `translateY` — elimina o "pulo" de layout ao trocar opcoes/abas.
- Mobile e layout empilhado alternativo ficam como i-N33 (futuro).
- Harness 17/17, 0 erros.

## v1.45.1 — Fix: D-041 aplicado ao gerador, nome de spec e asu vira AAMMDD (D-047)
- CEREBRO gerado (`buildClaudeMd`) corrigido: as duas linhas que ainda emitiam `AAAA-MM-DD-asuNNNN.yaml` e `AAAA-MM-DD-specNNNN.md` passam a emitir `AAMMDD-asuNNNN.yaml` e `AAMMDD-specNNNN-desc.md` (D-041, que so tinha sido registrado no DECISIONS, nunca aplicado ao gerador).
- Logs seguem `AAAA-MM-DD` (ISO) — split proposital, nao mexido.
- Harness 17/17, 0 erros.

## v1.45.0 — Refino da diretriz ASU por tipo de arquivo + verificacao obrigatoria (D-046)
- Escopo do ASU refinado (revisa D-037): codigo, doc de heading estavel (DECISIONS/CONTEXT/GLOSSARY) e trecho localizado de capitulo -> ASU; escrita nova/reescrita profunda e docs rolantes de qualquer nicho (incl. equivalentes de dominio como REVISOES) -> arquivo inteiro.
- Verificacao no disco de cada arquivo tocado por ASU passa a ser obrigatoria e autonoma (sem esperar pedido), tanto na instrucao curta quanto no CEREBRO gerado.
- Nome do arquivo ASU corrigido de `AAAA-MM-DD-asuNNNN.yaml` para `AAMMDD-asuNNNN.yaml` (follow-up do D-041).
- Harness 17/17, 0 erros.

## v1.44.0 — Releitura do mount por turno ao sinal de upload (D-045)
- Instrução curta: releitura do mount (`.txt` + `_MANIFEST.md`) a cada turno em que o usuário sinalizar upload — mesmo sem nomear arquivo ("já subi", "veja o txt", "atualizei o mount") — não só na abertura da sessão. Linha fundida com o ritual `.txt` existente, sem redundância.
- Teto de tamanho da instrução curta no harness elevado de 6500 para 6900 (`validate.js`) — o teto anterior era conservador.
- Harness 17/17, 0 erros.

## v1.43.0 — Diretriz de geracao: .gitignore e README no perfil dev/Code (D-044)
- Instrução curta (perfil dev/Code): `.gitignore` adequado ao stack entregue na PRIMEIRA leva que cria estrutura; `README.md` entregue/atualizado quando a estrutura estabiliza (com aviso se adiar).
- CEREBRO gerado: nota equivalente na seção de commit — artefatos de repo gerados por previsão, sem pedir permissão a cada vez.
- Harness 17/17, 0 erros.

## v1.42.0 — Config mode-aware + nome de spec no Modo Code + obediencia (disciplina v2, Fases B-D)
- Config mode-aware (D-038): diretriz distingue chat (modelo + esforco + pensamento) de Claude Code (modelo + `/effort`/`ultrathink`/`ultracode`, sem toggle de pensamento); modelo recomendado por capacidade, nao por nome/versao.
- Nome de spec padronizado no Modo Code (D-039): geracao do Modo Code passa a prescrever `AAAA-MM-DD-specNNNN.md` para specs (fecha Decisao 4).
- Obediencia (D-040): instrucao curta reforca registro de «Feedback para o ASU» no IDEAS e uso de nome simples no download (sem prefixo de pasta).

## v1.41.0 — ASU por download + escopo codigo-vs-docs (disciplina v2, Fase A)
- Instrução ASU passa a ser entregue como arquivo `.yaml` para baixar, não colada no chat (bytes UTF-8 exatos; evita corromper âncoras não-ASCII no copia-e-cola).
- Novo escopo código-vs-docs (D-037): ASU vale para código e docs de heading único/estável (DECISIONS, CONTEXT); docs rolantes (STATUS/CHANGELOG/IDEAS) vão inteiros.

## v1.40.0 — CEREBRO por nicho (Fase 3)
- CEREBRO gerado **niche-aware** (D-036): gatilhos, higiene e a nota "criar se faltar" respeitam os `contextFiles` reais do nicho — CHANGELOG/ROADMAP só onde existem; criação automática só da camada universal (STATUS/IDEAS/DECISIONS).
- **Commit na instrução curta** (dev via CHANGELOG / ASU / Modo Code): entrega o `git commit` pronto em bloco separado, sem acento.
- **Ritual `.txt`**: instrução curta manda checar notas avulsas `.txt` recentes no início da sessão (entrada transitória a fundir nos meta/).
- Limpeza do resíduo `DECISOES`→`DECISIONS` no template. Encerra a migração para inglês + Decisão 3 (Fases 0-3). Harness 17/17.

## v1.39.0 — Camada universal STATUS+IDEAS+DECISIONS (Fase 2)
- DECISIONS.md adicionado aos 12 nichos que nao tinham (camada universal, D-035). game: residuo IDEIAS->IDEAS em prosa corrigido. Falta Fase 3 (CEREBRO por nicho).

## v1.38.0 — Nomes de gestao dos nichos em ingles (Fase 1)
- Renomeados nos nichos: DECISOES->DECISIONS, IDEIAS->IDEAS, GLOSSARIO->GLOSSARY, CONTEXTO->CONTEXT, HISTORICO->HISTORY (D-035). Conteudo de nicho permanece PT. Falta Fase 2 (camada universal STATUS+IDEAS+DECISIONS) e Fase 3 (CEREBRO por nicho).

## v1.37.1 — Nomes do repo KCM em ingles (Fase 0)
- Repo KCM migrado: DECISOES→DECISIONS, IDEIAS→IDEAS, GLOSSARIO→GLOSSARY, HISTORICO→HISTORY + referencias (D-035). Template (nichos) vem nas Fases 1-3.

## v1.37.0 — Diretriz ASU + disciplina na instrução curta
- **ASU editar→/novo→baixar** (D-033): diretriz reescrita conforme DEC-025 do ASU; instrução ASU nomeada `AAAA-MM-DD-asuNNNN.yaml`; lembrete e instrução curta citam ASU + `PROMPT_IA.md`.
- **Recomendação de config** (D-034): home no CEREBRO + gatilho na instrução curta. **Nome de log** reforçado na instrução curta.

## v1.36.0 — ASU quick wins
- **Lembrete na UI** (b): ligar "Saída via ASU?" mostra um callout para subir o `INSTRUCTION_GUIDE.md` no Projeto.
- **Diretriz ancorada no `format_version`** (c, D-032): a diretriz do ASU cita o `format_version` do `INSTRUCTION_GUIDE.md` em vez do literal "1.0".

---

## v1.35.0 — Switch «Modo Code»
- **Novo switch «Modo Code»** (D-031): ligado, o `CEREBRO.md` gerado ganha a seção «Desenvolvimento no Claude Code» — raias chat↔Code e o método **doc-por-spec** (D-030), para projetos gerados aproveitarem o Claude Code (edição cirúrgica de docs em vez de regenerar inteiros).
- (Tarefa B) Apêndice opcional no `CEREBRO.md` com o **starter**: `CLAUDE.md` raiz (build placeholder + convenções), `.claude/settings.json`, `.claude/commands/` (`apply-spec`, `wrap`).
- Switches independentes; `.claude/commands/` no v1; build como placeholder.

---


## v1.34.0 — Refator modular, switch ASU, build na raiz, cérebro → CEREBRO.md (2026-06-21)

**Mudanças nesta revisão:**
- **Estrutura modular (infra do dev).** O `index.html` agora é **gerado** de `src/index.template.html` (casco) + 17 módulos `src/niches/*.js` via `build.js`; o harness `validate.js` valida a saída (17/17 nichos + 32 checagens). Saída **byte-idêntica** à v1.33.0 com tudo desligado — o produto continua **1 arquivo único**, sem build no lado do usuário (preserva D-001). Ver **D-028**.
- **Switch "Saída via ASU (patch)?"** (`asuMode`, opt-in, off por padrão). Injeta no cérebro gerado a diretriz que orienta o assistente a entregar mudanças de código via instrução ASU, **apontando** para o `INSTRUCTION_GUIDE`/`PROMPT_IA` (não congela o conteúdo do guia). Round-trip validado (checagem G5). Off = saída idêntica.
- **Build na raiz.** `node build.js` passa a escrever o `index.html` direto na raiz do repo (sem `dist/`).
- **Cérebro renomeado: `CLAUDE.md` → `CEREBRO.md`.** O arquivo gerado do cérebro muda de nome em **todos** os nichos, sempre — liberando o nome `CLAUDE.md` para o arquivo-raiz do **Claude Code**. Aplicado pelo próprio Claude Code rodando um spec do chat (dogfooding das raias). Ver **D-029**.
- **Seção "Feedback para o ASU"** no IDEAS gerado, logo abaixo de "Feedback para o Kit".

---


## v1.33.0 — 2026-06-14 — Códigos de área melhores (curados + variador) + rótulo de grupo

Respostas do usuário (`ideia-260613_-_3`): ajustes no construtor do HUB + um rótulo.

- **Códigos de área curados por nicho:** o default agora é bonito e identificável — `dev → DEV` (não "DESE"), `game → GAME`, `pixel → PIXEL`, `narrative → NARR`, `music → SOM`, `comics → HQ`, etc. (mapa `NICHE_CODE`). Antes derivava das 4 primeiras letras do nome/nicho.
- **Variador de duplicata:** se o mesmo código-base se repete (duas frentes "dev"), vira **DEV0, DEV1, DEV2**…; código único fica sem sufixo (PIXEL). Funções `baseCode(f)` + `computeCodes(frentes)`; o campo "código" por linha continua sobrescrevendo o default.
- **Rótulo de grupo** no seletor de nichos: "Criativo & Mídia — exploração, jogos, narrativa" → **"Histórias, Jogos & Mídia — mundos, arte e som"**.

**Validação:** smoke test do `buildHub` atualizado (curados + variador DEV0/DEV1); 17/17, 0 erros; `div` 283/283; ~580 KB / 8409 linhas.

---


## v1.32.0 — 2026-06-13 — HUB inspirado no CANON.md + construtor por botões + diretriz de Instruções + log técnico

Sessão com 3 insumos do piloto: `erro-260613` (válvula preservou `## Código` num log de game), `ideia-260613_-_2` (botões + estilo + diretriz de Instruções) e o **CANON.md** que o projeto em grupo montou sozinho (versão mais madura do HUB). Ver **D-026**.

### HUB enriquecido com o CANON.md (inspiração do piloto)
- **Identificadores das áreas:** cada frente ganha um **código** (`[GAME]`, `[ART]`…) — campo opcional na linha; vazio = derivado do nome. Tabela de identificadores no topo do `HUB.md`.
- **Cânone Central:** nova seção de **fatos travados** que toda frente respeita (nomes, paleta/identidade global, dimensões/regras, marcos fundadores) — a inovação central do CANON.md que faltava no HUB.
- **Precedência do cânone (D4):** mudar um fato travado exige sinalização + **aprovação do usuário** antes de qualquer frente aplicar.
- **Tarefas com origem:** caixa de entrada no formato `[ORIGEM-NNN]`, com refutação `[REFUTACAO-ID]` nos Decididos.
- Estrutura final: Identificadores → Diretrizes (D1–D6) → Cânone Central → Frentes (caixa+decididos) → Status rápido.

### Construtor do HUB: botões + estilo do kit (ideia-260613_-_2)
- **Adicionar por botões:** uma fileira de chips (os 16 nichos); clicar **adiciona** uma frente daquele nicho (estilo "add", não toggle — clicar 3× adiciona 3). O `<select>` por linha continua para trocar o nicho depois.
- **Estilo consistente:** o `<select>` e os campos (código, nome, responsabilidade) agora usam o visual padrão do kit (fundo, borda, foco âmbar) — resolve a inconsistência das telas.

### Diretriz: o assistente pode personalizar as próprias Instruções (ideia-260613_-_2)
- O CLAUDE.md gerado agora autoriza explicitamente: **adaptar as Instruções do Projeto a este projeto** (encurtar, trocar exemplos, remover princípio que não se aplica, acrescentar regra do projeto), respeitando o teto de caracteres e registrando no DECISIONS + «Feedback para o Kit». É a válvula (i-N22) aplicada às Instruções.

### Log técnico para game (erro-260613)
- O LOG-TEMPLATE do nicho **game** ganhou a seção **`## Código / build`** (some quando o projeto é só design). O log do game era todo voltado a design; um projeto que CONSTRÓI o jogo não tinha onde registrar código — exatamente a customização que o piloto Fando preservou.

### Validação
Harness +5 checagens (identificadores, Cânone Central, formato de código no `buildHub`; diretriz de Instruções em 17/17; seção Código no LOG do game). **Anti-testes:** sem a diretriz, 17 reprovam; sem a seção Código, o game reprova. **17/17, 0 erros**; `div` 283/283; ~579 KB / 8396 linhas.

---


## v1.31.0 — 2026-06-13 — Página construtora do HUB (ideia-260613)

Nova página **06 · HUB** (grupo de projetos) e refino do modelo do HUB. Ver **D-025**.

### Construtor do HUB
- View dedicada onde o usuário **monta as frentes do grupo**: cada linha = **nicho** (dropdown dos 16) + **nome** (cargo/área) + **responsável por** (1 linha). Botões **+ adicionar**, **✕ remover** e **▲▼ reordenar**; **preview ao vivo** do `HUB.md`; botão **baixar HUB.md**. Campo "nome do grupo/produto" no título.
- O `HUB.md` sai **populado** com as frentes: seção 1 (diretrizes D1–D5), seção 2 (um bloco por frente: Responsável por → Visão → Caixa de entrada → Decididos) e seção 3 (status relâmpago por frente). Estado próprio (`STATE.hub`), persistido em `localStorage` à parte (independente de nicho).
- **Responsabilidade** entra no bloco de cada frente (linha "Responsável por"), **não** numa 4ª seção: evita duplicar a Visão e o "dono" (D3, que agora aponta para essa linha). É o campo que cada conversa do projeto atualiza para as outras frentes.

### HUB saiu do download por-nicho
- `effectiveFiles` **não injeta mais** `HUB.md` nos templates/zip de cada nicho (senão cada nicho carregaria um HUB genérico repetido). O `HUB.md` vem só da página HUB (um por grupo). O switch **"Projeto em grupo?"** continua adicionando a **seção de instruções do HUB** ao CLAUDE.md gerado do projeto (e o texto agora aponta para a página HUB, não para os templates do nicho).
- Sobre "identificador para limitar tokens" por frente (cogitado na ideia): não existe mecanismo desse tipo no kit e não é necessário — o HUB é um documento, não um orçamento de tokens em runtime; nada foi adicionado.

### Validação
Harness: round-trip do HUB atualizado (seção no CLAUDE.md quando ligado; `HUB.md` **não** entra no nicho) + **smoke test do `buildHub`** (nome do grupo, frente nomeada, responsabilidade preenchida e vazia→"a definir"). **Anti-teste:** reintroduzir `HUB.md` no nicho reprova. **17/17, 0 erros**; `div` 283/283; ~575 KB / 8353 linhas.

---


## v1.30.1 — 2026-06-13 — Switch de verdade + HUB aparece ao ligar + correção do GitHub Pages

Patch a partir de teste real (o site não atualizava no Pages; o switch era um seletor; o HUB.md não dava para baixar).

- **GitHub Pages corrigido (FIX-005):** o build do Jekyll falhava com "invalid characters for the used encoding UTF-8" ao renderizar `meta/STATUS.md`, então o site parava de atualizar (o HTML local abria normal). Os `.md` gerados estão em UTF-8 válido — o Jekyll é que não é necessário aqui (o site é um app de página única; os `.md` são docs de projeto). Solução: arquivo **`.nojekyll`** na raiz do repo → o Pages serve estático, sem build, sem o erro e sem os avisos de Node 20.
- **"Projeto em grupo?" virou switch real** (toggle), não mais um `<select>` de Sim/Não. Novo tipo de campo `toggle` no topbar (CSS de switch com o âmbar do tema), guarda "yes"/"no".
- **HUB.md agora aparece ao ligar o switch:** o handler do topbar passou a chamar `renderTemplates`, então a aba Templates (e o zip) mostram/escondem o `HUB.md` na hora — antes só atualizavam o preview, e o download só surgia ao trocar de nicho. Sem botão extra: o download fica na aba Templates, junto dos demais.

### Validação
**17/17, 0 erros**; `div` 274/274; ~564 KB / 8221 linhas. (Harness inalterado: o round-trip do HUB lê `STATE.topbar.groupMode`, que o toggle continua alimentando com "yes"/"no".)

---


## v1.30.0 — 2026-06-12 — HUB multi-projeto (switch) + Instruções enxutas (−27%)

Sessão de código guiada por: "aceito o HUB, prossiga" + "as Instruções podem estar grandes — dá para refinar?". Duas frentes, ver **D-024**.

### 1. HUB de grupo de projetos (i-N24) — virou switch na ferramenta
- Toggle universal **"Projeto em grupo?"** no topbar (injetado via `normNiche`, aparece em todos os nichos; padrão Não).
- Ligado: o CLAUDE.md gerado ganha a seção **"Projeto em grupo (HUB compartilhado)"** (ler HUB no ritual; nunca mexer na casa do outro; mudança que afeta outra frente vira item na caixa dela — inclui `AGUARDANDO DESIGN`; ao encerrar, processar caixa + status relâmpago + entregar HUB completo); as Instruções ganham 1 linha no ritual; e o **`HUB.md`** (constante `UNIVERSAL_HUB_TPL`, genérico) entra nos templates/zip via `effectiveFiles`.
- Desligado: nada disso aparece — opt-in puro, confirmado por round-trip no harness.
- Mecanismo confirmado: switch embutido agora; o "custom de grupo" foi descartado (redundante com canal de atualização). O `HUB.md` personalizado das 4 frentes do jogo segue como entrega à parte.

### 2. Instruções do Projeto enxutas (lidas em toda mensagem)
- Os **13 princípios universais** (idênticos em todo nicho, completos no CLAUDE.md) deixaram de ser 13 bullets e viraram **uma linha densa só com os nomes** ("Princípios universais (definição completa no CLAUDE.md): …"). Os behaviors ESPECÍFICOS do nicho seguem como bullets — são o que diferencia o projeto.
- Parágrafo de saídas encurtado (detalhes ficam no CLAUDE.md).
- Resultado medido: média por nicho **6193 → 4503 caracteres (−27%)**, máx **7193 → 5503**, bullets ~48 → ~29. CLAUDE.md (a versão completa) inalterado.

### Validação
Harness +3 checagens: compressão dos universais presente em 17/17; **teto de 6500 caracteres** por Instrução (trava contra re-inchaço futuro); round-trip do switch HUB (ligado×desligado). Checagem de P12/P13 nas Instruções adaptada à forma comprimida. **Anti-teste:** compressão desativada → 17 reprovam. **17/17, 0 erros**; `div` 273/273; ~563 KB / 8206 linhas.

---


## v1.29.0 — 2026-06-12 — O kit DESENVOLVE (fase 1: escritor e game design) + IDEAS universal

Sessão guiada pela ideia-260612 + leitura do GUIA_COMPLETO_ESCRITOR_NOVEL + pesquisa (P13: kishōtenketsu e práticas/armadilhas de escrita assistida por IA). Três frentes (ver **D-023**):

### 1. IDEAS universal — fim do "faltou o IDEAS.md"
Todos os nichos referenciam IDEAS (P9, gatilhos, higiene), mas só dev e brainstorm tinham o template — pilotos reclamavam da ausência. Agora: **`UNIVERSAL_IDEAS_TPL`** (constante de fundação, com seções Ativas/Em avaliação/Concluídas/Descartadas **e «Feedback para o Kit»**, fechando o ciclo da i-N21) é **injetado via `normNiche`** em todo nicho que não traga o seu; e o CLAUDE.md gerado ganhou a regra: *arquivo referenciado que ainda não existe → o assistente o CRIA na primeira necessidade, sem tratar como erro*.

### 2. Narrativa & Ficção — escreve COM o autor
- Convention da voz **reescrita** (a antiga "não escreve a obra" contradiria o novo modo): o assistente **escreve quando pedido e sob direção**, sempre como rascunho ancorado em VOZ.md.
- Behavior novo **`writes_prose`** ("Escreve com o autor, não pelo autor"): ancora em VOZ/PERSONAGENS/ENREDO/CONTINUIDADE (contexto rico = antídoto da prosa genérica), oferece 2–3 opções em cena crítica, marca [HIPÓTESE] no que inventa, vigia drift de voz, atualiza CONTINUIDADE/STATUS após aprovação.
- Convention nova: **kishōtenketsu** (fractal; em serial o ketsu adiado vira gancho; contraste/surpresa sustentam cena).
- Prompt novo **J — "Escrever capítulo/cena (sob direção)"** com o ritmo serial (hook → desenvolvimento → beat → gancho; "responde algo E abre pergunta").

### 3. Game design — cria o jogo, não só o documento
- Behavior novo **`builds_game`**: designer, desenvolvedor E programador — entrega protótipo jogável, conteúdo e dados; documento é meio.
- Template novo **`ROTEIRO.md`** ("o kit não tinha onde viver a narrativa cena a cena" — feedback literal do piloto): missões×sidequests, formato de cena com escolhas/consequências/requisitos, lore passivo, cutscenes, tutorial narrativo, e o estado **AGUARDANDO DESIGN** (semente da i-N24 multi-projeto).
- Trigger + output do ROTEIRO; convention "também CONSTRÓI".

### Validação
Harness +10 checagens (IDEAS pós-norm em 17/17; "primeira necessidade"; writes_prose/kishōtenketsu/anti-contradição no narrative; builds_game/ROTEIRO no game). **Anti-teste:** injeção desativada → 15 nichos reprovam. **17/17, 0 erros**; `div` 273/273; ~559 KB / 8176 linhas.

---


## v1.28.0 — 2026-06-11 — Lote de diretrizes D-022 embutido + orientação mount/RAG corrigida (D-018)

Passada de código única que embute as **5 diretrizes validadas pelo usuário** (D-022) no conteúdo gerado de todos os nichos, e corrige a orientação mount/RAG/anexo (D-018) no CLAUDE.md gerado **e** na tela "Tokens & Fluxos". Sem mudança de layout/DOM (`div` 273/273 inalterado).

### O que entrou (e onde)
- **i-N18 — Manifesto de achatamento (detecção automática):** novo item em `UPDATE_PROTOCOL.handoffComo` — se existir `_MANIFEST.md` (ex.: FlatDrop), é a fonte de verdade de nomes/estrutura (sufixo `__pasta` = colisão; entrega sempre pelo nome real); se não existir, segue normal **sem travar**; ausência de arquivo pode ser filtragem deliberada da ferramenta de achatamento.
- **i-N19 — STATUS é pista, não fato (refino de P8):** frase nova na def do princípio `check_before_ask` + bullet na seção dedicada «Verifica antes de pedir um arquivo» — antes de repetir pendência do STATUS, conferir o estado real; se resolvida, dizer e atualizar o STATUS.
- **i-N20 — Commit em 3 linhas:** `commitIntro` agora especifica TRÊS linhas separadas (`git add` **listando os arquivos** — `.` a critério quando pequeno/limpo —, `git commit`, `git push`); a parte de 3 linhas saiu do `commitNota` (que só renderiza com SO definido) para o `commitIntro` (incondicional) — a regra é universal, não detalhe de shell. `commitNota` fica só com a sintaxe por SO (CMD: 1 linha por comando, `-m` repetido, **sem acentos**).
- **i-N21 — Gatilho «Feedback para o Kit»:** linha nova em `TRIGGERS_BASE` — feedback **dito OU feito** (desvio estrutural: diretriz nova no CLAUDE.md do projeto, template alterado/dispensado, arquivo novo) → registra na hora no IDEAS, seção «Feedback para o Kit».
- **i-N22 — Válvula de desvio registrado:** nova regra em `HYGIENE_RULES` (texto aprovado): templates são **ponto de partida, não contrato**; adapte e **registre** o desvio (DECISIONS + «Feedback para o Kit»); desviar sem registrar é o erro; não duplicar o que a estrutura cobre.
- **D-018 — mount/RAG:** `handoffComo` (3 itens reescritos) e os callouts da tela "Tokens & Fluxos" agora dizem o certo: **só o upload direto popula o mount** (e ele chega **achatado**, sem subpastas); o **conector do GitHub alimenta só a busca (RAG)** e não aparece no mount.

### Validação
- Harness ganhou **6 checagens de conteúdo por nicho** (manifesto, gatilho de feedback, válvula, refino de P8, commit 3 linhas, correção mount/RAG no CLAUDE.md gerado). **Anti-teste:** numa cópia com o lote removido, 34 reprovações (17×2) — as checagens separam certo do errado.
- **17/17 nichos, 0 erros**; chips íntegros (FIX-004); `div` 273/273; ~551 KB / 8101 linhas.

---

---

## v1.27.1 — 2026-06-11 — Correção: chips de campo de Cliente/Narrativa não selecionáveis (FIX-004)

Conserto de bug em produção: nos nichos **Atendimento ao Cliente** e **Narrativa & Ficção**, os chips do bloco "específico do nicho" (Gênero, Formato, Pessoa narrativa, Canal, etc.) mostravam o rótulo grudado ("fantasy,Fantasia") e **não acendiam ao clicar** — pareciam não selecionáveis. Mudança de **uma linha** no conversor `normBuilderSection` + teste de regressão; nenhuma alteração de fluxo, layout ou DOM (`div` 273/273 inalterado).

### Causa e correção (FIX-004)
- `normBuilderSection` convertia `groups → items` assumindo que cada item era uma **string** (`it => [it, it]`). Esses dois nichos usam o formato **par `[código, rótulo]`**, então cada item já era um array e virava `[["fantasy","Fantasia"],["fantasy","Fantasia"]]`. O `data-val` saía como a string `"fantasy,Fantasia"`, que nunca batia com o array ao marcar o estado `.on` — e o finder da saída (`o[0]===val`) também falhava, então a escolha nem aparecia no texto gerado. Os nichos que usam strings (dev, design, marketing…) não eram afetados.
- Correção: `it => Array.isArray(it) ? it : [it, it]` — par passa direto, string é embrulhada. Compatível com os dois formatos, ponta a ponta (seleção, `.on` e texto gerado).

### Validação
- Harness estendido: além de 17/17 + P12/P13, agora checa a **integridade dos chips** de todos os nichos (nenhum opt pode ser `[array,array]`) e faz um **round-trip seleção→saída** (seleciona o 1º chip de cada nicho e confirma que o **rótulo** aparece no texto gerado, não o código). Provado que o teste **reprova** o código com o bug e **aprova** o corrigido. 17/17, 0 erros; ~548 KB / 8097 linhas.

---

## v1.27.0 — 2026-06-07 — Princípios universais 11 → 13: higiene ao encolher (P12) + pesquisa para refinar/refutar (P13)

Propaga para a **ferramenta** dois princípios que até aqui valiam só na nossa governança, virando o **12º e o 13º itens de `BEHAVIORS_BASE`** — agora aparecem nas Instruções (versão curta) e no CLAUDE.md (versão completa) gerados de **todos os 17 nichos**. Mudança **só de dados** (a array `BEHAVIORS_BASE`); nenhuma alteração de fluxo, render ou DOM.

### 1 — P12: Higiene ao encolher arquivos-chave (`shrink_hygiene`) — DEC D-020
- 12º item de `BEHAVIORS_BASE`. Ao reescrever/encolher um arquivo-chave (CONTEXT, STATUS, DECISIONS, CHANGELOG, IDEAS, ROADMAP), o assistente informa o que saiu e para onde foi (ou que é redundante/obsoleto), justifica **item a item** (nota «Mudanças nesta revisão») e confere que nada único se perdeu. Protege contra **PERDER** conteúdo ao enxugar — o par de «verifica antes de pedir arquivo», que protege contra **INVENTAR** o que falta. Conclui a propagação que estava na fila desde a v1.26.0.

### 2 — P13: Pesquisa para refinar E para refutar (`research_refute`) — DEC D-021 (decide a i-N17)
- 13º item de `BEHAVIORS_BASE`. Resolve a **i-N17**, que estava em aberto: em vez de só reforçar P1/P7, optou-se por um **princípio próprio**. O assistente pesquisa a experiência de outros (casos, post-mortems, críticas, convenções) não só para **refinar** a proposta, mas para **REFUTÁ-LA** quando a evidência aponta contra — busca ativamente onde a ideia já falhou para os outros e traz o contraponto com lastro externo. Complementa P1 (a posição) e P5 (o melhor argumento contrário), agora com fonte na experiência de fora, não só no raciocínio interno.

### Nomes genéricos do kit (não os nossos pt-BR)
- No texto dos dois princípios usei os nomes **genéricos** que o kit gera (CONTEXT, STATUS, DECISIONS, CHANGELOG, IDEAS, ROADMAP), e **não** os nossos (DECISIONS/IDEAS), para casar com `HYGIENE_RULES` / `TRIGGERS_BASE` / `UPDATE_PROTOCOL`, que já usam os nomes genéricos no artefato gerado.

### Validação
- Harness jsdom **recriado** (o ambiente reseta entre sessões), construindo cada nicho via `normNiche(NICHES[id])` — como `getCurrentNiche` faz (normaliza os behaviors de nicho de array para objeto; sem isso eles sairiam com label `undefined`, que é artefato de harness, não bug). `validate.js` **17/17 nichos, 0 erros**: Instruções + CLAUDE.md gerados; **P12 e P13 presentes nos dois artefatos** de cada nicho (bullet `- **Label.**` nas Instruções; `### 12.` / `### 13.` no CLAUDE.md); guarda extra confirma que **nenhum** princípio sai com label `undefined`. `node --check` ok; tags balanceadas (div **273/273**, inalterado — confirma que não houve mudança estrutural). Índice ~548 KB / 8095 linhas.

---

## v1.26.0 — 2026-06-07 — Custom unificado: composição + construção numa só tela; atalho de nichos salvos; granularidade

Reforma da área Custom a partir de teste em navegador. **Supersede a parte de D-014 sobre "2 cards de construção"** (vira **D-019**). **17 nichos** agora (era 18): os dois construtores viraram um. Três itens, cada um validado antes do seguinte (P10).

### 1 — Unificar Inteligente + Builder num só card `custom` (D-019)
- O card de construção passou a ser **um só**. A tela tem a seção **"Compor a partir de nichos prontos"** (os chips dos 16 nichos, antes o Inteligente) **no topo** e o **"Custom Builder"** logo abaixo. Importar pelos chips **preenche o builder na mesma tela**, sem trocar de view — acaba o vai-e-volta e o beco sem saída builder→inteligente que o usuário relatou.
- Removido o nicho `customSmart` (objeto, CSS de tema `data-niche="customSmart"`, hero, branch de roteamento em `renderBuilder`, função `renderSmartCustomForm`). `renderSmartCustomForm` → `composerSectionHTML()` + `wireComposer()` + `refreshComposer()` (re-render só de `#g-composer`). `renderCustomForm` renderiza o composer no topo. `NICHES.custom` ganhou cardDesc/cardTags de composição.

### 2 — Atalho "Nichos salvos" na barra superior
- `savedNichesShortcutHTML()` + `wireSavedNichesShortcut()` (injetados por `renderTopbar`): quando há presets salvos, aparece um dropdown na barra do topo; **selecionar ativa** o nicho salvo de qualquer lugar (`localStorage.setItem(LS_PRESET_CURR, name)` + `setNiche("custom")`). Resolve "não tinha acesso fácil aos nichos salvos".

### 3 — Granularidade por nicho (a etapa 2 do Custom Inteligente, i-N6/D-014 item 4)
- Cada nicho marcado nos chips tem **"escolher peças"**: expande checkboxes de **arquivos / comportamentos / prompts** daquele nicho (padrão = tudo marcado; "marcar todas" / "limpar" por nicho). `composeFromNiches(niches, sel)` ganhou o 2º parâmetro `sel` e um filtro `inc(id,type,key)` que pula as peças desmarcadas.

### Validação
- Suíte: `validate.js` **17/17, 0 erros**; `validate-switch` (transições + **coexistência** chips/builder no custom); `validate-compose`/`validate-conflict`/`validate-reuse` (atualizados p/ `setNiche("custom")`); `t-prompt` (corpos preservados); `t-shortcut` (atalho ativa de qualquer lugar); `t-granular` (peça desmarcada some do import; "marcar todas" reinclui). `node --check` ok; tags balanceadas (div 273/273). Índice ~546 KB / 8092 linhas.

---

## v1.25.1 — 2026-06-07 — fix: corpo dos prompts sumia depois de Ativar

Bugfix sobre a v1.25.0, achado em teste de navegador.

### Corrigido (FIX-003)
- **Corpo dos prompts importados/compostos vinha vazio depois de Ativar** (na aba Prompts e no CLAUDE.md/Prompts gerado). **Causa:** `toPreset` guardava o `body` do prompt como **função**; ao Ativar, o preset vai para o `localStorage` via `JSON.stringify`, **que descarta funções** → ao reler, `body` virava `undefined`. (No editor de Instruções funcionava porque ali o `_cf` ainda tinha o body como string.)
- **Conserto:** `toPreset` passa a guardar `body` como **STRING** (`typeof p.body==="function" ? p.body({},{}) : (p.body||"")`). A view, os geradores e o `fromPreset` já aceitam string. Prompts compostos no custom têm corpo estático (template com `[placeholders]`), sem `fill` dinâmico.
- **Confirmado por design:** o CLAUDE.md gerado lista só **título** dos prompts (corpo NÃO) — igual aos nichos prontos; os corpos vivem na aba Prompts (para copiar).
- **Lição registrada (armadilha #8 do CONTEXT):** nada que vá para o `localStorage` pode ser função.

### Validação
- `t-prompt.js` (novo): após Ativar (com round-trip de localStorage), os 18 prompts do nicho composto mostram o corpo na view; preset salvo guarda `body` como string. Regressão verde (18/18 à época; depois 17/17 com a unificação).

---

## v1.25.0 — 2026-06-04 — Fluxo de preset: Ativar de verdade, editar/trocar, nome pré-preenchido

Refinamento do fluxo de presets do Custom (e do Custom Inteligente, que o reusa), a partir de teste em navegador: "reutilizar / ativar / excluir" não estava claro e o "Aplicar" tinha um footgun. Sem mudança de arquitetura — conserto + UX sobre o motor existente.

### Conserto + UX de preset
- **Footgun do "Aplicar" consertado:** ativar sem digitar um nome **zerava** o preset em silêncio (o `setNiche` relia `LS_PRESET_CURR`, não achava o preset não-salvo e anulava). Agora o botão é **"⚡ Ativar este nicho"** (ação primária) e **sempre persiste** o preset antes de ativar — com o nome digitado ou um **derivado do título** (`slugifyName`). Ativar passou a refletir de fato em Início/Instruções/Prompts/Templates.
- **Sai do "preso":** quando um nicho custom está ativo, uma **barra** ("Usando o nicho: X · ✎ Editar / trocar nicho", via `injectActiveCustomBar`) permite voltar ao construtor com o preset carregado — e de lá trocar para outro salvo pelo dropdown. Antes, com preset ativo, o construtor e o dropdown sumiam (lock-out).
- **Nome pré-preenchido (item 3 do plano):** ao importar no Custom Inteligente, "Nome para salvar" já vem com um slug do título combinado — "Ativar"/"Salvar" funcionam de primeira.
- **Nome/seleção persistem:** o nome do preset agora fica em `STATE._cf._presetName`, restaurado pelo template a cada re-render (antes, qualquer rebuild — carregar/dispensar/seletor de conflito — apagava o campo `#cf-name`).
- **Texto de ajuda** sob os botões explicando Ativar / Salvar / Carregar / Excluir.
- **Mensagem de vazio da Início** agora é acionável (aponta para o Custom Inteligente / Ativar) em vez de só "crie um preset".

### Validação
- Novo teste `validate-reuse.js` (16 checagens): ativar com nome vazio (footgun), barra editar/trocar, carregar preset no editor, excluir. Regressão verde: 18/18 nichos, transições, compose, conflito. `node --check` ok; tags balanceadas (div 267/267). Índice ~531 KB / 8066 linhas.
- Verificado por teste: com preset ativo, a Início lista os arquivos do nicho (não era bug — vazio = nenhum preset ativo; lembrar do `localStorage` por origem: presets do site publicado não aparecem no arquivo local e vice-versa).

---

## v1.24.0 — 2026-06-04 — Custom Inteligente (etapa 1): 2º construtor, concatenação, dedup/conflito; re-entrância dos builders

Primeira etapa do **Custom Inteligente** (D-014): um SEGUNDO nicho de construção que parte da **composição assistida** de nichos prontos, mantendo o Custom (Blank) como página em branco. Feito em 4 sub-fases auditáveis (P10), validando a cada passo. Também corrige um **bug latente** dos construtores e os torna re-entrantes. **18 nichos** agora (era 17): 16 de conteúdo + 2 construtores.

### Custom Inteligente — etapa 1
- **2º construtor (`NICHES.customSmart`):** card ao lado do Blank (`category:"special"`), tema próprio (`data-niche="customSmart"`), hero próprio, `isBuilder:true`. `getCurrentNiche` generalizado para `raw.isBuilder` (ambos os construtores usam `mergeCustom`).
- **Chips (1.1):** fileira dos 16 nichos de conteúdo com seleção múltipla, contador ao vivo e "limpar seleção" (`renderSmartCustomForm`, `contentNiches`; estado em `STATE._sc`).
- **Concatenação (1.2):** `composeFromNiches` junta contextFiles + behaviors + promptsExtra + convenções + saídas dos nichos marcados; prompts renumerados G,H,I…; `body` de prompt (função `(p,n)=>str`) é renderizado para string; pré-preenche o editor Blank (`STATE._cf`) e cai no motor existente (`toPreset → mergeCustom → presets`). Banner de resumo no editor.
- **Dedup com conflito (1.3):** distingue duplicata **idêntica** (unifica em silêncio) de **conflito** (mesmo nome, conteúdo diferente → preserva versões e oferece **seletor de qual manter** por arquivo); comportamento com definição divergente é **sinalizado, não bloqueado** (spec-kit-like). O banner separa "idênticos unificados" de "⚠ conflitos".

### Conserto de bug + robustez
- **Bug latente (pré-existente, afetava o Blank):** `renderCustomForm` reescrevia a coluna de controles inteira e **nada restaurava o esqueleto** ao sair de um nicho construtor → controles errados/cascata (o próximo construtor também falhava). Conserto: `captureControlsSkeleton`/`restoreControlsSkeleton` + restauração no topo de `renderBuilder` e dos dois formulários construtores.
- **Re-entrância:** `renderCustomForm` e `renderSmartCustomForm` agora são idempotentes (restauram o esqueleto antes de reescrever) → re-chamadas diretas (cf-load/save/delete, "limpar seleção", "dispensar") param de abortar em silêncio.

### Registros
- **D-018** (DECISIONS): o mount `/mnt/project/` é alimentado por **upload direto**, NÃO pelo conector do GitHub (que alimenta só o RAG/Conhecimento do Projeto); corrige a conclusão de D-016/v1.22.0. O mount chega achatado.

### Validação
- Harness jsdom **reconstruído** (o ambiente reseta entre sessões), com **boot limpo por nicho** (evita contaminação do construtor que reescreve a coluna). `validate.js` **18/18 nichos, 0 erros**; `validate-switch.js` (5 transições construtor↔normal); `validate-compose.js` (compor dev+pixel, 15 checagens); `validate-conflict.js` (conflito + seletor, 18 checagens). `node --check` (0 erros) + tags balanceadas (div 264/264). Índice ~528 KB / 8024 linhas. **Caso real:** dev+pixel revela 2 conflitos (`STATUS.md`, `LOG-TEMPLATE.md`).

---

## v1.23.0 — 2026-06-03 — Refino das diretrizes (P8/P11), handoff multi-pasta e canal de atualização

Refinamentos pedidos pelo usuário em cima da v1.22.0, **antes de transferir** — para evitar choque/inconsistência/redundância entre diretrizes. **Achado empírico:** o mount `/mnt/project/` está **achatado** (todos os arquivos na raiz; sem subpastas `meta/`/`logs/`), mesmo o repo do GitHub tendo `meta/`. Com uploads diretos + GitHub duplicados não dá para isolar se o GitHub achata as subpastas ou se é o upload que aparece — fica recomendado um **teste limpo** (só-GitHub, conversa nova, `ls -R /mnt/project/`).

### Diretrizes refinadas (`BEHAVIORS_BASE`)
- **P8 (verifica / não inventa):** escopo corrigido — a regra é contra **inventar silenciosamente** um arquivo que deveria ter; **exceção explícita:** se o usuário PEDIR para inferir/extrapolar/completar, o assistente faz (transparente, como inferência). Resolve o conflito quando o usuário de fato quer inferência.
- **P11 (versões):** reformulado de "pausa e avisa se desatualizado" para **"usa sempre a versão mais recente que tem; só PARA e pede quando NÃO tem a atualizada que a tarefa exige"** — não interrompe trabalho no meio para pedir algo que já possui (evita o "monstro" de halts desnecessários). Avisa em uma linha quando usa a sua versão em vez da do Projeto.

### Handoff (seção transversal)
- **Ritual de início:** o assistente **mapeia a estrutura montada** (`/mnt/project/`) e informa ao usuário o que há e onde — útil em projetos multi-pasta (Next/Svelte) onde o usuário pode não saber o que passar.
- **Multi-pasta:** colocar TUDO no Projeto (GitHub/upload) + ferramenta de código → mount; **anexar é o último recurso** (chat sem ferramenta). Aviso sobre **colisão de nomes iguais** em pastas diferentes (mount achatado): diferenciar com prefixo de pasta ou confiar no mapeamento.

### Canal de atualização (i-N3, reforçado)
- Ao integrar uma atualização do sistema num projeto já montado: **preserva a estrutura existente** (nichos/docs específicos), adapta só as camadas universal/transversal, e **mostra a lista do que vai mudar antes de mudar**. **Feedback opcional** (só se pedido): resume o que o projeto criou além do Kit, para levar de volta — sem sobrecarregar a conversa que recebe a atualização.

### Registros
- **D-017** (DECISIONS): refino P8/P11 + handoff multi-pasta + canal, com o achado do mount achatado e a recomendação do teste limpo.

### Validação
- `node --check` (0 erros) + balanceamento de tags + jsdom: **17/17 nichos, 0 erros**, handoff em todos. Índice ~519 KB / 7705 linhas.

---

## v1.22.0 — 2026-06-03 — Mount/ferramenta de código no protocolo de transferência + diretrizes refinadas

Refino do protocolo de transferência (continuação da v1.21.0), motivado por (a) uma divergência real entre duas conversas que o usuário trouxe e (b) atritos entre diretrizes que ele identificou. **Verificação empírica nesta sessão:** o `/mnt/project/` é um mount dos arquivos do Projeto que eu leio INTEIRO com a ferramenta de código, **independente de RAG** — li o `index.html` completo (518 KB, byte-idêntico ao entregue) com o Projeto em "Modo de pesquisa".

### Corrigido (estava impreciso na v1.21.0)
- A seção de transferência (`UPDATE_PROTOCOL.handoffComo`) e a tela "Tokens & Fluxos" diziam "arquivo grande → RAG → anexar", conflando dois mecanismos. **Correção:** existem DOIS canais — o conhecimento do Projeto no chat (in-context/RAG) E o mount `/mnt/project/` (lido inteiro pela ferramenta de código, mesmo em RAG). O que importa é ter o arquivo COMPLETO por algum canal, não o rótulo RAG. Anexar é o caminho do chat comum (sem ferramenta de código).

### Adicionado ao CLAUDE.md gerado (todos os nichos)
- **Caminho limpo para projetos com código/repo:** deixar tudo no Projeto (inclusive grandes) + ligar a ferramenta de código → leitura/edição pelo mount, sem anexar. **Ritual de início:** o assistente confere se tem o mount; se não tiver (ferramenta desligada), avisa o usuário para ligá-la ANTES de trabalhar. **Projetos multi-pasta** (Next, Svelte): o grosso no Projeto/mount, anexar só o arquivo da tarefa, respeitando o limite de anexos (sem número fixo).

### Diretrizes universais refinadas (`BEHAVIORS_BASE`: 9 → 11)
- **Princípio 2 (tokens), esclarecido:** economizar token nunca é evitar pedir um arquivo necessário nem inferir para "poupar um turno"; token em trabalho verificável é investimento, inferir arquivo falso é o desperdício maior. (Resolve o atrito que o usuário sentiu.)
- **Princípio 3 (direto):** + "sem rodeios" — dá a resposta ou o bloqueio claro ("não tenho X completo, me envie").
- **Princípio 8 (verifica antes de pedir):** + anti-inferir — se não tiver o arquivo completo, faz a parte que dá e pede o resto; nunca reconstrói para "seguir mesmo assim".
- **Princípio 10 (novo) — Cadência:** trabalho grande em fases auditáveis (plano no ROADMAP/IDEAS/STATUS), cada incremento completo; não fragmenta o trivial. Não afrouxa a regra de doc completo.
- **Princípio 11 (novo) — Não regride nem mistura versões:** antes de editar, confere se o arquivo bate com a versão mais recente que o assistente gerou (e a coerência interna); se estiver desatualizado/inconsistente, PAUSA e avisa antes de agir. (Resolve o caso relatado dos "2 arquivos incompletos que se completavam".)

### Registros
- **D-016** (DECISIONS): mount/ferramenta de código no protocolo + refino das diretrizes, com a verificação empírica e a reconciliação da divergência.
- CONTEXT.md (mecanismo dos dois canais + armadilha #7 corrigida), CLAUDE.md (princípios refinados + realidade do mount + ritual) atualizados.

### Validação
- `node --check` (0 erros) + balanceamento de tags + jsdom: **17/17 nichos, 0 erros**, handoff em todos. Índice ~519 KB / 7703 linhas.

---

## v1.21.0 — 2026-06-03 — Transferência entre conversas: contexto/RAG + plano de handoff (transversal)

Implementa a ideia **i-N9**: ensina o assistente (e o usuário) a lidar com o que o Claude consegue ou não fazer com arquivos do Projeto (RAG) vs. anexados — resolvendo uma lacuna de conhecimento que pôs projetos do usuário em risco. Foi um desvio pedido pelo usuário ANTES do Custom Inteligente.

### Adicionado ao CLAUDE.md gerado (todos os nichos)
- **Seção "Transferência entre conversas: o que vai para o Projeto e o que se anexa"** no UPDATE_PROTOCOL (campos `handoffTitulo`/`handoffIntro`/`handoffComo`, renderizados em `buildClaudeMd`). Cobre: os dois modos do conhecimento do Projeto (in-context vs. RAG/"Modo de pesquisa"); a **regra dura anti-arquivo-falso** (nunca reconstruir a partir de fragmentos — pedir o anexo); onde colocar cada arquivo (leve→Projeto, de preferência upload direto; grande/em-edição→anexo); o comportamento do anexo (por sessão, custa token, fidelidade total); o **handoff ao final** (dizer arquivo-por-arquivo onde colocar + montar o prompt de início); e a verificação de integridade.

### Adicionado à UI (view "Tokens & Fluxos")
- **Seção "Contexto vs. RAG — e onde colocar cada arquivo":** o enquadramento RAM/disco, a tabela dos dois modos, como identificar o "Modo de pesquisa", onde colocar cada arquivo, e a regra de ouro. Correção do item que dizia "o Claude lê sozinho" sem a ressalva do RAG.

### Fundamento (pesquisa 2026-06-03)
- **Documentação oficial:** conhecimento do Projeto alterna automaticamente in-context ↔ RAG por TAMANHO; RAG expande ~10x e mostra indicador visível; volta a in-context se encolher. Sincronização do GitHub é MANUAL ("Sync now"), só puxa nome+conteúdo do branch (sem histórico/PRs), e há relatos de quebra silenciosa. Anexo é por sessão e custa contexto a cada turno; contexto NÃO passa entre conversas a menos que esteja no conhecimento do Projeto.
- **Persistência/fidelidade:** um arquivo nasce fiel na conversa que o gerou (entra no histórico) — mesma fidelidade de um anexo, mesmo custo de token — mas só enquanto está na janela viva (conversa longa é compactada e perde o que sai da janela). "Ler/aprender" um arquivo NÃO cria cópia durável; a fidelidade vem de o conteúdo estar PRESENTE no contexto.
- **Context engineering** (Anthropic "Effective context engineering" + literatura): janela é recurso finito; "context rot" (recall cai com o volume; janela maior não resolve); estratégias offload/retrieve/isolate/compress; Git para estado entre sessões; "sumarização iterativa ancorada" (doc de estado) = papel do STATUS. Valida a arquitetura do kit.

### Registros
- **D-015** (DECISIONS): protocolo de transferência (contexto vs. RAG), com fundamento técnico.
- **i-N9** (IDEAS): implementada. **i-N10** semeada (carimbo de versão automático nos downloads).
- **CONTEXT.md** ganhou a seção "Contexto vs. RAG, anexo e fidelidade" + armadilha #7; **CLAUDE.md** ganhou a regra "Transferência e fidelidade de arquivo"; **README.md** ganhou a seção de contexto/RAG/transferência.

### Validação
- `node --check` (0 erros de sintaxe) + balanceamento de tags + teste DOM (jsdom): **17/17 nichos, 0 erros**, seção de handoff confirmada no CLAUDE.md de todos. Índice em ~519 KB / 7700 linhas. (O "Boot failed: DOMException" no harness é esperado — boot precisa de elementos reais; o teste chama buildClaudeMd/buildInstr direto.)

---

## v1.20.0 — 2026-05-30 — Privacidade (i-N2): relevância + marcação, não censura

Implementa a ideia i-N2 no formato aprovado pelo usuário — no UPDATE_PROTOCOL (transversal a todos os nichos, no CLAUDE.md gerado).

### Adicionado ao CLAUDE.md gerado (todos os nichos)
- **Seção "Privacidade: o que vai (e não vai) para os documentos".** Tese: o mecanismo certo NÃO é censura (que atrapalharia a captura do que importa), é relevância + marcação.
  - Informação pessoal incidental sem valor de contexto fica fora — por irrelevância, não censura (resolve o caso do "desabafo no meio de uma ideia").
  - Informação sensível que PRECISA ser registrada: o assistente sinaliza e oferece generalizar/omitir o detalhe, preservando o dado útil. Decisão final do usuário.
  - Na dúvida entre "contexto útil" e "pessoal demais", pergunta antes de gravar.

### Também nesta leva
- **NICHOS-CANDIDATOS.md** (meta): recuperado dos PLANNING-PART1/PART2 o mapa dos 22 nichos candidatos — os 16 que entraram + os 8 que ficaram de fora (Educação, Jurídico, Saúde, Filosofia, Podcast, Coaching, User Research, Arquitetura), com arquivos sugeridos de cada. Para não se perder de novo.

### Validação
- Teste DOM (jsdom): 17/17 nichos, 0 erros. Seção de privacidade confirmada no CLAUDE.md gerado.

---

## v1.19.0 — 2026-05-30 — Commit ao final + canal de atualização (transversais a todos os nichos)

Implementa duas ideias pendentes, ambas no UPDATE_PROTOCOL (transversal — valem para TODOS os 17 nichos, no CLAUDE.md gerado), sem mexer em nicho individual.

### Adicionado ao CLAUDE.md gerado (todos os nichos)
- **Commit pronto ao final (i-N1 generalizada):** seção que instrui o assistente a fechar entregas com a mensagem de commit pronta (Conventional Commits), quando o projeto usa Git. Sensível ao SO: se o seletor de SO estiver definido, a nota explica a sintaxe certa do shell (ex.: CMD do Windows = uma linha, `-m` repetido). Antes isso só existia no CLAUDE.md do nosso próprio projeto (dogfooding); agora qualquer projeto criado pelo kit ganha a regra.
- **Canal de atualização do kit (i-N3 parte A):** seção que prepara o assistente para receber atualizações do Kit dentro de uma conversa que já usa o projeto — reconhecer um bloco/arquivo marcado como "atualização do Kit", resumir o que mudou (1-3 linhas) antes de aplicar, preservar o conteúdo específico do projeto ao adotar um template novo, e perguntar em caso de conflito de regra. Resolve a ideia sem mudar UI: é texto gerado, puro.

### Validação
- Teste DOM (jsdom): 17/17 nichos, 0 erros. Ambas as seções confirmadas no CLAUDE.md gerado (testado com music + SO Windows-CMD).

---

## v1.18.0 — 2026-05-30 — Etapa 16: nicho brainstorm aprofundado — O FECHAMENTO 🎉

Décimo-sexto e ÚLTIMO nicho a aprofundar — e o mais simbólico: é o nicho do PRÓPRIO KIT (ideação, pensar junto). Fecha o ciclo de refinamento área por área. Matéria-prima: pesquisa do domínio (técnicas — divergir/convergir, Double Diamond, SCAMPER, How Might We, affinity/clusters; o papel da IA — parceira de pensamento vs. máquina de respostas, anti-sycophancy, atrito produtivo) + tudo aprendido nas 15 etapas anteriores.

### Nicho brainstorm v2
- **7 templates**: TEMA, IDEAS, MAPA, FILTROS, STATUS, LOG-TEMPLATE (núcleo) + **DECISIONS** (opcional, quando alimenta escolhas reais).
- **IDEAS.md** reestruturado em ativas / banho-maria / descartadas-com-razão / sementes — "nada se perde" (a descartada pode ressuscitar noutro contexto).
- **TEMA.md** começa pela pergunta central (formato "Como poderíamos...") + suposições embutidas a questionar; **FILTROS.md** com critérios explícitos à vista + caminho recomendado; **MAPA.md** com clusters por afinidade + eixos + território vazio.
- **8 behaviors** (o mais rico do kit, à altura do fechamento): divergir antes de convergir; **espelho e contraponto, não eco** (anti-bajulação — o behavior-assinatura); questiona a premissa; quebra modelos mentais (SCAMPER/reverso/analogias); clusters e eixos; critério transparente ao convergir; nada se perde + a síntese decide; **pensar COM você, não POR você**.
- **6 prompts G-L** num arco completo: G Enquadrar o problema (a pergunta certa), H Divergir, I Mapear, J Convergir, **K Aprofundar/pressionar uma ideia** (advogado do diabo honesto), L Destravar.

### Fundamento (pesquisa 2026)
- Divergir antes de convergir (Double Diamond); volume sobre perfeição; não julgar cedo (o erro nº1 da ideação).
- SCAMPER e técnicas quebram modelos mentais; brainstorm reverso, analogias, inversão para sair do óbvio; "How Might We" reformula o problema.
- Convergir com critério explícito (viabilidade/impacto/alinhamento); affinity diagrams/clusters; matriz impacto×esforço como apoio, não veredito.
- O coração do nicho: a IA é espelho/catalisador do pensamento, não máquina de respostas. A SYCOPHANCY ("glazing") corrói o pensamento crítico — se a interação fica frictionless demais, perde-se a tensão que gera insight. Pensar COM a IA (mantendo o pensamento independente), não deixar a IA pensar POR você. Metas honestas (quem você é, não quem "deveria" ser).

### Validação
- Teste DOM (jsdom): 17/17 nichos, 0 erros, selects do topbar populando. Brainstorm com 12 prompts e 7 templates.

### 🏁 MARCO FINAL
- **TODOS os 16 nichos de conteúdo estão no padrão de ouro** (8 sérios + 8 criativos). Só o custom (gerador, não precisa de aprofundamento) fica como está. O refinamento área por área está COMPLETO.

---

## v1.17.0 — 2026-05-30 — Etapa 15: nicho comics (HQs/Mangás) aprofundado

Décimo-quinto nicho (7º e ÚLTIMO criativo de conteúdo). Só falta o brainstorm (fechamento). Matéria-prima: pesquisa do domínio (linguagem sequencial — Scott McCloud/Will Eisner: sarjeta/closure, transições, página como arquitetura; roteiro/lettering — full script vs Marvel method, formato, balão enxuto, virada de página, webtoon) + padrão de ouro dos anteriores.

### Nicho comics v2
- **7 templates**: OBRA, PERSONAGENS, ROTEIRO, MUNDO, STATUS, LOG-TEMPLATE (núcleo) + **PRANCHAS** (opcional, breakdown de páginas/thumbnails).
- **ROTEIRO.md** em formato real de quadrinho (PÁGINA/QUADRO/BALÃO/LEGENDA/SFX), com marca L/R para a virada de página e notas de transição.
- **OBRA.md** com método de roteiro e direção de leitura (incl. scroll vertical do webtoon); PERSONAGENS com design/silhueta + formato de balão característico.
- **7 behaviors**: continuidade tem memória; pensa na sarjeta/closure (não só no quadro); a página é arquitetura (controla o tempo, a quebra de página guarda o reveal); um quadro uma ação; escreve para o artista/letreirista (balão ≤25 palavras); mostre no desenho não no balão; escreve/estrutura — o artista desenha.
- **6 prompts G-L**: G Conceito, H Escrever roteiro (página/quadro), I Planejar páginas (layout/ritmo), **J Resolver transição/sequência**, K Revisar diálogo e balões, **L Diagnosticar ritmo/leitura travada**.

### Fundamento (pesquisa 2026)
- A sarjeta e o "closure" (McCloud): o leitor preenche o que está entre quadros — é o que torna o quadrinho interativo; sarjeta padrão/larga/ausente muda o ritmo. As 6 transições de McCloud.
- A página é arquitetura que controla o tempo (quadro grande desacelera, pequeno acelera); a quebra de página (L/R) guarda o reveal; quebrar o quadro para impacto.
- Um quadro = uma ação (erro nº1 do novato); roteiro serve ao artista (full script vs Marvel method; formato claro; balão ≤25 palavras / ≤3 linhas; SFX/display lettering).
- Webtoon/scroll vertical é outra experiência (respiro, "thumb stops"), não um resize. Mostre no desenho; silêncio é recurso.
- Papel do assistente: não desenha — escreve roteiro, planeja página, mantém coerência; o traço é do artista.

### Validação
- Teste DOM (jsdom): 17/17 nichos, 0 erros, selects do topbar populando. Comics com 12 prompts e 7 templates.

### Marco
- **TODOS os 7 criativos de conteúdo concluídos** (game, pixel, music, rpg, cuisine, animation, comics). Falta só o brainstorm (fechamento poético) + custom (gerador).

---

## v1.16.0 — 2026-05-30 — Etapa 14: nicho animation (Animação) aprofundado

Décimo-quarto nicho (6º criativo; penúltimo antes do fechamento). Matéria-prima: pesquisa do domínio (ofício — 12 princípios de animação de Disney/Thomas & Johnston; pipeline — 3 fases, cadeia roteiro→storyboard→animatic que trava o timing) + padrão de ouro dos anteriores. O nicho antigo era forte em "série/roteiro" mas raso no ofício de animação; v2 equilibra os dois lados.

### Nicho animation v2
- **8 templates**: PROJETO, PERSONAGENS, ROTEIROS, ESTILO, PRODUCAO, STATUS, LOG-TEMPLATE (núcleo) + **CENAS** (opcional, quebra shot a shot).
- **ROTEIROS.md** com beats + notas de staging/timing pretendido (resolver no papel) + solução visual (mostre, não conte).
- **ESTILO.md** ganhou seção "Linguagem de movimento" (frame rate/on-twos, quais dos 12 princípios definem o feel, timing característico); **PRODUCAO.md** com o pipeline explícito (pré→produção→pós) e o "cemitério saudável" de cortes.
- **7 behaviors**: continuidade tem memória; os 12 princípios são o ofício (com moderação); trava o timing antes da produção cara (storyboard/animatic); voz e design por personagem (silhueta que comunica); arco do episódio E da série; mostre em movimento não conte; orienta/estrutura — o animador executa.
- **6 prompts G-L**: G Conceito/história, H Roteiro, **I Storyboard/animatic (resolver o ritmo)**, J Animar uma ação (os princípios), **K Diagnosticar movimento sem vida**, L Decisão de escopo.

### Fundamento (pesquisa 2026)
- 12 princípios (Disney/Thomas & Johnston): squash&stretch, antecipação, staging, ease in/out, arcos, follow-through, timing, exagero, secondary action, apelo... — dão peso/vida/clareza; usar com moderação; ignorá-los é dos erros que mais estragam animação.
- Pipeline em 3 fases (pré→produção→pós); a cadeia roteiro→storyboard→animatic TRAVA timing/staging antes da produção cara; o animatic é a ponte que revela problemas de pacing cedo.
- Silhueta que comunica personalidade (design simples mas individual); foco no timing tanto quanto no visual.
- Papel do assistente: não anima nem desenha — orienta princípios/estrutura/roteiro/pipeline; o "ficou com vida" se vê no movimento, é do animador.

### Validação
- Teste DOM (jsdom): 17/17 nichos, 0 erros, selects do topbar populando. Animation com 12 prompts e 8 templates.

---

## v1.15.0 — 2026-05-30 — Etapa 13: nicho cuisine (Cozinha) aprofundado

Décimo-terceiro nicho (5º criativo). O caso The Brazilian House foi VERIFICADO e descartado para este nicho (é projeto de design gráfico de cardápio físico, não culinária — já serviu ao nicho design). Matéria-prima: pesquisa própria do domínio (desenvolvimento de receita — ratios, teste com 1 variável, padronização; menu/restaurante — engenharia de cardápio, contribution margin vs food cost %, plate cost) + padrão de ouro dos anteriores.

### Nicho cuisine v2
- **6 templates**: CONCEITO, RECEITAS, MENU, STATUS, LOG-TEMPLATE (núcleo) + **CUSTOS** (opcional, plate cost/margem). (REFERENCIAS antiga foi absorvida em CONCEITO/MENU.)
- **RECEITAS.md** centrado no RATIO (a proporção) + método com o PORQUÊ + pontos críticos + alérgenos — não só lista de ingredientes.
- **MENU.md** com engenharia de cardápio (matriz popularidade × margem: estrela/enigma/cavalo de batalha/abacaxi); **CUSTOS.md** com plate cost e a lição bife × frango (margem > food cost %).
- **7 behaviors**: o ratio é a fundação; muda uma coisa por teste; a pesquisa informa não dirige; NÃO cozinho nem provo (o cozinheiro prova — paralelo ao 'não ouço áudio' do music); técnica com o porquê (ciência); custo e margem (não só food cost %); alergias e clareza.
- **6 prompts G-L**: G Desenvolver receita, H Escalar/adaptar, I Diagnosticar prato que falhou, J Montar/ajustar menu, K Custo e precificação, **L Combinar sabores/criar do zero**.

### Fundamento (pesquisa 2026)
- Ratios são a fundação: saber a proporção é saber todas as variações (vinagrete 3:1, bolo em partes iguais); escolha de ingrediente dentro do ratio = personalidade.
- Desenvolvimento: mudar UMA variável por teste; testar ≥2x; a pesquisa informa o primeiro teste (nunca aleatório), não dirige; Flavor Bible para combinações; outra pessoa testa a clareza.
- Menu: engenharia de cardápio (popularidade × lucratividade); CONTRIBUTION MARGIN importa mais que food cost % (bife 50% põe mais no caixa que frango 33%); plate cost padronizado (incluir tempero/guarnição); rever sazonal/trimestral.
- Papel do assistente: não tem paladar — orienta ratio/técnica/estrutura/custo; o ponto e o tempero são do cozinheiro.

### Validação
- Teste DOM (jsdom): 17/17 nichos, 0 erros, selects do topbar populando. Cuisine com 12 prompts e 6 templates.

---

## v1.14.0 — 2026-05-30 — Etapa 12: nicho rpg (Mestres de RPG) aprofundado

Décimo-segundo nicho (4º criativo). Matéria-prima: pesquisa do domínio (prep — método Lazy DM/Sly Flourish, prep leve, segredos abstratos; mesa — agência do jogador, yes-and, improviso, NPCs com motivação, Session Zero/safety tools, pacing) + padrão de ouro dos anteriores.

### Nicho rpg v2
- **8 templates** (antes 7): MUNDO, PJs, NPCs, CAMPANHA, SESSAO, STATUS, LOG-TEMPLATE (núcleo) + **REGRAS-CASEIRAS** (opcional, house rules/rulings/Session Zero).
- **SESSAO.md** reestruturado no método Lazy DM (início forte, cenas modulares, segredos, NPCs, ameaças, recompensas, cliffhanger).
- **CAMPANHA.md** com "situação atual (não enredo linear)", segredos abstratos da revelação, e fios soltos/promessas a pagar; **PJs.md** com gancho pessoal e spotlight (equilíbrio de holofote); **NPCs.md** com voz/motivação/stakes + "bag of tricks".
- **7 behaviors**: lore tem memória; NPCs com voz/motivação/stakes; PJs no banco do motorista (mestre é facilitador, não oponente); prep leve do que a party toca; segredos abstratos da revelação; improvisa com coerência (yes-and); cuida da mesa (Session Zero, segurança, pacing).
- **6 prompts G-L**: G Criar mundo, H Preparar sessão (Lazy DM), I Encarnar/criar NPC, **J Improvisar agora** (a party saiu do previsto), K Processar a sessão (pós-mesa), **L Resolver problema de mesa**.

### Fundamento (pesquisa 2026)
- Método Lazy DM (Sly Flourish): prep sessão-a-sessão, leve e modular; o mínimo é início forte + 2-3 cenas + 2-3 NPCs + segredos; improvise o resto. Framework vs. detalhe (como jazz).
- Prep o que a party vai tocar, não o mundo inteiro; segredos/pistas são o tecido conectivo, abstratos de como serão revelados.
- Agência do jogador é central: o GM é facilitador, não oponente; as escolhas dos PJs dirigem a história. Improvisar > preparar; "sim, e..." em vez de bloquear.
- NPCs com motivação, voz distinta e stakes (proativos). Session Zero + ferramentas de segurança (linhas e véus, X-Card); pacing em camadas; o divertimento de todos antes da história perfeita.

### Validação
- Teste DOM (jsdom): 17/17 nichos, 0 erros, selects do topbar populando. RPG com 12 prompts e 8 templates.

---

## v1.13.0 — 2026-05-30 — Etapa 11: nicho music (Música) aprofundado

Décimo-primeiro nicho (3º criativo). Matéria-prima: pesquisa do domínio (produção — 4 fases demo→master, pré-produção, arranjo; mix/teoria — gain staging, EQ, kick×baixo, reference track; letra/songwriting — prosódia, específico→universal, hook) + padrão de ouro dos anteriores.

### Nicho music v2
- **7 templates** (antes 6): PROJETO, FAIXAS, LETRAS, ARRANJO, STATUS, LOG-TEMPLATE (núcleo) + **REFERENCIAS** (opcional, biblioteca destrinchada). HARMONIA virou ARRANJO (harmonia + arranjo + decisões + checklists técnicos).
- **PROJETO.md** com sonoridade-alvo + voz lírica + referências como lente; **LETRAS.md** com prosódia e o princípio específico→universal; **ARRANJO.md** com decisões (intenção) + checklists técnicos de pré-produção/mix/QC.
- **7 behaviors**: honestidade sobre o som (NÃO ouço áudio — julgo no papel, o produtor confere de ouvido); letra com voz e prosódia; harmonia em humanês (ligada ao efeito); referência como lente não cópia; arranjo é movimento; registra a intenção; orienta e propõe, o artista toca e decide.
- **6 prompts G-L**: G Conceito/sonoridade, H Escrever/revisar letra, I Harmonia/progressões, J Estrutura/arranjo, K Checklist de mix (ordem técnica), **L Destravar (bloqueio criativo)**.

### Fundamento (pesquisa 2026)
- 4 fases (demo→gravação→mix→master); pré-produção (referência, BPM/tom, esboço); arranjo = quando elementos entram/saem; o gap de QC pré-master é onde se perde qualidade.
- Mix: gain staging primeiro (mix estático antes de plugins, headroom -6 a -3dB); EQ é dar espaço (kick×baixo, cortar mud 125-500Hz); reference track é bússola.
- Letra: prosódia (casamento palavra+música); partir do específico (imagem concreta) para o universal; hook = simplicidade/repetição/contraste/prosódia; ritmo melódico é a fundação; rima é ferramenta, não obrigação.
- Limite do assistente: não ouve áudio — orienta teoria/estrutura/letra e dá checklists; o sonoro é do ouvido do artista.

### Validação
- Teste DOM (jsdom): 17/17 nichos, 0 erros, selects do topbar populando. Music com 12 prompts e 7 templates.

---

## v1.12.0 — 2026-05-30 — Etapa 10: nicho pixel art aprofundado

Décimo nicho (2º criativo; 3º favorito do usuário). Matéria-prima: pesquisa do domínio (fundamentos — clusters, AA, dithering, silhueta, evitar jaggies/banding/pillow; animação — timing, squash&stretch, anticipation, pivô; workflow/consistência — style guide anti-drift, resolução em grade, outline padronizado) + padrão de ouro dos anteriores.

### Nicho pixel v2
- **7 templates** (antes 6): ESTILO, SPRITES, ANIMACAO, RESTRICOES, STATUS, LOG-TEMPLATE (núcleo) + **TILESET** (opcional, cenários).
- **ESTILO.md** trava paleta (com rampas/hue shifting), resolução+grade, outline padronizado, fonte de luz fixa, e a "assinatura negativa" (vilões banidos).
- **ANIMACAO.md** com timing de referência por ação (idle ~400ms, walk ~100-150ms, run ~80-100ms, hold no impacto), squash&stretch, anticipation como game design, e pivô consistente (anti-janky).
- **SPRITES.md** cataloga com silhueta, paleta usada, pivô e estado; RESTRICOES separa limites técnicos e disciplinas autoimpostas.
- **7 behaviors**: paleta é lei; silhueta antes de tudo; AA é escolha (não default); caça jaggies/banding/pillow/tangentes; timing antes de frames; trava consistência (anti-drift); orienta e critica — o artista executa.
- **6 prompts G-L**: G Definir estilo/paleta, H Planejar sprite, I Criticar sprite, J Planejar animação, K Diagnosticar problema visual, **L Auditar consistência (anti-drift)**.

### Fundamento (pesquisa 2026)
- Fundamentos: clusters para textura, silhueta legível primeiro, sombrear = esculpir forma (não enfeitar); AA é controverso (muitos evitam — borda dura é estética); paleta limitada força melhor design.
- Vilões: jaggies, doubles, banding, pillow shading, tangentes — com seus consertos.
- Animação: timing é tudo (poucos frames bem cronometrados > muitos flat); squash&stretch vale até em 16×16 (1px); anticipation é game design (telegrafar ataques); pivô inconsistente é o erro nº1.
- Consistência: style guide escrito cedo previne visual drift (o assassino indie); resolução em grade limpa; outline padronizado nunca misturado; 32×32 é o sweet spot.
- Papel do assistente: orienta/planeja/critica técnica e mantém coerência — não desenha os pixels.

### Validação
- Teste DOM (jsdom): 17/17 nichos, 0 erros, selects do topbar populando. Pixel com 12 prompts e 7 templates.

---

## v1.11.1 — 2026-05-30 — fix: selects do topbar (Gênero/Engine/Fase) vazios

Correção de bug funcional na interface, reportado pelo usuário (dropdowns do topbar apareciam vazios no game design e em outros nichos).

### Corrigido
- **Selects do topbar não populavam.** A `renderTopbar` só lia `f.opts` (formato de pares `[[valor,label]]`), mas os nichos reconstruídos (client, narrative, marketing, research, product, business, game) definem as opções como `options:["string",...]`. Resultado: `f.opts` indefinido → nenhuma `<option>` gerada → dropdown vazio. Agora a função aceita os DOIS formatos (`opts` de pares e `options` de strings), normalizando internamente. Imune a isso no futuro.
- **Idioma aparecia em branco.** 10 campos `langSel` usavam `default:"pt-BR"`, mas `LANGS` usa o valor `"pt"` — o default não casava com nenhuma opção. Corrigido para `default:"pt"` (agora mostra "Português (pt-BR)" selecionado).
- Selects sem default agora mostram um placeholder "—" inicial (em vez de auto-selecionar a primeira opção silenciosamente).

### Lição registrada
- O teste jsdom validava contagem de templates/prompts/preview, mas NÃO o conteúdo do topbar — por isso o bug passou. Teste de regressão do topbar (contar opções reais por select) foi adicionado ao ritual de validação.

### Validação
- Teste DOM: 17/17 nichos, 0 erros. game (Gênero 14 / Engine 11 / Fase 6), research (Área 8 / Fase 6), pixel (formato antigo, 4/5/4) — todos populam. Idioma = Português em todos.

---

## v1.11.0 — 2026-05-30 — Etapa 9: nicho game design aprofundado + seletor de SO

Nono nicho (primeiro CRIATIVO) reconstruído — o 2º favorito do usuário, com refino dedicado. Matéria-prima: pesquisa do domínio (MDA framework; economia/balanceamento de sistemas; produção indie e scope creep) + padrão de ouro dos anteriores.

### Seletor de sistema operacional (ideia i-N5, implementada)
- Novo campo no "Construir instrução" (Windows-CMD / Windows-PowerShell / macOS / Linux / não especificar). Injeta nas Instruções E numa seção "Ambiente" do CLAUDE.md a sintaxe certa de comandos de terminal (continuação de linha, caminhos), evitando o bug do `git commit` que quebrou no CMD do usuário. Padrão = não especificar. Persiste no estado.

### Nicho game v2
- **8 templates** (antes 7): JOGO, MECANICAS, UNIVERSO, ARTE-E-SOM, PRODUCAO, STATUS, LOG-TEMPLATE (núcleo) + **NIVEIS** (opcional, level design).
- **JOGO.md** começa pela EXPERIÊNCIA alvo (aesthetic) + core loop + pilares + anti-escopo (GDD enxuto e vivo).
- **MECANICAS.md** registra a INTENÇÃO por trás dos números (curva pretendida, sensação), economia com sources/sinks, premissas de jogador.
- **PRODUCAO.md** é a defesa contra scope creep: MVP, vertical slice, marcos, e o "cemitério saudável" (cortado/adiado com porquê).
- **7 behaviors**: começa pela experiência (MDA); pensa em sistemas; ancora no core loop; guarda a intenção por trás do número; trata escopo como assassino; design é hipótese a testar; explora mas o designer decide.
- **6 prompts G-L**: G Conceito/core loop, H Projetar mecânica, I Balancear sistema, J Decisão de escopo (cabe ou corta), K Playtest, **L Diagnosticar 'não está divertido'**.

### Fundamento (pesquisa 2026)
- MDA: começar pela aesthetic (a experiência), mecânicas → dynamics → aesthetics; core loop é o coração; definir a emoção alinha tudo; GDD enxuto e vivo.
- Economia começa com intenção; curvas (exponencial/logarítmica/sigmoide) têm propósito; alvo é o Flow (esforço×recompensa); simulação revela edge cases; pense em sistemas, não features.
- Scope creep é o assassino nº1 de jogos indie; cada "não" é um "sim" ao jogo terminado; vertical slice (cortar escopo, não qualidade); ideia boa que não cabe → registrar para depois.
- Design é hipótese; validar barato (protótipo de papel, vertical slice, playtest) antes de comprometer produção.

### Validação
- Teste DOM (jsdom): 17/17 nichos, 0 erros. Game com 12 prompts e 8 templates. Seletor de SO testado (injeta em Instruções + CLAUDE.md).

---

## v1.10.0 — 2026-05-30 — Etapa 8: nicho business (Negócios) aprofundado

Oitavo nicho reconstruído — fecha os nichos "sérios". Matéria-prima: pesquisa do domínio (estratégia — frameworks como lentes, OKR, Business Model Canvas, SWOT/Porter; unit economics — CAC/LTV/runway, declarar premissas; decisão — first principles, risco e custo de oportunidade) + padrão de ouro dos anteriores.

### Antes / correção
- **fix(meta): regra de commit corrigida para CMD do Windows.** O `\` (continuação de linha bash) quebrava no CMD do usuário. CLAUDE.md do projeto agora especifica: comando numa linha só, repetindo `-m` (cada `-m` = um parágrafo). Registrada ideia i-N5 (comandos sensíveis ao SO).

### Nicho business v2
- **7 templates** (antes 6): CONTEXTO, OBJETIVOS, ANALISE, DECISIONS, STATUS, LOG-TEMPLATE (núcleo) + **MODELO-FINANCEIRO** (opcional, unit economics).
- **CONTEXTO.md** com modelo de negócio (à la Canvas) + mercado + restrições.
- **OBJETIVOS.md** como FILTRO de decisão, com OKR (objetivo + KR mensuráveis) e "o que decidimos NÃO perseguir".
- **ANALISE.md** estruturada em premissas → análise → sensibilidade → conclusão → contraponto.
- **MODELO-FINANCEIRO.md** com tabela de unit economics (margem, CAC, LTV, LTV:CAC, payback, churn, runway), cenários e "a história por trás dos números".
- **6 behaviors** (reescritos): premissa sempre na mesa; número com conta (não chutado); sempre o contraponto; first principles antes de framework; risco e custo de oportunidade; a estratégia é o filtro.
- **6 prompts G-L**: G Diagnosticar, H Modelar números/unit economics, I Avaliar decisão (contraponto), J Planejar, K Aplicar lente/framework, **L Pensar cenários**.

### Fundamento (pesquisa 2026)
- Frameworks são lentes complementares, não receitas; combinar só se cada um agregar; entender o problema (first principles) vem antes.
- OKR para metas mensuráveis; estratégia como filtro de decisão ("isto nos aproxima da meta?"); foco é dizer não.
- Unit economics: poucos números importam (CAC, LTV, churn, margem, burn); são interdependentes (escalar com fundamento ruim queima caixa); LTV:CAC ~3:1, payback tão importante quanto a razão; SEMPRE declarar premissas.
- Decisão por risco E custo de oportunidade; a narrativa por trás dos números importa mais que a planilha.

### Validação
- Teste DOM (jsdom): 17/17 nichos, 0 erros. Business com 12 prompts e 7 templates; tags semânticas corretas.

---

## v1.9.0 — 2026-05-30 — Etapa 7: nicho marketing aprofundado + afixo nos downloads

Sétimo nicho reconstruído + implementação da ideia N3-B (prefixo/sufixo nos downloads).

### Afixo opcional nos nomes de arquivo (ideia i-N3 parte B)
- Nova caixa na aba Templates: escolher **padrão** (nome original, como sempre), **prefixo** ou **sufixo**, com um campo de texto.
- Função única `applyAffix(name)` aplicada em downloadFile, downloadAllTemplates, ZIP e CLAUDE.md — um só ponto de verdade.
- Padrão = inalterado: quem não ativa continua baixando `STATUS.md`. Ativando prefixo "meu-projeto" → `meu-projeto__STATUS.md`; sufixo → `STATUS__meu-projeto.md`. Sanitiza espaços/barras/aspas. Preview ao vivo.

### Nicho marketing v2
- **7 templates** (antes 6): MARCA, AUDIENCIA, TOM-E-VOZ, PAUTA, STATUS, LOG-TEMPLATE (núcleo) + **RESULTADOS** (opcional, desempenho por funil).
- **MARCA.md** com os 3-5 PILARES de conteúdo (temas que a marca possui, ligados a dor da audiência).
- **TOM-E-VOZ.md** com eixos de tom, exemplos aprovados/evitados, vocabulário e ajustes por canal.
- **PAUTA.md** como calendário vivo (tabela tema/pilar/formato/canal/status) + banco de temas + histórico.
- **6 behaviors** (reescritos): ancora nos pilares; voz consistente e do humano (IA é multiplicador); escreve para a audiência; adapta ao canal (não copia); distingue vanity de métrica real; calendário vivo.
- **6 prompts G-L**: G Estratégia/pilares, H Gerar pauta, I Escrever peça, **J Repurposing**, K Analisar desempenho (vanity vs. real), L Calibrar voz.

### Fundamento (pesquisa 2026)
- Content pillars (3-5 temas que a marca possui) dão direção e autoridade; conteúdo sem plano vira pilha de assets.
- Calendário editorial é documento vivo; estratégia documentada → mais resultado.
- Voz consistente entre formatos/canais; IA é multiplicador, humano é dono do POV/voz/precisão.
- Distribuição é estratégica (formato nativo por plataforma); repurposing multiplica, não copia.
- Métrica organizada pelo funil (awareness/consideração/decisão/lealdade); vanity ≠ actionable; foco em poucas métricas com contexto.

### Validação
- Teste DOM (jsdom): 17/17 nichos, 0 erros. Marketing com 12 prompts e 7 templates. Afixo testado (padrão/prefixo/sufixo, sanitização, preview).

---

## v1.8.0 — 2026-05-29 — Etapa 6: nicho product (Produto/UX) aprofundado

Sexto nicho reconstruído; fecha os nichos "sérios". Matéria-prima: pesquisa do domínio (discovery moderno — Opportunity Solution Tree, JTBD; artefatos de PM — PRD, personas, jornadas; priorização — RICE, North Star) + padrão de ouro dos anteriores.

### Adicionado / enriquecido no nicho product
- **7 templates** (antes 6): PRODUTO, PERSONAS, JORNADAS, DECISIONS, STATUS, LOG-TEMPLATE (núcleo) + **EXPERIMENTOS** (opcional, validação por hipótese).
- **PRODUTO.md** com North Star Metric + anti-escopo + proposta de valor via JTBD.
- **PERSONAS.md** centrado em JOB (não demografia), com alternativas atuais e sinais de comportamento real (observado vs. suposto).
- **JORNADAS.md** com tabela passo/emoção/atrito + oportunidades (espaço de problema, não soluções).
- **DECISIONS.md** com métrica esperada e hipóteses/riscos por decisão.
- **6 behaviors** (reescritos): problema antes da solução (JTBD), sempre métrica de sucesso, chama o risco, prioriza com critério (não HiPPO), registra racional, fala pelo usuário com humildade.
- **6 prompts G-L**: G Discovery de pedido, H Escrever spec/PRD, I Priorizar, J Registrar decisão, K Analisar métrica, **L Mapear oportunidades (OST)**.

### Fundamento (pesquisa 2026)
- Discovery moderno = Opportunity Solution Tree (outcome → oportunidades → soluções → experimentos); resistir a pular para solução.
- JTBD: "as pessoas contratam um produto para um job"; solução para problema grande vale mais; o problema vem antes da solução.
- Priorização (RICE) é APOIO à decisão, não veredito; afastar o HiPPO; erro comum é confiança alta sem avaliar risco.
- Definir métrica de sucesso ANTES previne scope creep; North Star captura valor real, não vaidade; discovery é contínuo.

### Validação
- Teste DOM (jsdom): 17/17 nichos, 0 erros. Product com 12 prompts (6 A-F + 6 G-L) e 7 templates; tags semânticas corretas.

---

## v1.7.0 — 2026-05-29 — Etapa 5: nicho research (Pesquisa) aprofundado

Quinto nicho reconstruído. Matéria-prima: pesquisa aprofundada do domínio (workflow de pesquisa/Zettelkasten; integridade e citação na era da IA; argumentação e síntese acadêmica) + o padrão de ouro dos nichos anteriores.

### Adicionado / enriquecido no nicho research
- **8 templates** (antes 6): TEMA, FONTES, HIPOTESES, SINTESE, STATUS, LOG-TEMPLATE (núcleo) + **GLOSSARY** e **HISTORY** (opcionais).
- **FONTES.md** reforçado: regra dura de só catalogar fonte VERIFICADA, citekey (autor-ano), e — central — a nota de POR QUE cada fonte importa (apoia/complica/contradiz a tese), além de uma fila "a verificar".
- **HIPOTESES.md** com três níveis explícitos (evidência × hipótese × especulação), status por hipótese, e seções de confirmadas/refutadas/intuições.
- **SINTESE.md** reformulado como ARGUMENTO: mapa do argumento, síntese por eixo temático (não por fonte), conceitos definidos, contra-argumentos e respostas, lacunas.
- **7 behaviors** (antes 5): citelock reforçado, hipótese vs. evidência vs. especulação, steel-man, **síntese é argumento não resumo**, **lacuna → tese**, **toda nota diz por que existe**, traduções controladas.
- **6 prompts G-L** (reescritos): G Mapear literatura (de fonte-semente, sem inventar citação), H Fichar fonte, I Testar hipótese, J Avançar síntese, **K Auditar integridade das citações**, L Revisar argumento.
- **Gatilhos próprios** (triggersExtra): fonte verificada → FONTES; hipótese muda status → HIPOTESES; avanço → SINTESE; conceito definido → SINTESE/GLOSSARY.

### Fundamento (pesquisa 2026)
- Citação fabricada é crise real: ~40% das referências geradas por IA são erradas/inexistentes; alucinação é INDUZIDA pelo pedido, não inevitável; confiança ≠ correção. Daí o citelock como regra dura e o prompt de auditoria.
- Notas precisam dizer POR QUE existem (Zettelkasten); bibliografia separada das notas de ideia; conhecimento deve sobreviver ao fim do projeto.
- Síntese ≠ resumo: conexões/padrões/tensões entre fontes; cada fonte tem função; sinalizar fonte dominante e asserção sem sustentação.
- Tese precisa ser arguível (existe contra-argumento crível); posicionar como lacuna→tese; enfrentar a objeção mais forte (steel-man).

### Validação
- Teste DOM (jsdom): 17/17 nichos, 0 erros. Research com 12 prompts (6 A-F + 6 G-L) e 8 templates; tags semânticas corretas.

---

## v1.6.0 — 2026-05-29 — Etapa 4: nicho narrative (Narrativa & Ficção) aprofundado

Quarto nicho reconstruído. Matéria-prima: pesquisa aprofundada do domínio (story bible e continuidade; o papel da IA na ficção; craft de estrutura) + o padrão de ouro de dev/client/design v2. Sem caso real ainda — domínio coberto por pesquisa.

### Adicionado / enriquecido no nicho narrative
- **9 templates** (antes 7): BIBLIA, PERSONAGENS, ENREDO, VOZ, CONTINUIDADE, STATUS, LOG-TEMPLATE (núcleo) + **CRONOLOGIA** e **GLOSSARY** (opcionais).
- **BIBLIA.md** (reformulado de UNIVERSO): a story bible com Tier 1 / Tier 2 explícitos (essencial primeiro, aprofunda sob demanda) + pilares de continuidade.
- **PERSONAGENS.md** enriquecido: aparência que não pode variar, querer (externo) × precisar (interno) como motor do arco, voz/fala, e "evolução registrada" (onde o personagem está AGORA, para não regredir).
- **ENREDO.md** (reformulado de TRAMA): estrutura + resumo rolante do que aconteceu + o que vem + decisões de enredo (DEC) + fios soltos a pagar (setup/payoff).
- **CONTINUIDADE.md** (reformulado de INCONSISTENCIAS): notas de continuidade + grafia canônica (tabela) + convenções de estilo + furos resolvidos.
- **6 prompts G-L** (reescritos): G Explorar continuações, H Revisar continuidade, I Feedback de desenvolvimento (pacing/arco), J Simular diálogo de personagem, K Registrar decisão narrativa, L Checar voz e grafia.
- **6 behaviors específicos** — o mais importante: «A IA não escreve a história — explora, o autor decide». Mais: separa problema mecânico de julgamento subjetivo; continuidade consulta antes de inventar; protege a voz do autor; beats como diagnóstico não fórmula; não super-documenta.
- **builderSection** ampliado: + tempo verbal; gênero/formato/POV reorganizados.

### Fundamento (pesquisa 2026)
- A story bible ancora consistência entre sessões (igual à sala de roteiristas de TV); mas NÃO super-documentar — Tier 1 primeiro, escrever importa mais que catalogar.
- A IA NUNCA escreve a história: a voz do autor é insubstituível; risco de manter prosa-IA sem examinar se soa como o autor.
- A IA é confiável no mecânico (continuidade, pacing, lógica), não no julgamento subjetivo (se a cena merece o pagamento emocional, se a metáfora funciona) — essas decisões são do autor.
- Beats/estrutura são diagnóstico na revisão, não molde a priori (risco de virar "versão burra do próprio estilo"); a história tem prioridade sobre o outline.
- Continuação = explorar possibilidades para o autor desenvolver na própria voz; simular diálogo ajuda a entender dinâmicas.

### Validação
- Teste DOM (jsdom): 17/17 nichos, 0 erros. Narrative com 12 prompts (6 A-F + 6 G-L) e 9 templates; tags semânticas corretas.

---

## v1.5.0 — 2026-05-29 — Etapa 3: nicho design (Design Visual) aprofundado

Terceiro nicho reconstruído. Matéria-prima: pesquisa aprofundada do domínio (workflow de design e gestão de revisões; sistema de identidade de marca com 6 ativos e cores multi-espaço; pré-impressão/prepress) + o caso real The Brazilian House (peça impressa, cliente que usa IA, foco em legibilidade) + o padrão de ouro de dev/client v2.

### Adicionado / enriquecido no nicho design
- **9 templates** (antes 7): PROJETO, CLIENTE, MARCA, REFERENCIAS, DECISIONS, REVISOES, STATUS, LOG-TEMPLATE (núcleo) + **PRODUCAO** (opcional, pré-impressão).
- **MARCA.md** (novo, central): sistema visual com os 6 ativos — logo (clear space, tamanhos mínimos, usos proibidos), **paleta em HEX/RGB/CMYK/Pantone** (para a cor não mudar entre tela e papel), tipografia, extensões, tom.
- **PRODUCAO.md** (novo, opcional): specs por entregável + **checklist de pré-impressão** (CMYK, sangria, margem de segurança, 300 DPI, fontes incorporadas, marcas de corte, prova real, PDF/X). Resolve o que o caso The Brazilian House expôs.
- **6 prompts G-L** (antes 4): G Brief/onboarding, H Explorar conceito (apresentar 2-3 direções), I **Interpretar feedback visual vago**, J Registrar decisão visual, K **Checklist de pré-impressão/entrega**, L **Preparar apresentação ao cliente**.
- **6 behaviors específicos**: dois olhares (designer + público-final); feedback = problema do cliente, solução do designer; consistência com o sistema visual; guarda escopo/rodadas; verifica specs técnicas de impressão; distingue referência de conteúdo vs. estilo.
- **Gatilhos próprios** (triggersExtra): conceito definido → DECISIONS+MARCA; versão entregue → REVISOES+STATUS; decisão de cor/fonte → MARCA+DECISIONS; peça indo p/ impressão → checklist PRODUCAO; pedido extra → 'Yes-and'.

### Fundamento (pesquisa 2026)
- Brief é a fundação; rodadas limitadas (2-3) com escopo claro; documentar feedback evita "ele disse, ela disse".
- Feedback deve ser específico, não prescritivo: a intuição do cliente sobre o PROBLEMA costuma estar certa, a SOLUÇÃO vem do designer.
- Identidade = 6 ativos; cores precisam de todos os espaços (HEX/RGB/CMYK/Pantone) para não mudar de tom entre mídias; logo precisa de regras técnicas (clear space, mínimos).
- Pré-impressão: CMYK desde o início, sangria 3mm, 300 DPI no tamanho final, fontes incorporadas, e PROVA REAL antes da tiragem.

### Validação
- Teste DOM (jsdom): 17/17 nichos, 0 erros. Design com 12 prompts (6 A-F + 6 G-L) e 9 templates; tags semânticas corretas.

---

## v1.4.0 — 2026-05-29 — Etapa 2.5: consolidação da fundação + dogfooding

Pausa deliberada antes da Etapa 3, motivada por três pontos levantados pelo usuário e pela evolução do projeto-feedback GameDataHub2 (que, independentemente, convergiu para regras iguais às nossas — validação).

### Adicionado à fundação (universal, todos os nichos)
- **9º e 8º princípios universais** (antes 7):
  - **«Estuda o domínio antes de estruturar»** — ao aprofundar uma área com práticas estabelecidas, pesquisa o estado-da-arte antes de montar a estrutura. Eleva a regra que tornou o client bom de acaso a lei.
  - **«Verifica antes de pedir arquivo»** — quando o usuário diz «já subi X», procura X primeiro; só pede upload se não achar. Vinda do GameDataHub2; conecta ao princípio de não desperdiçar tokens.
- **Nova seção no CLAUDE.md gerado**: «Verifica antes de pedir um arquivo» (regra dura).

### Refinado
- **Protocolo de entrega de docs**: incorporada a nuance do GameDataHub2 — o que decorre do trabalho do assistente, o assistente registra (sem esperar pedido); o que o usuário quer acrescentar por conta é dele. Reforçado «entregar o conjunto consistente de uma vez; estado meio-atualizado é pior que não mexer».

### Dogfooding (o kit aplicado a si mesmo)
- **Criado `meta/CLAUDE.md`** do próprio projeto Kit: ritual de início, os 9 princípios aplicados a nós, padrões de código do index.html (incluindo a armadilha do `${today}` vs `${today()}`), como manter os docs, o processo de aprofundar um nicho (Etapas), e o checklist de validação. Resolve a transferência de contexto entre conversas do nosso próprio desenvolvimento.

### Validação
- Teste DOM (jsdom): 17/17 nichos, 0 erros. 9 princípios universais confirmados em todos os nichos.

---

## v1.3.0 — 2026-05-29 — Etapa 2: nicho client (Gestão de Cliente) aprofundado

Segundo nicho reconstruído em profundidade. Matéria-prima: feedback de uso real (BRIEFING do projeto The Brazilian House) + pesquisa de práticas profissionais do nicho (gestão de escopo, rodadas de revisão, "Yes-and" para scope creep, confirmação por escrito, comunicação difícil) + o padrão do dev v2.

### Adicionado / enriquecido no nicho client
- **8 templates** (antes 6): CLIENTE, PROJETO, ACORDOS, STATUS, ENTREGAS, LOG-TEMPLATE (núcleo) + **COMUNICACOES** e **FINANCEIRO** (opcionais).
- **6 prompts G-L** (antes 4): G Onboarding, H Registrar reunião, I Pedido fora de escopo ("Yes-and"), J Escrever comunicação (pensando na relação), **K Interpretar feedback ambíguo do cliente**, **L Preparar conversa difícil**.
- **6 behaviors específicos** reescritos a partir do caso real e da indústria: atua como profissional E cliente-final; distingue feedback do cliente vs. de IA/terceiros; guarda escopo com "Yes-and"; confirma o combinado por escrito; preserva a relação ao comunicar; verifica afirmações técnicas antes de afirmar.
- **Gatilhos próprios** (triggersExtra): reunião → ACORDOS+STATUS; pedido fora de escopo → ACORDOS + rascunho; entrega → ENTREGAS; mensagem-chave → COMUNICACOES; cotação/fatura → FINANCEIRO.

### Avanços de conteúdo notáveis
- **PROJETO.md** agora fixa entregáveis, **rodadas de revisão contratadas** e **exclusões** (o que NÃO está incluído) — a defesa central contra scope creep, confirmada pela pesquisa.
- **CLIENTE.md** captura **como o cliente dá feedback**, incluindo se ele repassa análise de IA/terceiros como se fosse dele (caso real do BRIEFING) e a dor de fundo dele (com as palavras dele).
- **STATUS.md** introduz "🎾 com quem está a bola" (cliente × prestador) — clareza de próximo passo.

### Fundamento (pesquisa 2026)
- Escopo explícito com rodadas e exclusões é a defesa central; mudança indefinida é cara.
- Scope creep se trata com "Yes-and" (reconhece, posiciona como adicional/fase-2, oferece caminho), não com "não está no escopo".
- Em comunicação difícil, o valor está em perguntar o que se quer preservar na relação e sinalizar se o tom vai sair pela culatra — não só polir texto.
- O papel do assistente é preparar (rascunho/registro); o profissional edita e envia, decide o que fazer com o feedback.

### Validação
- Teste DOM (jsdom): 17/17 nichos, 0 erros. Client agora com 12 prompts (6 A-F + 6 G-L) e 8 templates; tags semânticas corretas.

---

## v1.2.0 — 2026-05-29 — Etapa 1: nicho dev aprofundado

Primeiro nicho reconstruído em profundidade (referência de ouro para os demais), usando como matéria-prima o feedback de uso real do projeto GameDataHub.

### Adicionado ao nicho dev
- **3 arquivos opcionais** (além dos 6 do núcleo): `ROADMAP.md` (plano em fases), `GLOSSARY.md` (termos do projeto), `HISTORY.md` (conhecimento consolidado de fases antigas, lido sob demanda). Total: 9 templates.
- **5 prompts G-K** (o dev tinha zero antes): G Debugar com método (causa raiz, não band-aid), H Registrar decisão técnica (vira DEC-N), I Revisar código/diff, J Planejar feature ou fase, K Auditar antes de mexer em peça crítica.
- **Gatilhos específicos de dev** (`triggersExtra`): decisão de arquitetura → DECISIONS completo; mudança de fase → ROADMAP completo; termo novo → GLOSSARY completo.

### Enriquecido
- **CONTEXT.md**: agora inclui «Como funciona [componente] (CRÍTICO)», «Armadilhas Conhecidas» (o que NÃO fazer, com porquê) e «Contexto de Produto». Antes era só visão/stack/estrutura.
- **STATUS.md**: estrutura ✅Funcionando / 🔧Em Progresso / ❌Quebrado / 📋Backlog acionável / 📁Arquivos Críticos / 💬Última Sessão.
- **DECISIONS.md**: formato DEC-N (ADR) + FIX-N (bug grave: sintoma/causa raiz/solução/lição), com regra de arquivamento acima de ~700 linhas.
- **IDEAS.md**: separado em Usuário × Assistente + Concluídas + Descartadas (com motivo).
- **6 behaviors de dev** reescritos: comentário com propósito, preserva código existente, causa raiz, mudança mínima, sinaliza o que testar, indica prints.

### Corrigido
- **Mapeamento de categorias de arquivo**: `hist`→histórico (cresce), `ref`→referência, rolante→contexto. Antes `hist` aparecia como «opcional» e LOG-TEMPLATE como «rolante» (remendo da v1.1). Nova função única `fileTag()` substituiu a lógica duplicada em dois lugares. Nova tag visual «opcional».
- **Nota de ambiente corrigida**: a versão anterior dizia que «dentro de um Projeto não dá para gerar arquivos» — tecnicamente errado. O correto: os arquivos já no Projeto são somente-leitura, mas isso não impede gerar versões novas completas para baixar/salvar.

### Validação
- Teste DOM (jsdom): 17/17 nichos, 0 erros. Dev agora com 11 prompts (6 A-F + 5 G-K) e 9 templates. Tags semânticas conferidas em dev e game.

---

## v1.1.1 — 2026-05-29 — Entrega de documentos como arquivos completos

Ajuste de direção a partir de esclarecimento do usuário. O ponto de fricção no uso real não era "o Claude pediu pra atualizar os docs" — era **o Claude ter entregado blocos soltos de texto para o usuário costurar à mão dentro dos arquivos**. O usuário quer arquivos completos, prontos para baixar e substituir.

### Definido
- **Protocolo de entrega**: o assistente entrega sempre o ARQUIVO COMPLETO e atualizado (pronto para substituir o antigo), nunca trechos para colar/costurar. Se vários arquivos mudaram, entrega todos inteiros. As regras de higiene são aplicadas pelo assistente ao montar o arquivo — o usuário recebe o resultado já correto.
- **Ressalva de ambiente**: dentro de um Projeto do Claude (pasta somente-leitura, sem criação de arquivo para download), e só nesse caso, o assistente entrega o conteúdo completo de cada arquivo no chat, um por bloco de código, pronto para salvar. Em ambientes com criação de arquivos, entrega para baixar. Princípio idêntico: arquivo inteiro, nunca pedaços.
- **Aplicar continua sendo decisão do usuário** — mas o trabalho de montar o arquivo é do assistente, não do usuário.

### Adicionado (mantido desta sessão)
- **7º princípio universal: «Instruções sempre cuidadosas»** — qualquer instrução, guia ou passo a passo entregue ao usuário deve ser completo, detalhado e bem explicado; nunca leviano; não assume contexto que o usuário não tem.

### Corrigido em relação à versão intermediária
- Uma primeira tentativa desta sessão chegou a instruir "preparar blocos demarcados para o usuário colar" — exatamente o comportamento indesejado. Revertido: agora é arquivo completo.

### Validação
- Teste DOM (jsdom) dos 17 nichos: 0 erros; 7 princípios universais; seção «Como o assistente entrega as atualizações» presente e correta no CLAUDE.md.

---

## v1.1.0 — 2026-05-29 — Fundação transversal

Primeira etapa do refinamento pós-MVP. Não mexe nos nichos individualmente ainda — eleva a base que todos compartilham, a partir do feedback massivo recebido do Claude no projeto GameDataHub (nicho dev) e dos materiais reais de uso (design/cliente).

### Adicionado
- **2 princípios comportamentais universais** (agora 6 no total, antes 4):
  - **Analisa antes de aceitar** — o assistente não segue cegamente; avalia viabilidade de cada sugestão e se posiciona (a favor / refina / contra), sempre fundamentado. Nunca se limita às palavras do usuário.
  - **Não desperdiça tokens** — não pergunta o que já foi decidido, não pede confirmação de plano aprovado, consolida perguntas.
- **Geração de CLAUDE.md**: novo artefato gerado pelo kit, separado das Instruções do Projeto. Toggle de abas na tela de Instruções (Instruções do Projeto ↔ CLAUDE.md), cada um com seu copiar/baixar.
- **Filosofia rolante/estável/cresce** como estrutura base (constante FILE_PHILOSOPHY).
- **Regras de higiene anti-inchaço** (HYGIENE_RULES): referência cruzada em vez de duplicação; STATUS só o agora; IDEAS nunca perde; DECISIONS arquiva quando grande.
- **Tabela de gatilhos** (evento -> arquivo a atualizar) gerada no CLAUDE.md, extensível por nicho via `triggersExtra`.
- **Mapeador de comportamento temporal** por arquivo (`fileBehaviorLabel`) cobrindo os nomes de arquivo dos 17 nichos.

### Mudou
- `buildInstr()` agora produz um **núcleo denso** (ritual de início + princípios curtos + arquivos + idioma), em vez do bloco antigo. Inclui CLAUDE.md no ritual e na lista de arquivos.
- Princípios nas Instruções aparecem encurtados (primeira frase); a versão completa vai no CLAUDE.md.

### Fundamento técnico (ver DECISIONS D-012)
- Instruções do Projeto são lidas inteiras a cada mensagem (token-caras) -> núcleo enxuto.
- Arquivos de conhecimento usam RAG nos planos pagos e são fáceis de atualizar -> CLAUDE.md completo.

### Validação
- Teste DOM (jsdom) dos 17 nichos: 0 erros de JS, todos renderizam Instruções + CLAUDE.md.
- Toggle de abas, geração de ambos os artefatos, troca de nicho: sem erros.

---

## v1.0.0 — 2026-05-27 (planejado)

### Adicionado
- **18 nichos** implementados em página única:
  - 8 core: dev, design, client, narrative, marketing, research, product, business
  - 8 criativos: game, pixel, brainstorm, music, rpg, cuisine, animation, comics
  - 1 special: custom (construtor)
- **Heros visuais distintos** para cada nicho (não apenas troca de cor — estruturas próprias: terminal, swatches, kanban, editorial, feed, paper, wireframe, KPIs, HUD, grade de pixels, postits, waveform, scroll medieval, card de receita, timeline, painéis, grade vazia).
- **Custom como construtor real**: formulário para definir identidade (nome, ícone, cor, fonte), arquivos de contexto, comportamentos extras, convenções, saídas, prompts G+. Salva e carrega presets via `localStorage`. Múltiplos presets simultâneos.
- **Persistência por nicho**: trocar de nicho preserva o estado de cada um.
- **Theming via CSS variables**: `[data-niche]` e `[data-group]` no `<html>` trocam cor e família de fonte sem repintar nada via JS.
- **3 grupos de fonte display**:
  - serif (Fraunces) para a maioria
  - literary (Playfair Display) para narrative, research, music, rpg, comics
  - digital (Oxanium) para game, pixel
- **6 prompts universais (A–F)** + **4 prompts específicos (G–J)** por nicho.
- **4 comportamentos universais** + 4-5 comportamentos extras por nicho.
- **Download individual de templates** + **pacote ZIP** (via JSZip carregado por CDN sob demanda).
- **Meta-doc do próprio kit** em `meta/` usando estrutura do nicho Brainstorm.
- **`DEPLOY-GUIDE.md`** (fora do repo) com passo a passo para GitHub Pages.

### Mudou em relação à v0.x (kit Dev-only)
- Onde antes era só desenvolvimento, agora são 18 domínios.
- `PLANNING.md` consolidado (antes vinha em duas partes).
- `README.md` reescrito para multi-nicho.
- Templates do Dev agora vivem como conteúdo baixável; arquivos `CONTEXT.md`, `STATUS.md`, `DECISIONS.md`, `IDEAS.md`, `CHANGELOG.md`, `LOG-TEMPLATE.md` na raiz do projeto antigo foram substituídos pelos arquivos em `meta/`.
- Nome de templates padronizado profissionalmente (sem versões "definitivo" ou "aprimorado").

### Removido
- Versões parciais antigas do `PLANNING-PART2.md` (consolidado em `PLANNING.md` único).
- Index.html antigo (versão só Dev — substituído pelo novo).
- `niche_visual_identity_map.html` (rascunho de design, integrado no produto final).

---

## v0.x — sessões anteriores (não numeradas formalmente)

Versão Dev publicada em `silujones.github.io/kit-contexto-claude`. Resolveu o problema só para devs. Esta v1.0.0 expande para 18 domínios mantendo a mesma arquitetura.

---

## Possíveis v1.1 / v1.2 (não compromissos)

Itens em `meta/IDEAS.md` arquivados como "evolução natural":

- Exportar/importar preset Custom como `.json` (i11)
- Tema claro (i9)
- Tradução para inglês (i10)
- Versão impressa (PDF) dos templates (i13)
- Drag-and-drop para reordenar arquivos no Custom (i20)
- Atalhos de teclado adicionais (i24)
- Carimbo de versão automático nos downloads (i-N10)

Nada disso está prometido. Decisão depende de uso real.
