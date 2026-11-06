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

`get()`, `getPersonagem()`, `setPersonagem(id)`, `getJogo(slug)`, `salvarNivel(slug, nivel, estrelas[, total])` (guarda o máximo de estrelas e avança `nivelAtual`, sem passar de `totalNiveis`, lido do catálogo ou do 4º parâmetro), `setNivelAtual(slug, n)`, `estrelasDoJogo(slug)`, `estrelasDoNivel(slug, n)`, `concluirJogo(slug)`, `concederSelo(slug)`, `temSelo(slug)`, `desbloquearTermo(id)` (true se novo), `getTermos()`, `registrarUltimo(slug, nivel)`, `getUltimo()`, `resetar()`, `exportar()`. Extra: `armazenamentoDisponivel()`.

## GEO.engine
| Função | Descrição |
|---|---|
| `raiz`, `url(caminho)` | URL base de `docs/` e resolução de caminhos |
| `iniciarJogo({slug,totalNiveis})` → `Promise<ctx>` | Escolha de personagem, cabeçalho (voltar, nível, objetivo, avatar-botão, 🔊 Ouvir, 🦜 Dica), último jogo, service worker |
| `ctx.setNivel(n)`, `ctx.setInstrucao(txt,{falar})`, `ctx.setDica(txtOuFn)`, `ctx.onTrocaPersonagem(cb)`, `ctx.personagem()` (com `spriteUrl`), `ctx.nivelInicial` | Extras: `ctx.nivel()`, `ctx.slug`, `ctx.totalNiveis` |
| `criarDesafio({dica})` → `{acerto(msg?), erro(msg?), erros, errosSeguidos, reset(novaDica?), setDica(novaDica)}` | 2 erros seguidos abrem a Dica automaticamente. Sem `dica`, usa a de `ctx.setDica`. `setDica` troca a dica SEM zerar os erros (use dentro do mesmo nível); `reset` zera erros e, opcionalmente, troca a dica |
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

## styles.css
Tokens (`--madeira`, `--pergaminho`, `--ouro`...) e classes `.geo-btn` (`--principal`, `--secundario`, `--hub`, `--icone`), `.geo-painel`, `.geo-card`, `.geo-chip`, `.geo-sprite` (+ `--maurujo`/`--miarr`, tamanho via `style="--tam:48px"`), `.geo-estrelas`, `.geo-selecionado`, `.geo-alvo`, `.geo-alvo--ativo`, `.geo-destaque`, `.geo-sr`. Há `prefers-reduced-motion` e `@media print` (imprime só o diálogo aberto; marque o que não deve sair com `.geo-nao-imprimir`).
