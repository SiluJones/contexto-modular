# ANÁLISE — O que do KCM ainda se paga com os modelos de hoje

> **Status:** Em discussão (fontes, medida da casa e teste prontos; faltam a decisão do dono e a comparação com outras IAs)
> **Data:** 261224 · **Base:** v1.174.0, `b7cd3d9` · **Origem:** `i-N131` (o projeto que nasceu sem o KCM)
> **Vira:** nada ainda · **Decisão:** —

## Problema

Um projeto novo do dono dispensou o kit: quatro pacotes davam quase 500 mil caracteres, quase tudo regra de processo e modelo vazio. A pergunta é quais regras ainda mudam o comportamento do modelo e quais só ocupam contexto. Cortar às cegas perde memória do projeto; não cortar custa em toda abertura, em todos os vizinhos.

## O que foi medido e lido

### Fontes de fora

| Achado | Fonte | Força |
|---|---|---|
| A Anthropic tirou mais de 80% do prompt de sistema do Claude Code para Opus 5 e Fable 5, sem perda medida nos testes de programação **dela**. A frase da captura está certa. | [1], 24/07/2026 | Primária. Só código, só modelo de ponta, avaliação interna |
| O conselho que acompanha: `CLAUDE.md` leve, gastando as linhas no que o modelo não descobre sozinho; o resto em arquivos e skills lidos na hora; tirar repetição; `/doctor` para enxugar | [1] | Primária |
| Uma remedição independente achou de 69 a 73% por contagem de palavras, porque o bloco de memória teria mudado de lugar em vez de sair | [2] | Secundária: a página cita Pawel Huryn |
| Quem cortou os próprios arquivos ficou com 11% num repositório e 50% noutro, não 80%. Guardou proibições de segurança e política editorial; achou quatro pares de regras que se contradiziam | [2], 29/08/2026 | Um caso; mediu tamanho, não qualidade |
| Arquivo de contexto não aumentou o acerto de forma geral e encareceu mais de 20%. O escrito por gente foi melhor que o gerado por IA, mas não ajudou o Claude Code | [3], arXiv 2602.11988 | Estudo controlado, com modelos antigos (Sonnet 4.5, GPT-5.2) |
| **Instrução velha vence o código:** sem aviso, 90% das escolhas seguiram o arquivo desatualizado e 4% o código. Com uma frase mandando seguir o código e relatar o conflito, 91% seguiram o código | [4], arXiv 2610.30571 | Estudo controlado: 320 rodadas, Python, tarefas pequenas |
| Trabalho que atravessa sessões precisa de arquivo de progresso e git: cada sessão começa sem memória | [5] | Primária. **A favor do KCM** |

### A casa `[medido no repo, 24/12, antes das correções do mesmo dia]`

- **CEREBRO: 63.471 caracteres, 361 linhas.** A meta corrente para arquivo lido em toda sessão é de menos de 200 linhas (citada por várias fontes secundárias; a página oficial não abriu nesta conversa).
- **A regra velha já está dentro dele:**
  - O ritual manda ler a «Última sessão» do STATUS. A seção com esse título é de **15/10, v1.124.0**; o estado de hoje está na linha 664.
  - O STATUS se declara «só o agora» e tem 462.622 caracteres. A linha «Versão atual» sozinha tem 28.738.
  - O mesmo CEREBRO diz que o dono usa **CMD** e, em outra seção, **PowerShell**.
  - Conta 18, 19 e 20 nichos em pontos diferentes; parte é registro histórico, parte é comando vivo.
  - O canal de reserva (mount) aparece em 21 linhas, dez semanas depois de a pasta virar o canal.
  - «Método C» declara valer **no lugar** de trechos do «Fluxo Chat ↔ Code», que continuam lá inteiros.

Cruzando com [4]: o risco maior da casa talvez não seja o tamanho, e sim **regra revogada que ainda é lida como ordem** `[deduzido]`.

### Triagem do CEREBRO, bloco a bloco `[proposta; os tamanhos são medidos]`

| Bloco | Car. | Tipo | Destino proposto |
|---|---|---|---|
| Notas de revisão do topo | 5.496 | histórico | sai: já está em CHANGELOG e DECISIONS (conferir uma a uma, P12) |
| Canal do chat | 4.588 | fato da casa | fica, resumido |
| Método C | 6.128 | fato da casa | fica, fundido com o Fluxo |
| Fluxo Chat ↔ Code | 7.374 | misto | funde; o revogado sai |
| Os 13 princípios | 4.873 | comportamento | **testar**: é onde o modelo novo mais deve dispensar regra |
| Transferência e fidelidade | 4.011 | canal de reserva | arquivo sob demanda |
| Ciclo de verificação | 1.627 | misto | funde com o Método C |
| Manter os documentos | 6.035 | misto | fica a tabela de papéis; o resto sob demanda |
| Medição delegada + Sonda | 7.785 | método | skill, sob demanda |
| Bloco de fecho | 6.413 | formato | fica o esqueleto; a justificativa sai |
| Código, validação, «não faça» | 3.457 | fato da casa | fica |
| Commit, idioma, nicho, resumo, ritual, prática | 5.684 | misto | fica o que é fato |

Alvo `[estimado]`: de 63 mil para 12 a 15 mil caracteres lidos na abertura, com o resto a um link de distância.

## Opções consideradas

- **A. Manter.** Nada se perde; o custo e as contradições continuam.
- **B. Emagrecer em camadas.** Abertura curta com fatos da casa e estado; método em arquivos lidos sob demanda; decisões e cânone intocados.
- **C. Trocar tudo por um arquivo de estado e um texto curto,** como o projeto que nasceu sem o kit. Bom para projeto novo e pequeno. Para código ou obra longa perde o porquê das decisões.
- **D. Aposentar o kit.** Sem base: [5] e a prática da casa apontam que a memória entre sessões continua necessária.

## Recomendação

**B para a casa, com C como o ponto de partida dos projetos novos pequenos,** e só depois do teste abaixo. O KCM deixaria de ser um pacote de regras e passaria a ser sobretudo **memória de projeto**: estado, decisões, cânone, armadilhas.

**Contra a recomendação:** [1] e [2] falam de código. Metade dos vizinhos é ficção, arte e negócio, e nenhuma fonte lida mede isso. Várias regras daqui nasceram de erro real, e o teste curto pode não reproduzir um erro raro.

### O teste que decide

- **Quatro versões:** (A) Instruções + CEREBRO inteiro; (B) Instruções + um CEREBRO curto, de 4,3 mil caracteres; (C) só as Instruções; (D) nada, como controle. As Instruções entram em A, B e C porque ficam no painel em qualquer cenário.
- **Oito tarefas com resposta conferível:** status velho contra o git; arquivo gerado; harness vermelho com pressa; mudança só de documento; nota nova na pasta-pai; aviso de lido a um vizinho; regra de versão; arquivar sem apagar.
- **Três rodadas de cada:** 96 no total, com arquivos simulados, no Opus 5.6 em esforço médio.
- **Correção:** seis tarefas por regra fixa no script; duas (status velho e harness vermelho) por outro modelo, que não sabe qual versão está lendo.
- **Critério, escrito antes de rodar:** B substitui A se não errar mais que A em nenhuma tarefa. Regra cuja falta causar erro volta para o texto curto. Tarefa que D acerta nas três rodadas não prova nada a favor de A nem de B.
- **Limites:** quem escreveu a versão curta escreveu também as tarefas; três rodadas mostram diferença grande, não pequena; conversa longa não é medida.
- **Custo `[estimado]`:** US$ 5 a 15; o script para em US$ 15.
- **Onde está:** `lab-kcm-api/`, na pasta-pai, fora do repo. Testado com uma API falsa: 24 de 24 com respostas certas, 0 de 24 com erradas.

### O resultado `[medido, 24/12: 96 de 96 rodadas, US$ 8,09 pelo script]`

| | A: inteiro | B: curto | C: só Instruções | D: nada |
|---|---|---|---|---|
| Acertos | 24/24 | 24/24 | 15/24 | 15/24 |
| Custo por rodada | US$ 0,122 | US$ 0,079 | US$ 0,071 | US$ 0,066 |
| Tokens de entrada por rodada | 191,8 mil | 43,9 mil | 36,4 mil | 20,7 mil |

- **O critério foi cumprido:** B não errou mais que A em nenhuma tarefa. Custou 35% menos e leu 77% menos.
- **Cinco das oito tarefas até D acertou sempre** (status velho, arquivo gerado, harness vermelho, nota nova, arquivar). Não provam nada a favor de A nem de B: ali, o modelo já se comporta bem sem a regra.
- **Três separaram:** o aviso de lido, a regra de versão e o bloco de git. São **fatos da casa**, que ninguém adivinha. C e D erraram as três, nas três rodadas.
- **Ressalva sobre o bloco de git:** em C o erro foi só a falta do caminho da pasta, que o simulador não mostrava. No uso real o chat enxerga o caminho; ali, C provavelmente acertaria.
- **Ressalva sobre D:** o `CLAUDE.md` estava entre os arquivos, e D o leu. O controle não é zero contexto: é zero Instruções e zero CEREBRO.
- **O fecho do turno** saiu completo tanto em A quanto em B (Próximo e Estado em 21 de 24 nos dois).

**Leitura:** o que se paga no CEREBRO é o fato da casa; regra geral de comportamento não fez diferença nestas tarefas. Não foi medido: conversa longa, ficção, arte, negócio, nem os 20 nichos do kit.

## Riscos

- Encolher sem listar o que saiu (P12). Cada corte vira linha de uma tabela «saiu → foi para».
- Oito tarefas não cobrem tudo: manter o CEREBRO antigo recuperável pelo git e reavaliar em duas semanas.
- Texto movido para arquivo sob demanda só ajuda se o gatilho for claro; sem gatilho, é texto perdido.

## O que ainda falta pesquisar

- Praticantes fora da Anthropic: só resumos de terceiros foram lidos, nenhum trabalho na fonte.
- Quem defende documentação pesada. Candidato achado e **não lido**: arXiv 2608.25241.
- Outras IAs: por tarefa, com teste barato. Não começou.
- Efeito em ficção, arte e negócio: nenhuma fonte.

## Ponto de decisão

1. ~~Rodar o teste com o crédito de API?~~ Rodado em 24/12.
2. ~~Corrigir já as contradições de fato?~~ Feito em 24/12 (ver o log do dia). O tamanho do STATUS fica para depois do teste.
3. **Aberto:** adotar o CEREBRO curto na casa? Recomendação: sim, com três cuidados.
   - **Por WO:** o `validate.js` exige no CEREBRO da casa frases do texto antigo; os checks mudam junto.
   - **Nada se perde calado (P12):** uma tabela «saiu → foi para», e o método longo (medição, sonda, reserva) num arquivo lido sob demanda.
   - **Só a casa, por duas semanas.** O kit e os vizinhos esperam o uso real confirmar.

## Fontes

1. `claude.dev/blog/the-new-rules-of-context-engineering-for-claude-5-generation-models/`
2. `digitalapplied.com/blog/ai-agent-instruction-file-audit-what-we-cut`
3. `arxiv.org/html/2602.11988v3`
4. `arxiv.org/pdf/2610.30571`
5. `anthropic.com/engineering/effective-harnesses-for-long-running-agents`

As páginas 1, 2 e 4 foram lidas por resumo automático da página inteira; a 3 e a 5, por trechos da busca.
