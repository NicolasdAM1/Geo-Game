/* GEO – Tempo e Clima: textos pedagógicos (RNF08).
 * Conceitos: TEMPO = como o ar está agora, hoje, neste lugar (muda rápido).
 * CLIMA = como o tempo costuma ser num lugar ao longo de muitos anos.
 * Instrumentos: termômetro (temperatura, °C), pluviômetro (chuva, mm), biruta (direção para onde o vento sopra e força). */
GEO.registrarConteudo('tempo-e-clima', {
  objetivo: 'Diferenciar tempo e clima, conhecer instrumentos de medida (termômetro, pluviômetro e biruta) e reconhecer as estações do ano.',
  instrucaoGeral: 'Eu sou o Loro! Hoje você é o meteorologista do navio. Observe o tempo, leia os instrumentos e descubra o clima dos lugares.',

  abertura: {
    texto: 'Bem-vindo ao convés! Você é o meteorologista do navio: quem estuda o tempo e o clima.',
    passos: [
      { icone: '👀', texto: 'Olhe a escotilha e observe o tempo.' },
      { icone: '🌡️', texto: 'Use os instrumentos: termômetro, pluviômetro e biruta.' },
      { icone: '📔', texto: 'Anote no diário e descubra o clima!' }
    ]
  },

  textos: {
    pronto: 'Pronto! ✔',
    subir: 'Você marcou {v} °C. Suba mais {n} {r}.',
    descer: 'Você marcou {v} °C. Desça mais {n} {r}.',
    risquinho: ['risquinho', 'risquinhos'],
    marque: 'Marque {v} °C no termômetro.',
    marqueCurto: 'Marque {v} °C',
    cenaPergunta: 'Qual cena combina?',
    cenaTermo: 'O termômetro marca {v} °C. Qual cena combina?',
    cenaTermoErro: 'Essa cena tem uns {w} °C. O termômetro marca {v} °C.',
    termoAcerto: 'Isso! {v} °C combina com essa cena.'
  },

  /* ---------- Nível 1: escotilha ---------- */
  cenas: {
    'sol':        { nome: 'Ensolarado', icone: '☀️', pista: 'o céu está azul e o sol brilha.' },
    'nublado':    { nome: 'Nublado',    icone: '☁️', pista: 'o céu está coberto de nuvens, mas não cai chuva.' },
    'chuva':      { nome: 'Chuvoso',    icone: '🌧️', pista: 'caem pingos de chuva das nuvens.' },
    'vento':      { nome: 'Ventando',   icone: '💨', pista: 'a árvore se dobra e as folhas voam.' },
    'tempestade': { nome: 'Tempestade', icone: '⛈️', pista: 'tem nuvens escuras, chuva forte e raios.' },
    'neblina':    { nome: 'Neblina',    icone: '🌫️', pista: 'uma névoa branca cobre tudo e dá para ver pouco longe.' }
  },

  /* ---------- Nível 2: roupas ---------- */
  roupas: {
    itens: {
      'bone':        { nome: 'Boné', icone: '🧢' },
      'oculos':      { nome: 'Óculos de sol', icone: '🕶️' },
      'protetor':    { nome: 'Protetor solar', icone: '🧴' },
      'guarda-chuva':{ nome: 'Guarda-chuva', icone: '☂️' },
      'casaco':      { nome: 'Casaco', icone: '🧥' },
      'cachecol':    { nome: 'Cachecol', icone: '🧣' },
      'galocha':     { nome: 'Galocha', icone: '🥾' },
      'bermuda':     { nome: 'Bermuda', icone: '🩳' },
      'luvas':       { nome: 'Luvas', icone: '🧤' },
      'calca':       { nome: 'Calça comprida', icone: '👖' },
      'chinelo':     { nome: 'Chinelo', icone: '🩴' },
      'regata':      { nome: 'Camiseta regata', icone: '🎽' }
    },
    condicoes: [
      { id: 'quente-sol', icone: '☀️', texto: 'Quente e ensolarado, 32 °C',
        certos: ['bone', 'oculos', 'protetor', 'bermuda'],
        errados: [
          { id: 'cachecol', msg: 'Cachecol no calorão? O capitão vai derreter!' },
          { id: 'casaco', msg: 'Casaco com 32 graus? Que calor!' },
          { id: 'luvas', msg: 'Luvas no calor? Os dedos vão suar!' },
          { id: 'guarda-chuva', msg: 'Não tem nuvem de chuva. O guarda-chuva fica no baú!' },
          { id: 'galocha', msg: 'Galocha sem chuva? Os pés vão cozinhar!' }
        ] },
      { id: 'frio-chuva', icone: '🌧️', texto: 'Frio e chuvoso, 12 °C',
        certos: ['guarda-chuva', 'casaco', 'galocha'],
        errados: [
          { id: 'bermuda', msg: 'Bermuda no frio e na chuva? Brrr!' },
          { id: 'oculos', msg: 'Óculos de sol sem sol? Hoje o céu está cinza.' },
          { id: 'protetor', msg: 'Protetor solar na chuva? O sol nem apareceu!' },
          { id: 'regata', msg: 'Regata no frio? O capitão vai tiritar!' },
          { id: 'chinelo', msg: 'Chinelo na poça fria? Pés gelados!' }
        ] },
      { id: 'frio-vento', icone: '💨', texto: 'Frio e com vento, 8 °C',
        certos: ['casaco', 'cachecol', 'luvas'],
        errados: [
          { id: 'bermuda', msg: 'Bermuda com 8 graus? As perninhas vão congelar!' },
          { id: 'chinelo', msg: 'Chinelo no frio? Os dedinhos vão gelar!' },
          { id: 'regata', msg: 'Regata com tanto frio? Brrr!' },
          { id: 'guarda-chuva', msg: 'Não está chovendo. E com vento forte o guarda-chuva até voa!' }
        ] },
      { id: 'quente-chuva', icone: '🌦️', texto: 'Quente e chuvoso, 28 °C',
        certos: ['guarda-chuva', 'galocha', 'bermuda'],
        errados: [
          { id: 'casaco', msg: 'Casaco no calor? O capitão vai suar!' },
          { id: 'cachecol', msg: 'Cachecol com 28 graus? Que calor!' },
          { id: 'luvas', msg: 'Luvas no calor? Nada disso!' },
          { id: 'oculos', msg: 'Está chovendo. Óculos de sol ficam no baú.' }
        ] },
      { id: 'fresco-nublado', icone: '☁️', texto: 'Fresco e nublado, 18 °C',
        certos: ['casaco', 'calca'],
        errados: [
          { id: 'bermuda', msg: 'Bermuda com 18 graus? Vai dar friozinho nas pernas!' },
          { id: 'luvas', msg: 'Luvas são para frio de verdade. Hoje está só fresquinho.' },
          { id: 'guarda-chuva', msg: 'Está nublado, mas não está chovendo.' },
          { id: 'regata', msg: 'Regata com 18 graus? Vai dar arrepio!' },
          { id: 'chinelo', msg: 'Chinelo e pés frios? Escolha outra coisa!' }
        ] }
    ]
  },

  /* ---------- Nível 3: termômetro (parte B) ---------- */
  cenasTermometro: [
    { temp: 0,  icone: '🥶', nome: 'Geada no campo' },
    { temp: 10, icone: '☕', nome: 'Casaco e chocolate quente' },
    { temp: 20, icone: '🌳', nome: 'Passeio no parque de camiseta' },
    { temp: 30, icone: '🏊', nome: 'Dia de piscina' },
    { temp: 35, icone: '🏖️', nome: 'Praia com sol forte' },
    { temp: 40, icone: '🍦', nome: 'Calorão: o sorvete derrete!' }
  ],

  /* ---------- Nível 4: chuva e vento ---------- */
  dias3: ['Segunda', 'Terça', 'Quarta'],
  direcoes: {
    N: { nome: 'Norte', angulo: 0 },
    L: { nome: 'Leste', angulo: 90 },
    S: { nome: 'Sul', angulo: 180 },
    O: { nome: 'Oeste', angulo: 270 }
  },
  chuvaPerguntas: {
    'mais':  { texto: 'Em qual dia choveu MAIS? Toque no pote.', erro: '{dia} teve {mm} mm. Procure o pote com a água mais alta.', dica: 'Quanto mais alta a água no pote, mais choveu.' },
    'nao':   { texto: 'Em qual dia NÃO choveu? Toque no pote.', erro: '{dia} teve {mm} mm de chuva. Procure o pote vazio.', dica: 'Se não choveu, o pote fica vazio: zero milímetros.' },
    'menos': { texto: 'Em qual dia choveu MENOS? Toque no pote.', erro: '{dia} teve {mm} mm. Procure o pote com menos água.', dica: 'Compare os potes: o de menos água é o que teve menos chuva.' }
  },
  biruta: {
    pergunta: 'Para onde o vento está soprando?',
    erro: 'Olhe para onde a ponta da biruta aponta. O vento sopra para lá.',
    acerto: 'Isso! O vento sopra para o {dir}.',
    dica: 'A ponta da biruta aponta para onde o vento sopra. Veja a letra da rosa dos ventos.',
    forca: {
      pergunta: 'O vento está forte ou fraco?',
      forte: 'A biruta está esticada. O vento está forte!',
      fraco: 'A biruta está caída. O vento está fraco.',
      erroForte: 'Olhe a biruta: ela está esticada, bem reta. Isso é vento forte.',
      erroFraco: 'Olhe a biruta: ela está caída, mole. Isso é vento fraco.',
      dica: 'Biruta esticada quer dizer vento forte. Biruta caída quer dizer vento fraco.'
    }
  },
  ligacoes: {
    instrucao: 'Ligue cada medida ao instrumento que mede.',
    dica: 'Termômetro mede o calor, pluviômetro mede a chuva e biruta mostra o vento.',
    alvos: {
      'termometro':  { nome: 'Termômetro',  icone: '🌡️' },
      'pluviometro': { nome: 'Pluviômetro', icone: '🧪' },
      'biruta':      { nome: 'Biruta',      icone: '🎏' }
    },
    itens: [
      { id: 'temperatura', nome: 'Temperatura', icone: '🥵', alvo: 'termometro',  erro: 'A temperatura, quente ou fria, é medida pelo termômetro.', acerto: 'O termômetro mede a temperatura!' },
      { id: 'chuva',       nome: 'Chuva',       icone: '🌧️', alvo: 'pluviometro', erro: 'A chuva é medida pelo pluviômetro, em milímetros.', acerto: 'O pluviômetro mede a chuva!' },
      { id: 'vento',       nome: 'Vento',       icone: '💨', alvo: 'biruta',      erro: 'A biruta mostra para onde o vento sopra e se ele é forte.', acerto: 'A biruta mostra o vento!' }
    ]
  },

  /* ---------- Nível 5: tempo ou clima? ---------- */
  caixas: {
    tempo: { nome: 'Tempo', icone: '⛅', sub: 'hoje, agora' },
    clima: { nome: 'Clima', icone: '🌍', sub: 'muitos anos' }
  },
  frases: [
    { tipo: 'tempo', texto: 'Hoje está chovendo em Ponta Grossa.', palavra: 'Hoje' },
    { tipo: 'tempo', texto: 'Agora de manhã tem neblina.', palavra: 'Agora' },
    { tipo: 'tempo', texto: 'Amanhã deve fazer sol.', palavra: 'Amanhã' },
    { tipo: 'tempo', texto: 'Ontem à tarde ventou muito.', palavra: 'Ontem' },
    { tipo: 'tempo', texto: 'Esta noite vai esfriar.', palavra: 'Esta noite' },
    { tipo: 'tempo', texto: 'Neste momento o céu está nublado.', palavra: 'Neste momento' },
    { tipo: 'clima', texto: 'Na Amazônia chove muito o ano todo.', palavra: 'o ano todo' },
    { tipo: 'clima', texto: 'No sertão do Nordeste costuma chover pouco.', palavra: 'costuma' },
    { tipo: 'clima', texto: 'No Sul do Brasil os invernos costumam ser frios.', palavra: 'costumam' },
    { tipo: 'clima', texto: 'No deserto quase nunca chove.', palavra: 'quase nunca' },
    { tipo: 'clima', texto: 'Na Antártida faz frio o ano inteiro.', palavra: 'o ano inteiro' },
    { tipo: 'clima', texto: 'No litoral do Nordeste faz calor quase o ano todo.', palavra: 'o ano todo' }
  ],
  fraseMsgs: {
    acertoTempo: 'Isso! "{p}" fala de um momento só: é o tempo.',
    acertoClima: 'Isso! "{p}" fala de muitos anos: é o clima.',
    erroTempo: 'Veja a palavra "{p}": fala de um momento só. Isso é o TEMPO.',
    erroClima: 'Veja a palavra "{p}": fala de muitos anos. Isso é o CLIMA.'
  },

  /* ---------- Nível 6: diário de bordo ---------- */
  dias: [
    { nome: 'segunda-feira', abrev: 'Seg', em: 'Na segunda-feira' },
    { nome: 'terça-feira',   abrev: 'Ter', em: 'Na terça-feira' },
    { nome: 'quarta-feira',  abrev: 'Qua', em: 'Na quarta-feira' },
    { nome: 'quinta-feira',  abrev: 'Qui', em: 'Na quinta-feira' },
    { nome: 'sexta-feira',   abrev: 'Sex', em: 'Na sexta-feira' },
    { nome: 'sábado',        abrev: 'Sáb', em: 'No sábado' },
    { nome: 'domingo',       abrev: 'Dom', em: 'No domingo' }
  ],
  tiposDia: {
    'sol':        { nome: 'Sol',    icone: '☀️' },
    'nublado':    { nome: 'Nuvens', icone: '☁️' },
    'chuva':      { nome: 'Chuva',  icone: '🌧️' },
    'vento':      { nome: 'Vento',  icone: '💨' },
    'tempestade': { nome: 'Raios',  icone: '⛈️' }
  },
  diarioPerguntas: {
    'contar-chuva': { texto: 'Quantos dias tiveram chuva?', dica: 'Dia de chuva é o que tem milímetros acima de zero. Conte esses dias.' },
    'mais-quente':  { texto: 'Qual foi o dia mais quente? Toque no dia.', dica: 'Compare os graus de cada dia. O maior número é o mais quente.' },
    'mais-chuva':   { texto: 'Em qual dia choveu mais? Toque no dia.', dica: 'Olhe os milímetros (mm). O maior número é o dia que mais choveu.' },
    'contar-sol':   { texto: 'Quantos dias de sol?', dica: 'Conte os dias com o símbolo do sol ☀️.' },
    'mais-frio':    { texto: 'Qual foi o dia mais frio? Toque no dia.', dica: 'Compare os graus de cada dia. O menor número é o mais frio.' },
    'guarda-chuva': { texto: '{em} precisou de guarda-chuva?', dica: 'Precisa de guarda-chuva quando chove: os milímetros ficam acima de zero.' },
    'tempo-mais':   { texto: 'Qual tempo apareceu mais vezes na semana?', dica: 'Conte quantas vezes cada símbolo aparece na tabela.' }
  },
  diarioMsgs: {
    quente: '{dia} marcou {t} °C. Compare os graus e procure o MAIOR.',
    frio: '{dia} marcou {t} °C. Compare os graus e procure o MENOR.',
    chuva: '{dia} teve {mm} mm de chuva. Procure o dia com o MAIOR número de mm.',
    contar: 'Conte de novo, com calma. Os dias que piscaram são os que você deve contar.',
    contarSol: 'Conte de novo, com calma. Os dias que piscaram têm sol.',
    guardaSim: 'Choveu {mm} mm nesse dia. Quando chove, precisa de guarda-chuva!',
    guardaNao: 'Nesse dia não choveu: 0 mm. O guarda-chuva ficou guardado.',
    tempoMais: 'Conte de novo quantas vezes cada símbolo aparece. O que mais aparece é o campeão.',
    acertoDia: 'Isso! {dia}: {icone} {t} °C, {mm} mm.',
    acertoNum: 'Isso! A resposta é {n}.'
  },

  /* ---------- Nível 7: estações ---------- */
  estacoes: {
    'verao':     { nome: 'Verão',     icone: '☀️', meses: 'dez a mar', mesesLongo: 'de dezembro a março' },
    'outono':    { nome: 'Outono',    icone: '🍂', meses: 'mar a jun', mesesLongo: 'de março a junho' },
    'inverno':   { nome: 'Inverno',   icone: '❄️', meses: 'jun a set', mesesLongo: 'de junho a setembro' },
    'primavera': { nome: 'Primavera', icone: '🌸', meses: 'set a dez', mesesLongo: 'de setembro a dezembro' }
  },
  cartasEstacao: [
    { id: 'flores',    est: 'primavera', icone: '🌸', texto: 'Flores abrindo nos jardins', pista: 'As flores abrem quando o frio acaba e os dias esquentam.', porque: 'As flores abrem na primavera.' },
    { id: 'ninho',     est: 'primavera', icone: '🐦', texto: 'Pássaros fazendo ninho', pista: 'Os pássaros fazem ninho quando o tempo melhora, depois do frio.', porque: 'Muitos pássaros fazem ninho na primavera.' },
    { id: 'criancas',  est: 'primavera', icone: '🎈', texto: 'Dia das Crianças, em outubro', pista: 'Veja os meses na roda: onde fica outubro?', porque: 'Outubro fica na primavera.' },
    { id: 'calor',     est: 'verao',     icone: '🥵', texto: 'Dias longos e muito calor', pista: 'Procure a estação mais quente do ano.', porque: 'No verão os dias são longos e quentes.' },
    { id: 'praia',     est: 'verao',     icone: '🏖️', texto: 'Férias de janeiro na praia', pista: 'Veja os meses na roda: onde fica janeiro?', porque: 'Janeiro fica no verão.' },
    { id: 'natal',     est: 'verao',     icone: '🎄', texto: 'Natal no Brasil', pista: 'O Natal é em dezembro. Veja os meses na roda!', porque: 'O Natal, em dezembro, cai no verão do Brasil.' },
    { id: 'folhas',    est: 'outono',    icone: '🍂', texto: 'Folhas secas caindo das árvores', pista: 'As folhas caem quando o calor está acabando e o frio vai chegar.', porque: 'As folhas secas caem no outono.' },
    { id: 'colheita',  est: 'outono',    icone: '🌾', texto: 'Folhas amarelas e colheita', pista: 'É o tempo depois do calor e antes do frio forte.', porque: 'Folhas amarelas e colheita combinam com o outono.' },
    { id: 'pascoa',    est: 'outono',    icone: '🐰', texto: 'Páscoa, com chocolate', pista: 'A Páscoa é em março ou abril. Veja os meses na roda!', porque: 'A Páscoa acontece no outono, no Brasil.' },
    { id: 'curtos',    est: 'inverno',   icone: '🧥', texto: 'Dias curtos e frio', pista: 'Procure a estação mais fria do ano.', porque: 'No inverno os dias são curtos e frios.' },
    { id: 'geada',     est: 'inverno',   icone: '🥶', texto: 'Geada no Sul', pista: 'A geada só aparece quando faz muito frio.', porque: 'A geada acontece no inverno.' },
    { id: 'julho',     est: 'inverno',   icone: '🌙', texto: 'Noites frias de julho', pista: 'Veja os meses na roda: onde fica julho?', porque: 'Julho fica no inverno.' }
  ],
  perguntasEstacao: [
    { texto: 'Qual estação vem depois do verão?', icone: '🔄', correta: 'outono', opcoes: ['outono', 'inverno', 'primavera'],
      explicacao: 'Depois do verão vem o outono. Olhe a roda: ela gira para a direita.',
      pistaErro: 'Olhe a roda: ao girar para a direita, depois do verão vem outra estação.' },
    { texto: 'No Brasil, o Natal acontece em qual estação?', icone: '🎄', correta: 'verao', opcoes: ['verao', 'inverno', 'outono'],
      explicacao: 'O Natal é em dezembro: é verão no Brasil!',
      pistaErro: 'O Natal é em dezembro. Veja os meses na roda!' }
  ],

  /* ---------- Nível 8: previsão para a viagem ---------- */
  viagem: {
    destinos: {
      'manaus': { nome: 'Manaus, na floresta amazônica', curto: 'Manaus', icone: '🌴',
        pista: 'A floresta é verde e cheia de rios. Onde chove muito, faz calor.',
        mala: { certos: ['bermuda', 'protetor', 'guarda-chuva'],
          errados: [
            { id: 'casaco', msg: 'Casaco em Manaus? Lá faz calor o ano todo!' },
            { id: 'cachecol', msg: 'Cachecol na floresta quente? O capitão vai suar!' },
            { id: 'luvas', msg: 'Luvas em Manaus? Lá quase nunca faz frio!' }
          ] } },
      'sertao': { nome: 'Sertão da Caatinga', curto: 'o sertão', icone: '🌵',
        pista: 'O chão é seco e tem cacto. Lá chove pouco.',
        mala: { certos: ['bone', 'oculos', 'protetor'],
          errados: [
            { id: 'guarda-chuva', msg: 'No sertão chove pouco. O guarda-chuva pode ficar em casa.' },
            { id: 'galocha', msg: 'Galocha no chão seco? Os pés vão assar!' },
            { id: 'cachecol', msg: 'Cachecol no sol do sertão? Que calor!' },
            { id: 'luvas', msg: 'Luvas no sertão quente? Nada disso!' }
          ] } },
      'sul': { nome: 'Campos do Sul, com geada', curto: 'os Campos do Sul', icone: '❄️',
        pista: 'Os campos têm geada de manhã. Os invernos são frios.',
        mala: { certos: ['casaco', 'cachecol', 'luvas'],
          errados: [
            { id: 'bermuda', msg: 'Bermuda na geada? As perninhas vão congelar!' },
            { id: 'chinelo', msg: 'Chinelo no frio da geada? Dedinhos gelados!' },
            { id: 'regata', msg: 'Regata no inverno do Sul? Brrr!' }
          ] } }
    },
    climas: {
      'manaus': 'Quente e chuvoso o ano todo',
      'sertao': 'Quente e seco, com pouca chuva',
      'sul':    'Verões quentes e invernos frios'
    },
    perguntaClima: 'Qual é o clima deste lugar?',
    perguntaMala: 'O que levar na mala para {curto} em julho? Escolha 2.',
    leitura: [
      { instrumento: 'termometro', destino: 'sul',    valor: 5,  texto: 'De manhã, nos Campos do Sul, o termômetro mostrou isto. Quantos graus?' },
      { instrumento: 'termometro', destino: 'manaus', valor: 35, texto: 'Numa tarde em Manaus, o termômetro mostrou isto. Quantos graus?' },
      { instrumento: 'pluviometro', destino: 'manaus', valor: 40, texto: 'Depois de uma chuva em Manaus, o pluviômetro ficou assim. Quantos milímetros?' },
      { instrumento: 'pluviometro', destino: 'sertao', valor: 10, texto: 'Depois de uma chuvinha no sertão, o pluviômetro ficou assim. Quantos milímetros?' }
    ],
    frasesLugar: [
      { destino: 'sul', tipo: 'tempo', texto: 'Hoje de manhã tem geada nos Campos do Sul.', palavra: 'Hoje' },
      { destino: 'manaus', tipo: 'clima', texto: 'Em Manaus chove muito o ano todo.', palavra: 'o ano todo' },
      { destino: 'sertao', tipo: 'tempo', texto: 'No sertão, o sol está forte agora.', palavra: 'agora' },
      { destino: 'sertao', tipo: 'clima', texto: 'No sertão do Nordeste costuma chover pouco.', palavra: 'costuma' }
    ],
    perguntaFrase: 'Esta frase fala do tempo ou do clima?',
    dicas: {
      clima: 'Pense: o lugar é úmido ou seco? Quente ou frio? Olhe a imagem.',
      leitura: 'Veja onde o marcador termina e leia o número mais perto.',
      frase: 'Procure palavras como hoje e agora (tempo) ou costuma e o ano todo (clima).',
      mala: 'Pense no clima do lugar: calor, frio, chuva ou sol forte?'
    }
  },

  niveis: [
    {
      titulo: 'Como está o tempo?', tipo: 'janela', quantidade: 4,
      instrucao: 'Olhe pela escotilha. Como está o tempo? Escolha o símbolo certo.',
      dica: 'Olhe o céu pela janela: tem sol, nuvens, chuva, vento, raios ou névoa?',
      curiosidade: 'Quem estuda o tempo é o meteorologista. Ele usa instrumentos, balões, radares e satélites para fazer a previsão do tempo.',
      termosDesbloqueados: ['tempo-atmosferico']
    },
    {
      titulo: 'Vista o capitão', tipo: 'roupas', quantidade: 3,
      instrucao: 'Veja o tempo do dia. Escolha 2 coisas para o capitão vestir.',
      dica: 'Pense: está quente ou frio? Está chovendo? Tem sol forte?',
      curiosidade: 'No Sul do Brasil, as pessoas usam casaco no inverno. Na Amazônia, quase sempre se usa roupa leve. As roupas mudam com o tempo e com o clima do lugar.',
      termosDesbloqueados: []
    },
    {
      titulo: 'O termômetro', tipo: 'termometro',
      instrucao: 'Use ▲ e ▼ para mudar a temperatura do termômetro.',
      dica: 'Cada risquinho vale 5 graus. Suba com ▲ e desça com ▼.',
      curiosidade: 'A água vira gelo quando o termômetro marca 0 grau Celsius. E ferve quando chega a 100 graus.',
      termosDesbloqueados: ['temperatura', 'termometro']
    },
    {
      titulo: 'Chuva e vento', tipo: 'instrumentos',
      instrucao: 'Leia o pluviômetro e a biruta. No fim, ligue cada medida ao instrumento.',
      dica: 'Pluviômetro: quanto mais alta a água, mais choveu. Biruta: a ponta aponta para onde o vento sopra.',
      curiosidade: 'Quando o pluviômetro marca 1 milímetro de chuva, quer dizer que caiu 1 litro de água em cada metro quadrado de chão.',
      termosDesbloqueados: ['pluviometro', 'biruta']
    },
    {
      titulo: 'Tempo ou clima?', tipo: 'frases', quantidade: 6,
      instrucao: 'Leia a frase. Ela fala do tempo de agora ou do clima do lugar?',
      dica: 'Procure as palavras hoje, agora, amanhã (tempo) ou costuma, sempre, o ano todo (clima).',
      curiosidade: 'Tempo e clima não são a mesma coisa. O tempo é como o ar está hoje. O clima é como o tempo costuma ser em um lugar, depois de muitos anos.',
      termosDesbloqueados: ['clima']
    },
    {
      titulo: 'Diário de bordo', tipo: 'diario', quantidade: 4,
      instrucao: 'Leia o diário de bordo da semana e responda às perguntas.',
      dica: 'Olhe a tabela com calma: cada dia tem símbolo, graus (°C) e chuva (mm).',
      curiosidade: 'Meteorologistas anotam o tempo todos os dias, por muitos anos. É assim que se descobre o clima de um lugar.',
      termosDesbloqueados: []
    },
    {
      titulo: 'As quatro estações', tipo: 'estacoes', quantidade: 6,
      instrucao: 'Arraste cada carta para a estação certa na roda.',
      dica: 'No Brasil o verão começa em dezembro e o inverno em junho. Veja os meses na roda.',
      curiosidade: 'Quando é verão no Brasil, é inverno na Europa. Isso acontece porque a Terra gira inclinada em volta do Sol.',
      termosDesbloqueados: ['estacoes-do-ano']
    },
    {
      titulo: 'Previsão para a viagem', tipo: 'viagem', quantidade: 6,
      instrucao: 'Prepare a viagem! Responda sobre o tempo e o clima de cada lugar.',
      dica: 'Olhe a imagem do lugar e pense: faz calor ou frio? Chove muito ou pouco?',
      curiosidade: 'No Sul do Brasil, o inverno pode ter geada e até neve em algumas cidades das serras. Na Amazônia, faz calor o ano inteiro.',
      termosDesbloqueados: []
    }
  ],

  curiosidades: [
    'Tempo e clima não são a mesma coisa. O tempo é como o ar está hoje. O clima é como o tempo costuma ser em um lugar, depois de muitos anos.',
    'Quem estuda o tempo é o meteorologista. Ele usa instrumentos, balões, radares e satélites para fazer a previsão do tempo.',
    'A água vira gelo quando o termômetro marca 0 grau Celsius. E ferve quando chega a 100 graus.',
    'Quando o pluviômetro marca 1 milímetro de chuva, quer dizer que caiu 1 litro de água em cada metro quadrado de chão.',
    'Quando é verão no Brasil, é inverno na Europa. Isso acontece porque a Terra gira inclinada em volta do Sol.',
    'No Sul do Brasil, o inverno pode ter geada e até neve em algumas cidades das serras. Na Amazônia, faz calor o ano inteiro.',
    'Nos aeroportos sempre há uma biruta. Os pilotos olham para ela para saber a direção e a força do vento antes de pousar.'
  ],

  quiz: [
    {
      pergunta: '"Hoje está chovendo" fala do quê?',
      icone: '🌧️',
      opcoes: [{ texto: 'Tempo', icone: '⛅' }, { texto: 'Clima', icone: '🌍' }, { texto: 'Relevo', icone: '⛰️' }],
      correta: 0,
      explicacao: '"Hoje" fala de um momento só. Isso é o tempo.',
      dica: 'Pense: a frase fala de agora ou de muitos anos?'
    },
    {
      pergunta: 'Qual instrumento mede a temperatura?',
      icone: '🌡️',
      opcoes: [{ texto: 'Termômetro', icone: '🌡️' }, { texto: 'Pluviômetro', icone: '🧪' }, { texto: 'Biruta', icone: '🎏' }],
      correta: 0,
      explicacao: 'O termômetro mede a temperatura, em graus Celsius.',
      dica: 'Esse instrumento sobe quando esquenta e desce quando esfria.'
    },
    {
      pergunta: 'O pluviômetro serve para medir…',
      icone: '🧪',
      opcoes: [{ texto: 'a quantidade de chuva', icone: '🌧️' }, { texto: 'o vento', icone: '💨' }, { texto: 'o calor', icone: '🥵' }],
      correta: 0,
      explicacao: 'O pluviômetro guarda a água da chuva e mede em milímetros.',
      dica: 'Ele é um pote com risquinhos que guarda a água que cai do céu.'
    },
    {
      pergunta: 'No Brasil, em qual estação acontece o Natal?',
      icone: '🎄',
      opcoes: [{ texto: 'Verão', icone: '☀️' }, { texto: 'Inverno', icone: '❄️' }, { texto: 'Outono', icone: '🍂' }],
      correta: 0,
      explicacao: 'O Natal é em dezembro, e dezembro é verão no Brasil.',
      dica: 'No Brasil o verão começa em dezembro.'
    },
    {
      pergunta: '"Na Amazônia chove muito o ano todo" fala do quê?',
      icone: '🌴',
      opcoes: [{ texto: 'Clima', icone: '🌍' }, { texto: 'Tempo de hoje', icone: '⛅' }, { texto: 'Pluviômetro', icone: '🧪' }],
      correta: 0,
      explicacao: '"O ano todo" fala de muitos anos. Isso é o clima.',
      dica: 'Procure palavras como "o ano todo" ou "costuma".'
    }
  ]
});
