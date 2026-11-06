/* GEO.engine – interface e jogabilidade reutilizáveis dos jogos GEO.
 * Sem dependências. Script clássico; expõe tudo em window.GEO.engine.
 * Depende de config.js e state.js (carregar antes). */
(function () {
  'use strict';
  window.GEO = window.GEO || {};
  var CFG = GEO.config;

  /* ------------------------------------------------------------------
   * Utilitários básicos
   * ---------------------------------------------------------------- */

  // Raiz do site (pasta docs/) derivada do endereço deste script (shared/engine.js).
  var scriptAtual = document.currentScript && document.currentScript.src;
  var RAIZ = scriptAtual ? new URL('../', scriptAtual).href : new URL('./', location.href).href;

  function url(caminho) { return new URL(caminho || '', RAIZ).href; }

  /* Cria um elemento: h('button', {class:'x', onclick:fn}, filhos...) */
  function h(tag, props) {
    var el = document.createElement(tag);
    Object.keys(props || {}).forEach(function (k) {
      var v = props[k];
      if (v === null || v === undefined || v === false) return;
      if (k === 'class') el.className = v;
      else if (k === 'html') el.innerHTML = v;
      else if (k === 'text') el.textContent = v;
      else if (k.indexOf('on') === 0 && typeof v === 'function') el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? '' : v);
    });
    for (var i = 2; i < arguments.length; i++) acrescentar(el, arguments[i]);
    return el;
  }
  function acrescentar(el, filho) {
    if (filho === null || filho === undefined || filho === false) return;
    if (Array.isArray(filho)) { filho.forEach(function (f) { acrescentar(el, f); }); return; }
    el.appendChild(typeof filho === 'string' || typeof filho === 'number' ? document.createTextNode(String(filho)) : filho);
  }

  var contadorId = 0;
  function novoId(prefixo) { contadorId += 1; return (prefixo || 'geo') + '-' + contadorId; }

  function embaralhar(lista) {
    var a = (lista || []).slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function sorteio(lista) { return lista[Math.floor(Math.random() * lista.length)]; }

  var mqMovimento = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  function ehMovimentoReduzido() { return !!(mqMovimento && mqMovimento.matches); }

  function ehCampoDeTexto(el) {
    if (!el || !el.tagName) return false;
    var t = el.tagName;
    return t === 'INPUT' || t === 'TEXTAREA' || t === 'SELECT' || el.isContentEditable;
  }

  /* Dados do catálogo e do dicionário (se carregados na página). */
  function infoJogo(slug) {
    var cat = window.GEO_CATALOGO;
    if (!cat || !cat.jogos) return null;
    for (var i = 0; i < cat.jogos.length; i++) if (cat.jogos[i].slug === slug) return cat.jogos[i];
    return null;
  }
  function termoPorId(id) {
    var d = window.GEO_DICIONARIO;
    if (!d || !d.termos) return null;
    for (var i = 0; i < d.termos.length; i++) if (d.termos[i].id === id) return d.termos[i];
    return null;
  }

  /* ------------------------------------------------------------------
   * Fala (Web Speech API)
   * ---------------------------------------------------------------- */

  var fala = ('speechSynthesis' in window && 'SpeechSynthesisUtterance' in window) ? window.speechSynthesis : null;

  function escolherVoz() {
    if (!fala) return null;
    var vozes = fala.getVoices() || [];
    var i;
    for (i = 0; i < vozes.length; i++) if (/^pt[-_]BR$/i.test(vozes[i].lang)) return vozes[i];
    for (i = 0; i < vozes.length; i++) if (/^pt/i.test(vozes[i].lang)) return vozes[i];
    return null;
  }

  function falar(texto) {
    if (!texto) return;
    if (!fala) { toast('Seu navegador não tem leitura em voz alta', 'info'); return; }
    try {
      fala.cancel();
      var u = new SpeechSynthesisUtterance(String(texto));
      u.lang = 'pt-BR';
      u.rate = 0.95;
      var voz = escolherVoz();
      if (voz) u.voice = voz;
      fala.speak(u);
    } catch (e) { /* leitura é um extra: nunca quebra o jogo */ }
  }
  function pararFala() { try { if (fala) fala.cancel(); } catch (e) {} }
  function temFala() { return !!fala; }

  // Elementos SVG não têm .click(): dispara o evento manualmente.
  function clicar(el) {
    if (typeof el.click === 'function') el.click();
    else el.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
  }

  /* ------------------------------------------------------------------
   * Toast (aria-live)
   * ---------------------------------------------------------------- */

  var regiaoToast = null;
  function garantirRegiaoToast() {
    if (regiaoToast && document.body.contains(regiaoToast)) return regiaoToast;
    regiaoToast = h('div', { class: 'geo-toasts', role: 'status', 'aria-live': 'polite', 'aria-atomic': 'false' });
    document.body.appendChild(regiaoToast);
    return regiaoToast;
  }

  function toast(texto, tipo) {
    var regiao = garantirRegiaoToast();
    var el = h('div', { class: 'geo-toast' + (tipo === 'sucesso' ? ' geo-toast--sucesso' : tipo === 'erro' ? ' geo-toast--erro' : ''), text: texto });
    // Pequeno atraso para leitores de tela anunciarem o conteúdo inserido.
    setTimeout(function () {
      regiao.appendChild(el);
      while (regiao.children.length > 2) regiao.removeChild(regiao.firstChild);
    }, 30);
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 2600);
    return el;
  }

  /* ------------------------------------------------------------------
   * Modal acessível (base de dialogo, curiosidade, dica, quiz, hub)
   * ---------------------------------------------------------------- */

  var pilha = []; // modais abertos (o último é o do topo)
  var SELETOR_FOCO = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), summary, [tabindex]:not([tabindex="-1"])';

  function dialogoAberto() { return pilha.length > 0; }

  function focaveis(raiz) {
    return Array.prototype.filter.call(raiz.querySelectorAll(SELETOR_FOCO), function (el) {
      return !el.hidden && el.getClientRects().length > 0 && el.getAttribute('aria-disabled') !== 'true';
    });
  }

  /* modal({ titulo, conteudo: Node, larga, semEsc, rotuloAria, aoFechar }) → { caixa, overlay, fechar(valor), promessa } */
  function modal(opts) {
    opts = opts || {};
    var anterior = document.activeElement;
    var tituloId = novoId('geo-t');
    var caixa = h('div', {
      class: 'geo-caixa' + (opts.larga ? ' geo-caixa--larga' : ''),
      role: opts.alerta ? 'alertdialog' : 'dialog',
      'aria-modal': 'true',
      'aria-labelledby': opts.titulo ? tituloId : null,
      'aria-label': opts.titulo ? null : (opts.rotuloAria || 'Janela'),
      tabindex: '-1'
    });
    if (opts.titulo) caixa.appendChild(h('h2', { id: tituloId, text: opts.titulo }));
    if (opts.conteudo) caixa.appendChild(opts.conteudo);
    var overlay = h('div', { class: 'geo-overlay' }, caixa);

    var resolver;
    var promessa = new Promise(function (r) { resolver = r; });
    var inertados = [];
    var fechado = false;

    // Deixa o resto da página inerte (foco e leitor de tela ficam só no diálogo).
    Array.prototype.forEach.call(document.body.children, function (filho) {
      if (filho === overlay || filho.classList.contains('geo-toasts')) return;
      if (/^(SCRIPT|STYLE|LINK)$/.test(filho.tagName)) return;
      if (!filho.inert) { filho.inert = true; inertados.push(filho); }
    });
    document.body.appendChild(overlay);
    if (!pilha.length) document.documentElement.style.overflow = 'hidden';

    var item = { overlay: overlay, caixa: caixa, semEsc: !!opts.semEsc, fechar: fechar };
    pilha.push(item);

    function fechar(valor) {
      if (fechado) return;
      fechado = true;
      pararFala();
      pilha.splice(pilha.indexOf(item), 1);
      if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
      inertados.forEach(function (el) { el.inert = false; });
      if (!pilha.length) document.documentElement.style.overflow = '';
      if (anterior && document.contains(anterior) && anterior.focus) {
        try { anterior.focus({ preventScroll: true }); } catch (e) { anterior.focus(); }
      }
      if (typeof opts.aoFechar === 'function') opts.aoFechar(valor);
      resolver(valor === undefined ? null : valor);
    }

    // Foco inicial: botão principal, senão o primeiro focável, senão a própria caixa.
    setTimeout(function () {
      var alvo = caixa.querySelector('[data-foco-inicial]') || caixa.querySelector('.geo-btn--principal') || focaveis(caixa)[0] || caixa;
      alvo.focus();
    }, 0);

    return { caixa: caixa, overlay: overlay, fechar: fechar, promessa: promessa };
  }

  // Teclado global dos modais: Esc fecha, Tab fica preso dentro da caixa.
  document.addEventListener('keydown', function (ev) {
    if (!pilha.length) return;
    var topo = pilha[pilha.length - 1];
    if (ev.key === 'Escape') {
      if (!topo.semEsc) { ev.preventDefault(); ev.stopPropagation(); topo.fechar(null); }
      return;
    }
    if (ev.key === 'Tab') {
      var lista = focaveis(topo.caixa);
      if (!lista.length) { ev.preventDefault(); topo.caixa.focus(); return; }
      var primeiro = lista[0], ultimo = lista[lista.length - 1];
      var ativo = document.activeElement;
      if (!topo.caixa.contains(ativo)) { ev.preventDefault(); primeiro.focus(); }
      else if (ev.shiftKey && (ativo === primeiro || ativo === topo.caixa)) { ev.preventDefault(); ultimo.focus(); }
      else if (!ev.shiftKey && ativo === ultimo) { ev.preventDefault(); primeiro.focus(); }
    }
  }, true);

  function botaoNarrar(obterTexto) {
    if (!temFala()) return null;
    return h('button', {
      type: 'button', class: 'geo-btn geo-btn--icone geo-btn--secundario',
      'aria-label': 'Ouvir em voz alta', title: 'Ouvir em voz alta',
      onclick: function () { falar(obterTexto()); }
    }, '🔊');
  }

  /* dialogo({ titulo, texto, icone, html, botoes:[{rotulo,valor,principal}], narrar }) → Promise<valor> */
  function dialogo(opts) {
    opts = opts || {};
    var botoes = (opts.botoes && opts.botoes.length) ? opts.botoes : [{ rotulo: 'Ok', valor: true, principal: true }];
    var corpo = h('div');
    var m;
    if (opts.icone) corpo.appendChild(h('div', { class: 'geo-caixa__icone', 'aria-hidden': 'true', text: opts.icone }));
    var textoEl = null;
    if (opts.texto) { textoEl = h('p', { id: novoId('geo-d'), text: opts.texto }); corpo.appendChild(textoEl); }
    if (opts.html) corpo.appendChild(h('div', { html: opts.html }));
    var narrarBtn = botaoNarrar(function () {
      return opts.narrar || ((opts.titulo ? opts.titulo + '. ' : '') + (opts.texto || '') + ' ' + (corpo.querySelector('[data-narrar]') ? corpo.querySelector('[data-narrar]').textContent : ''));
    });
    if (narrarBtn) corpo.appendChild(h('div', { class: 'geo-caixa__topo' }, narrarBtn));
    var grupo = h('div', { class: 'geo-caixa__botoes' });
    botoes.forEach(function (b) {
      grupo.appendChild(h('button', {
        type: 'button',
        class: 'geo-btn' + (b.principal ? ' geo-btn--principal' : ' geo-btn--secundario'),
        onclick: function () { m.fechar(b.valor); }
      }, b.rotulo));
    });
    corpo.appendChild(grupo);
    m = modal({ titulo: opts.titulo, conteudo: corpo, semEsc: opts.semEsc });
    if (textoEl) m.caixa.setAttribute('aria-describedby', textoEl.id);
    return m.promessa;
  }

  /* ------------------------------------------------------------------
   * Dicas, curiosidades, desafios e estrelas
   * ---------------------------------------------------------------- */

  var jogoAtual = null; // { slug, totalNiveis, ctx } do jogo em andamento

  function mostrarDica(texto, opts) {
    opts = opts || {};
    var alvo = opts.destacar;
    if (alvo && alvo.classList) alvo.classList.add('geo-destaque');
    var limpar = function () {
      setTimeout(function () { if (alvo && alvo.classList) alvo.classList.remove('geo-destaque'); }, 5000);
    };
    var p = dialogo({
      titulo: 'Dica do ' + CFG.papagaio.nome,
      icone: CFG.papagaio.emoji,
      texto: texto || 'Olhe com calma e tente de novo!',
      botoes: [{ rotulo: 'Entendi!', valor: true, principal: true }]
    });
    p.then(limpar);
    return p;
  }

  function curiosidade(texto) {
    return dialogo({
      titulo: 'Você sabia?',
      icone: CFG.papagaio.emoji,
      texto: texto,
      botoes: [{ rotulo: 'Entendido!', valor: true, principal: true }]
    });
  }

  function calcularEstrelas(erros) {
    var e = Math.max(0, Number(erros) || 0);
    if (e <= CFG.estrelas.tres) return 3;
    if (e <= CFG.estrelas.duas) return 2;
    return 1;
  }

  function mensagensDoJogo() {
    var c = jogoAtual && GEO.conteudo ? GEO.conteudo(jogoAtual.slug) : null;
    return (c && c.mensagens) || {};
  }
  var MSG_ACERTO = ['Muito bem, marujo!', 'Isso aí! Você achou!', 'Arrr, que beleza!', 'Mandou bem!'];
  var MSG_ERRO = ['Quase! Tente de novo, marujo!', 'Ainda não, mas você consegue!', 'Sem problema! Vamos tentar outra vez.', 'Respire fundo e tente de novo!'];

  /* criarDesafio({ dica }) → { acerto, erro, erros, errosSeguidos, reset } */
  function criarDesafio(opts) {
    opts = opts || {};
    var dica = opts.dica;
    var erros = 0, seguidos = 0;

    function textoDaDica() {
      var d = dica !== undefined && dica !== null ? dica : (jogoAtual && jogoAtual.dicaAtual);
      return typeof d === 'function' ? d() : d;
    }

    var desafio = {
      acerto: function (msg) {
        seguidos = 0;
        var m = mensagensDoJogo().acerto || MSG_ACERTO;
        toast('🎉 ' + (msg || sorteio(m)), 'sucesso');
      },
      erro: function (msg) {
        erros += 1; seguidos += 1;
        var m = mensagensDoJogo().erro || MSG_ERRO;
        toast('💪 ' + (msg || sorteio(m)), 'erro');
        if (seguidos >= CFG.errosParaDica) {
          seguidos = 0;
          if (!dialogoAberto()) mostrarDica(textoDaDica());
        }
      },
      // Troca a dica SEM zerar erros nem a contagem seguida.
      setDica: function (novaDica) { dica = novaDica; },
      reset: function (novaDica) {
        erros = 0; seguidos = 0;
        if (novaDica !== undefined) dica = novaDica;
      }
    };
    Object.defineProperty(desafio, 'erros', { get: function () { return erros; }, enumerable: true });
    Object.defineProperty(desafio, 'errosSeguidos', { get: function () { return seguidos; }, enumerable: true });
    return desafio;
  }

  function htmlEstrelas(n, max) {
    max = max || 3;
    var s = '';
    for (var i = 1; i <= max; i++) s += '<span class="' + (i <= n ? 'cheia' : 'vazia') + '">★</span>';
    return '<span class="geo-estrelas" role="img" aria-label="' + n + ' de ' + max + ' estrelas">' + s + '</span>' +
           '<p><strong>' + n + ' de ' + max + ' estrelas</strong></p>';
  }

  function escapar(t) {
    return String(t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  }

  /* nivelConcluido({ slug, nivel, estrelas, curiosidade, termos, ultimo }) → Promise<'proximo'|'repetir'> */
  function nivelConcluido(opts) {
    opts = opts || {};
    var estrelas = Math.min(3, Math.max(1, opts.estrelas || 1));
    GEO.state.salvarNivel(opts.slug, opts.nivel, estrelas, (jogoAtual && jogoAtual.slug === opts.slug) ? jogoAtual.totalNiveis : undefined);

    var novos = [];
    (opts.termos || []).forEach(function (id) {
      if (GEO.state.desbloquearTermo(id)) {
        var t = termoPorId(id);
        novos.push(t || { termo: id, definicao: '' });
      }
    });

    var total = opts.ultimo !== undefined ? opts.ultimo : (jogoAtual && jogoAtual.slug === opts.slug && opts.nivel >= jogoAtual.totalNiveis);
    var html = htmlEstrelas(estrelas);
    var narrar = 'Nível concluído! ' + estrelas + ' de 3 estrelas.';
    if (opts.curiosidade) {
      html += '<p>🦜 <strong>Você sabia?</strong> <span data-narrar>' + escapar(opts.curiosidade) + '</span></p>';
      narrar += ' Você sabia? ' + opts.curiosidade;
    }
    novos.forEach(function (t) {
      html += '<p>📖 Nova palavra no Dicionário: <strong>' + escapar(t.termo) + '</strong>!' +
              (t.definicao ? '<br><span style="font-size:1rem">' + escapar(t.definicao) + '</span>' : '') + '</p>';
      narrar += ' Nova palavra no Dicionário: ' + t.termo + '. ' + (t.definicao || '');
    });

    return dialogo({
      titulo: 'Nível concluído!',
      icone: '🏴‍☠️',
      html: html,
      narrar: narrar,
      botoes: [
        { rotulo: total ? 'Ir para o Quiz final' : 'Próximo nível', valor: 'proximo', principal: true },
        { rotulo: 'Repetir nível', valor: 'repetir' }
      ]
    }).then(function (v) { return v === 'repetir' ? 'repetir' : 'proximo'; });
  }

  /* ------------------------------------------------------------------
   * Quiz final
   * ---------------------------------------------------------------- */

  /* quizFinal({ slug, perguntas, selo }) → Promise<'novamente'|'album'|'hub'> */
  function quizFinal(opts) {
    opts = opts || {};
    var slug = opts.slug;
    var conteudo = GEO.conteudo ? GEO.conteudo(slug) : null;
    var perguntas = opts.perguntas || (conteudo && conteudo.quiz) || [];
    var info = infoJogo(slug);
    var selo = opts.selo || (info && info.selo) || { nome: 'Selo do Explorador', icone: '🏅' };
    var indice = 0;
    var corpo = h('div');
    var m = modal({ rotuloAria: 'Quiz final', conteudo: corpo, semEsc: true });
    var resolver;
    var promessa = new Promise(function (r) { resolver = r; });

    function linkHub() {
      return h('a', { class: 'geo-btn geo-btn--secundario', href: url('index.html') }, '⬅ Voltar ao Hub');
    }

    function iconeEl(icone) {
      var d = h('div', { class: 'geo-quiz__icone', 'aria-hidden': 'true' });
      if (typeof icone === 'string' && icone.indexOf('<svg') === 0) d.innerHTML = icone; else d.textContent = icone || '❓';
      return d;
    }

    function mostrarPergunta() {
      var p = perguntas[indice];
      corpo.textContent = '';
      var retorno = h('p', { class: 'geo-quiz__retorno', 'aria-live': 'polite' });
      var perguntaId = novoId('geo-q');
      var lista = h('div', { class: 'geo-quiz__opcoes', role: 'group', 'aria-labelledby': perguntaId });
      var proximo = h('button', {
        type: 'button', class: 'geo-btn geo-btn--principal', hidden: true,
        onclick: function () { indice += 1; if (indice < perguntas.length) mostrarPergunta(); else mostrarSelo(); }
      }, indice + 1 < perguntas.length ? 'Próxima pergunta ➜' : 'Ver meu selo 🏅');

      (p.opcoes || []).forEach(function (op, i) {
        var botao = h('button', { type: 'button', class: 'geo-btn geo-btn--secundario' });
        if (op.icone) botao.appendChild(h('span', { 'aria-hidden': 'true', text: op.icone }));
        botao.appendChild(h('span', { text: op.texto }));
        botao.addEventListener('click', function () {
          if (botao.getAttribute('aria-disabled') === 'true') return;
          if (i === p.correta) {
            botao.classList.add('certa');
            botao.appendChild(h('span', { 'aria-hidden': 'true', text: ' ✔' }));
            Array.prototype.forEach.call(lista.children, function (b) { b.setAttribute('aria-disabled', 'true'); });
            retorno.textContent = '🎉 Muito bem! ' + (p.explicacao || '');
            proximo.hidden = false;
            proximo.focus();
            if (indice + 1 >= perguntas.length) proximo.focus();
          } else {
            botao.classList.add('tentada');
            botao.setAttribute('aria-disabled', 'true');
            botao.appendChild(h('span', { 'aria-hidden': 'true', text: ' ↻' }));
            retorno.textContent = '💪 Quase! Tente outra opção. ' + (p.dica || p.explicacao || '');
          }
        });
        lista.appendChild(botao);
      });

      corpo.appendChild(h('p', { class: 'geo-quiz__passo', text: 'Pergunta ' + (indice + 1) + ' de ' + perguntas.length }));
      corpo.appendChild(iconeEl(p.icone));
      corpo.appendChild(h('p', { class: 'geo-quiz__pergunta', id: perguntaId, text: p.pergunta }));
      var narrar = botaoNarrar(function () {
        return p.pergunta + ' ' + (p.opcoes || []).map(function (o, k) { return 'Opção ' + (k + 1) + ': ' + o.texto + '.'; }).join(' ');
      });
      if (narrar) corpo.appendChild(h('div', { class: 'geo-caixa__topo' }, narrar));
      corpo.appendChild(lista);
      corpo.appendChild(retorno);
      corpo.appendChild(h('div', { class: 'geo-caixa__botoes' }, proximo, linkHub()));
      gradeNavegavel(lista, 'button', { colunas: 1 });
      var primeira = lista.querySelector('button'); if (primeira) primeira.focus();
    }

    function mostrarSelo() {
      GEO.state.concluirJogo(slug);
      GEO.state.concederSelo(slug);
      corpo.textContent = '';
      corpo.appendChild(h('div', { class: 'geo-caixa__icone', 'aria-hidden': 'true', text: selo.icone || '🏅' }));
      var titulo = h('h2', { tabindex: '-1', text: 'Você ganhou o ' + selo.nome + '!' });
      corpo.appendChild(titulo);
      corpo.appendChild(h('p', { text: 'Parabéns, ' + (personagemAtual() ? personagemAtual().tratamento.toLowerCase() : 'marujo') + '! O selo já está no seu Álbum.' }));
      var nar = botaoNarrar(function () { return 'Você ganhou o ' + selo.nome + '! Parabéns!'; });
      if (nar) corpo.appendChild(h('div', { class: 'geo-caixa__topo' }, nar));
      corpo.appendChild(h('div', { class: 'geo-caixa__botoes' },
        h('button', { type: 'button', class: 'geo-btn geo-btn--principal', onclick: function () {
          GEO.state.setNivelAtual(slug, 1);
          resolver('novamente'); m.fechar('novamente');
          // Recarrega o jogo no nível 1 (garante estado limpo mesmo que o jogo ignore a resposta).
          location.assign(location.pathname + '?nivel=1');
        } }, '🔁 Jogar de novo'),
        h('a', { class: 'geo-btn geo-btn--secundario', href: url('index.html#album'), onclick: function () { resolver('album'); } }, '📖 Ver meu Álbum'),
        h('a', { class: 'geo-btn geo-btn--hub', href: url('index.html'), onclick: function () { resolver('hub'); } }, '⬅ Voltar ao Hub')
      ));
      titulo.focus();
    }

    if (perguntas.length) mostrarPergunta(); else mostrarSelo();
    return promessa;
  }

  /* ------------------------------------------------------------------
   * Entrada por teclado: setas/WASD, grade navegável, arrastar e soltar
   * ---------------------------------------------------------------- */

  var MAPA_DIRECAO = {
    ArrowUp: 'cima', ArrowDown: 'baixo', ArrowLeft: 'esquerda', ArrowRight: 'direita',
    w: 'cima', W: 'cima', s: 'baixo', S: 'baixo', a: 'esquerda', A: 'esquerda', d: 'direita', D: 'direita'
  };

  function teclasDirecao(handler) {
    function aoTecla(ev) {
      var dir = MAPA_DIRECAO[ev.key];
      if (!dir || ev.ctrlKey || ev.metaKey || ev.altKey) return;
      if (dialogoAberto() || ehCampoDeTexto(ev.target)) return;
      if (ev.key.indexOf('Arrow') === 0) ev.preventDefault(); // evita rolar a página
      handler(dir, ev);
    }
    document.addEventListener('keydown', aoTecla);
    return function remover() { document.removeEventListener('keydown', aoTecla); };
  }

  /* Roving tabindex: um único item da grade fica na ordem do Tab; setas/WASD movem o foco. */
  function gradeNavegavel(container, seletorItens, opts) {
    opts = opts || {};
    var colunas = opts.colunas || 0;
    var ativo = 0;

    function itens() {
      return Array.prototype.filter.call(container.querySelectorAll(seletorItens), function (el) {
        return !el.disabled && !el.hidden;
      });
    }
    function aplicar(lista) {
      lista.forEach(function (el, i) { el.setAttribute('tabindex', i === ativo ? '0' : '-1'); });
    }
    function atualizar() {
      var lista = itens();
      if (ativo >= lista.length) ativo = Math.max(0, lista.length - 1);
      aplicar(lista);
    }
    function mover(lista, para) {
      para = Math.max(0, Math.min(lista.length - 1, para));
      ativo = para; aplicar(lista); lista[para].focus();
    }

    container.addEventListener('focusin', function (ev) {
      var lista = itens();
      var i = lista.indexOf(ev.target.closest(seletorItens));
      if (i >= 0 && i !== ativo) { ativo = i; aplicar(lista); }
    });

    container.addEventListener('keydown', function (ev) {
      if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
      var lista = itens();
      var el = ev.target.closest ? ev.target.closest(seletorItens) : null;
      var i = lista.indexOf(el);
      if (i < 0) return;
      var dir = MAPA_DIRECAO[ev.key];
      var novo = null;
      if (dir) {
        var passoV = colunas || 1;
        if (dir === 'esquerda') novo = i - 1;
        else if (dir === 'direita') novo = i + 1;
        else if (dir === 'cima') novo = i - passoV;
        else novo = i + passoV;
        if (!colunas && (dir === 'cima')) novo = i - 1;
        if (!colunas && (dir === 'baixo')) novo = i + 1;
        if (colunas === 1 && (dir === 'esquerda' || dir === 'direita')) novo = i; // lista vertical
        ev.preventDefault(); ev.stopPropagation();
        if (novo >= 0 && novo < lista.length) mover(lista, novo);
      } else if (ev.key === 'Home') { ev.preventDefault(); mover(lista, 0); }
      else if (ev.key === 'End') { ev.preventDefault(); mover(lista, lista.length - 1); }
      else if ((ev.key === 'Enter' || ev.key === ' ') && !/^(BUTTON|A|INPUT|SUMMARY)$/.test(el.tagName)) {
        ev.preventDefault(); clicar(el);
      }
    });

    atualizar();
    return { atualizar: atualizar };
  }

  /* arrastarSoltar: ponteiro (mouse/toque) + seleção por clique/teclado.
   * aoSoltar(itemEl, alvoEl) deve devolver true se o encaixe estava certo. */
  function arrastarSoltar(opts) {
    var container = opts.container || document;
    var selItens = opts.itens, selAlvos = opts.alvos;
    var selecionado = null;
    var arraste = null;   // { item, fantasma, x0, y0, ativo, alvoSobre }
    var suprimirClick = false;

    function preparar() {
      Array.prototype.forEach.call(container.querySelectorAll(selItens), function (el) {
        el.setAttribute('data-geo-arrastavel', '');
        if (!el.hasAttribute('aria-pressed')) el.setAttribute('aria-pressed', 'false');
      });
      Array.prototype.forEach.call(document.querySelectorAll(selAlvos), function (el) { el.classList.add('geo-alvo'); });
    }
    preparar();
    var observador = (window.MutationObserver && container !== document) ? new MutationObserver(preparar) : null;
    if (observador) observador.observe(container, { childList: true, subtree: true });

    function itemDe(alvo) {
      var el = alvo && alvo.closest ? alvo.closest(selItens) : null;
      return el && (container === document || container.contains(el)) ? el : null;
    }
    function alvoDe(alvo) { return alvo && alvo.closest ? alvo.closest(selAlvos) : null; }

    function limparSelecao() {
      if (selecionado) {
        selecionado.classList.remove('geo-selecionado');
        selecionado.setAttribute('aria-pressed', 'false');
        selecionado = null;
      }
    }
    function selecionar(item) {
      limparSelecao();
      selecionado = item;
      item.classList.add('geo-selecionado');
      item.setAttribute('aria-pressed', 'true');
      toast('Agora escolha onde colocar', 'info');
    }
    function tentar(item, alvo, viaClique) {
      var ok = false;
      try { ok = !!opts.aoSoltar(item, alvo); } catch (e) { console.error(e); }
      if (ok || !viaClique) limparSelecao();
      return ok;
    }

    // --- Seleção por clique / Enter / Espaço (botões geram "click" nativo) ---
    function aoClicar(ev) {
      if (dialogoAberto()) return;
      if (suprimirClick) { suprimirClick = false; ev.preventDefault(); return; }
      var item = itemDe(ev.target);
      if (item) {
        if (selecionado === item) limparSelecao(); else selecionar(item);
        return;
      }
      var alvo = alvoDe(ev.target);
      if (alvo && selecionado) tentar(selecionado, alvo, true);
    }
    function aoTeclar(ev) {
      if (dialogoAberto()) return;
      if (ev.key === 'Escape') { cancelar(); return; }
      if (ev.key === 'Enter' || ev.key === ' ') {
        var el = itemDe(ev.target) || alvoDe(ev.target);
        if (el && !/^(BUTTON|A|INPUT|SUMMARY)$/.test(el.tagName)) { ev.preventDefault(); clicar(el); }
      }
    }

    // --- Arrastar com ponteiro ---
    function aoPressionar(ev) {
      if (dialogoAberto() || (ev.pointerType === 'mouse' && ev.button !== 0)) return;
      var item = itemDe(ev.target);
      if (!item) return;
      arraste = { item: item, x0: ev.clientX, y0: ev.clientY, ativo: false, fantasma: null, alvoSobre: null, id: ev.pointerId };
    }
    function alvoEm(x, y) {
      var el = document.elementFromPoint(x, y);
      return alvoDe(el);
    }
    function aoMover(ev) {
      if (!arraste || ev.pointerId !== arraste.id) return;
      if (!arraste.ativo) {
        if (Math.hypot(ev.clientX - arraste.x0, ev.clientY - arraste.y0) < 8) return;
        arraste.ativo = true;
        var caixa = arraste.item.getBoundingClientRect();
        var f = arraste.item.cloneNode(true);
        f.removeAttribute('id');
        f.classList.add('geo-fantasma');
        f.style.width = caixa.width + 'px';
        f.style.height = caixa.height + 'px';
        document.body.appendChild(f);
        arraste.fantasma = f;
        arraste.item.classList.add('geo-arrastando');
      }
      ev.preventDefault();
      arraste.fantasma.style.left = ev.clientX + 'px';
      arraste.fantasma.style.top = ev.clientY + 'px';
      var sobre = alvoEm(ev.clientX, ev.clientY);
      if (sobre !== arraste.alvoSobre) {
        if (arraste.alvoSobre) arraste.alvoSobre.classList.remove('geo-alvo--ativo');
        if (sobre) sobre.classList.add('geo-alvo--ativo');
        arraste.alvoSobre = sobre;
      }
    }
    function finalizar(ev, cancelado) {
      if (!arraste || (ev && ev.pointerId !== arraste.id)) return;
      var a = arraste; arraste = null;
      if (!a.ativo) return;
      suprimirClick = true;               // o "click" que o navegador gera ao soltar não deve selecionar
      setTimeout(function () { suprimirClick = false; }, 0);
      if (a.fantasma && a.fantasma.parentNode) a.fantasma.parentNode.removeChild(a.fantasma);
      if (a.alvoSobre) a.alvoSobre.classList.remove('geo-alvo--ativo');
      a.item.classList.remove('geo-arrastando');
      if (!cancelado) {
        var alvo = alvoEm(ev.clientX, ev.clientY);
        if (alvo) tentar(a.item, alvo, false);
      }
    }
    function aoSoltarPonteiro(ev) { finalizar(ev, false); }
    function aoCancelarPonteiro(ev) { finalizar(ev, true); }

    function cancelar() {
      limparSelecao();
      if (arraste) { finalizar({ pointerId: arraste.id }, true); }
    }

    document.addEventListener('click', aoClicar);
    document.addEventListener('keydown', aoTeclar);
    document.addEventListener('pointerdown', aoPressionar);
    document.addEventListener('pointermove', aoMover, { passive: false });
    document.addEventListener('pointerup', aoSoltarPonteiro);
    document.addEventListener('pointercancel', aoCancelarPonteiro);

    return {
      atualizar: preparar,
      cancelar: cancelar,
      limparSelecao: limparSelecao,
      selecionado: function () { return selecionado; },
      destruir: function () {
        cancelar();
        if (observador) observador.disconnect();
        document.removeEventListener('click', aoClicar);
        document.removeEventListener('keydown', aoTeclar);
        document.removeEventListener('pointerdown', aoPressionar);
        document.removeEventListener('pointermove', aoMover);
        document.removeEventListener('pointerup', aoSoltarPonteiro);
        document.removeEventListener('pointercancel', aoCancelarPonteiro);
      }
    };
  }

  /* ------------------------------------------------------------------
   * Personagem: escolha e troca
   * ---------------------------------------------------------------- */

  function personagemObj(id) {
    var p = CFG.personagens[id];
    if (!p) return null;
    var o = {};
    Object.keys(p).forEach(function (k) { o[k] = p[k]; });
    o.spriteUrl = url(p.sprite);
    return o;
  }
  function personagemAtual() { return personagemObj(GEO.state.getPersonagem()); }

  /* Diálogo de escolha: Promise<id|null>. Se obrigatorio, Esc não fecha. */
  function escolherPersonagem(obrigatorio) {
    var atual = GEO.state.getPersonagem();
    var corpo = h('div');
    corpo.appendChild(h('p', { text: 'Quem vai comandar o navio?' }));
    var lista = h('div', { class: 'geo-escolha' });
    var m;
    Object.keys(CFG.personagens).forEach(function (id) {
      var p = CFG.personagens[id];
      lista.appendChild(h('button', {
        type: 'button', class: 'geo-btn geo-btn--secundario geo-escolha__item',
        'aria-pressed': atual === id ? 'true' : 'false',
        onclick: function () { m.fechar(id); }
      },
        h('span', { class: 'geo-sprite ' + p.classe, style: '--tam:84px', 'aria-hidden': 'true' }),
        h('span', { text: p.nome })
      ));
    });
    corpo.appendChild(lista);
    if (!obrigatorio) corpo.appendChild(h('div', { class: 'geo-caixa__botoes' }, h('button', { type: 'button', class: 'geo-btn', onclick: function () { m.fechar(null); } }, 'Manter como está')));
    m = modal({ titulo: obrigatorio ? 'Escolha seu Capitão!' : 'Trocar de personagem', conteudo: corpo, semEsc: !!obrigatorio });
    return m.promessa;
  }

  /* ------------------------------------------------------------------
   * iniciarJogo: cabeçalho, personagem, último jogo, service worker
   * ---------------------------------------------------------------- */

  function lerNivelDaUrl() {
    try {
      var n = parseInt(new URLSearchParams(location.search).get('nivel'), 10);
      return n >= 1 ? n : null;
    } catch (e) { return null; }
  }

  function registrarServiceWorker() {
    if (!('serviceWorker' in navigator) || location.protocol === 'file:') return;
    try {
      navigator.serviceWorker.register(url('sw.js'), { scope: RAIZ }).catch(function () {});
    } catch (e) { /* ignora */ }
  }

  function iniciarJogo(opts) {
    opts = opts || {};
    var slug = opts.slug;
    var total = opts.totalNiveis || 1;
    var info = infoJogo(slug);
    var conteudo = GEO.conteudo ? GEO.conteudo(slug) : null;

    var pronto = GEO.state.getPersonagem() ? Promise.resolve() : escolherPersonagem(true).then(function (id) {
      GEO.state.setPersonagem(id || 'maurujo');
    });

    return pronto.then(function () {
      var nivel = 1;
      var instrucaoAtual = '';
      var dicaAtual = null;
      var callbacksTroca = [];

      // ---- Cabeçalho ----
      var host = document.getElementById('geo-cabecalho');
      if (!host) { host = h('div', { id: 'geo-cabecalho' }); document.body.insertBefore(host, document.body.firstChild); }
      host.classList.add('geo-cabecalho');
      host.textContent = '';

      var titulo = (info && info.titulo) || slug;
      var icone = (info && info.icone) || '';
      var objetivo = (conteudo && conteudo.objetivo) || (info && info.objetivo) || '';

      var elNivel = h('p', { class: 'geo-cab__nivel' });
      var elSegs = h('div', { class: 'geo-segmentos', 'aria-hidden': 'true' });
      for (var i = 0; i < total; i++) elSegs.appendChild(h('i'));
      var elInstrucao = h('p', { class: 'geo-cab__instrucao', 'aria-live': 'polite', id: 'geo-instrucao' });
      var btnOuvir = temFala() ? h('button', { type: 'button', class: 'geo-btn geo-btn--secundario geo-cab__ouvir', 'aria-label': 'Ouvir a instrução', onclick: function () { falar(instrucaoAtual || objetivo); } }, '🔊 Ouvir') : null;
      var btnDica = h('button', { type: 'button', class: 'geo-btn geo-btn--hub geo-cab__dica', onclick: function () {
        var d = typeof dicaAtual === 'function' ? dicaAtual() : dicaAtual;
        mostrarDica(d);
      } }, CFG.papagaio.emoji + ' Dica');
      var elAvatar = h('span', { class: 'geo-sprite', style: '--tam:44px', 'aria-hidden': 'true' });
      var btnAvatar = h('button', { type: 'button', class: 'geo-btn geo-btn--icone geo-btn--secundario geo-cab__avatar', onclick: trocar }, elAvatar);
      var wide = window.matchMedia && window.matchMedia('(min-width: 720px) and (min-height: 521px)').matches;
      var elObj = objetivo ? h('details', Object.assign({ class: 'geo-cab__obj' }, wide ? { open: '' } : {}),
        h('summary', {}, h('span', { 'aria-hidden': 'true', text: '🎯' }), h('span', { class: 'geo-cab__obj-txt', text: ' Objetivo da aventura' })), h('p', { text: objetivo })) : null;

      host.appendChild(h('div', { class: 'geo-cab' },
        h('a', { class: 'geo-btn geo-btn--hub geo-cab__voltar', href: url('index.html'), 'aria-label': 'Voltar ao Hub' }, h('span', { 'aria-hidden': 'true', text: '⬅ ' }), h('span', null, h('span', { class: 'geo-cab__ext' }, 'Voltar ao '), 'Hub')),
        h('h1', { class: 'geo-cab__titulo', text: (icone ? icone + ' ' : '') + titulo }),
        btnAvatar,
        h('div', { class: 'geo-cab__info' }, h('div', { class: 'geo-cab__progresso' }, elNivel, elSegs), elInstrucao, h('div', { class: 'geo-cab__acoes' }, btnOuvir, btnDica)),
        elObj
      ));

      function pintarAvatar() {
        var p = personagemAtual();
        elAvatar.className = 'geo-sprite ' + p.classe;
        btnAvatar.setAttribute('aria-label', 'Trocar de personagem. Agora: ' + p.nome);
        btnAvatar.title = 'Trocar de personagem';
      }
      pintarAvatar();

      function trocar() {
        if (dialogoAberto()) return;
        escolherPersonagem(false).then(function (id) {
          if (!id || id === GEO.state.getPersonagem()) return;
          GEO.state.setPersonagem(id);
          pintarAvatar();
          var p = personagemAtual();
          callbacksTroca.forEach(function (cb) { try { cb(p); } catch (e) { console.error(e); } });
        });
      }

      function pintarNivel() {
        elNivel.textContent = 'Nível ' + nivel + ' de ' + total;
        Array.prototype.forEach.call(elSegs.children, function (seg, idx) {
          seg.className = idx + 1 < nivel ? 'feito' : (idx + 1 === nivel ? 'atual' : '');
        });
      }

      var salvo = Math.min(total, Math.max(1, GEO.state.getJogo(slug).nivelAtual));
      var doUrl = lerNivelDaUrl();
      var nivelInicial = doUrl ? Math.min(total, doUrl) : salvo;
      nivel = nivelInicial;
      pintarNivel();
      GEO.state.registrarUltimo(slug, nivel);

      var ctx = {
        slug: slug,
        totalNiveis: total,
        nivelInicial: nivelInicial,
        nivel: function () { return nivel; },
        setNivel: function (n) {
          nivel = Math.min(total, Math.max(1, n));
          pintarNivel();
          GEO.state.registrarUltimo(slug, nivel);
        },
        setInstrucao: function (texto, o) {
          instrucaoAtual = texto || '';
          elInstrucao.textContent = instrucaoAtual;
          if (o && o.falar) falar(instrucaoAtual);
        },
        setDica: function (d) { dicaAtual = d; if (jogoAtual) jogoAtual.dicaAtual = d; },
        onTrocaPersonagem: function (cb) { if (typeof cb === 'function') callbacksTroca.push(cb); },
        personagem: personagemAtual
      };
      jogoAtual = { slug: slug, totalNiveis: total, ctx: ctx, dicaAtual: null };

      registrarServiceWorker();
      return ctx;
    });
  }

  /* ------------------------------------------------------------------
   * API pública
   * ---------------------------------------------------------------- */
  GEO.engine = {
    raiz: RAIZ,
    url: url,
    iniciarJogo: iniciarJogo,
    criarDesafio: criarDesafio,
    mostrarDica: mostrarDica,
    calcularEstrelas: calcularEstrelas,
    dialogo: dialogo,
    curiosidade: curiosidade,
    nivelConcluido: nivelConcluido,
    quizFinal: quizFinal,
    toast: toast,
    falar: falar,
    pararFala: pararFala,
    teclasDirecao: teclasDirecao,
    gradeNavegavel: gradeNavegavel,
    arrastarSoltar: arrastarSoltar,
    embaralhar: embaralhar,
    ehMovimentoReduzido: ehMovimentoReduzido,
    dialogoAberto: dialogoAberto,
    // Extras úteis (usados pelo Hub; jogos podem ignorar):
    modal: modal,
    escolherPersonagem: escolherPersonagem,
    personagem: personagemObj,
    temFala: temFala,
    h: h
  };

  // Garante a região aria-live antes das primeiras mensagens.
  if (document.body) garantirRegiaoToast();
  else document.addEventListener('DOMContentLoaded', garantirRegiaoToast);
})();
