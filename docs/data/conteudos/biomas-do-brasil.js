/* GEO – Biomas do Brasil: textos pedagógicos (RNF08).
 * Fonte dos dados: IBGE, Mapa de Biomas do Brasil (1:250.000, 2019) – simplificado para fins educativos.
 * Percentuais aproximados da área do território brasileiro (IBGE, 2019). */
GEO.registrarConteudo('biomas-do-brasil', {
  objetivo: 'Reconhecer os seis biomas do Brasil (mapa do IBGE), onde ficam e quais plantas e bichos vivem em cada um.',
  fonte: 'Fonte: IBGE, 2019 – mapa simplificado para fins educativos',
  instrucaoGeral: 'Eu sou o Loro! Vamos viajar pelos seis biomas do Brasil. Ligue cada carta ao bioma certo. Depois, ache os biomas no mapa. O mapa é do IBGE.',

  /* Ficha de cada bioma (mostrada ao acertar no mapa). */
  biomas: {
    'amazonia': {
      nome: 'Amazônia', icone: '🌴', area: '49%',
      art: 'a', de: 'da Amazônia', lugar: 'no Norte do Brasil',
      dica: 'É a maior floresta do Brasil. Fica no Norte.',
      onde: 'Norte do Brasil, com partes do Centro-Oeste e do Maranhão.',
      fato: 'É a maior floresta tropical do mundo.'
    },
    'cerrado': {
      nome: 'Cerrado', icone: '🌳', area: '24%',
      art: 'o', de: 'do Cerrado', lugar: 'no centro do Brasil',
      dica: 'Fica no meio do Brasil, entre a Amazônia e a Mata Atlântica.',
      onde: 'Centro do Brasil.',
      fato: 'Muitos rios importantes nascem aqui.'
    },
    'mata-atlantica': {
      nome: 'Mata Atlântica', icone: '🌲', area: '13%',
      art: 'a', de: 'da Mata Atlântica', lugar: 'perto do litoral',
      dica: 'Procure a faixa que acompanha o litoral.',
      onde: 'Faixa do litoral e interior do Sul e do Sudeste.',
      fato: 'Restou pouca floresta. Proteger o que sobrou é importante!'
    },
    'caatinga': {
      nome: 'Caatinga', icone: '🌵', area: '10%',
      art: 'a', de: 'da Caatinga', lugar: 'no interior do Nordeste',
      dica: 'Procure o interior do Nordeste, onde chove pouco.',
      onde: 'Interior do Nordeste.',
      fato: 'Só existe no Brasil.'
    },
    'pampa': {
      nome: 'Pampa', icone: '🌾', area: '2%',
      art: 'o', de: 'do Pampa', lugar: 'no extremo Sul do Brasil',
      dica: 'Fica bem no Sul, no Rio Grande do Sul.',
      onde: 'Sul do Rio Grande do Sul.',
      fato: 'Tem campos abertos, com muito capim.'
    },
    'pantanal': {
      nome: 'Pantanal', icone: '🐊', area: '1,8%',
      art: 'o', de: 'do Pantanal', lugar: 'no Centro-Oeste, perto da Bolívia',
      dica: 'Procure o bioma pequeno no Centro-Oeste, perto da Bolívia.',
      onde: 'Oeste de Mato Grosso e de Mato Grosso do Sul.',
      fato: 'É uma planície que alaga. É Patrimônio Natural da Humanidade.'
    }
  },

  /* Cartas ilustradas: fauna, flora, clima e paisagem de cada bioma (6 por bioma).
   * `pista`: frase curta usada nas pistas dos níveis de mapa.
   * `tambem`: outros biomas onde a espécie também aparece (a carta é aceita neles e nunca é usada como pista). */
  cartas: {
    'boto':        { bioma: 'amazonia', tipo: 'Fauna', icone: '🐬', nome: 'Boto-cor-de-rosa', fato: 'O boto-cor-de-rosa vive nos rios da Amazônia.', pista: 'Aqui vive o boto-cor-de-rosa.' },
    'castanheira': { bioma: 'amazonia', tipo: 'Flora', icone: '🌳', nome: 'Castanheira', fato: 'A castanheira é uma árvore gigante da Amazônia. Dela vem a castanha-do-pará.', pista: 'Aqui crescem castanheiras gigantes.' },
    'am-clima':    { bioma: 'amazonia', tipo: 'Clima', icone: '🌧️', nome: 'Quente e muito chuvoso', fato: 'Na Amazônia faz calor e chove muito.', pista: 'Faz calor e chove muito.' },
    'am-paisagem': { bioma: 'amazonia', tipo: 'Paisagem', icone: '🌴', nome: 'Floresta densa e rios largos', fato: 'A Amazônia tem floresta bem fechada e rios enormes, como o Amazonas.', pista: 'Floresta bem fechada e rios enormes.' },
    'onca':        { bioma: 'amazonia', tipo: 'Fauna', icone: '🐆', nome: 'Onça-pintada', fato: 'A onça-pintada é o maior felino das Américas. Vive na Amazônia e no Pantanal.', pista: 'Aqui vive a onça-pintada.', tambem: ['pantanal', 'cerrado', 'caatinga', 'mata-atlantica'] },
    'vitoria-regia': { bioma: 'amazonia', tipo: 'Flora', icone: '🌸', nome: 'Vitória-régia', fato: 'A vitória-régia é uma planta aquática da Amazônia. Suas folhas enormes boiam na água.', pista: 'Aqui há vitória-régia, de folhas enormes.', tambem: ['pantanal'] },

    'asa-branca':  { bioma: 'caatinga', tipo: 'Fauna', icone: '🕊️', nome: 'Asa-branca', fato: 'A asa-branca é uma pomba da Caatinga.', pista: 'A asa-branca é uma pomba daqui.' },
    'mandacaru':   { bioma: 'caatinga', tipo: 'Flora', icone: '🌵', nome: 'Mandacaru', fato: 'O mandacaru é um cacto. Ele guarda água no corpo.', pista: 'Aqui cresce o mandacaru, um cacto.' },
    'ca-clima':    { bioma: 'caatinga', tipo: 'Clima', icone: '☀️', nome: 'Quente e seco, chove pouco', fato: 'A Caatinga tem muito sol e pouca chuva. O clima é semiárido.', pista: 'Faz calor e chove pouco.' },
    'ca-paisagem': { bioma: 'caatinga', tipo: 'Paisagem', icone: '🏜️', nome: 'Plantas secas e com espinhos', fato: 'Na seca, muitas plantas da Caatinga perdem as folhas e têm espinhos.', pista: 'Plantas secas e com espinhos.' },
    'tatu-bola':   { bioma: 'caatinga', tipo: 'Fauna', icone: '🐾', nome: 'Tatu-bola', fato: 'O tatu-bola se enrola como uma bola para se proteger. Ele vive na Caatinga.', pista: 'Aqui vive o tatu-bola, que vira bola.' },
    'xique-xique': { bioma: 'caatinga', tipo: 'Flora', icone: '🌵', nome: 'Xique-xique', fato: 'O xique-xique é um cacto da Caatinga. Ele cresce no chão seco e pedregoso.', pista: 'Aqui cresce o xique-xique, outro cacto.' },

    'jacare':      { bioma: 'pantanal', tipo: 'Fauna', icone: '🐊', nome: 'Jacaré-do-pantanal', fato: 'O jacaré-do-pantanal vive nos rios e lagoas da planície.', pista: 'Aqui vivem jacarés nos rios e lagoas.' },
    'aguape':      { bioma: 'pantanal', tipo: 'Flora', icone: '🌿', nome: 'Aguapé', fato: 'O aguapé é uma planta que flutua na água.', pista: 'Aqui há aguapé, planta que flutua.' },
    'pa-clima':    { bioma: 'pantanal', tipo: 'Clima', icone: '🌊', nome: 'Cheias e secas', fato: 'No Pantanal a água sobe na época das chuvas e desce na seca.', pista: 'A água sobe na chuva e desce na seca.' },
    'pa-paisagem': { bioma: 'pantanal', tipo: 'Paisagem', icone: '🏞️', nome: 'Planície que alaga', fato: 'O Pantanal é uma grande planície que fica alagada por meses.', pista: 'Planície que fica alagada por meses.' },
    'tuiuiu':      { bioma: 'pantanal', tipo: 'Fauna', icone: '🐦', nome: 'Tuiuiú', fato: 'O tuiuiú é uma ave grande, de papo vermelho. Ele é o símbolo do Pantanal.', pista: 'Aqui vive o tuiuiú, ave de papo vermelho.' },
    'cambara':     { bioma: 'pantanal', tipo: 'Flora', icone: '🌳', nome: 'Cambará', fato: 'O cambará é uma árvore do Pantanal. Ela aguenta ficar com as raízes na água.', pista: 'Aqui cresce o cambará, árvore que aguenta água.' },

    'lobo-guara':  { bioma: 'cerrado', tipo: 'Fauna', icone: '🐺', nome: 'Lobo-guará', fato: 'O lobo-guará é o maior canídeo da América do Sul e vive no Cerrado.', pista: 'Aqui vive o lobo-guará.' },
    'pequi':       { bioma: 'cerrado', tipo: 'Flora', icone: '🍈', nome: 'Pequi', fato: 'O pequi é um fruto típico do Cerrado.', pista: 'Aqui há pequi, um fruto típico.' },
    'ce-clima':    { bioma: 'cerrado', tipo: 'Clima', icone: '🌦️', nome: 'Época de seca e época de chuva', fato: 'No Cerrado há uma estação seca e outra chuvosa, bem marcadas.', pista: 'Tem época de seca e época de chuva.' },
    'ce-paisagem': { bioma: 'cerrado', tipo: 'Paisagem', icone: '🌳', nome: 'Árvores baixas e retorcidas', fato: 'As árvores do Cerrado têm troncos retorcidos e raízes bem fundas.', pista: 'Árvores baixas e retorcidas.' },
    'tamandua':    { bioma: 'cerrado', tipo: 'Fauna', icone: '🐾', nome: 'Tamanduá-bandeira', fato: 'O tamanduá-bandeira come formigas e cupins com a língua comprida. Ele é símbolo do Cerrado.', pista: 'Aqui vive o tamanduá-bandeira.', tambem: ['pantanal', 'amazonia', 'caatinga', 'mata-atlantica'] },
    'ipe-amarelo': { bioma: 'cerrado', tipo: 'Flora', icone: '🌼', nome: 'Ipê-amarelo', fato: 'O ipê-amarelo é uma árvore típica do Cerrado. Na seca, ela se enche de flores amarelas.', pista: 'Aqui há ipê-amarelo, de flores amarelas.', tambem: ['mata-atlantica', 'pantanal', 'caatinga'] },

    'mico':        { bioma: 'mata-atlantica', tipo: 'Fauna', icone: '🐒', nome: 'Mico-leão-dourado', fato: 'O mico-leão-dourado é um macaquinho ameaçado de extinção. Vive na Mata Atlântica.', pista: 'Aqui vive o mico-leão-dourado.' },
    'pau-brasil':  { bioma: 'mata-atlantica', tipo: 'Flora', icone: '🪵', nome: 'Pau-brasil', fato: 'O pau-brasil é uma árvore da Mata Atlântica. Ele deu nome ao nosso país!', pista: 'Aqui cresce o pau-brasil.' },
    'ma-clima':    { bioma: 'mata-atlantica', tipo: 'Clima', icone: '💧', nome: 'Quente e úmido, perto do mar', fato: 'Perto do mar, a Mata Atlântica é quente e úmida.', pista: 'Quente e úmido, perto do mar.' },
    'ma-paisagem': { bioma: 'mata-atlantica', tipo: 'Paisagem', icone: '⛰️', nome: 'Floresta úmida nas serras', fato: 'A Mata Atlântica cobre serras e morros perto do mar.', pista: 'Floresta úmida nas serras perto do mar.' },
    'muriqui':     { bioma: 'mata-atlantica', tipo: 'Fauna', icone: '🐒', nome: 'Muriqui', fato: 'O muriqui é o maior macaco das Américas. Ele vive só na Mata Atlântica.', pista: 'Aqui vive o muriqui, o maior macaco das Américas.' },
    'bromelia':    { bioma: 'mata-atlantica', tipo: 'Flora', icone: '🍍', nome: 'Bromélia', fato: 'A bromélia guarda água da chuva entre as folhas. Muitos bichinhos vivem nela.', pista: 'Aqui há bromélias, que guardam água nas folhas.', tambem: ['amazonia', 'cerrado', 'pantanal', 'caatinga'] },

    'quero-quero': { bioma: 'pampa', tipo: 'Fauna', icone: '🐦', nome: 'Quero-quero', fato: 'O quero-quero é uma ave dos campos do Sul. Ele grita para proteger o ninho.', pista: 'Aqui vive o quero-quero.' },
    'capim':       { bioma: 'pampa', tipo: 'Flora', icone: '🌾', nome: 'Capim dos campos', fato: 'No Pampa há muito capim e poucas árvores.', pista: 'Campos cheios de capim.' },
    'pm-clima':    { bioma: 'pampa', tipo: 'Clima', icone: '❄️', nome: 'Invernos frios, com geada', fato: 'No Pampa os invernos são frios e pode haver geada.', pista: 'Invernos frios, com geada.' },
    'pm-paisagem': { bioma: 'pampa', tipo: 'Paisagem', icone: '🌄', nome: 'Campos e colinas suaves', fato: 'O Pampa tem campos abertos e colinas suaves, as coxilhas.', pista: 'Campos abertos e colinas suaves.' },
    'ema':         { bioma: 'pampa', tipo: 'Fauna', icone: '🐦', nome: 'Ema', fato: 'A ema é uma ave grande que corre muito e não voa. Ela vive nos campos abertos do Sul.', pista: 'Aqui vive a ema, ave que corre muito.', tambem: ['cerrado', 'pantanal', 'caatinga'] },
    'barba-de-bode': { bioma: 'pampa', tipo: 'Flora', icone: '🌾', nome: 'Capim-barba-de-bode', fato: 'O capim-barba-de-bode é um capim dos campos do Sul. Ele cresce em tufos.', pista: 'Aqui cresce o capim-barba-de-bode.' }
  },

  /* Frases do jogo ({chaves} são preenchidas pelo código). */
  textos: {
    faltam1: 'Falta 1 carta.',
    faltamN: 'Faltam {n} cartas.',
    todas: 'Todas as cartas no lugar!',
    cartaErrada: 'A carta "{carta}" não é {de}. Tente outro bioma!',
    intrusoPergunta: 'Qual carta NÃO é {de}?',
    intrusoAcerto: 'Achou a intrusa! "{carta}" é {deReal}.',
    intrusoErro: '"{carta}" é {de}, como as outras. Procure a que é de outro bioma!',
    fichaPergunta: 'Monte a ficha {de}: escolha {n} cartas.',
    fichaFaltam: 'Monte a ficha {de}. Faltam {n}.',
    fichaPronta: 'A ficha {de} está pronta!',
    fichaErro: '"{carta}" é {deReal}, não {de}. Escolha outra carta!',
    mapaAcerto: 'Isso mesmo! É {art} {nome}!',
    mapaErro: '{esse} é {art} {nome}, {lugar}. Releia as pistas e tente outro bioma.',
    descobriu: 'Você descobriu com 1 pista! 🕵️',
    novaPista: 'Veja outra pista!',
    pistaTitulo: 'Qual é o bioma?',
    pistaEscondida: 'Pista escondida',
    ouvirPista: 'Ouvir as pistas'
  },

  abertura: {
    texto: 'Eu sou o Loro! O Brasil tem seis biomas, cada um com seus bichos, plantas e clima. Vamos descobrir todos! O mapa é do IBGE, de 2019.',
    passos: [
      { icone: '🃏', texto: 'Arraste cada carta até o bioma dela. Ou toque na carta e depois no bioma.' },
      { icone: '🕵️', texto: 'Ache a carta intrusa e monte a ficha de cada bioma.' },
      { icone: '🗺️', texto: 'Leia as pistas e toque no bioma certo no mapa.' }
    ]
  },

  niveis: [
    {
      titulo: 'Amazônia e Caatinga',
      tipo: 'cartas',
      biomas: ['amazonia', 'caatinga'],
      porBioma: 2,
      instrucao: 'Ligue cada carta ao bioma certo: Amazônia ou Caatinga.',
      dica: 'A Amazônia é úmida, com muita chuva e rios. A Caatinga é seca, com cactos e pouca chuva.',
      curiosidade: 'A Amazônia é a maior floresta tropical do mundo. Ela ocupa quase metade do território do Brasil, cerca de 49%, segundo o IBGE.',
      termosDesbloqueados: ['bioma', 'ibge', 'amazonia', 'caatinga']
    },
    {
      titulo: 'Chegou o Pantanal',
      tipo: 'cartas',
      biomas: ['amazonia', 'caatinga', 'pantanal'],
      porBioma: 2,
      instrucao: 'Agora são três biomas. Ligue cada carta ao bioma certo.',
      dica: 'O Pantanal é uma planície que alaga, com jacarés e plantas na água.',
      curiosidade: 'O Pantanal é uma das maiores planícies alagáveis do mundo. Na época das chuvas, a água cobre grande parte da terra, e os animais se adaptam.',
      termosDesbloqueados: ['pantanal', 'fauna']
    },
    {
      titulo: 'Quem é o intruso?',
      tipo: 'intruso',
      biomas: ['cerrado', 'pantanal', 'amazonia'],
      quantidade: 3,
      /* bioma = o das três cartas certas; intruso = de onde vem a carta que não combina */
      rodadas: [
        { bioma: 'cerrado', intruso: 'pantanal' },
        { bioma: 'cerrado', intruso: 'amazonia' },
        { bioma: 'pantanal', intruso: 'cerrado' },
        { bioma: 'pantanal', intruso: 'amazonia' },
        { bioma: 'amazonia', intruso: 'pantanal' },
        { bioma: 'amazonia', intruso: 'cerrado' }
      ],
      instrucao: 'Três cartas são do mesmo bioma. Toque na carta intrusa!',
      dica: 'Cerrado: árvores retorcidas e época de seca. Pantanal: água que sobe e desce. Amazônia: chuva e floresta.',
      curiosidade: 'Muitos rios importantes do Brasil nascem no Cerrado, por isso ele é chamado de "berço das águas". Suas árvores têm raízes bem profundas para achar água.',
      termosDesbloqueados: ['cerrado', 'flora']
    },
    {
      titulo: 'Mata Atlântica e Pampa',
      tipo: 'cartas',
      biomas: ['mata-atlantica', 'pampa'],
      porBioma: 3,
      instrucao: 'Dois biomas do Sul e do litoral. Ligue cada carta ao bioma certo.',
      dica: 'Mata Atlântica: floresta úmida perto do mar. Pampa: campos de capim e invernos frios, no Sul.',
      curiosidade: 'O nome do nosso país vem do pau-brasil, uma árvore da Mata Atlântica. Ela era muito procurada por causa da tinta vermelha que se tirava do tronco.',
      termosDesbloqueados: ['mata-atlantica', 'pampa']
    },
    {
      titulo: 'Monte a ficha',
      tipo: 'ficha',
      quantidade: 3,
      instrucao: 'Olhe o bioma no mapa. Escolha as 3 cartas que são dele.',
      dica: 'Procure um bicho, uma planta e uma carta de clima ou de paisagem do bioma que aparece no mapa.',
      curiosidade: 'A Caatinga só existe no Brasil. Mesmo com pouca chuva, ela tem muitas plantas e bichos. Quando a chuva chega, as plantas ficam verdes de novo.'
    },
    {
      titulo: 'Viagem pelo mapa',
      tipo: 'mapa',
      rotulos: true,
      quantidade: 3,
      pistas: 2,
      instrucao: 'Leia as pistas e toque no bioma certo no mapa.',
      dica: 'Olhe os nomes escritos no mapa e escolha o que combina com as pistas.',
      curiosidade: 'Para saber onde ficam os biomas, usamos o mapa do IBGE. Ele mostra os seis biomas do Brasil, cada um com sua cor e seu desenho.'
    },
    {
      titulo: 'Mapa sem nomes',
      tipo: 'mapa',
      rotulos: false,
      quantidade: 4,
      pistas: 2,
      progressivo: true,
      instrucao: 'Os nomes sumiram! Comece pela primeira pista. Se errar, vem outra.',
      dica: 'Lembre onde cada bioma fica: o Pampa no Sul, a Mata Atlântica no litoral, o Cerrado no centro.',
      curiosidade: 'O Pampa também existe no Uruguai e na Argentina. No Brasil, ele fica só no Rio Grande do Sul, com campos abertos e colinas suaves.'
    },
    {
      titulo: 'Desafio do Guardião',
      tipo: 'mapa',
      rotulos: false,
      quantidade: 6,
      pistas: 3,
      progressivo: true,
      instrucao: 'Os seis biomas, três pistas cada. Quanto menos pistas, mais esperto!',
      dica: 'Junte as pistas: bicho, planta e clima. Depois pense onde esse bioma fica.',
      curiosidade: 'O IBGE é o Instituto Brasileiro de Geografia e Estatística. Ele faz os mapas oficiais do Brasil, inclusive o mapa dos biomas. Parabéns, Guardião da Natureza!'
    }
  ],

  curiosidades: [
    'A Amazônia ocupa quase metade do território do Brasil, cerca de 49%, segundo o IBGE.',
    'O Pantanal é uma grande planície que alaga na época das chuvas.',
    'Muitos rios importantes do Brasil nascem no Cerrado.',
    'O pau-brasil deu nome ao nosso país.',
    'A Caatinga só existe no Brasil.'
  ],

  quiz: [
    {
      pergunta: 'Qual bioma é a maior floresta tropical do mundo?',
      icone: '🌴',
      opcoes: [{ texto: 'Amazônia', icone: '🌴' }, { texto: 'Caatinga', icone: '🌵' }, { texto: 'Pampa', icone: '🌾' }],
      correta: 0,
      explicacao: 'A Amazônia é a maior floresta tropical do mundo e ocupa cerca de 49% do Brasil.',
      dica: 'Esse bioma tem rios enormes e fica no Norte do Brasil.'
    },
    {
      pergunta: 'O mandacaru e a asa-branca vivem em qual bioma?',
      icone: '🌵',
      opcoes: [{ texto: 'Pantanal', icone: '🐊' }, { texto: 'Caatinga', icone: '🌵' }, { texto: 'Mata Atlântica', icone: '🌲' }],
      correta: 1,
      explicacao: 'Na Caatinga chove pouco. O mandacaru guarda água no corpo.',
      dica: 'Pense no bioma quente e seco do interior do Nordeste.'
    },
    {
      pergunta: 'Qual bioma é uma planície que alaga na época das chuvas?',
      icone: '🐊',
      opcoes: [{ texto: 'Cerrado', icone: '🌳' }, { texto: 'Pampa', icone: '🌾' }, { texto: 'Pantanal', icone: '🐊' }],
      correta: 2,
      explicacao: 'No Pantanal a água sobe e desce. Lá vivem jacarés e tuiuiús.',
      dica: 'Nesse bioma vive o jacaré-do-pantanal.'
    },
    {
      pergunta: 'Em qual bioma vive o mico-leão-dourado?',
      icone: '🐒',
      opcoes: [{ texto: 'Amazônia', icone: '🌴' }, { texto: 'Mata Atlântica', icone: '🌲' }, { texto: 'Caatinga', icone: '🌵' }],
      correta: 1,
      explicacao: 'O mico-leão-dourado vive na Mata Atlântica, a floresta do litoral.',
      dica: 'É a floresta que acompanha o litoral do Brasil.'
    },
    {
      pergunta: 'Quem faz o mapa oficial dos biomas do Brasil?',
      icone: '🗺️',
      opcoes: [{ texto: 'IBGE', icone: '📊' }, { texto: 'Os Correios', icone: '✉️' }, { texto: 'Uma padaria', icone: '🥖' }],
      correta: 0,
      explicacao: 'O IBGE faz pesquisas e mapas sobre o Brasil, como o mapa dos biomas.',
      dica: 'Seu nome é Instituto Brasileiro de Geografia e Estatística.'
    }
  ]
});
