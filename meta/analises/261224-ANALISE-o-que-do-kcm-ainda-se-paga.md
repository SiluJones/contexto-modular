# ANÁLISE — O que do KCM ainda se paga com os modelos de hoje

> **Status:** Em discussão (1ª parte: fontes e medida da casa; faltam o teste e a comparação com outras IAs)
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

1. ~~Rodar o teste com o crédito de API?~~ Aprovado pelo dono em 24/12; falta rodar.
2. ~~Corrigir já as contradições de fato?~~ Feito em 24/12 (ver o log do dia). O tamanho do STATUS fica para depois do teste.
3. Depois do resultado: manter, emagrecer ou trocar.

## Fontes

1. `claude.dev/blog/the-new-rules-of-context-engineering-for-claude-5-generation-models/`
2. `digitalapplied.com/blog/ai-agent-instruction-file-audit-what-we-cut`
3. `arxiv.org/html/2602.11988v3`
4. `arxiv.org/pdf/2610.30571`
5. `anthropic.com/engineering/effective-harnesses-for-long-running-agents`

As páginas 1, 2 e 4 foram lidas por resumo automático da página inteira; a 3 e a 5, por trechos da busca.
