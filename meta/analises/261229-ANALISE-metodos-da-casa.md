# ANÁLISE — Os métodos da casa e dos ateliês: o que se paga, o que falha, o que mudar

> **Status:** Decidida nos três pontos: o STATUS partido em 29/12 (`D-222`); o CEREBRO curto no `maquinas` desde 29/12 (DEC-075 de lá); as duas levas menores, com o «sim» do dono em 30/12, em teste. A pauta de 07/01/2027 segue aberta
> **Data:** 261229 · **Base:** v1.174.0, `0a04e34` · **Origem:** pedido do dono, KCM 39 («avalie a estrutura e aperfeiçoamento das nossas técnicas, métodos e construção»)
> **Vira:** a pauta de 07/01/2027 (`D-221`); até lá, nenhuma regra nova no kit

## Problema

Em quatro dias nasceram quatro ateliês, e a casa escreveu 18 cartas e provou quatro ideias em cópia. Muita coisa andou bem; a demora voltou depois de «resolvida»; e os documentos da casa cresceram. O que manter, o que consertar?

**Limite:** quem avalia é quem fez. Os números são medidos no disco; a leitura é minha.

## O que se paga

| Método | Evidência `[medido, 29/12, salvo indicação]` |
|---|---|
| **CEREBRO curto** | Quatro projetos nasceram com ele: de 8,1 a 8,7 mil caracteres, contra 86 a 116 mil nos outros. Os quatro declaram 0 erros que o texto longo teria evitado `[relatado por eles]`. O `veiculos` foi do zero à nave completa, com pacote e cena, em três dias |
| **Prova numa cópia antes da carta** | As ideias que chegaram com prancha e código (variar criatura, atalho do teste) viraram trabalho em um ou dois dias |
| **Regra com ferramenta** | A de 26/12, só texto, falhou em dois dias. A de 28/12, com número e com o `--com`, foi adotada em um |
| **Peça antes de animação** | `mechas` e `veiculos` seguiram a ordem e chegaram ao sorteio com 17 peças cada. O `heroi-topo` fez cinco ações antes, e agora desenha as peças de que o sorteador precisa |

**Os turnos encurtaram.** Minutos entre o commit do dono e o último arquivo gravado:

| Ateliê | 28/12, 15h às 18h (o pior) | 29/12, 16h às 17h40 (o pior) |
|---|---|---|
| `personagem-topo` | 231 | 11 |
| `cenario-topo` | 201 | 8 |
| `itens` | 133 | 17 |
| `personagem-lateral` | 104 | 18 |
| `maquinas` | 103 | 17 |
| `mechas` | 36 | 21 |
| `heroi-topo` | 32 | 25 |

O maior de 29/12, nos 11 ateliês, foi 25 minutos. **Duas ressalvas:** parte das tarefas de 29/12 era menor (fechos e análises), e em 28/12 a ligação com o computador caiu perto das 18h45, o que infla os números que passam dessa hora. Falta ver uma entrega pesada sob a regra nova.

## O que falha

1. **Regra sem número e sem ferramenta não segura.** Já aconteceu com a demora, e com o comando das Instruções: três projetos nasceram sem ele, porque a prática estava na casa e não no molde. **Conserto:** antes de gerar projeto, conferir uma lista; e regra nova leva um número ou um comando.
2. **Os documentos da casa passaram do ponto.** `STATUS` com 479 mil caracteres e uma linha só de 29 mil; `IDEAS`, 402 mil, com 35 abertas; `DECISIONS`, 536 mil. Ninguém os lê inteiros, e o CEREBRO manda buscar. Mas o STATUS se diz «rolante» e não é.
3. **O dono é o gargalo.** Uma leva sua são 11 chats em 20 minutos, e cada um devolve de 1 a 8 perguntas. Hoje, às 17h40, nove ateliês esperam por ele.
4. **Carta demais.** Num dia, o `personagem-topo` recebeu duas; as criaturas, três. Cada uma pede leitura, registro e aviso.
5. **Dois motores custam para sempre.** Seis ateliês mantêm uma cópia em JavaScript, com teste de paridade. Os novos não precisam: ver a carta da bancada.
6. **O mesmo motor em três casas.** `mechas` e `veiculos` saíram do mesmo tronco há três dias e já diferem em nove arquivos, 560 linhas. Ainda se juntam; em um mês, talvez não.
7. **Oito ideias do kit esperam:** três, a próxima WO (`i-N129`, `i-N130`, `i-N132`), e cinco, 07/01 (`i-N131`, `i-N133` a `i-N136`). O kit não muda desde 22/12, de propósito, por causa da prova.

**Erros meus nesta conversa:** o comando que faltou nos três projetos; o conselho de segurar os cabelos do `personagem-topo`, desfeito no turno seguinte; e um teste de defeito que não plantou nada, refeito. Os três foram pegos antes de virar estrago, dois deles porque o dono perguntou.

## Recomendação

**Agora, sem esperar 07/01** (é só a casa):
1. **Partir o STATUS:** os itens até 30/11 vão, sem reescrever, para `meta/STATUS-ARQUIVO.md`; o vivo fica com a versão, o alarme do método C e o mês corrente. O harness lê do STATUS a linha da versão (`C54`), que fica; rodar numa réplica antes.
2. **Uma carta por destino por dia,** no máximo, e só com o que muda uma decisão. O resto espera.
3. **Lista de nascimento de projeto,** com as práticas da `i-N133`, conferida por comando antes de entregar.

**Proposta ao dono, para experimentar:** duas levas menores por dia, de cinco ou seis chats, começando pelos que esperam decisão. A de decisão é curta; a de trabalho longo fica por último.

**Para 07/01/2027, a pauta em ordem:**
1. **CEREBRO curto no kit:** a recomendação hoje é **sim**. São cinco casos (a casa e quatro ateliês), sem erro atribuído ao texto curto. **O contra:** são projetos novos, o número é declarado por eles, e nenhum projeto antigo grande trocou o longo pelo curto; o piloto do `maquinas` espera o «sim» do dono.
2. **As regras que se provaram:** mostrar antes de provar; conferir só o que mudou; turno de 20 minutos; entrega no chat.
3. **O nicho Pixel Art** falar de sistema de peças: lugares, variedade medida por silhueta, verbos e versões, bancada de um motor só.
4. **As oito ideias paradas,** numa WO só.
5. **Fazer menos:** o que do kit ninguém usa sai junto.

**Melhor argumento contra tudo isso:** o que funcionou foi pouca regra e prova rápida. Uma pauta de cinco itens pode virar mais regra. Por isso o item 5, e por isso cada item entra com o que ele tira.

## Riscos
- **Partir o STATUS quebrar uma checagem** do harness ou um elo. Resposta: réplica antes, e WO se tocar no `validate.js`.
- **O dado do curto ser otimista,** por ser declarado. Resposta: até 07/01, abrir dois logs de cada ateliê e procurar erro de casa não contado.

## Ponto de decisão
1. Partir o STATUS da casa?
2. O «sim» ao CEREBRO curto no `maquinas`, para haver um caso antigo antes de 07/01?
3. Experimentar as duas levas menores?
