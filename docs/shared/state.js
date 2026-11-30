/* GEO.state – progresso da criança, só neste aparelho (localStorage).
 * Tolerante a localStorage indisponível, quota cheia ou JSON corrompido:
 * nesses casos o estado continua válido em memória. */
(function () {
  window.GEO = window.GEO || {};
  var CFG = GEO.config || { chaveStorage: 'geo:v1' };
  var CHAVE = CFG.chaveStorage;

  function padrao() {
    return { versao: 1, personagem: null, jogos: {}, dicionario: [], ultimo: null, som: true };
  }

  function jogoPadrao() {
    return { nivelAtual: 1, niveis: {}, concluido: false, selo: false };
  }

  function clonar(o) { return JSON.parse(JSON.stringify(o)); }

  /* Garante a forma do objeto mesmo que o JSON salvo esteja incompleto. */
  function normalizar(bruto) {
    var e = padrao();
    if (!bruto || typeof bruto !== 'object') return e;
    if (bruto.personagem === 'maurujo' || bruto.personagem === 'miarr') e.personagem = bruto.personagem;
    if (bruto.jogos && typeof bruto.jogos === 'object') {
      Object.keys(bruto.jogos).forEach(function (slug) {
        var j = bruto.jogos[slug] || {};
        var d = jogoPadrao();
        d.nivelAtual = Math.max(1, parseInt(j.nivelAtual, 10) || 1);
        if (j.niveis && typeof j.niveis === 'object') {
          Object.keys(j.niveis).forEach(function (n) {
            var v = parseInt(j.niveis[n], 10);
            if (v >= 1 && v <= 3) d.niveis[n] = v;
          });
        }
        d.concluido = !!j.concluido;
        d.selo = !!j.selo;
        e.jogos[slug] = d;
      });
    }
    e.som = bruto.som !== false; // efeitos sonoros ligados por padrão
    if (Array.isArray(bruto.dicionario)) {
      e.dicionario = bruto.dicionario.filter(function (x, i, a) {
        return typeof x === 'string' && a.indexOf(x) === i;
      });
    }
    if (bruto.ultimo && typeof bruto.ultimo.jogo === 'string') {
      e.ultimo = {
        jogo: bruto.ultimo.jogo,
        nivel: Math.max(1, parseInt(bruto.ultimo.nivel, 10) || 1),
        em: Number(bruto.ultimo.em) || 0
      };
    }
    return e;
  }

  var estado = padrao();
  var storageOk = true;

  function carregar() {
    try {
      var txt = window.localStorage.getItem(CHAVE);
      if (txt) estado = normalizar(JSON.parse(txt));
    } catch (err) {
      storageOk = false; // indisponível ou corrompido: segue em memória
      estado = estado || padrao();
    }
  }

  function salvar(motivo) {
    try {
      window.localStorage.setItem(CHAVE, JSON.stringify(estado));
    } catch (err) {
      storageOk = false;
    }
    try {
      window.dispatchEvent(new CustomEvent('geo:estado', { detail: { motivo: motivo || 'mudanca', estado: clonar(estado) } }));
    } catch (err) { /* ambiente sem CustomEvent */ }
  }

  function totalDoCatalogo(slug) {
    try {
      var lista = (window.GEO_CATALOGO && window.GEO_CATALOGO.jogos) || [];
      for (var i = 0; i < lista.length; i++) if (lista[i].slug === slug) return parseInt(lista[i].totalNiveis, 10) || 0;
    } catch (e) { /* sem catálogo */ }
    return 0;
  }

  function jogo(slug) {
    if (!estado.jogos[slug]) estado.jogos[slug] = jogoPadrao();
    return estado.jogos[slug];
  }

  carregar();

  // Outra aba alterou o progresso: recarrega e avisa.
  window.addEventListener('storage', function (ev) {
    if (ev.key === CHAVE) {
      carregar();
      try { window.dispatchEvent(new CustomEvent('geo:estado', { detail: { motivo: 'externo', estado: clonar(estado) } })); } catch (e) {}
    }
  });

  GEO.state = {
    get: function () { return clonar(estado); },
    armazenamentoDisponivel: function () { return storageOk; },

    getPersonagem: function () { return estado.personagem; },
    setPersonagem: function (id) {
      if (id !== 'maurujo' && id !== 'miarr') return;
      estado.personagem = id;
      salvar('personagem');
    },

    // Efeitos sonoros (preferência do aparelho; não é dado pessoal)
    getSom: function () { return estado.som !== false; },
    setSom: function (ligado) { estado.som = !!ligado; salvar('som'); },

    getJogo: function (slug) { return clonar(jogo(slug)); },

    salvarNivel: function (slug, nivel, estrelas, total) {
      var j = jogo(slug);
      var n = Math.max(1, parseInt(nivel, 10) || 1);
      var est = Math.min(3, Math.max(1, parseInt(estrelas, 10) || 1));
      j.niveis[n] = Math.max(j.niveis[n] || 0, est);
      var max = parseInt(total, 10) || totalDoCatalogo(slug);
      var prox = Math.max(j.nivelAtual, n + 1);
      j.nivelAtual = max ? Math.min(prox, Math.max(max, 1)) : prox;
      salvar('nivel');
    },
    setNivelAtual: function (slug, n) {
      jogo(slug).nivelAtual = Math.max(1, parseInt(n, 10) || 1);
      salvar('nivelAtual');
    },

    estrelasDoJogo: function (slug) {
      var j = jogo(slug);
      return Object.keys(j.niveis).reduce(function (s, k) { return s + (j.niveis[k] || 0); }, 0);
    },
    estrelasDoNivel: function (slug, n) { return jogo(slug).niveis[n] || 0; },

    concluirJogo: function (slug) { jogo(slug).concluido = true; salvar('concluido'); },
    concederSelo: function (slug) { jogo(slug).selo = true; salvar('selo'); },
    temSelo: function (slug) { return !!jogo(slug).selo; },

    desbloquearTermo: function (id) {
      if (!id || estado.dicionario.indexOf(id) !== -1) return false;
      estado.dicionario.push(id);
      salvar('termo');
      return true;
    },
    getTermos: function () { return estado.dicionario.slice(); },

    registrarUltimo: function (slug, nivel) {
      estado.ultimo = { jogo: slug, nivel: Math.max(1, parseInt(nivel, 10) || 1), em: Date.now() };
      salvar('ultimo');
    },
    getUltimo: function () { return estado.ultimo ? clonar(estado.ultimo) : null; },

    resetar: function () {
      estado = padrao();
      try { window.localStorage.removeItem(CHAVE); } catch (e) { storageOk = false; }
      salvar('reset');
    },
    exportar: function () { return JSON.stringify(estado, null, 2); }
  };
})();
