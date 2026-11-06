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
      onde: 'Norte do Brasil, com partes do Centro-Oeste e do Maranhão.',
      fato: 'É a maior floresta tropical do mundo.'
    },
    'cerrado': {
      nome: 'Cerrado', icone: '🌳', area: '24%',
      onde: 'Centro do Brasil.',
      fato: 'Muitos rios importantes nascem aqui.'
    },
    'mata-atlantica': {
      nome: 'Mata Atlântica', icone: '🌲', area: '13%',
      onde: 'Faixa do litoral e interior do Sul e do Sudeste.',
      fato: 'Restou pouca floresta. Proteger o que sobrou é importante!'
    },
    'caatinga': {
      nome: 'Caatinga', icone: '🌵', area: '10%',
      onde: 'Interior do Nordeste.',
      fato: 'Só existe no Brasil.'
    },
    'pampa': {
      nome: 'Pampa', icone: '🌾', area: '2%',
      onde: 'Sul do Rio Grande do Sul.',
      fato: 'Tem campos abertos, com muito capim.'
    },
    'pantanal': {
      nome: 'Pantanal', icone: '🐊', area: '1,8%',
      onde: 'Oeste de Mato Grosso e de Mato Grosso do Sul.',
      fato: 'É uma planície que alaga. É Patrimônio Natural da Humanidade.'
    }
  },

  /* Cartas ilustradas: fauna, flora, clima e paisagem de cada bioma. */
  cartas: {
    'boto':        { bioma: 'amazonia', tipo: 'Fauna', icone: '🐬', nome: 'Boto-cor-de-rosa', fato: 'O boto-cor-de-rosa vive nos rios da Amazônia.' },
    'castanheira': { bioma: 'amazonia', tipo: 'Flora', icone: '🌳', nome: 'Castanheira', fato: 'A castanheira é uma árvore gigante da Amazônia. Dela vem a castanha-do-pará.' },
    'am-clima':    { bioma: 'amazonia', tipo: 'Clima', icone: '🌧️', nome: 'Quente e muito chuvoso', fato: 'Na Amazônia faz calor e chove muito.' },
    'am-paisagem': { bioma: 'amazonia', tipo: 'Paisagem', icone: '🌴', nome: 'Floresta densa e rios largos', fato: 'A Amazônia tem floresta bem fechada e rios enormes, como o Amazonas.' },

    'asa-branca':  { bioma: 'caatinga', tipo: 'Fauna', icone: '🕊️', nome: 'Asa-branca', fato: 'A asa-branca é uma pomba da Caatinga.' },
    'mandacaru':   { bioma: 'caatinga', tipo: 'Flora', icone: '🌵', nome: 'Mandacaru', fato: 'O mandacaru é um cacto. Ele guarda água no corpo.' },
    'ca-clima':    { bioma: 'caatinga', tipo: 'Clima', icone: '☀️', nome: 'Quente e seco, chove pouco', fato: 'A Caatinga tem muito sol e pouca chuva. O clima é semiárido.' },
    'ca-paisagem': { bioma: 'caatinga', tipo: 'Paisagem', icone: '🏜️', nome: 'Plantas secas e com espinhos', fato: 'Na seca, muitas plantas da Caatinga perdem as folhas e têm espinhos.' },

    'jacare':      { bioma: 'pantanal', tipo: 'Fauna', icone: '🐊', nome: 'Jacaré-do-pantanal', fato: 'O jacaré-do-pantanal vive nos rios e lagoas da planície.' },
    'aguape':      { bioma: 'pantanal', tipo: 'Flora', icone: '🌿', nome: 'Aguapé', fato: 'O aguapé é uma planta que flutua na água.' },
    'pa-clima':    { bioma: 'pantanal', tipo: 'Clima', icone: '🌊', nome: 'Cheias e secas', fato: 'No Pantanal a água sobe na época das chuvas e desce na seca.' },
    'pa-paisagem': { bioma: 'pantanal', tipo: 'Paisagem', icone: '🏞️', nome: 'Planície que alaga', fato: 'O Pantanal é uma grande planície que fica alagada por meses.' },

    'lobo-guara':  { bioma: 'cerrado', tipo: 'Fauna', icone: '🐺', nome: 'Lobo-guará', fato: 'O lobo-guará é o maior canídeo da América do Sul e vive no Cerrado.' },
    'pequi':       { bioma: 'cerrado', tipo: 'Flora', icone: '🍈', nome: 'Pequi', fato: 'O pequi é um fruto típico do Cerrado.' },
    'ce-clima':    { bioma: 'cerrado', tipo: 'Clima', icone: '🌦️', nome: 'Época de seca e época de chuva', fato: 'No Cerrado há uma estação seca e outra chuvosa, bem marcadas.' },
    'ce-paisagem': { bioma: 'cerrado', tipo: 'Paisagem', icone: '🌳', nome: 'Árvores baixas e retorcidas', fato: 'As árvores do Cerrado têm troncos retorcidos e raízes bem fundas.' },

    'mico':        { bioma: 'mata-atlantica', tipo: 'Fauna', icone: '🐒', nome: 'Mico-leão-dourado', fato: 'O mico-leão-dourado é um macaquinho ameaçado de extinção. Vive na Mata Atlântica.' },
    'pau-brasil':  { bioma: 'mata-atlantica', tipo: 'Flora', icone: '🪵', nome: 'Pau-brasil', fato: 'O pau-brasil é uma árvore da Mata Atlântica. Ele deu nome ao nosso país!' },
    'ma-clima':    { bioma: 'mata-atlantica', tipo: 'Clima', icone: '💧', nome: 'Quente e úmido, perto do mar', fato: 'Perto do mar, a Mata Atlântica é quente e úmida.' },
    'ma-paisagem': { bioma: 'mata-atlantica', tipo: 'Paisagem', icone: '⛰️', nome: 'Floresta úmida nas serras', fato: 'A Mata Atlântica cobre serras e morros perto do mar.' },

    'quero-quero': { bioma: 'pampa', tipo: 'Fauna', icone: '🐦', nome: 'Quero-quero', fato: 'O quero-quero é uma ave dos campos do Sul. Ele grita para proteger o ninho.' },
    'capim':       { bioma: 'pampa', tipo: 'Flora', icone: '🌾', nome: 'Capim dos campos', fato: 'No Pampa há muito capim e poucas árvores.' },
    'pm-clima':    { bioma: 'pampa', tipo: 'Clima', icone: '❄️', nome: 'Invernos frios, com geada', fato: 'No Pampa os invernos são frios e pode haver geada.' },
    'pm-paisagem': { bioma: 'pampa', tipo: 'Paisagem', icone: '🌄', nome: 'Campos e colinas suaves', fato: 'O Pampa tem campos abertos e colinas suaves, as coxilhas.' }
  },

  niveis: [
    {
      titulo: 'Amazônia e Caatinga',
      tipo: 'cartas',
      biomas: ['amazonia', 'caatinga'],
      cartas: ['boto', 'mandacaru', 'am-clima', 'ca-paisagem'],
      instrucao: 'Ligue cada carta ao bioma certo: Amazônia ou Caatinga.',
      dica: 'A Amazônia é úmida, com muita chuva e rios. A Caatinga é seca, com cactos e pouca chuva.',
      curiosidade: 'A Amazônia é a maior floresta tropical do mundo. Ela ocupa quase metade do território do Brasil, cerca de 49%, segundo o IBGE.',
      termosDesbloqueados: ['bioma', 'ibge', 'amazonia', 'caatinga']
    },
    {
      titulo: 'Chegou o Pantanal',
      tipo: 'cartas',
      biomas: ['amazonia', 'caatinga', 'pantanal'],
      cartas: ['castanheira', 'am-paisagem', 'asa-branca', 'ca-clima', 'jacare', 'pa-paisagem'],
      instrucao: 'Agora são três biomas. Ligue cada carta ao bioma certo.',
      dica: 'O Pantanal é uma planície que alaga, com jacarés e plantas na água.',
      curiosidade: 'O Pantanal é uma das maiores planícies alagáveis do mundo. Na época das chuvas, a água cobre grande parte da terra, e os animais se adaptam.',
      termosDesbloqueados: ['pantanal', 'fauna']
    },
    {
      titulo: 'Cerrado, Pantanal e Amazônia',
      tipo: 'cartas',
      biomas: ['cerrado', 'pantanal', 'amazonia'],
      cartas: ['lobo-guara', 'ce-paisagem', 'aguape', 'pa-clima', 'castanheira', 'am-clima'],
      instrucao: 'Cuidado: alguns biomas parecem com outros! Ligue cada carta ao lugar certo.',
      dica: 'Cerrado: árvores retorcidas e época de seca. Pantanal: água que sobe e desce. Amazônia: chuva e floresta.',
      curiosidade: 'Muitos rios importantes do Brasil nascem no Cerrado, por isso ele é chamado de "berço das águas". Suas árvores têm raízes bem profundas para achar água.',
      termosDesbloqueados: ['cerrado', 'flora']
    },
    {
      titulo: 'Mata Atlântica e Pampa',
      tipo: 'cartas',
      biomas: ['mata-atlantica', 'pampa'],
      cartas: ['mico', 'pau-brasil', 'ma-paisagem', 'quero-quero', 'pm-clima', 'capim'],
      instrucao: 'Dois biomas do Sul e do litoral. Ligue cada carta ao bioma certo.',
      dica: 'Mata Atlântica: floresta úmida perto do mar. Pampa: campos de capim e invernos frios, no Sul.',
      curiosidade: 'O nome do nosso país vem do pau-brasil, uma árvore da Mata Atlântica. Ela era muito procurada por causa da tinta vermelha que se tirava do tronco.',
      termosDesbloqueados: ['mata-atlantica', 'pampa']
    },
    {
      titulo: 'Os seis biomas',
      tipo: 'cartas',
      biomas: ['amazonia', 'cerrado', 'mata-atlantica', 'caatinga', 'pampa', 'pantanal'],
      cartas: ['am-paisagem', 'pequi', 'mico', 'ca-clima', 'capim', 'jacare'],
      instrucao: 'Agora os seis biomas! Ligue cada carta ao bioma certo.',
      dica: 'Pense no bicho, na planta, no clima ou na paisagem de cada carta. Ela combina com qual bioma?',
      curiosidade: 'A Caatinga só existe no Brasil. Mesmo com pouca chuva, ela tem muitas plantas e bichos. Quando a chuva chega, as plantas ficam verdes de novo.'
    },
    {
      titulo: 'Viagem pelo mapa',
      tipo: 'mapa',
      rotulos: true,
      instrucao: 'Leia a pista e toque no bioma certo no mapa.',
      dica: 'Olhe os nomes escritos no mapa e escolha o que combina com a pista.',
      rodadas: [
        {
          bioma: 'caatinga',
          pistas: [
            { icone: '☀️', texto: 'Chove pouco e faz muito calor.' },
            { icone: '🌵', texto: 'Tem mandacaru e asa-branca.' }
          ],
          dica: 'Procure o bioma do interior do Nordeste, onde chove pouco.'
        },
        {
          bioma: 'amazonia',
          pistas: [
            { icone: '🌧️', texto: 'Chove muito e faz calor.' },
            { icone: '🐬', texto: 'Tem rios enormes e boto-cor-de-rosa.' }
          ],
          dica: 'É a maior floresta do Brasil. Fica no Norte.'
        },
        {
          bioma: 'pantanal',
          pistas: [
            { icone: '🌊', texto: 'A planície alaga na época das chuvas.' },
            { icone: '🐊', texto: 'Tem jacarés e tuiuiús.' }
          ],
          dica: 'Procure o bioma pequeno no Centro-Oeste, perto da Bolívia.'
        }
      ],
      curiosidade: 'Para saber onde ficam os biomas, usamos o mapa do IBGE. Ele mostra os seis biomas do Brasil, cada um com sua cor e seu desenho.'
    },
    {
      titulo: 'Mapa sem nomes',
      tipo: 'mapa',
      rotulos: false,
      instrucao: 'Os nomes sumiram! Use as pistas e toque no bioma certo.',
      dica: 'Lembre onde cada bioma fica: o Pampa no Sul, a Mata Atlântica no litoral, o Cerrado no centro.',
      rodadas: [
        {
          bioma: 'cerrado',
          pistas: [
            { icone: '🌳', texto: 'Árvores baixas e retorcidas.' },
            { icone: '🐺', texto: 'O lobo-guará vive aqui.' }
          ],
          dica: 'Fica no meio do Brasil, entre a Amazônia e a Mata Atlântica.'
        },
        {
          bioma: 'mata-atlantica',
          pistas: [
            { icone: '⛰️', texto: 'Floresta úmida nas serras perto do mar.' },
            { icone: '🐒', texto: 'Mico-leão-dourado e pau-brasil.' }
          ],
          dica: 'Procure a faixa que acompanha o litoral.'
        },
        {
          bioma: 'pampa',
          pistas: [
            { icone: '❄️', texto: 'Invernos frios, com geada.' },
            { icone: '🌾', texto: 'Campos de capim, no Sul.' }
          ],
          dica: 'Fica bem no Sul do Brasil, no Rio Grande do Sul.'
        },
        {
          bioma: 'amazonia',
          pistas: [
            { icone: '🌴', texto: 'É a maior floresta tropical do mundo.' },
            { icone: '🌳', texto: 'Castanheiras gigantes.' }
          ],
          dica: 'É o maior bioma e fica no Norte do Brasil.'
        }
      ],
      curiosidade: 'O Pampa também existe no Uruguai e na Argentina. No Brasil, ele fica só no Rio Grande do Sul, com campos abertos e colinas suaves.'
    },
    {
      titulo: 'Desafio do Guardião',
      tipo: 'mapa',
      rotulos: false,
      instrucao: 'Cada bioma tem três pistas. Toque nele no mapa.',
      dica: 'Junte as três pistas: bicho, planta e clima. Depois pense onde esse bioma fica.',
      embaralhar: true,
      rodadas: [
        {
          bioma: 'amazonia',
          pistas: [
            { icone: '🐬', texto: 'Boto-cor-de-rosa.' },
            { icone: '🌴', texto: 'Floresta densa e castanheiras.' },
            { icone: '🌧️', texto: 'Quente e muito chuvoso.' }
          ],
          dica: 'Maior bioma do Brasil, no Norte.'
        },
        {
          bioma: 'cerrado',
          pistas: [
            { icone: '🐺', texto: 'Lobo-guará.' },
            { icone: '🍈', texto: 'Pequi e árvores retorcidas.' },
            { icone: '🌦️', texto: 'Época de seca e época de chuva.' }
          ],
          dica: 'Fica no centro do Brasil.'
        },
        {
          bioma: 'mata-atlantica',
          pistas: [
            { icone: '🐒', texto: 'Mico-leão-dourado.' },
            { icone: '🪵', texto: 'Pau-brasil e bromélias.' },
            { icone: '💧', texto: 'Úmido, perto do mar.' }
          ],
          dica: 'Acompanha o litoral do Brasil.'
        },
        {
          bioma: 'caatinga',
          pistas: [
            { icone: '🕊️', texto: 'Asa-branca.' },
            { icone: '🌵', texto: 'Mandacaru e xique-xique.' },
            { icone: '☀️', texto: 'Quente e seco, chove pouco.' }
          ],
          dica: 'Fica no interior do Nordeste.'
        },
        {
          bioma: 'pampa',
          pistas: [
            { icone: '🐦', texto: 'Quero-quero.' },
            { icone: '🌾', texto: 'Campos de capim.' },
            { icone: '❄️', texto: 'Invernos frios, com geada.' }
          ],
          dica: 'Fica no extremo Sul do Brasil.'
        },
        {
          bioma: 'pantanal',
          pistas: [
            { icone: '🐊', texto: 'Jacaré-do-pantanal.' },
            { icone: '🌿', texto: 'Aguapé, planta que flutua.' },
            { icone: '🌊', texto: 'Cheias e secas.' }
          ],
          dica: 'Planície alagada no Centro-Oeste, perto da Bolívia.'
        }
      ],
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
