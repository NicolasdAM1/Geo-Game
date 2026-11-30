/* GEO – configuração global e registro de conteúdos pedagógicos.
 * Script clássico (sem módulos) para funcionar também via file://. */
window.GEO = window.GEO || {};

GEO.config = {
  nomeProjeto: 'GEO',
  nomeCompleto: 'GEO – Game Educativo Orientado',
  nomeProvisorio: true,
  apoio: 'Apoio: Departamento de Ciências Geográficas da UEPG – Projeto Geografia Viva',
  versao: '1.0.0',
  chaveStorage: 'geo:v1',
  idioma: 'pt-BR',
  personagens: {
    maurujo: { id: 'maurujo', nome: 'Capitão Maurujo', tratamento: 'Capitão', sprite: 'Assets/CachorroPirata.png', classe: 'geo-sprite--maurujo' },
    miarr:   { id: 'miarr',   nome: 'Capitã Miarr',    tratamento: 'Capitã',  sprite: 'Assets/GataPirata.png',     classe: 'geo-sprite--miarr' }
  },
  papagaio: { nome: 'Loro', emoji: '🦜' },
  trilhas: [
    { id: 'orientacao', nome: 'Orientação', icone: '🧭' },
    { id: 'meu-lugar',  nome: 'Meu Lugar',  icone: '🏡' },
    { id: 'brasil',     nome: 'Brasil',     icone: '🇧🇷' },
    { id: 'mundo',      nome: 'Mundo',      icone: '🌎' },
    { id: 'natureza',   nome: 'Natureza',   icone: '🌿' }
  ],
  estrelas: { tres: 0, duas: 2 }, // erros ≤0 → 3★, ≤2 → 2★, senão 1★ (sempre ≥1 ao concluir)
  errosParaDica: 2
};

/* Registro de conteúdos: cada jogo chama GEO.registrarConteudo(slug, obj)
 * em data/conteudos/<slug>.js; o código do jogo lê GEO.conteudo(slug). */
(function () {
  var conteudos = {};
  GEO.registrarConteudo = function (slug, obj) {
    conteudos[slug] = obj;
    return obj;
  };
  GEO.conteudo = function (slug) {
    return conteudos[slug] || null;
  };
})();
