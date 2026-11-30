#!/usr/bin/env node
/* GEO – verificação final. Uso: (com o servidor rodando em docs/) node tests/verificar.js
 * Porta: variável de ambiente GEO_PORT (padrão 8000). Base completa: GEO_URL (ex.: http://localhost:8000). */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { chromium } = require('playwright');

const PORTA = process.env.GEO_PORT || '8000';
const BASE = (process.env.GEO_URL || 'http://localhost:' + PORTA).replace(/\/$/, '');
const DOCS = path.join(__dirname, '..', 'docs');
// Lista de jogos lida do catálogo: todo jogo com status "jogavel" é verificado.
const CATALOGO = JSON.parse(fs.readFileSync(path.join(DOCS, 'data/jogos.json'), 'utf8')).jogos;
const JOGOS = CATALOGO.filter((j) => j.status === 'jogavel').map((j) => j.slug);
const NUM_BREVE = CATALOGO.filter((j) => j.status === 'em-breve').length;
const TRILHAS = {
  'rosa-dos-ventos': 'orientacao', 'meu-lugar': 'meu-lugar', 'mapas-e-legendas': 'orientacao',
  'continentes-e-oceanos': 'mundo', 'biomas-do-brasil': 'brasil', 'regioes-e-estados': 'brasil',
  'relevo-e-paisagens': 'natureza', 'ciclo-da-agua': 'natureza', 'tempo-e-clima': 'natureza', 'campo-e-cidade': 'meu-lugar'
};
const TAMANHOS = [[360, 740], [740, 360], [768, 1024], [1024, 768], [1366, 768]];
const PERSONAGEM = JSON.stringify({ versao: 1, personagem: 'maurujo', jogos: {}, dicionario: [], ultimo: null });

const resultados = [];
const avisos = [];
function ok(grupo, nome, passou, detalhe) {
  resultados.push({ grupo, nome, passou: !!passou, detalhe: detalhe || '' });
  console.log((passou ? 'PASSOU ' : 'FALHOU ') + '[' + grupo + '] ' + nome + (passou || !detalhe ? '' : '  -> ' + detalhe));
}
function aviso(grupo, texto) { avisos.push({ grupo, texto }); console.log('AVISO  [' + grupo + '] ' + texto); }
const ler = (rel) => fs.readFileSync(path.join(DOCS, rel), 'utf8');
const FONTES = /fonts\.(googleapis|gstatic)\.com/;
const paginas = [['hub', '/index.html']].concat(JOGOS.map((j) => [j, '/Frontend/' + j + '.html']));

/* ---------- 1. Dados (sem navegador) ---------- */
function carregarConteudo(slug) {
  let reg = null;
  const GEO = { registrarConteudo: (s, o) => { reg = o; } };
  vm.runInNewContext(ler('data/conteudos/' + slug + '.js'), { window: { GEO }, GEO, console });
  return reg;
}
function palavras(t) { return String(t).trim().split(/\s+/).filter(Boolean).length; }
function varrer(o, cb, caminho) {
  caminho = caminho || '';
  if (Array.isArray(o)) o.forEach((v, i) => varrer(v, cb, caminho + '[' + i + ']'));
  else if (o && typeof o === 'object') Object.keys(o).forEach((k) => { cb(k, o[k], caminho + '.' + k); varrer(o[k], cb, caminho + '.' + k); });
}

function verificarDados() {
  const G = 'dados';
  const json = JSON.parse(ler('data/jogos.json'));
  const ctx = { window: {} };
  vm.runInNewContext(ler('data/jogos.js'), ctx);
  ok(G, 'jogos.json e jogos.js idênticos', JSON.stringify(json) === JSON.stringify(ctx.window.GEO_CATALOGO));
  const lista = json.jogos;
  const jog = lista.filter((j) => j.status === 'jogavel').map((j) => j.slug).sort();
  const breve = lista.filter((j) => j.status === 'em-breve').map((j) => j.slug);
  ok(G, '10 jogos no catálogo (' + jog.length + ' jogáveis, ' + breve.length + ' em breve)', lista.length === 10 && jog.length + breve.length === 10, jog.join(','));
  ok(G, 'trilhas corretas', lista.every((j) => j.trilha === TRILHAS[j.slug]), lista.map((j) => j.slug + ':' + j.trilha).join(','));
  ok(G, 'jogáveis têm totalNiveis > 0', lista.filter((j) => j.status === 'jogavel').every((j) => j.totalNiveis > 0));
  ok(G, 'arquivos dos jogáveis existem', jog.every((s) => fs.existsSync(path.join(DOCS, lista.find((j) => j.slug === s).arquivo))));

  const dicCtx = { window: {} };
  vm.runInNewContext(ler('data/dicionario.js'), dicCtx);
  const termos = dicCtx.window.GEO_DICIONARIO.termos;
  const ids = new Set(termos.map((t) => t.id));
  const longas = termos.filter((t) => palavras(t.definicao) > 40);
  ok(G, 'definições do dicionário ≤ 40 palavras (' + termos.length + ' termos)', !longas.length, longas.map((t) => t.id + ':' + palavras(t.definicao)).join(', '));

  JOGOS.forEach((slug) => {
    const c = carregarConteudo(slug);
    const curiosidades = [];
    const termosUsados = [];
    varrer(c, (k, v, cam) => {
      if (/curiosidade/i.test(k)) (Array.isArray(v) ? v : [v]).forEach((x) => { if (typeof x === 'string' && x) curiosidades.push(x); });
      if (/^termos(Desbloqueados)?$/.test(k) && Array.isArray(v)) v.forEach((x) => termosUsados.push(x));
    });
    const grandes = curiosidades.filter((t) => palavras(t) > 40);
    ok(G, slug + ': curiosidades ≤ 40 palavras (' + curiosidades.length + ')', !grandes.length, grandes.map((t) => palavras(t) + ' palavras: ' + t.slice(0, 40)).join(' | '));
    const q = c.quiz || [];
    ok(G, slug + ': quiz com 3–5 perguntas', q.length >= 3 && q.length <= 5, 'tem ' + q.length);
    const faltam = termosUsados.filter((t) => !ids.has(t));
    ok(G, slug + ': ids de termos existem no dicionário (' + termosUsados.length + ')', !faltam.length, faltam.join(','));
    const total = lista.find((j) => j.slug === slug).totalNiveis;
    if (Array.isArray(c.niveis)) ok(G, slug + ': ' + total + ' níveis no conteúdo', c.niveis.length === total, 'conteúdo tem ' + c.niveis.length);
    const dosJogo = termos.filter((t) => t.jogo === slug).map((t) => t.id);
    const naoDesb = dosJogo.filter((t) => !termosUsados.includes(t));
    ok(G, slug + ': todos os termos do jogo são desbloqueáveis', !naoDesb.length, naoDesb.join(','));
  });

  // Palavras proibidas (RF08)
  const proibidas = /game over|fim de jogo|vidas|você perdeu/i;
  const arquivos = JOGOS.map((s) => 'Frontend/' + s + '.html').concat(JOGOS.map((s) => 'data/conteudos/' + s + '.js'));
  const achados = [];
  arquivos.forEach((f) => ler(f).split('\n').forEach((l, i) => { if (proibidas.test(l)) achados.push(f + ':' + (i + 1) + ' ' + l.trim().slice(0, 60)); }));
  ok(G, 'sem "game over"/"fim de jogo"/"vidas"/"você perdeu"', !achados.length, achados.join(' | '));
}

/* ---------- 2. Navegador ---------- */
async function novaPagina(browser, w, h, comPersonagem) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  if (comPersonagem) await ctx.addInitScript((v) => { try { if (!localStorage.getItem('geo:v1')) localStorage.setItem('geo:v1', v); } catch (e) {} }, PERSONAGEM);
  const page = await ctx.newPage();
  const probs = [];
  page.on('console', (m) => { if (m.type() === 'error' && !FONTES.test(m.location().url || '') && !/ERR_(INTERNET|NAME|CONNECTION|PROXY|TUNNEL)/.test(m.text())) probs.push('console: ' + m.text().slice(0, 120)); });
  page.on('pageerror', (e) => probs.push('pageerror: ' + e.message.slice(0, 120)));
  page.on('response', (r) => { if (r.status() >= 400 && !FONTES.test(r.url())) probs.push(r.status() + ' ' + r.url()); });
  return { ctx, page, probs };
}

async function fecharIntro(page) {
  for (let i = 0; i < 4; i++) {
    const b = page.locator('.geo-overlay .geo-btn--principal').first();
    if (!(await b.count())) break;
    await b.click().catch(() => {}); await page.waitForTimeout(300);
  }
}

async function carregamentoEMeta(browser) {
  const G = 'páginas';
  for (const [nome, url] of paginas) {
    const { ctx, page, probs } = await novaPagina(browser, 1024, 768, true);
    await page.goto(BASE + url, { waitUntil: 'load' }); await page.waitForTimeout(900);
    if (nome !== 'hub') { await fecharIntro(page); }
    ok(G, nome + ': carrega sem erros de console/pageerror e sem 404', !probs.length, probs.join(' | '));
    const meta = await page.evaluate(() => (document.querySelector('meta[name=viewport]') || {}).content || '');
    ok(G, nome + ': viewport sem maximum-scale/user-scalable=no', meta && !/maximum-scale|user-scalable/i.test(meta), meta);
    const lang = await page.evaluate(() => document.documentElement.lang);
    ok(G, nome + ': <html lang="pt-BR">', lang === 'pt-BR', lang);
    await ctx.close();
  }
}

async function navegacao(browser) {
  const G = 'navegação';
  const { ctx, page } = await novaPagina(browser, 1024, 768, true);
  for (const slug of JOGOS) {
    await page.goto(BASE + '/index.html'); await page.waitForSelector('.jogo-card');
    const card = page.locator('.jogo-card', { hasText: /✔ Jogável/ }).filter({ has: page.locator('a[href$="' + slug + '.html"]') });
    const n = await card.count();
    if (!n) { ok(G, 'hub abre ' + slug, false, 'card não encontrado'); continue; }
    await card.locator('a.geo-btn').first().click();
    await page.waitForLoadState('load'); await page.waitForTimeout(400);
    ok(G, 'hub abre ' + slug, page.url().endsWith('/Frontend/' + slug + '.html'), page.url());
    await fecharIntro(page);
    await page.locator('.geo-cab__voltar').click();
    await page.waitForLoadState('load'); await page.waitForTimeout(300);
    ok(G, slug + ': "Voltar ao Hub" volta ao index.html', /\/(index\.html)?$/.test(new URL(page.url()).pathname), page.url());
  }
  await page.goto(BASE + '/index.html'); await page.waitForSelector('.jogo-card');
  const breves = page.locator('.jogo-card--breve');
  const nb = await breves.count();
  ok(G, 'hub mostra ' + NUM_BREVE + ' cards "Em breve"', nb === NUM_BREVE, 'achou ' + nb);
  ok(G, 'hub mostra ' + JOGOS.length + ' cards jogáveis', (await page.locator('.jogo-card').count()) - nb === JOGOS.length);
  if (nb) {
    const antes = page.url();
    let links = 0;
    for (let i = 0; i < nb; i++) links += await breves.nth(i).locator('a[href]').count();
    await breves.first().click({ force: true }).catch(() => {});
    await page.waitForTimeout(300);
    ok(G, 'cards "Em breve" não navegam (sem links, URL igual)', links === 0 && page.url() === antes, 'links=' + links);
  }
  await ctx.close();
}

async function rolagemHorizontal(browser) {
  const G = 'layout';
  for (const [w, h] of TAMANHOS) {
    const ruins = [];
    for (const [nome, url] of paginas) {
      const { ctx, page } = await novaPagina(browser, w, h, true);
      await page.goto(BASE + url); await page.waitForTimeout(700);
      if (nome !== 'hub') await fecharIntro(page);
      const r = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth }));
      if (r.sw > r.iw) ruins.push(nome + ' (' + r.sw + '>' + r.iw + ')');
      await ctx.close();
    }
    ok(G, 'sem rolagem horizontal em ' + w + 'x' + h, !ruins.length, ruins.join(', '));
  }
}

async function teclado(browser) {
  const G = 'teclado';
  for (const slug of JOGOS) {
    const { ctx, page } = await novaPagina(browser, 1024, 768, false);
    await page.goto(BASE + '/Frontend/' + slug + '.html'); await page.waitForTimeout(800);
    // 1) escolher personagem só com teclado
    let temDialogo = await page.locator('.geo-overlay .geo-escolha__item').count();
    await page.keyboard.press('Tab'); await page.keyboard.press('Enter'); await page.waitForTimeout(500);
    const escolheu = await page.evaluate(() => { try { return JSON.parse(localStorage.getItem('geo:v1')).personagem; } catch (e) { return null; } });
    ok(G, slug + ': escolhe personagem só com Tab/Enter', temDialogo > 0 && !!escolheu, 'dialogo=' + temDialogo + ' personagem=' + escolheu);
    // 2) fecha diálogos iniciais só com teclado (primeiro foco + Enter)
    for (let i = 0; i < 4 && (await page.locator('.geo-overlay').count()); i++) {
      const f = await page.evaluate(() => !!document.activeElement.closest('.geo-overlay'));
      if (!f) await page.keyboard.press('Tab');
      await page.keyboard.press('Enter'); await page.waitForTimeout(400);
    }
    // 3) Tab até Dica e Voltar
    const alcanca = async (sel) => {
      await page.evaluate(() => { document.activeElement && document.activeElement.blur(); window.scrollTo(0, 0); });
      for (let i = 0; i < 120; i++) {
        await page.keyboard.press('Tab');
        if (await page.evaluate((s) => !!document.activeElement.closest(s), sel)) return i + 1;
      }
      return 0;
    };
    const nDica = await alcanca('.geo-cab__dica');
    ok(G, slug + ': Tab alcança o botão Dica', nDica > 0, 'tabs=' + nDica);
    if (nDica) {
      await page.keyboard.press('Enter'); await page.waitForTimeout(400);
      const aberto = await page.locator('.geo-overlay').count();
      let preso = true;
      for (let i = 0; i < 8; i++) { await page.keyboard.press('Tab'); if (!(await page.evaluate(() => !!document.activeElement.closest('.geo-overlay')))) preso = false; }
      await page.keyboard.press('Escape'); await page.waitForTimeout(400);
      const fechou = (await page.locator('.geo-overlay').count()) === 0;
      ok(G, slug + ': diálogo da Dica abre, prende o foco e Esc fecha', aberto > 0 && preso && fechou, 'aberto=' + aberto + ' preso=' + preso + ' fechou=' + fechou);
    }
    const nVolta = await alcanca('.geo-cab__voltar');
    ok(G, slug + ': Tab alcança o Voltar ao Hub', nVolta > 0, 'tabs=' + nVolta);
    if (nVolta) {
      await page.keyboard.press('Enter'); await page.waitForLoadState('load'); await page.waitForTimeout(300);
      ok(G, slug + ': Enter no Voltar leva ao hub', /\/(index\.html)?$/.test(new URL(page.url()).pathname), page.url());
    }
    // escolha de personagem obrigatória não fecha com Esc
    const nova = await novaPagina(browser, 1024, 768, false);
    await nova.page.goto(BASE + '/Frontend/' + slug + '.html'); await nova.page.waitForTimeout(700);
    await nova.page.keyboard.press('Escape'); await nova.page.waitForTimeout(300);
    ok(G, slug + ': Esc NÃO fecha a escolha obrigatória de personagem', (await nova.page.locator('.geo-overlay .geo-escolha__item').count()) > 0);
    await nova.ctx.close();
    await ctx.close();
  }
}

async function alvos(browser) {
  const G = 'alvos 48px';
  for (const [w, h] of [[360, 740], [1366, 768]]) {
    for (const [nome, url] of paginas) {
      const { ctx, page } = await novaPagina(browser, w, h, true);
      await page.goto(BASE + url); await page.waitForTimeout(700);
      if (nome !== 'hub') await fecharIntro(page);
      const r = await page.evaluate(() => {
        const out = { falhas: [], avisos: [] };
        const sel = 'button, a[href], summary, input:not([type=hidden]), select, [role=button], [role=gridcell], [role=radio], [role=checkbox], [tabindex="0"]';
        const vistos = new Set();
        document.querySelectorAll(sel).forEach((el) => {
          if (vistos.has(el)) return; vistos.add(el);
          if (el.closest('[inert], [hidden]')) return;
          const cs = getComputedStyle(el);
          if (cs.visibility === 'hidden' || cs.display === 'none') return;
          const r = el.getBoundingClientRect();
          if (r.width <= 2 || r.height <= 2) return; // texto só para leitor de tela
          if (r.height >= 47.5) return;
          const desc = (el.tagName.toLowerCase() + (el.className && el.className.baseVal === undefined ? '.' + String(el.className).split(' ')[0] : '') + ' "' + (el.getAttribute('aria-label') || el.textContent || '').trim().slice(0, 24) + '" ' + Math.round(r.width) + 'x' + Math.round(r.height));
          const ehMapa = el instanceof SVGElement || !!el.closest('svg') || /gridcell/.test(el.getAttribute('role') || '') || !!el.closest('[role=grid]');
          (ehMapa ? out.avisos : out.falhas).push(desc);
        });
        return out;
      });
      ok(G, nome + ' @' + w + 'x' + h + ': botões visíveis ≥ 48px', !r.falhas.length, r.falhas.slice(0, 6).join(' | '));
      if (r.avisos.length) aviso(G, nome + ' @' + w + 'x' + h + ': ' + r.avisos.length + ' célula(s) de mapa/grade < 48px (têm alternativa por teclado/D-pad): ' + r.avisos.slice(0, 3).join(' | '));
      await ctx.close();
    }
  }
}

async function pwa(browser) {
  const G = 'PWA';
  const man = JSON.parse(ler('manifest.json'));
  const campos = ['name', 'short_name', 'start_url', 'display', 'icons', 'theme_color', 'background_color'].filter((c) => !man[c]);
  ok(G, 'manifest com campos obrigatórios', !campos.length && Array.isArray(man.icons) && man.icons.length >= 2, 'faltam: ' + campos.join(','));
  const semArq = man.icons.filter((i) => !fs.existsSync(path.join(DOCS, i.src)));
  ok(G, 'ícones do manifest existem', !semArq.length, semArq.map((i) => i.src).join(','));
  ok(G, 'ícones 192 e 512 (any) e maskable presentes', ['192x192', '512x512'].every((s) => man.icons.some((i) => i.sizes === s)) && man.icons.some((i) => /maskable/.test(i.purpose || '')));

  const ctx = await browser.newContext({ viewport: { width: 1024, height: 768 } });
  await ctx.addInitScript((v) => { try { if (!localStorage.getItem('geo:v1')) localStorage.setItem('geo:v1', v); } catch (e) {} }, PERSONAGEM);
  const page = await ctx.newPage();
  await page.goto(BASE + '/index.html'); await page.waitForTimeout(500);
  const reg = await page.evaluate(async () => { try { const r = await navigator.serviceWorker.ready; return !!r.active; } catch (e) { return false; } });
  ok(G, 'service worker registrado e ativo', reg);
  const slug = 'meu-lugar';
  await page.goto(BASE + '/Frontend/' + slug + '.html'); await page.waitForTimeout(1500);
  const urls = (await page.evaluate(async () => { const c = await caches.keys(); const o = []; for (const n of c) { const k = await (await caches.open(n)).keys(); k.forEach((r) => o.push(r.url)); } return o; }));
  const esperados = ['index.html', 'shared/engine.js', 'data/jogos.json', 'Frontend/biomas-do-brasil.html', 'Assets/Background.png'];
  ok(G, 'pré-cache preenchido (' + urls.length + ' arquivos)', esperados.every((e) => urls.some((u) => u.endsWith(e))), 'faltam ' + esperados.filter((e) => !urls.some((u) => u.endsWith(e))).join(','));
  await ctx.setOffline(true);
  let falhas = [];
  for (const u of ['/index.html', '/Frontend/' + slug + '.html']) {
    try {
      await page.goto(BASE + u, { waitUntil: 'domcontentloaded', timeout: 15000 }); await page.waitForTimeout(1200);
      const t = await page.evaluate(() => ({ h1: !!document.querySelector('h1'), cards: document.querySelectorAll('.jogo-card, .geo-cab').length }));
      if (!t.h1 || !t.cards) falhas.push(u + ' (sem conteúdo)');
    } catch (e) { falhas.push(u + ' (' + e.message.split('\n')[0] + ')'); }
  }
  ok(G, 'offline: recarrega hub e um jogo', !falhas.length, falhas.join(' | '));
  await ctx.close();
}

/* ---------- Principal ---------- */
(async () => {
  console.log('GEO – verificação em ' + BASE + '\n');
  try { verificarDados(); } catch (e) { ok('dados', 'leitura dos dados', false, e.message); }
  let browser;
  try {
    browser = await chromium.launch();
    const r = await fetch(BASE + '/index.html').catch(() => null);
    if (!r || !r.ok) throw new Error('Servidor não respondeu em ' + BASE + ' – rode: cd docs && python3 -m http.server ' + PORTA);
    for (const f of [carregamentoEMeta, navegacao, rolagemHorizontal, teclado, alvos, pwa]) {
      try { await f(browser); } catch (e) { ok('execução', f.name, false, e.message.split('\n')[0]); }
    }
  } catch (e) {
    ok('execução', 'navegador/servidor', false, e.message);
  } finally {
    if (browser) await browser.close();
  }
  const f = resultados.filter((r) => !r.passou);
  console.log('\n==== RESUMO ====');
  console.log('PASSOU: ' + (resultados.length - f.length) + '  FALHOU: ' + f.length + '  AVISOS: ' + avisos.length);
  f.forEach((r) => console.log('  FALHOU [' + r.grupo + '] ' + r.nome + (r.detalhe ? ' -> ' + r.detalhe : '')));
  console.log(f.length ? '\nRESULTADO: FALHOU' : '\nRESULTADO: PASSOU');
  process.exit(f.length ? 1 : 0);
})();
