/* Textos pedagógicos do jogo "Continentes e Oceanos" (RNF08).
 * O código do jogo (Frontend/continentes-e-oceanos.html) só lê GEO.conteudo('continentes-e-oceanos').
 * Coordenadas das rotas são [longitude, latitude] (graus) no planisfério. */
GEO.registrarConteudo('continentes-e-oceanos', {
  objetivo: 'Localizar e nomear os continentes e oceanos no planisfério e reconhecer a posição do Brasil no mundo.',
  instrucaoGeral: 'Este é o planisfério: o mapa do mundo todo! Vamos achar os continentes e os oceanos. Toque ou arraste, o Capitão conta com você.',

  /* Abertura (E.abertura): só na primeira vez */
  abertura: {
    texto: 'Este é o planisfério, o mapa do mundo todo! Vamos achar os continentes e os oceanos.',
    passos: [
      { icone: '👆', texto: 'Toque no continente que o Capitão pedir' },
      { icone: '🏷️', texto: 'Arraste cada etiqueta para o lugar certo' },
      { icone: '⛵', texto: 'Navegue pelos oceanos até o destino' }
    ]
  },

  /* Modelos de mensagem. {este} = Esse/Essa, {artigo} = o/a, {nome}, {pista}, {rumo}, {item} */
  textos: {
    erroToque: '{este} é {artigo} {nome}. {pista}',
    erroEtiqueta: 'Ali é {artigo} {nome}. {pista}',
    erroOpcao: '{este} é {artigo} {nome}. {pista}',
    erroRota: '{este} é {artigo} {nome}. Siga o rumo {rumo} e tente de novo!',
    erroBrasilAmerica: 'Esse é o continente América. Procure o contorno dourado dentro dele: é o Brasil.',
    erroBrasilSul: 'Essa é a parte de cima da América. A América do Sul é a parte de baixo, abaixo da linha tracejada.',
    erroBrasilOutro: '{este} é {artigo} {nome}. O Brasil fica na América, no lado esquerdo do mapa.',
    volta: 'Todas no lugar! O navio dá uma volta de comemoração.'
  },

  /* Nomes, "pista" (onde fica, 1 frase) e dicas de leitura de cada região do mapa */
  regioes: {
    america:          { nome: 'América',          artigo: 'a',  icone: '🌎', tipo: 'continente',
                        pista: 'A América fica no lado esquerdo do mapa e é comprida, de cima até quase embaixo.' },
    africa:           { nome: 'África',           artigo: 'a',  icone: '🦁', tipo: 'continente',
                        pista: 'A África fica no meio do mapa, embaixo da Europa, e parece uma grande gota.' },
    europa:           { nome: 'Europa',           artigo: 'a',  icone: '🏰', tipo: 'continente',
                        pista: 'A Europa é menor e fica à esquerda da Ásia, em cima da África.' },
    asia:             { nome: 'Ásia',             artigo: 'a',  icone: '🐼', tipo: 'continente',
                        pista: 'A Ásia é o maior continente e fica no lado direito do mapa, em cima.' },
    oceania:          { nome: 'Oceania',          artigo: 'a',  icone: '🦘', tipo: 'continente',
                        pista: 'A Oceania é a terra de ilhas no lado direito, embaixo da Ásia.' },
    antartida:        { nome: 'Antártida',        artigo: 'a',  icone: '🐧', tipo: 'continente',
                        pista: 'A Antártida é a terra branca, bem embaixo do mapa.' },
    atlantico:        { nome: 'Oceano Atlântico', artigo: 'o',  icone: '🌊', tipo: 'oceano',
                        pista: 'O Atlântico fica entre a América e a África.' },
    pacifico:         { nome: 'Oceano Pacífico',  artigo: 'o',  icone: '🐋', tipo: 'oceano',
                        pista: 'O Pacífico é o maior oceano e aparece nas duas pontas do mapa.' },
    indico:           { nome: 'Oceano Índico',    artigo: 'o',  icone: '🐠', tipo: 'oceano',
                        pista: 'O Índico fica entre a África e a Oceania, embaixo da Ásia.' },
    'glacial-artico': { nome: 'Oceano Glacial Ártico',    artigo: 'o', icone: '🐻‍❄️', tipo: 'oceano',
                        pista: 'O Glacial Ártico é o mar gelado lá em cima, em volta do Polo Norte.' },
    'glacial-antartico': { nome: 'Oceano Glacial Antártico', artigo: 'o', icone: '❄️', tipo: 'oceano',
                        pista: 'O Glacial Antártico é o mar gelado lá embaixo, em volta da Antártida.' }
  },

  /* Volta de comemoração do barco (depois das etiquetas): [longitude, latitude] no Atlântico */
  volta: { inicio: [-30, -30], via: [[-30, 25], [-5, -10], [-30, -30]] },

  niveis: [
    {
      titulo: 'Toque no continente',
      instrucao: 'Toque no continente que o Capitão pedir.',
      dica: 'Os continentes são as terras grandes do mapa. A água em volta deles são os oceanos.',
      tipo: 'tocar',
      quantidade: 4,
      pedidos: [
        { alvo: 'africa',  texto: 'Toque na África.',  dica: 'A África fica no meio do mapa, abaixo da Europa. Tem a forma de uma grande gota.' },
        { alvo: 'asia',    texto: 'Toque na Ásia.',    dica: 'A Ásia é o maior continente. Fica no lado direito do mapa, em cima.' },
        { alvo: 'america', texto: 'Toque na América.', dica: 'A América fica no lado esquerdo do mapa. Ela é comprida, de cima até quase embaixo.' },
        { alvo: 'europa',  texto: 'Toque na Europa.',  dica: 'A Europa é pequena. Fica no alto do mapa, encostada na Ásia e em cima da África.' },
        { alvo: 'oceania', texto: 'Toque na Oceania.', dica: 'A Oceania é um conjunto de ilhas grandes no lado direito, embaixo da Ásia. A maior é a Austrália.' },
        { alvo: 'antartida', texto: 'Toque na Antártida.', dica: 'A Antártida é a terra branca, bem embaixo do mapa. Lá faz muito frio!' }
      ],
      curiosidade: 'O planisfério mostra o mundo todo em uma folha plana. Como a Terra é redonda, o papel estica um pouco as formas.',
      termosDesbloqueados: ['planisferio']
    },
    {
      titulo: 'Etiquetas dos continentes',
      instrucao: 'Arraste cada etiqueta para o continente certo. Ou toque na etiqueta e depois no continente.',
      dica: 'Comece pelos grandes: América à esquerda, África no meio, Ásia à direita. A Antártida é a terra branca lá embaixo.',
      tipo: 'etiquetas',
      etiquetas: ['america', 'africa', 'europa', 'asia', 'oceania', 'antartida'],
      curiosidade: 'Os continentes são seis: América, África, Europa, Ásia, Oceania e Antártida. A Ásia é a maior e a Oceania é a menor.',
      termosDesbloqueados: ['continente']
    },
    {
      titulo: 'Onde fica o Brasil?',
      instrucao: 'Ache o Brasil no mapa e responda às perguntas do Capitão.',
      dica: 'O Brasil fica no lado esquerdo do mapa, na parte de baixo da linha tracejada. É um país grande!',
      tipo: 'brasil',
      passos: [
        { tipo: 'tocar', alvo: 'brasil', texto: 'Toque no Brasil, o país em destaque.',
          dica: 'Procure o contorno dourado dentro da América do Sul.' },
        { tipo: 'tocar', alvo: 'america-do-sul', texto: 'Agora toque na América do Sul, a parte de baixo da América.',
          dica: 'A América do Sul é a parte comprida da América que fica abaixo da linha tracejada, quase toda.' }
      ],
      quantidadePerguntas: 2,
      perguntas: [
        { texto: 'O Brasil fica em qual continente?', icone: '🇧🇷',
          opcoes: ['América', 'África', 'Europa', 'Ásia'], correta: 0,
          dica: 'O Brasil está no mesmo continente da Argentina, do Chile e do Peru: a América.',
          explicacao: 'Isso! O Brasil fica na América, na parte chamada América do Sul.' },
        { texto: 'Qual linha imaginária passa pelo norte do Brasil?', icone: '📏',
          opcoes: ['Linha do Equador', 'Linha do Trem', 'Linha da Praia'], correta: 0,
          dica: 'É a linha tracejada que divide a Terra ao meio, em duas metades.',
          explicacao: 'Isso! A Linha do Equador divide a Terra ao meio e passa pelo norte do Brasil.', destacarEquador: true },
        { texto: 'A maior parte do Brasil fica acima ou abaixo da linha do Equador?', icone: '⬇️',
          opcoes: ['Abaixo da linha', 'Acima da linha', 'Bem em cima da linha'], correta: 0,
          dica: 'Olhe a linha tracejada vermelha. Quase todo o Brasil está embaixo dela.',
          explicacao: 'Isso! A maior parte do Brasil fica abaixo do Equador, no Hemisfério Sul.', destacarEquador: true },
        { texto: 'Qual oceano fica a leste do Brasil, à direita dele no mapa?', icone: '🌊',
          opcoes: ['Atlântico', 'Pacífico', 'Índico'], correta: 0, destacar: 'atlantico',
          dica: 'Leste é a direita. À direita do Brasil está o oceano que banha a costa dele.',
          explicacao: 'Isso! O Oceano Atlântico fica a leste do Brasil e banha toda a costa.' }
      ],
      curiosidade: 'A Linha do Equador é imaginária: não existe no chão. Ela passa pelo norte do Brasil e divide a Terra em duas metades.',
      termosDesbloqueados: ['america-do-sul', 'linha-do-equador']
    },
    {
      titulo: 'Etiquetas dos oceanos',
      instrucao: 'Arraste cada etiqueta para o oceano certo. Ou toque na etiqueta e depois no mapa.',
      dica: 'O Atlântico fica entre a América e a África. O Pacífico é o maior, nas pontas do mapa. O Índico fica entre a África e a Oceania.',
      tipo: 'etiquetas',
      etiquetas: ['atlantico', 'pacifico', 'indico', 'glacial-artico', 'glacial-antartico'],
      curiosidade: 'O Oceano Pacífico é tão grande que aparece nos dois lados do mapa. É o maior oceano do mundo!',
      termosDesbloqueados: ['oceano']
    },
    {
      titulo: 'Qual oceano?',
      instrucao: 'Leia a pergunta e escolha o oceano certo.',
      dica: 'Olhe o mapa: veja quais terras ficam dos lados do oceano e ache o nome dele.',
      tipo: 'perguntas-oceano',
      quantidade: 4,
      perguntas: [
        { texto: 'Qual oceano banha a costa do Brasil?', opcoes: ['Atlântico', 'Pacífico', 'Índico', 'Glacial Ártico'], correta: 0, destacar: 'atlantico',
          dica: 'O Brasil fica no lado esquerdo do mapa, mas sua costa olha para o lado da África.',
          explicacao: 'O Oceano Atlântico banha toda a costa do Brasil.' },
        { texto: 'Qual oceano fica entre a África e a Oceania?', opcoes: ['Índico', 'Atlântico', 'Pacífico', 'Glacial Antártico'], correta: 0, destacar: 'indico',
          dica: 'Ele fica no meio do mapa, embaixo da Ásia, e tem nome de país do Oriente.',
          explicacao: 'O Oceano Índico fica entre a África e a Oceania.' },
        { texto: 'Qual oceano fica entre a América e a Ásia?', opcoes: ['Pacífico', 'Atlântico', 'Índico', 'Glacial Ártico'], correta: 0, destacar: 'pacifico',
          dica: 'É o maior oceano. Ele aparece nas duas pontas do mapa.',
          explicacao: 'O Oceano Pacífico fica entre a América e a Ásia. Ele é o maior de todos!' },
        { texto: 'Qual oceano fica em volta do Polo Norte, lá em cima?', opcoes: ['Glacial Ártico', 'Pacífico', 'Índico', 'Atlântico'], correta: 0, destacar: 'glacial-artico',
          dica: 'Olhe a faixa de gelo no alto do mapa. O nome do oceano lembra o gelo.',
          explicacao: 'O Oceano Glacial Ártico fica em volta do Polo Norte e é bem frio.' },
        { texto: 'Qual é o maior oceano do mundo?', opcoes: ['Pacífico', 'Atlântico', 'Índico'], correta: 0, destacar: 'pacifico',
          dica: 'Ele é tão grande que aparece nas duas pontas do mapa.',
          explicacao: 'O Oceano Pacífico é o maior de todos.' },
        { texto: 'Qual oceano fica entre a América e a Europa?', opcoes: ['Atlântico', 'Pacífico', 'Índico'], correta: 0, destacar: 'atlantico',
          dica: 'Ele fica no meio do mapa, à esquerda da Europa e da África.',
          explicacao: 'O Oceano Atlântico separa a América da Europa e da África.' },
        { texto: 'Qual oceano banha a Antártida, lá embaixo?', opcoes: ['Glacial Antártico', 'Glacial Ártico', 'Índico'], correta: 0, destacar: 'glacial-antartico',
          dica: 'Olhe a faixa de gelo embaixo do mapa, em volta da terra branca.',
          explicacao: 'O Oceano Glacial Antártico fica em volta da Antártida.' }
      ],
      curiosidade: 'O Oceano Atlântico separa a América da Europa e da África. Os navegadores antigos o atravessaram em caravelas, há mais de 500 anos.'
    },
    {
      titulo: 'Rumo certo',
      instrucao: 'Siga o rumo do navio. Toque no continente onde ele chega.',
      dica: 'Olhe a bússola do desafio: Leste é para a direita do mapa, Oeste para a esquerda, Norte para cima e Sul para baixo.',
      tipo: 'rotas',
      quantidade: 3,
      rotas: [
        { inicio: [-33, -8], dir: 'L',
          texto: 'Saia do Brasil e navegue para Leste, atravessando o Atlântico. Em qual continente você chega?',
          dica: 'Leste fica à direita no mapa. À direita do Brasil, depois do oceano, está a África.',
          passos: [{ id: 'africa', via: [[-20, -9], [10, -4]] }] },
        { inicio: [42, -8], dir: 'L',
          texto: 'Saia da África e navegue para Leste, atravessando o Índico. Em qual continente você chega?',
          dica: 'Siga para a direita do mapa. Do outro lado do Oceano Índico fica a Oceania.',
          passos: [{ id: 'oceania', via: [[80, -9], [112, -15], [124, -19]] }] },
        { inicio: [130, -12], dir: 'N',
          texto: 'Saia da Oceania e navegue para Norte, subindo no mapa. Em qual continente você chega?',
          dica: 'Norte é para cima. Acima da Oceania fica o maior continente: a Ásia.',
          passos: [{ id: 'asia', via: [[130, 15], [129, 36]] }] },
        { inicio: [18, 36], dir: 'S',
          texto: 'Saia da Europa e navegue para Sul, descendo no mapa. Em qual continente você chega?',
          dica: 'Sul é para baixo. Embaixo da Europa, do outro lado do mar, fica a África.',
          passos: [{ id: 'africa', via: [[18, 34], [18, 27]] }] },
        { inicio: [4, 38.5], dir: 'N',
          texto: 'Saia da África e navegue para Norte, subindo no mapa. Em qual continente você chega?',
          dica: 'Norte é para cima. Em cima da África, do outro lado do mar, fica a Europa.',
          passos: [{ id: 'europa', via: [[4, 41], [3, 46]] }] },
        { inicio: [111, -30], dir: 'O',
          texto: 'Saia da Oceania e navegue para Oeste, atravessando o Índico. Em qual continente você chega?',
          dica: 'Oeste fica à esquerda no mapa. À esquerda da Oceania, depois do Índico, está a África.',
          passos: [{ id: 'africa', via: [[70, -30], [28, -30]] }] }
      ],
      curiosidade: 'Os marinheiros usam a bússola para saber o rumo. Para ir ao Leste, o navio segue para onde o Sol nasce.'
    },
    {
      titulo: 'Traçando a rota',
      instrucao: 'Toque no mapa, na ordem, nos oceanos e continentes por onde o navio passa.',
      dica: 'Toque primeiro no mar que sai do porto, depois nos seguintes. O navio só avança quando você acerta.',
      tipo: 'rotas',
      quantidade: 2,
      rotas: [
        { inicio: [-33, -8], dir: 'L',
          texto: 'Do Brasil até a Oceania, contornando o sul da África. Toque: oceano, oceano e continente.',
          dica: 'Primeiro o Atlântico. Depois, depois do sul da África, vem o Índico. No fim, a Oceania.',
          passos: [
            { id: 'atlantico', via: [[-30, -20], [-10, -38], [15, -40]] },
            { id: 'indico',    via: [[50, -38], [100, -34]] },
            { id: 'oceania',   via: [[114, -33]] }] },
        { inicio: [-19, 14], dir: 'O',
          texto: 'Da África até o Brasil. Toque: o oceano e depois o continente.',
          dica: 'Para ir da África ao Brasil, o navio atravessa o Atlântico e chega à América.',
          passos: [
            { id: 'atlantico', via: [[-25, 9], [-33, 0]] },
            { id: 'america',   via: [[-36, -6]] }] },
        { inicio: [142, 38], dir: 'L',
          texto: 'Da Ásia até a América, rumo a Leste. Toque: o oceano e depois o continente.',
          dica: 'Do lado direito do mapa, o navio segue para o Leste, passa pelo maior oceano e chega à América.',
          passos: [
            { id: 'pacifico', via: [[170, 42], [200, 40]] },
            { id: 'america',  via: [[238, 40]] }] },
        { inicio: [53, 8], dir: 'L',
          texto: 'Da África até a Ásia, rumo a Leste. Toque: o oceano e depois o continente.',
          dica: 'O navio sai da África para a direita, atravessa o Oceano Índico e chega à Ásia.',
          passos: [
            { id: 'indico', via: [[65, 8]] },
            { id: 'asia',   via: [[78, 10]] }] }
      ],
      curiosidade: 'Há 500 anos, as caravelas levavam meses para atravessar um oceano. Hoje os navios modernos fazem isso em poucos dias.',
      termosDesbloqueados: []
    },
    {
      titulo: 'A grande viagem',
      instrucao: 'Faça a viagem em três trechos. Siga o rumo e toque no que o navio encontra.',
      dica: 'Em cada trecho, veja o rumo (Norte, Sul, Leste ou Oeste) e toque no oceano e no continente em ordem.',
      tipo: 'rotas',
      encadeado: true,
      viagens: [
        { rotas: [
          { inicio: [-33, -8], dir: 'L',
            texto: 'Trecho 1: do Brasil, rumo a Leste. Toque o oceano e depois o continente onde chega.',
            dica: 'À direita do Brasil fica o Atlântico e, depois dele, a África.',
            passos: [
              { id: 'atlantico', via: [[-20, -9]] },
              { id: 'africa',    via: [[8, -4]] }] },
          { dir: 'N',
            texto: 'Trecho 2: rumo a Norte, subindo pela costa. Toque o oceano e depois o continente.',
            dica: 'Norte é para cima. O navio sobe pelo Atlântico e chega à Europa, em cima da África.',
            passos: [
              { id: 'atlantico', via: [[3, -1], [-8, 2], [-22, 12], [-20, 30]] },
              { id: 'europa',    via: [[-9, 39]] }] },
          { dir: 'O',
            texto: 'Trecho 3: rumo a Oeste, voltando para a América. Toque o oceano e depois o continente.',
            dica: 'Oeste é para a esquerda do mapa. O navio cruza o Atlântico de novo e chega à América.',
            passos: [
              { id: 'atlantico', via: [[-40, 39]] },
              { id: 'america',   via: [[-74, 39]] }] }
        ] },
        { rotas: [
          { inicio: [-33, -8], dir: 'L',
            texto: 'Trecho 1: do Brasil, rumo a Leste. Toque o oceano e depois o continente onde chega.',
            dica: 'À direita do Brasil fica o Atlântico e, depois dele, a África.',
            passos: [
              { id: 'atlantico', via: [[-20, -9]] },
              { id: 'africa',    via: [[8, -4]] }] },
          { inicio: [45, -9], dir: 'L',
            texto: 'Trecho 2: o navio contorna a África e entra no Índico. Rumo a Leste: toque o oceano e o continente.',
            dica: 'Leste é para a direita. O navio cruza o Índico e chega à Oceania, a terra grande de baixo, à direita.',
            passos: [
              { id: 'indico',  via: [[75, -11], [105, -12], [120, -13]] },
              { id: 'oceania', via: [[126.8, -14.6]] }] },
          { dir: 'N',
            texto: 'Trecho 3: rumo a Norte, subindo pelo Pacífico. Toque o oceano e depois o continente.',
            dica: 'Norte é para cima. Acima da Oceania fica o Pacífico e, depois dele, a Ásia.',
            passos: [
              { id: 'pacifico', via: [[128, -8], [129.5, 10], [128, 20]] },
              { id: 'asia',     via: [[128, 35.5]] }] }
        ] }
      ],
      curiosidade: 'Leste, Oeste, Norte e Sul são os pontos cardeais. Com eles, qualquer pessoa pode explicar um caminho no mapa do mundo.'
    }
  ],

  curiosidades: [
    'O planisfério mostra o mundo todo em uma folha plana. Como a Terra é redonda, o papel estica um pouco as formas.',
    'Os continentes são seis: América, África, Europa, Ásia, Oceania e Antártida. A Ásia é a maior e a Oceania é a menor.',
    'A Linha do Equador é imaginária. Ela passa pelo norte do Brasil e divide a Terra em duas metades.',
    'O Oceano Pacífico é o maior do mundo. Ele é tão grande que aparece nos dois lados do mapa.'
  ],

  quiz: [
    { pergunta: 'Quantos continentes existem?', icone: '🌍',
      opcoes: [{ texto: 'Quatro', icone: '4️⃣' }, { texto: 'Seis', icone: '6️⃣' }, { texto: 'Dez', icone: '🔟' }], correta: 1,
      explicacao: 'São seis: América, África, Europa, Ásia, Oceania e Antártida.',
      dica: 'Conte nos dedos: América, África, Europa, Ásia, Oceania e Antártida.' },
    { pergunta: 'Qual linha imaginária divide a Terra ao meio?', icone: '📏',
      opcoes: [{ texto: 'Linha do Equador', icone: '〰️' }, { texto: 'Linha do Trem', icone: '🚂' }, { texto: 'Linha da Praia', icone: '🏖️' }], correta: 0,
      explicacao: 'A Linha do Equador divide a Terra em duas metades e passa pelo norte do Brasil.' },
    { pergunta: 'O Brasil fica em qual continente?', icone: '🇧🇷',
      opcoes: [{ texto: 'América', icone: '🌎' }, { texto: 'África', icone: '🦁' }, { texto: 'Europa', icone: '🏰' }], correta: 0,
      explicacao: 'O Brasil fica na América, na parte chamada América do Sul.' },
    { pergunta: 'Qual é o maior oceano do mundo?', icone: '🌊',
      opcoes: [{ texto: 'Pacífico', icone: '🐋' }, { texto: 'Atlântico', icone: '🌊' }, { texto: 'Índico', icone: '🐠' }], correta: 0,
      explicacao: 'O Oceano Pacífico é o maior de todos. Ele aparece nos dois lados do planisfério.' },
    { pergunta: 'Como se chama o mapa que mostra o mundo todo?', icone: '🗺️',
      opcoes: [{ texto: 'Planisfério', icone: '🗺️' }, { texto: 'Bússola', icone: '🧭' }, { texto: 'Legenda', icone: '🔑' }], correta: 0,
      explicacao: 'Planisfério é o mapa do mundo todo em uma única folha.' }
  ],

  mensagens: {
    acerto: ['Isso mesmo, marujo!', 'Acertou em cheio!', 'Muito bem! Rumo certo!', 'Mapa na mão, tesouro à vista!'],
    erro: ['Quase! Olhe o mapa e tente de novo.', 'Ainda não, marujo. Tente outra vez!', 'Sem problema! Mais uma tentativa.', 'Calma, o Capitão ajuda. Tente de novo!']
  }
});
