# GEO – API compartilhada (`docs/shared/`)

Documentação para quem vai criar um jogo novo. Tudo é HTML/CSS/JS puro, **scripts clássicos** (sem `type="module"`), exposto em `window.GEO`. Funciona também abrindo o arquivo direto (`file://`).

## Estrutura

```
docs/
  index.html            Hub
  shared/               config.js, state.js, engine.js, styles.css (este README)
  data/
    jogos.json / jogos.js   catálogo dos 10 jogos
    dicionario.js           Dicionário Geográfico
    conteudos/<slug>.js     textos pedagógicos de cada jogo
  Frontend/<slug>.html  páginas dos jogos
```

## Regras de ouro

- Texto para criança em português do Brasil, frases curtas; curiosidades com no máximo 40 palavras; instruções com até ~20 palavras.
- **Nunca** Game Over, vidas, tempo-limite punitivo ou perda de progresso por errar (RF08). Erro = mensagem gentil + nova tentativa.
- Alvos de toque ≥ 48px, texto ≥ 18px, tudo operável por teclado, não depender só de cor.
- Não coletar dados pessoais (RNF06).
- Todo texto pedagógico fica em `data/conteudos/<slug>.js`, não no HTML/JS do jogo.
- Sem `maximum-scale` / `user-scalable=no` no viewport.

## Catálogo: manter `jogos.json` e `jogos.js` em sincronia

`data/jogos.json` e `data/jogos.js` têm **exatamente o mesmo conteúdo**; o `.js` apenas começa com `window.GEO_CATALOGO = ` e termina com `;`. O Hub tenta `fetch('data/jogos.json')` e, se falhar (por exemplo em `file://`), usa `window.GEO_CATALOGO`. **Sempre que editar um, edite o outro.** Ao liberar um jogo, mude `status` para `"jogavel"` e preencha `totalNiveis`.

## Modelo mínimo de página de jogo

```html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>GEO – Meu Lugar</title>
  <meta name="theme-color" content="#5c4033">
  <link rel="manifest" href="../manifest.json">
  <link rel="icon" href="../icons/icon.svg" type="image/svg+xml">
  <link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@400;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../shared/styles.css">
</head>
<body data-jogo="meu-lugar">
  <div id="geo-cabecalho"></div>
  <main id="geo-jogo" class="geo-jogo">
    <div class="geo-painel">
      <button type="button" class="geo-btn" id="resposta-a" aria-label="Opção A">A</button>
      <button type="button" class="geo-btn" id="resposta-b" aria-label="Opção B">B</button>
    </div>
  </main>
  <script src="../shared/config.js"></script>
  <script src="../shared/state.js"></script>
  <script src="../data/jogos.js"></script>
  <script src="../data/dicionario.js"></script>
  <script src="../data/conteudos/meu-lugar.js"></script>
  <script src="../shared/engine.js"></script>
  <script>
  (async function () {
    const SLUG = 'meu-lugar';
    const C = GEO.conteudo(SLUG);
    const ctx = await GEO.engine.iniciarJogo({ slug: SLUG, totalNiveis: C.niveis.length });

    async function jogarNivel(n) {
      const dados = C.niveis[n - 1];
      ctx.setNivel(n);
      ctx.setInstrucao(dados.instrucao, { falar: false });
      ctx.setDica(dados.dica);
      const desafio = GEO.engine.criarDesafio({ dica: dados.dica });

      await new Promise((fim) => {
        document.getElementById('resposta-a').onclick = () => { desafio.acerto(); fim(); };
        document.getElementById('resposta-b').onclick = () => desafio.erro();
      });

      const resp = await GEO.engine.nivelConcluido({
        slug: SLUG, nivel: n,
        estrelas: GEO.engine.calcularEstrelas(desafio.erros),
        curiosidade: dados.curiosidade, termos: dados.termosDesbloqueados
      });
      return resp; // 'proximo' | 'repetir'
    }

    let n = ctx.nivelInicial;
    while (n <= C.niveis.length) {
      const resp = await jogarNivel(n);
      if (resp !== 'repetir') n += 1;
    }
    await GEO.engine.quizFinal({ slug: SLUG });   // usa C.quiz e o selo do catálogo
  })();
  </script>
</body>
</html>
```

Fluxo padrão: `iniciarJogo` → começar em `ctx.nivelInicial` (continua de onde a criança parou; aceita `?nivel=N`) → cada nível: `setNivel`, `setInstrucao`, `setDica`, `criarDesafio` → `nivelConcluido` → após o último, `quizFinal`.

## GEO.config
`nomeProjeto`, `nomeCompleto`, `apoio`, `versao`, `chaveStorage`, `personagens`, `papagaio`, `trilhas`, `estrelas`, `errosParaDica`. Também: `GEO.registrarConteudo(slug, obj)` e `GEO.conteudo(slug)`.

### Formato de `data/conteudos/<slug>.js`
```js
GEO.registrarConteudo('meu-lugar', {
  objetivo: 'texto do cabeçalho (RF12)',
  instrucaoGeral: '...',
  niveis: [{ titulo, instrucao, dica, curiosidade, termosDesbloqueados: ['id'] /* + dados do nível */ }],
  curiosidades: ['até 40 palavras'],
  quiz: [{ pergunta, icone: '🏥', opcoes: [{ texto, icone }], correta: 0, explicacao, dica /* opcional */ }], // 3 a 5
  mensagens: { acerto: [...], erro: [...] } // opcional
});
```

## GEO.state (progresso em `localStorage`, chave `geo:v1`)
Tolerante a `localStorage` indisponível (cai para memória). Emite `window` evento `geo:estado` a cada mudança.

`get()`, `getPersonagem()`, `setPersonagem(id)`, `getJogo(slug)`, `salvarNivel(slug, nivel, estrelas[, total])` (guarda o máximo de estrelas e avança `nivelAtual`, sem passar de `totalNiveis`, lido do catálogo ou do 4º parâmetro), `setNivelAtual(slug, n)`, `estrelasDoJogo(slug)`, `estrelasDoNivel(slug, n)`, `concluirJogo(slug)`, `concederSelo(slug)`, `temSelo(slug)`, `desbloquearTermo(id)` (true se novo), `getTermos()`, `registrarUltimo(slug, nivel)`, `getUltimo()`, `resetar()`, `exportar()`. Extras: `armazenamentoDisponivel()`, `getSom()`, `setSom(bool)` (efeitos sonoros; padrão ligado).

## GEO.engine
| Função | Descrição |
|---|---|
| `raiz`, `url(caminho)` | URL base de `docs/` e resolução de caminhos |
| `iniciarJogo({slug,totalNiveis})` → `Promise<ctx>` | Escolha de personagem, cabeçalho (voltar, nível, objetivo, avatar-botão, 🔊 Ouvir, 🦜 Dica), último jogo, service worker |
| `ctx.setNivel(n)`, `ctx.setInstrucao(txt,{falar})`, `ctx.setDica(txtOuFn)`, `ctx.onTrocaPersonagem(cb)`, `ctx.personagem()` (com `spriteUrl`), `ctx.nivelInicial` | Extras: `ctx.nivel()`, `ctx.slug`, `ctx.totalNiveis`, `ctx.primeiraVez`, `ctx.setRodada(atual,total)` |
| `criarDesafio({dica})` → `{acerto(msg?, opts?), erro(msg?, opts?), erros, acertos, errosSeguidos, reset(novaDica?), setDica(novaDica)}` | 2 erros seguidos abrem a Dica automaticamente. Sem `dica`, usa a de `ctx.setDica`. `setDica` troca a dica SEM zerar os erros (use dentro do mesmo nível); `reset` zera erros e, opcionalmente, troca a dica |
| `mostrarDica(txt,{destacar:el})` | Diálogo do Loro; destaca o elemento (`.geo-destaque`) |
| `calcularEstrelas(erros)` | 1 a 3 |
| `dialogo({titulo,texto,icone,html,botoes:[{rotulo,valor,principal}]})` → `Promise<valor>` | Modal acessível; Esc resolve `null` |
| `curiosidade(txt)` | Diálogo do Loro |
| `nivelConcluido({slug,nivel,estrelas,curiosidade,termos,ultimo?})` → `'proximo'\|'repetir'` | Salva estrelas e termos e mostra as novidades. No último nível o botão vira "Ir para o Quiz final" |
| `quizFinal({slug,perguntas?,selo?})` | Quiz sem punição; concede selo. "Jogar de novo" recarrega a página em `?nivel=1`. Sem `perguntas`/`selo`, usa `GEO.conteudo(slug).quiz` e o selo do catálogo |
| `toast(txt, 'info'\|'sucesso'\|'erro')` | Mensagem efêmera (`aria-live`) |
| `falar(txt)`, `pararFala()` | Web Speech pt-BR |
| `teclasDirecao(handler)` | Setas e WASD → `'cima'\|'baixo'\|'esquerda'\|'direita'`; retorna função de remoção |
| `gradeNavegavel(container, seletor, {colunas})` → `{atualizar()}` | Roving tabindex |
| `arrastarSoltar({container,itens,alvos,aoSoltar(item,alvo)→bool})` → `{atualizar,cancelar,limparSelecao,destruir}` | Arrastar (mouse/toque) **ou** clicar/Enter no item e depois no alvo |
| `embaralhar(arr)`, `ehMovimentoReduzido()`, `dialogoAberto()` | Utilitários. Pause o jogo enquanto `dialogoAberto()` for true |
| Extras: `modal(...)`, `escolherPersonagem()`, `personagem(id)`, `temFala()`, `h(tag,props,...filhos)` | Usados pelo Hub |

## Novidades da versão 1.1 — sensação de jogo, ritmo e variedade

Tudo abaixo é **compatível com os jogos antigos**: quem não chamar nada novo já ganha sons, estrelas animadas, confete, botão de som e quiz embaralhado.

### O que mudou sozinho (sem mexer no jogo)
- **Botão 🎵/🔇 no cabeçalho** liga/desliga os efeitos sonoros. A escolha fica em `GEO.state` (`getSom()` / `setSom(bool)`, campo `som` do estado, padrão ligado).
- `desafio.acerto()` e `desafio.erro()` tocam um som curto (acerto alegre, erro gentil). `mostrarDica` toca o "piado" do Loro. `arrastarSoltar` toca ao pegar um item.
- `nivelConcluido` ficou comemorativo: título conforme as estrelas ("Perfeito, capitão!" / "Muito bem!" / "Você conseguiu!"), estrelas surgindo uma a uma com som, confete, aviso de **novo recorde** e convite para repetir quando faltam estrelas. O texto "Nível concluído!" continua no diálogo (para leitores de tela). Opções novas: `titulo`, `icone`, `semConfete`, `semIncentivo`.
- `quizFinal` **embaralha as opções** de cada pergunta (a certa não fica sempre no mesmo lugar), mostra bolinhas de progresso, dá brilho/tremor nas respostas e, no selo, mostra a medalha animada, confete, fanfarra e o total de estrelas do jogo. Para manter a ordem escrita: `quizFinal({ embaralhar: false })` ou `fixa: true` na pergunta (use em opções do tipo "todas as anteriores").
- No celular em pé o botão "Ouvir" mostra só o ícone 🔊 (o rótulo continua para leitores de tela).

### Sons — `GEO.engine.som`
Sintetizados com WebAudio (nenhum arquivo). O áudio só começa depois do primeiro toque/tecla (regra de autoplay dos navegadores); antes disso `tocar` não faz nada.

| Chamada | Para quê |
|---|---|
| `som.tocar(nome, { tom })` | Toca um efeito. Nomes: `clique`, `passo`, `pegar`, `soltar`, `acerto`, `erro`, `dica`, `rodada`, `estrela`, `nivel`, `selo`. `tom: 0,1,2…` deixa o som mais agudo (ótimo para sequências: 1º acerto, 2º acerto…). Devolve `false` se o som está desligado/indisponível |
| `som.ligado()`, `som.definir(bool)`, `som.alternar()` | Preferência da criança (persistida) |

Use `passo` para cada movimento do capitão, `soltar` quando uma peça encaixa, `clique` para seleções neutras. **Não** crie sons de derrota/buzina: o erro é sempre o som `erro` (grave e suave).

### Retorno visual
```js
GEO.engine.feedbackAcerto(el);            // brilho verde + "pulinho" no elemento + som de acerto
GEO.engine.feedbackErro(el);              // tremor suave + som de erro
GEO.engine.feedbackAcerto(el, { som: false, tom: 2 });
desafio.acerto('Achou!', { el: botao });  // conta o acerto, toast, brilho e som de uma vez
desafio.erro(null, { el: botao });        // conta o erro, toast gentil, tremor e som
desafio.acerto(null, { semToast: true, silencioso: true }); // só conta
GEO.engine.celebrar({ intensidade: 2, origem: el, som: 'rodada' }); // confete em pixels (1 a 3)
```
Funcionam em elementos HTML e SVG. Com `prefers-reduced-motion` as animações e o confete somem; o som e a mensagem continuam. `desafio.acertos` conta os acertos (além de `erros`).

### Rodadas dentro do nível
Um nível bom tem de 3 a 6 **rodadas curtas** sorteadas de uma lista maior — assim ele nunca é igual duas vezes.
```js
const desafio = GEO.engine.criarDesafio({ dica: dados.dica });
await GEO.engine.rodadas({
  itens: dados.rodadas,      // lista de desafios do conteúdo (ex.: 8)
  quantidade: 4,             // sorteia 4 por partida (omita para usar todos)
  embaralhar: true,          // padrão
  pausa: 700,                // ms entre rodadas (padrão 700)
  jogar: async (rodada, i, total) => {
    ctx.setInstrucao(rodada.instrucao);
    desafio.setDica(rodada.dica || dados.dica);   // troca a dica sem zerar os erros
    await jogarUmaRodada(rodada, desafio);         // resolve quando a criança acerta
  }
});
// aqui todas as rodadas acabaram → nivelConcluido
```
`rodadas` desenha as bolinhas de progresso no cabeçalho (verde = feita, dourada = atual) e toca o som `rodada` entre uma e outra. Para controlar à mão: `ctx.setRodada(atual, total)` (1-based; `total` 0 esconde). `ctx.setNivel` limpa as bolinhas.

### Sorteio
`GEO.engine.sortear(lista, n)` → `n` itens diferentes em ordem aleatória (`sortear(lista)` → 1 item). `GEO.engine.embaralhar(lista)` → cópia embaralhada. `GEO.engine.embaralharOpcoes(opcoes, correta)` → `{ opcoes, correta }` com a resposta certa em posição sorteada. **Nunca deixe a resposta certa sempre na mesma posição.**

### Pergunta de múltipla escolha dentro da página
```js
const r = await GEO.engine.perguntar({
  container: document.getElementById('painel'),  // onde desenhar (padrão: #geo-jogo)
  texto: 'Qual oceano banha o Brasil?', icone: '🌊',
  opcoes: ['Atlântico', 'Pacífico', { texto: 'Índico', icone: '🐠' }],
  correta: 0,                 // índice na lista ESCRITA; a ordem na tela é sorteada
  desafio,                    // conta erros/abre a dica após 2 erros
  explicacao: 'O Atlântico banha toda a costa do Brasil.',
  colunas: 2                  // opcional: grade de 2 colunas
});                            // → { erros } ; o bloco some sozinho (use manter:true para deixar)
```
Setas/WASD + Enter funcionam; a opção errada fica marcada (↻) e a criança tenta outra, sem punição.

### Abertura do jogo
```js
if (ctx.primeiraVez && ctx.nivelInicial === 1) await GEO.engine.abertura({ slug: SLUG });
```
Mostra o capitão escolhido, o Loro, a missão, 2–3 passos de "como jogar" e o selo que será ganho; botão "⛵ Zarpar!". O texto vem de `GEO.conteudo(slug).abertura = { texto, passos: [{ icone, texto }], botao?, titulo? }` (sem isso usa `instrucaoGeral`). `ctx.primeiraVez` é `true` quando a criança nunca concluiu um nível deste jogo.

### Outros
- `GEO.engine.esperar(ms)` → `Promise`; com movimento reduzido a pausa encolhe para no máximo 150 ms. Use para dar tempo de a criança ver o acerto antes de trocar a tela.
- Classes CSS novas: `.geo-fx-acerto`, `.geo-fx-erro`, `.geo-rodadas` (`i.feita`, `i.atual`), `.geo-pergunta*`, `.geo-selo`, `.geo-abertura*`, `.geo-recorde`, `.geo-incentivo`, `.geo-confete`.

### Receita de um bom nível
1. 3–6 rodadas curtas sorteadas (`rodadas` + lista maior no conteúdo).
2. Cada acerto: `desafio.acerto(msg, { el })`; cada erro: `desafio.erro(msg, { el })` com mensagem que **ensina** ("Esse é o Pacífico. O Atlântico fica entre a América e a África.").
3. Depois do acerto, `await GEO.engine.esperar(700)` antes de mudar a tela.
4. A área de jogo cabe na tela do celular **sem rolar** (o que se arrasta e onde se solta ficam visíveis ao mesmo tempo).
5. Ao final: `nivelConcluido` (a comemoração já vem pronta).

## styles.css
Tokens (`--madeira`, `--pergaminho`, `--ouro`...) e classes `.geo-btn` (`--principal`, `--secundario`, `--hub`, `--icone`), `.geo-painel`, `.geo-card`, `.geo-chip`, `.geo-sprite` (+ `--maurujo`/`--miarr`, tamanho via `style="--tam:48px"`), `.geo-estrelas`, `.geo-selecionado`, `.geo-alvo`, `.geo-alvo--ativo`, `.geo-destaque`, `.geo-sr`. Há `prefers-reduced-motion` e `@media print` (imprime só o diálogo aberto; marque o que não deve sair com `.geo-nao-imprimir`).
