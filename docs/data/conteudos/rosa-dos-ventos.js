/* GEO – conteúdo pedagógico do jogo Rosa dos Ventos (11 níveis).
 * Todo texto lido pela criança fica aqui. O código do jogo só lê GEO.conteudo('rosa-dos-ventos').
 *
 * Campos de cada nível (além de titulo, instrucao, dica, curiosidade, termosDesbloqueados):
 *   tesouroVisivel : o X aparece no mapa desde o início?
 *   distancia      : [min, max] de passos entre o capitão e o X (níveis com X visível)
 *   giro           : 0 = Norte para cima; omitido = o mapa gira para um lado novo
 *   perguntas      : direções que a criança localiza no mapa antes de andar (ex.: ['n'])
 *   perguntaTexto  : texto da pergunta ({dir} vira o nome da direção)
 *   vetores        : pistas possíveis, cada uma é uma lista de { dir, passos }
 *   colaterais     : liga NE, SE, SO, NO (botões, teclas Q E Z C e rosa rotulada)
 *   nuvem          : esconde a rosa dos ventos (Bússola do Sol)
 *   sol            : 'nascente' (Sol no Leste) ou 'poente' (Sol no Oeste)
 *   destacar       : o que a Dica do Loro destaca ('rosa' | 'tesouro' | 'sol' | 'controles')
 *   rodadas        : quantos tesouros a criança acha no nível (N1–N3: 3; N4–N11: 2)
 *   perguntas      : (níveis de pista) lista de onde sai a direção perguntada em cada rodada;
 *                    'pista' = a primeira direção da pista da rodada
 *   perguntasPorRodada : quantas direções diferentes são perguntadas em cada rodada (padrão 1)
 *   instrucaoRodada: instrução das rodadas 2 e 3 (níveis de X visível)
 */
GEO.registrarConteudo('rosa-dos-ventos', {
  objetivo: 'Aprender a usar a rosa dos ventos: encontrar Norte, Sul, Leste, Oeste e os pontos colaterais, até com a ajuda do Sol.',

  instrucaoGeral: 'Guie o capitão até o X! A rosa dos ventos mostra onde fica o Norte. Use os botões ou o teclado: setas ou W A S D para Norte, Sul, Leste e Oeste.',

  abertura: {
    texto: 'Há tesouros escondidos na ilha! Guie o capitão com a rosa dos ventos.',
    passos: [
      { icone: '🧭', texto: 'A rosa dos ventos mostra onde fica o Norte.' },
      { icone: '⬆️', texto: 'Aperte Norte, Sul, Leste ou Oeste para andar.' },
      { icone: '❌', texto: 'Chegue ao X do tesouro!' }
    ]
  },

  // Dica do Loro para a pergunta "Para qual lado fica o ...?" (vale para qualquer direção sorteada)
  dicasPergunta: {
    n:  'Olhe a rosa dos ventos. O N vermelho aponta para o lado do Norte. Toque nesse lado do mapa.',
    s:  'O Sul fica do lado oposto ao Norte. Ache o N vermelho na rosa: o Sul está do outro lado.',
    e:  'O Leste fica à direita do Norte. Ache o N vermelho na rosa e depois o L ao lado dele.',
    o:  'O Oeste fica à esquerda do Norte. Ache o N vermelho na rosa e depois o O ao lado dele.',
    ne: 'Nordeste fica entre o Norte e o Leste. Ache o N e o L na rosa e toque no canto entre eles.',
    se: 'Sudeste fica entre o Sul e o Leste. Ache o S e o L na rosa e toque no canto entre eles.',
    so: 'Sudoeste fica entre o Sul e o Oeste. Ache o S e o O na rosa e toque no canto entre eles.',
    no: 'Noroeste fica entre o Norte e o Oeste. Ache o N e o O na rosa e toque no canto entre eles.'
  },

  direcoes: {
    n:  { nome: 'Norte',    ao: 'ao Norte',     sigla: 'N'  },
    s:  { nome: 'Sul',      ao: 'ao Sul',       sigla: 'S'  },
    e:  { nome: 'Leste',    ao: 'a Leste',      sigla: 'L'  },
    o:  { nome: 'Oeste',    ao: 'a Oeste',      sigla: 'O'  },
    ne: { nome: 'Nordeste', ao: 'a Nordeste',   sigla: 'NE' },
    se: { nome: 'Sudeste',  ao: 'a Sudeste',    sigla: 'SE' },
    so: { nome: 'Sudoeste', ao: 'a Sudoeste',   sigla: 'SO' },
    no: { nome: 'Noroeste', ao: 'a Noroeste',   sigla: 'NO' }
  },

  textos: {
    pergunta: 'Para qual lado fica o {dir} neste mapa? Toque no lado certo.',
    perguntaColateral: 'Para qual canto fica o {dir} neste mapa? Toque no canto certo.',
    pista: 'Pista: o tesouro está {partes}.',
    passo: 'passo',
    passos: 'passos',
    e: 'e',
    afastou: 'Esse passo afastou você do tesouro. Olhe a rosa dos ventos!',
    afastouCardeal: 'Você foi para o {mov}. O tesouro está mais para o {alvo}!',
    afastouPista: 'A pista diz {pista}. Você andou para o {mov}.',
    cartaoX: 'Chegue ao X do tesouro!',
    cartaoPista: 'Pista:',
    cartaoFeito: 'feito',
    outroTesouro: 'Outro X apareceu! O mapa pode ter girado. Olhe a rosa dos ventos.',
    outraPista: 'Outro tesouro escondido! Siga a nova pista.',
    giroAviso: 'O mapa girou!',
    ladoErrado: 'Ainda não! Procure o N vermelho na rosa dos ventos.',
    ladoErradoTocou: 'Ali fica o {tocado}, não o {dir}. Olhe a rosa dos ventos!',
    ladoErradoSol: 'Ainda não! Pense: de que lado o Sol aparece?',
    beirada: 'Essa é a beirada do mapa! Vá por outro caminho.',
    acertouLado: 'Isso mesmo! Agora siga a pista.',
    achou: 'Você achou o tesouro!',
    achouMais: 'Você achou o tesouro! Ainda tem mais um.',
    nuvemAviso: 'Nuvens escondem a rosa dos ventos!',
    mapaRotulo: 'Mapa da ilha com 5 colunas e 5 linhas.',
    solNascente: 'O Sol está nascendo neste lado do mapa.',
    solPoente: 'O Sol está se pondo neste lado do mapa.',
    rosaRotulo: 'Rosa dos ventos. O N vermelho mostra onde fica o Norte no mapa.',
    rosaRotuloNuvem: 'A rosa dos ventos está escondida pelas nuvens.'
  },

  niveis: [
    {
      titulo: 'Norte para cima',
      instrucao: 'Ache o X! Neste mapa, o Norte está para cima.',
      dica: 'Veja a rosa dos ventos: o N vermelho mostra o Norte. Aperte Norte, Sul, Leste ou Oeste para chegar ao X.',
      termosDesbloqueados: ['rosa-dos-ventos'],
      instrucaoRodada: 'Outro X! O Norte continua para cima. Chegue até ele.',
      rodadas: 3, tesouroVisivel: true, giro: 0, distancia: [3, 5], destacar: 'tesouro'
    },
    {
      titulo: 'O mapa girou',
      instrucao: 'O mapa girou! Veja na rosa dos ventos onde está o N.',
      dica: 'O N vermelho da rosa mostra o Norte, mesmo com o mapa girado. Ande para o lado do X usando os nomes dos botões.',
      curiosidade: 'Em um mapa, o Norte fica em cima só porque combinamos assim! O Norte aponta para o polo norte da Terra, não para o céu. Por isso a rosa dos ventos mostra sempre onde ele está.',
      termosDesbloqueados: ['pontos-cardeais'],
      rodadas: 3, tesouroVisivel: true, distancia: [3, 5], destacar: 'rosa'
    },
    {
      titulo: 'Mapa de ponta-cabeça',
      instrucao: 'O mapa girou de novo! O Norte pode estar em qualquer lado.',
      dica: 'Procure o N vermelho na rosa. Do lado oposto fica o Sul. O Leste e o Oeste ficam nos outros dois lados.',
      curiosidade: 'A Rosa dos Ventos nasceu na Grécia Antiga! Ela mostrava de onde sopravam os ventos no Mar Mediterrâneo e ajudava os navegantes a escolher o caminho.',
      rodadas: 3, tesouroVisivel: true, distancia: [4, 6], destacar: 'rosa'
    },
    {
      titulo: 'Pista do tesouro',
      intro: {
        icone: '🗺️',
        titulo: 'O X sumiu!',
        texto: 'Agora o tesouro está escondido. Primeiro ache o Norte no mapa. Depois siga a pista escrita. O X aparece quando você chega!'
      },
      perguntas: ['n'],
      instrucao: 'Siga a pista até o tesouro escondido.',
      dica: 'Use a rosa. Onde fica o Norte? Dê os passos que a pista diz, um de cada vez.',
      rodadas: 2, tesouroVisivel: false, destacar: 'rosa',
      vetores: [
        [{ dir: 'n', passos: 2 }], [{ dir: 's', passos: 2 }],
        [{ dir: 'e', passos: 2 }], [{ dir: 'o', passos: 2 }],
        [{ dir: 'n', passos: 3 }], [{ dir: 's', passos: 3 }],
        [{ dir: 'e', passos: 3 }], [{ dir: 'o', passos: 3 }]
      ]
    },
    {
      titulo: 'Dois caminhos',
      perguntas: ['n', 's'],
      instrucao: 'Siga a pista até o tesouro escondido.',
      dica: 'Faça um caminho de cada vez. Primeiro uma direção da pista, depois a outra. Confira na rosa.',
      curiosidade: 'A bússola tem uma agulha que aponta para o Norte. Mas ela aponta o Norte Magnético, que muda de lugar bem devagar ao longo dos anos. Por isso os navegantes conferem o rumo sempre!',
      termosDesbloqueados: ['bussola'],
      rodadas: 2, tesouroVisivel: false, destacar: 'rosa',
      vetores: [
        [{ dir: 'n', passos: 2 }, { dir: 'e', passos: 1 }],
        [{ dir: 's', passos: 1 }, { dir: 'o', passos: 2 }],
        [{ dir: 'n', passos: 1 }, { dir: 'o', passos: 2 }],
        [{ dir: 's', passos: 2 }, { dir: 'e', passos: 1 }],
        [{ dir: 'n', passos: 1 }, { dir: 'e', passos: 2 }],
        [{ dir: 's', passos: 2 }, { dir: 'o', passos: 1 }],
        [{ dir: 'n', passos: 2 }, { dir: 'o', passos: 1 }],
        [{ dir: 's', passos: 1 }, { dir: 'e', passos: 2 }]
      ]
    },
    {
      titulo: 'Leste e Oeste',
      perguntas: ['e', 'o', 'n', 's'],
      instrucao: 'Siga a pista até o tesouro escondido.',
      dica: 'Confira cada passo na rosa dos ventos. Sul é o oposto do Norte. Oeste é o oposto do Leste.',
      rodadas: 2, tesouroVisivel: false, destacar: 'rosa',
      vetores: [
        [{ dir: 's', passos: 3 }, { dir: 'o', passos: 2 }],
        [{ dir: 'n', passos: 3 }, { dir: 'e', passos: 2 }],
        [{ dir: 's', passos: 2 }, { dir: 'e', passos: 3 }],
        [{ dir: 'n', passos: 2 }, { dir: 'o', passos: 3 }],
        [{ dir: 's', passos: 3 }, { dir: 'e', passos: 2 }],
        [{ dir: 'n', passos: 3 }, { dir: 'o', passos: 2 }],
        [{ dir: 's', passos: 2 }, { dir: 'o', passos: 3 }],
        [{ dir: 'n', passos: 2 }, { dir: 'e', passos: 3 }]
      ]
    },
    {
      titulo: 'Desafio dos cardeais',
      perguntas: ['n', 's', 'e', 'o'], perguntasPorRodada: 2,
      instrucao: 'Siga a pista até o tesouro escondido.',
      dica: 'Antes de andar, pense: para onde fica cada direção da pista no mapa girado? Olhe a rosa.',
      curiosidade: 'No Brasil, os navegantes usam o Cruzeiro do Sul, um grupo de estrelas que ajuda a achar o Sul. Se você achar o Sul, o Norte fica do lado oposto!',
      rodadas: 2, tesouroVisivel: false, destacar: 'rosa',
      vetores: [
        [{ dir: 's', passos: 3 }, { dir: 'o', passos: 3 }],
        [{ dir: 'n', passos: 3 }, { dir: 'e', passos: 3 }],
        [{ dir: 's', passos: 3 }, { dir: 'e', passos: 2 }],
        [{ dir: 'n', passos: 3 }, { dir: 'o', passos: 2 }],
        [{ dir: 's', passos: 3 }, { dir: 'e', passos: 3 }],
        [{ dir: 'n', passos: 3 }, { dir: 'o', passos: 3 }],
        [{ dir: 's', passos: 2 }, { dir: 'o', passos: 3 }],
        [{ dir: 'n', passos: 2 }, { dir: 'e', passos: 3 }]
      ]
    },
    {
      titulo: 'Pontos colaterais',
      intro: {
        icone: '🧭',
        titulo: 'Novas direções!',
        texto: 'Entre os pontos cardeais há os colaterais: Nordeste, Sudeste, Sudoeste e Noroeste. Use os novos botões, ou as teclas Q, E, Z e C.'
      },
      colaterais: true,
      perguntas: ['pista'],
      instrucao: 'Siga a pista até o tesouro escondido.',
      dica: 'Os botões em diagonal andam dois lados de uma vez. Nordeste = Norte + Leste.',
      curiosidade: 'Entre os pontos cardeais ficam os pontos colaterais: Nordeste, Sudeste, Sudoeste e Noroeste. Eles dividem o horizonte em partes menores e deixam a direção mais exata!',
      termosDesbloqueados: ['pontos-colaterais'],
      rodadas: 2, tesouroVisivel: false, destacar: 'rosa',
      vetores: [
        [{ dir: 'se', passos: 2 }], [{ dir: 'ne', passos: 2 }],
        [{ dir: 'so', passos: 2 }], [{ dir: 'no', passos: 2 }],
        [{ dir: 'se', passos: 3 }], [{ dir: 'ne', passos: 3 }],
        [{ dir: 'so', passos: 3 }], [{ dir: 'no', passos: 3 }]
      ]
    },
    {
      titulo: 'Diagonal e reta',
      colaterais: true,
      perguntas: ['ne', 'se', 'so', 'no'],
      instrucao: 'Siga a pista até o tesouro escondido.',
      dica: 'Junte as duas partes da pista. Use o botão em diagonal e depois o botão reto.',
      rodadas: 2, tesouroVisivel: false, destacar: 'rosa',
      vetores: [
        [{ dir: 'ne', passos: 2 }, { dir: 'n', passos: 1 }],
        [{ dir: 'se', passos: 1 }, { dir: 'e', passos: 2 }],
        [{ dir: 'so', passos: 2 }, { dir: 's', passos: 1 }],
        [{ dir: 'no', passos: 1 }, { dir: 'o', passos: 2 }],
        [{ dir: 'se', passos: 2 }, { dir: 'e', passos: 1 }],
        [{ dir: 'ne', passos: 1 }, { dir: 'e', passos: 2 }],
        [{ dir: 'so', passos: 1 }, { dir: 's', passos: 2 }],
        [{ dir: 'no', passos: 2 }, { dir: 'n', passos: 1 }]
      ]
    },
    {
      titulo: 'Bússola do Sol: amanhecer',
      intro: {
        icone: '☁️',
        titulo: 'Nublou!',
        texto: 'As nuvens esconderam a rosa dos ventos. Mas o Sol está nascendo! Use o Sol para descobrir as direções.'
      },
      colaterais: true, nuvem: true, sol: 'nascente',
      perguntas: ['n', 's', 'e', 'o'],
      perguntaTexto: 'O Sol está nascendo! Para qual lado fica o {dir} neste mapa?',
      instrucao: 'Siga a pista até o tesouro escondido.',
      dicaPergunta: 'Aponte o braço direito para onde o Sol nasce: ali é Leste. À sua frente fica o Norte.',
      dica: 'O Sol nasce a Leste. Com o braço direito para o Sol, o Norte está à sua frente. O Sul fica atrás.',
      curiosidade: 'O Sol nasce mais ou menos no lado Leste e se põe no lado Oeste. Se perder a bússola numa ilha, estique o braço direito para o Sol nascente: à frente fica o Norte!',
      termosDesbloqueados: ['orientacao-pelo-sol'],
      rodadas: 2, tesouroVisivel: false, destacar: 'sol',
      vetores: [
        [{ dir: 'n', passos: 2 }, { dir: 'e', passos: 1 }],
        [{ dir: 's', passos: 2 }, { dir: 'o', passos: 1 }],
        [{ dir: 'ne', passos: 2 }],
        [{ dir: 'so', passos: 2 }],
        [{ dir: 'n', passos: 1 }, { dir: 'e', passos: 2 }],
        [{ dir: 's', passos: 1 }, { dir: 'o', passos: 2 }],
        [{ dir: 'se', passos: 2 }],
        [{ dir: 'no', passos: 2 }]
      ]
    },
    {
      titulo: 'Bússola do Sol: entardecer',
      colaterais: true, nuvem: true, sol: 'poente',
      perguntas: ['s', 'n', 'e', 'o'],
      perguntaTexto: 'O Sol está se pondo! Para qual lado fica o {dir} neste mapa?',
      instrucao: 'Siga a pista até o tesouro escondido.',
      dicaPergunta: 'O Sol se põe a Oeste. Aponte o braço esquerdo para o Sol: à sua frente fica o Norte. O Sul fica atrás.',
      dica: 'O Sol se põe a Oeste. Com o braço esquerdo para o Sol, o Norte está à sua frente.',
      curiosidade: 'Ao entardecer, o Sol se põe no Oeste. Estique o braço esquerdo para onde ele se põe, e o Norte fica à sua frente. Um truque de marujo experiente!',
      rodadas: 2, tesouroVisivel: false, destacar: 'sol',
      vetores: [
        [{ dir: 'so', passos: 2 }, { dir: 'o', passos: 1 }],
        [{ dir: 'no', passos: 2 }, { dir: 'n', passos: 1 }],
        [{ dir: 'se', passos: 2 }, { dir: 's', passos: 1 }],
        [{ dir: 'ne', passos: 1 }, { dir: 'e', passos: 2 }],
        [{ dir: 'so', passos: 1 }, { dir: 's', passos: 2 }],
        [{ dir: 'no', passos: 1 }, { dir: 'o', passos: 2 }],
        [{ dir: 'se', passos: 1 }, { dir: 'e', passos: 2 }],
        [{ dir: 'ne', passos: 2 }, { dir: 'n', passos: 1 }]
      ]
    }
  ],

  curiosidades: [
    'Em um mapa, o Norte fica em cima só porque combinamos assim! O Norte aponta para o polo norte da Terra, não para o céu. Por isso a rosa dos ventos mostra sempre onde ele está.',
    'A Rosa dos Ventos nasceu na Grécia Antiga! Ela mostrava de onde sopravam os ventos no Mar Mediterrâneo e ajudava os navegantes a escolher o caminho.',
    'A bússola tem uma agulha que aponta para o Norte. Mas ela aponta o Norte Magnético, que muda de lugar bem devagar ao longo dos anos. Por isso os navegantes conferem o rumo sempre!',
    'No Brasil, os navegantes usam o Cruzeiro do Sul, um grupo de estrelas que ajuda a achar o Sul. Se você achar o Sul, o Norte fica do lado oposto!',
    'Entre os pontos cardeais ficam os pontos colaterais: Nordeste, Sudeste, Sudoeste e Noroeste. Eles dividem o horizonte em partes menores e deixam a direção mais exata!',
    'O Sol nasce mais ou menos no lado Leste e se põe no lado Oeste. Se perder a bússola numa ilha, estique o braço direito para o Sol nascente: à frente fica o Norte!',
    'Ao entardecer, o Sol se põe no Oeste. Estique o braço esquerdo para onde ele se põe, e o Norte fica à sua frente. Um truque de marujo experiente!'
  ],

  quiz: [
    {
      pergunta: 'Em qual direção o Sol nasce?',
      icone: '🌅',
      opcoes: [
        { texto: 'Oeste', icone: '⬅️' },
        { texto: 'Leste', icone: '➡️' },
        { texto: 'Norte', icone: '⬆️' },
        { texto: 'Sul', icone: '⬇️' }
      ],
      correta: 1,
      explicacao: 'O Sol nasce mais ou menos a Leste e se põe a Oeste.',
      dica: 'Pense no amanhecer: o Sol aparece no lado Leste.'
    },
    {
      pergunta: 'O que é o Nordeste?',
      icone: '↗️',
      opcoes: [
        { texto: 'Fica entre o Norte e o Leste', icone: '↗️' },
        { texto: 'Fica entre o Sul e o Oeste', icone: '↙️' },
        { texto: 'É o mesmo que o Norte', icone: '⬆️' },
        { texto: 'Fica entre o Sul e o Leste', icone: '↘️' }
      ],
      correta: 0,
      explicacao: 'Nordeste junta o Norte e o Leste. Ele é um ponto colateral.',
      dica: 'O nome mostra: Nor(te) + (L)este.'
    },
    {
      pergunta: 'Qual é a direção oposta ao Norte?',
      icone: '🧭',
      opcoes: [
        { texto: 'Leste', icone: '➡️' },
        { texto: 'Oeste', icone: '⬅️' },
        { texto: 'Nordeste', icone: '↗️' },
        { texto: 'Sul', icone: '⬇️' }
      ],
      correta: 3,
      explicacao: 'O Sul fica do lado oposto ao Norte.',
      dica: 'Olhe a rosa dos ventos: o Sul fica do lado contrário do N vermelho.'
    },
    {
      pergunta: 'Para que serve a rosa dos ventos?',
      icone: '🌬️',
      opcoes: [
        { texto: 'Para medir a temperatura', icone: '🌡️' },
        { texto: 'Para mostrar as direções', icone: '🧭' },
        { texto: 'Para contar os passos', icone: '👣' },
        { texto: 'Para dizer a hora', icone: '⏰' }
      ],
      correta: 1,
      explicacao: 'A rosa dos ventos mostra Norte, Sul, Leste, Oeste e os pontos colaterais.',
      dica: 'O capitão olha a rosa para saber para onde ir.'
    },
    {
      pergunta: 'Qual direção fica entre o Sul e o Oeste?',
      icone: '↙️',
      opcoes: [
        { texto: 'Noroeste', icone: '↖️' },
        { texto: 'Sudeste', icone: '↘️' },
        { texto: 'Sudoeste', icone: '↙️' },
        { texto: 'Nordeste', icone: '↗️' }
      ],
      correta: 2,
      explicacao: 'Sudoeste junta o Sul e o Oeste.',
      dica: 'O nome é Sul + Oeste.'
    }
  ]
});
