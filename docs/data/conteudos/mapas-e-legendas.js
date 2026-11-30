/* Conteúdo pedagógico do jogo "Mapas e Legendas" (2º e 3º ano).
 * Tudo que a criança lê fica aqui. O código do jogo só interpreta estes dados.
 *
 * Mapa: grade de 12 colunas x 9 linhas (r = 0..8 de cima para baixo, c = 0..11 da esquerda
 * para a direita). Cada letra de `mapa.linhas` é um tipo de terreno (ver `terreno`).
 *
 * Tipos de nível (tipo):
 *  - 'vistas'         : escolher, entre 3 desenhos, o do objeto visto de cima (visão vertical).
 *                       rodadas: lista maior; `quantidade` são sorteadas a cada partida.
 *  - 'achar'          : ler a legenda e tocar no símbolo certo do mapa.
 *                       alvos: { id, celulas?: [[r,c]...], erroEspecifico? }; `quantidade` rodadas sorteadas.
 *  - 'legenda-nome'   : arrastar o NOME para o espaço ao lado de cada símbolo.
 *  - 'legenda-simbolo': arrastar o SÍMBOLO para o espaço ao lado de cada nome.
 *                       itens: conjunto possível; `quantidade` são sorteados a cada partida.
 *  - 'rota'           : levar o capitão de `origem` até `destino` só pelo que a legenda permite.
 *                       rotas: [{ origem, destino, texto, dica }] (`quantidade` sorteadas; pares
 *                       sem caminho são descartados no carregamento).
 *                       metros: true → depois de cada rota pergunta quantos metros ela tem (escala).
 *  - 'comparar'       : pares de rotas já desenhadas (passos: c=cima, b=baixo, e=esquerda, d=direita).
 *                       pares: [{ origem, destino, A, B, texto }]; uma rodada sempre tem rotas iguais.
 */
GEO.registrarConteudo('mapas-e-legendas', {
  objetivo: 'Entender que o mapa mostra o lugar visto de cima e usar símbolos e legenda para ler o mapa.',
  instrucaoGeral: 'Vamos ler o mapa da Baía do Papagaio! Toque, arraste ou use o teclado. Setas movem, Enter escolhe.',

  abertura: {
    texto: 'Vamos ler o mapa da Baía do Papagaio, um lugar com porto, ponte, escola e muito mais!',
    passos: [
      { icone: '🐦', texto: 'O mapa mostra o lugar visto de cima.' },
      { icone: '📜', texto: 'A legenda diz o que cada símbolo é.' },
      { icone: '🧭', texto: 'Trace rotas pela estrada, sem sair dela.' }
    ]
  },

  mapa: {
    descricao: 'Mapa visto de cima de uma cidade na beira do mar, com um rio, uma ponte, uma ferrovia, o porto, a escola, o hospital, casas, floresta e plantações.',
    metrosPorQuadrado: 100,
    linhas: [
      'FFFFgSgCCAMM',
      'TTTTTXTTTTMM',
      'FFFFgEHCCAMM',
      'EEEEEEEEEOMM',
      'BRRREgRRRRMM',
      'EggRBRRggAMM',
      'ELLgELLLLAMM',
      'ECEEEgLLLAMM',
      'ggFFgggLLAMM'
    ]
  },

  // letra do mapa → símbolo da legenda
  terreno: {
    M: 'mar', A: 'praia', R: 'rio', F: 'floresta', L: 'plantacao', g: 'campo',
    E: 'estrada', B: 'ponte', T: 'ferrovia', X: 'passagem',
    C: 'casa', S: 'escola', H: 'hospital', O: 'porto'
  },

  // Ordem em que a legenda completa aparece
  ordemLegenda: ['casa', 'escola', 'hospital', 'porto', 'ponte', 'estrada', 'ferrovia', 'passagem', 'rio', 'mar', 'praia', 'floresta', 'plantacao'],

  simbolos: {
    casa:      { nome: 'Casa',            como: 'uma Casa',           descricao: 'telhado vermelho visto de cima',                  pista: 'o telhado vermelho da Casa' },
    escola:    { nome: 'Escola',          como: 'a Escola',           descricao: 'prédio amarelo com bandeira',                     pista: 'o prédio amarelo da Escola' },
    hospital:  { nome: 'Hospital',        como: 'o Hospital',         descricao: 'cruz branca em quadrado vermelho com a letra H',  pista: 'a cruz do Hospital' },
    porto:     { nome: 'Porto',           como: 'o Porto',            descricao: 'âncora azul',                                     pista: 'a âncora do Porto' },
    ponte:     { nome: 'Ponte',           como: 'uma Ponte',          descricao: 'faixa de madeira atravessando a água',            pista: 'a faixa de madeira da Ponte' },
    estrada:   { nome: 'Estrada',         como: 'a Estrada',          descricao: 'faixa cinza com tracinhos no meio',               pista: 'a faixa cinza da Estrada' },
    ferrovia:  { nome: 'Ferrovia',        como: 'a Ferrovia',         descricao: 'dois trilhos com travessas',                      pista: 'os dois trilhos da Ferrovia' },
    passagem:  { nome: 'Passagem do trem', como: 'a Passagem do trem', descricao: 'estrada cruzando os trilhos',                    pista: 'a estrada cruzando os trilhos' },
    rio:       { nome: 'Rio',             como: 'o Rio',              descricao: 'azul-claro com ondas compridas',                  pista: 'o azul-claro com ondas do Rio' },
    mar:       { nome: 'Mar',             como: 'o Mar',              descricao: 'azul-escuro com pontinhas brancas',               pista: 'o azul-escuro do Mar' },
    praia:     { nome: 'Praia',           como: 'a Praia',            descricao: 'areia amarela com pontinhos',                     pista: 'a areia com pontinhos da Praia' },
    floresta:  { nome: 'Floresta',        como: 'a Floresta',         descricao: 'verde com bolinhas de copas de árvores',          pista: 'as bolinhas verdes da Floresta' },
    plantacao: { nome: 'Plantação',       como: 'uma Plantação',      descricao: 'amarelo com fileiras',                            pista: 'as fileiras amarelas da Plantação' },
    campo:     { nome: 'Campo',           como: 'o Campo',            descricao: 'grama',                                           pista: 'a grama do Campo' }
  },

  textos: {
    celula: 'Linha {r}, coluna {c}: {nome}',
    legendaTitulo: 'Legenda',
    legendaResumo: '📜 Legenda',
    verMapa: '🗺️ Ver o mapa',
    bancoNomes: 'Nomes',
    bancoSimbolos: 'Símbolos',
    espacoNome: 'Solte o nome aqui',
    espacoNomeAria: 'Espaço para o nome do símbolo: {desc}',
    espacoSimboloAria: 'Espaço para o símbolo de {nome}',
    simboloAria: 'Símbolo: {desc}',
    jaPronto: 'Esse espaço já está pronto.',
    encaixouCerto: 'Isso! {nome} no lugar certo.',
    encaixouErradoNome: 'Ali o desenho é {desc}. O nome {nome} não combina. Olhe bem o desenho!',
    encaixouErradoSimbolo: 'Esse símbolo é {desc}. Não é o de {nome}. Olhe bem o desenho!',
    achouUm: 'Achou: {nome}!',
    achouErrado: 'Esse símbolo é {como}. Procure {pista} na legenda.',
    achouRepetido: 'Esse você já achou. Procure o outro!',
    achouMesmoTipo: 'Esse também é {como}, mas não é o que a pista pede. Leia a pista de novo!',
    vistaErrada: 'Esse desenho mostra de lado. O passarinho olha de cima!',
    vistaOutro: 'Esse desenho é visto de cima, mas mostra {outro}. Procure {este}!',
    vistaCerta: 'Isso! Esse é o desenho visto de cima.',
    vistaCartaCima: 'Visto de cima (visão vertical)',
    vistaCartaLado: 'Visto de lado (visão oblíqua)',
    vistaCartaOutro: 'Visto de cima, mas é {outro}',
    cartaRotulo: 'Desenho {n}',
    proximoDesenho: 'Próximo desenho ➜',
    ultimoDesenho: 'Terminei! ➜',
    passos: 'Quadradinhos: {n}',
    passosFim: 'Quadradinhos: {n} (o mais curto tem {o})',
    passosFimOtimo: 'Quadradinhos: {n} (o caminho mais curto!)',
    posicao: 'Capitão na linha {r}, coluna {c}.',
    cima: 'Ir para cima', baixo: 'Ir para baixo', esquerda: 'Ir para a esquerda', direita: 'Ir para a direita',
    desfazer: '↩ Desfazer', recomecar: '🔄 Recomeçar',
    chegou: 'Chegou! Rota completa.',
    chegouMaisLonga: 'Chegou! Mas existe um caminho mais curto. Quer tentar de novo depois?',
    voltou: 'Voltando um passo.',
    escalaLegenda: '= 100 metros (1 quadradinho)',
    perguntaMetros: 'Sua rota tem {n} quadradinhos. Cada quadradinho vale 100 metros. Quantos metros são?',
    opcaoMetros: '{m} metros',
    explicaMetros: 'Contando de 100 em 100, {n} quadradinhos dão {m} metros.',
    perguntaCurta: 'Qual rota é a mais curta? Conte os pontinhos de cada uma.',
    opcaoRotaA: '🟠 Rota A',
    opcaoRotaB: '🟣 Rota B',
    opcaoIguais: '🟰 Iguais',
    explicaCurta: 'A Rota {curta} tem {nc} quadradinhos e a Rota {longa} tem {nl}. A mais curta é a {curta}!',
    explicaIguais: 'As duas rotas têm {n} quadradinhos. Elas são do mesmo tamanho!',
    perguntaMetrosCurta: 'A rota mais curta tem {n} quadradinhos. Quantos metros ela tem?',
    perguntaMetrosIguais: 'Cada rota tem {n} quadradinhos. Quantos metros tem cada uma?',
    legendaRotasA: 'Rota A: linha cheia laranja',
    legendaRotasB: 'Rota B: linha tracejada roxa',
    mapaAria: 'Mapa da Baía do Papagaio, visto de cima.'
  },

  // O que acontece quando a criança tenta pisar onde não pode (letras do mapa)
  msgsRota: {
    R: 'Isso é um rio! Só dá para atravessar pela ponte.',
    M: 'Isso é o mar! O capitão não anda sobre as ondas.',
    T: 'É a ferrovia! Só dá para cruzar na passagem do trem.',
    F: 'É uma floresta. Siga pela estrada!',
    L: 'É uma plantação. Siga pela estrada!',
    A: 'É a praia. Siga pela estrada!',
    g: 'Aqui não tem estrada. Procure o caminho cinza!',
    C: 'É uma casa. Siga pela estrada!',
    S: 'Essa não é a escola do destino. Siga pela estrada!',
    H: 'Esse não é o destino. Siga pela estrada!',
    O: 'Esse não é o destino. Siga pela estrada!',
    borda: 'O mapa termina aqui. Vá para o outro lado!'
  },

  niveis: [
    {
      titulo: 'Visto de cima',
      tipo: 'vistas',
      quantidade: 4,
      instrucao: 'Um passarinho voa bem alto. Toque no desenho que mostra como ele vê o lugar: de cima!',
      dica: 'O passarinho olha para baixo. De cima não se vê a porta nem a janela: só o topo das coisas.',
      termosDesbloqueados: ['visao-vertical', 'visao-obliqua'],
      curiosidade: 'Os mapas são feitos com fotos tiradas de aviões, drones e satélites. Lá do alto tudo parece pequeno e se vê de cima, como um passarinho vê!',
      rodadas: [
        {
          objeto: 'casa', rotulo: 'a casa', evitar: ['escola'],
          pergunta: 'Como o passarinho vê a CASA lá de cima?',
          explicacao: 'De cima só dá para ver o telhado.',
          dica: 'De cima não se vê a porta nem as janelas da casa: só o telhado.',
          desc: {
            lado: 'casa vista de lado, com parede, porta, janelas e telhado inclinado',
            cima: 'casa vista de cima, só o telhado vermelho com uma linha no meio'
          }
        },
        {
          objeto: 'arvore', rotulo: 'a árvore',
          pergunta: 'E a ÁRVORE? Qual desenho é de cima?',
          explicacao: 'De cima, a árvore parece uma bola verde: é a copa.',
          dica: 'Lá do alto o tronco fica escondido. Só se vê a copa cheia de folhas.',
          desc: {
            lado: 'árvore vista de lado, com tronco marrom e copa verde',
            cima: 'árvore vista de cima, uma bola verde cheia de folhas'
          }
        },
        {
          objeto: 'carro', rotulo: 'o carro', evitar: ['barco'],
          pergunta: 'E o CARRO? Qual desenho é de cima?',
          explicacao: 'De cima, o carro parece uma caixa comprida com vidros.',
          dica: 'De cima as rodas quase não aparecem. Vê-se o teto e os vidros.',
          desc: {
            lado: 'carro visto de lado, com rodas e janelas',
            cima: 'carro visto de cima, uma caixa comprida com o vidro da frente e o de trás'
          }
        },
        {
          objeto: 'barco', rotulo: 'o barco', evitar: ['carro'],
          pergunta: 'E o BARCO no mar? Qual desenho é de cima?',
          explicacao: 'De cima, o barco parece uma gota comprida, com a ponta na frente.',
          dica: 'De cima não se vê a vela de lado. O barco parece uma gota comprida boiando na água.',
          desc: {
            lado: 'barco visto de lado, com casco vermelho e vela branca',
            cima: 'barco visto de cima, um casco comprido e pontudo na água azul'
          }
        },
        {
          objeto: 'ponte', rotulo: 'a ponte', evitar: ['barco'],
          pergunta: 'E a PONTE sobre o rio? Qual desenho é de cima?',
          explicacao: 'De cima, a ponte é uma faixa de madeira atravessando a água.',
          dica: 'De cima a ponte parece uma faixa que atravessa o rio de um lado ao outro.',
          desc: {
            lado: 'ponte vista de lado, com pilares dentro do rio',
            cima: 'ponte vista de cima, uma faixa de madeira atravessando o rio'
          }
        },
        {
          objeto: 'escola', rotulo: 'a escola', evitar: ['casa'],
          pergunta: 'E a ESCOLA? Qual desenho é de cima?',
          explicacao: 'De cima só se vê o telhado da escola, com a bandeirinha.',
          dica: 'De cima não se vê a porta. Procure o telhado amarelo com a bandeirinha.',
          desc: {
            lado: 'escola vista de lado, com porta, janelas e bandeira',
            cima: 'escola vista de cima, um telhado amarelo com uma bandeirinha vermelha'
          }
        },
        {
          objeto: 'cena', rotulo: 'a rua toda', evitar: [],
          pergunta: 'Agora a RUA toda! Qual desenho é de cima?',
          explicacao: 'Isso! Os mapas mostram o lugar assim, visto de cima.',
          dica: 'Procure o desenho onde só aparecem os topos: o telhado, a copa e o carro na pista.',
          desc: {
            lado: 'rua vista de lado, com casa, árvore e carro de frente',
            cima: 'rua vista de cima, com o telhado da casa, a copa da árvore e o carro na pista'
          }
        }
      ]
    },
    {
      titulo: 'Ler a legenda',
      tipo: 'achar',
      quantidade: 4,
      legenda: ['casa', 'escola', 'hospital', 'porto', 'ponte', 'ferrovia', 'passagem', 'plantacao'],
      instrucao: 'Leia a legenda. Depois toque no mapa, no símbolo que ela mostra.',
      dica: 'Olhe a legenda: cada nome tem um desenho. Procure esse mesmo desenho no mapa!',
      termosDesbloqueados: ['mapa'],
      rodadas: [
        { texto: 'Onde fica o HOSPITAL? Toque no símbolo dele no mapa.', alvos: [{ id: 'hospital' }], dica: 'Na legenda, o Hospital é uma cruz branca num quadrado vermelho. Procure essa cruz no mapa.' },
        { texto: 'Onde fica a ESCOLA? Toque no símbolo dela no mapa.', alvos: [{ id: 'escola' }], dica: 'Na legenda, a Escola é um prédio amarelo com uma bandeirinha. Procure no mapa.' },
        { texto: 'Onde fica o PORTO? Toque no símbolo dele no mapa.', alvos: [{ id: 'porto' }], dica: 'O Porto é uma âncora azul. Ele fica na beira do mar.' },
        { texto: 'Onde fica a PONTE? Toque no símbolo dela no mapa.', alvos: [{ id: 'ponte' }], dica: 'A Ponte é uma faixa de madeira. Ela atravessa a água do rio.' },
        { texto: 'Toque em uma CASA no mapa.', alvos: [{ id: 'casa' }], dica: 'A Casa é um quadradinho com telhado vermelho visto de cima.' },
        { texto: 'Onde passa a FERROVIA? Toque no símbolo dela no mapa.', alvos: [{ id: 'ferrovia' }], dica: 'A Ferrovia tem dois trilhos com travessas de madeira, como uma escada deitada.' },
        { texto: 'Onde a estrada cruza os trilhos? Toque na PASSAGEM DO TREM.', alvos: [{ id: 'passagem' }], dica: 'A Passagem do trem é uma estrada cruzando os trilhos. Só tem uma no mapa!' },
        { texto: 'Onde tem PLANTAÇÃO? Toque no símbolo dela no mapa.', alvos: [{ id: 'plantacao' }], dica: 'A Plantação é amarela, com fileiras como as de uma horta.' }
      ]
    },
    {
      titulo: 'Achar e combinar',
      tipo: 'achar',
      quantidade: 3,
      legenda: ['casa', 'escola', 'hospital', 'porto', 'ponte', 'ferrovia', 'plantacao', 'rio'],
      instrucao: 'Ache dois símbolos, ou o que fica perto de outro. Use a legenda!',
      dica: 'Ache primeiro o símbolo que a pista cita. Depois olhe ao redor dele.',
      termosDesbloqueados: ['legenda'],
      curiosidade: 'Todo mapa tem legenda, até o de tesouro! Sem ela, ninguém sabe se aquele X marca um tesouro ou só um coqueiro.',
      rodadas: [
        { texto: 'Toque no HOSPITAL e na ESCOLA.', alvos: [{ id: 'hospital' }, { id: 'escola' }], dica: 'Procure a cruz vermelha e o prédio amarelo com bandeira. Toque em um de cada vez.' },
        { texto: 'Toque na PONTE e no PORTO.', alvos: [{ id: 'ponte' }, { id: 'porto' }], dica: 'A ponte é uma faixa de madeira. O porto é a âncora azul, perto do mar.' },
        {
          texto: 'Toque na CASA que fica ao lado do Hospital.',
          alvos: [{ id: 'casa', celulas: [[2, 7]], erroEspecifico: 'Essa casa não fica ao lado do Hospital. Procure junto da cruz vermelha!' }],
          dica: 'Ache primeiro a cruz vermelha do Hospital. A casa certa está colada nele.'
        },
        {
          texto: 'Toque na PLANTAÇÃO que fica ao lado do Rio.',
          alvos: [{ id: 'plantacao', celulas: [[6, 5], [6, 6]], erroEspecifico: 'Essa plantação não está ao lado do Rio. Procure junto do azul!' }],
          dica: 'Ache o Rio, o azul com ondas. A plantação certa fica logo abaixo dele.'
        },
        {
          texto: 'Toque na CASA que fica mais perto do Porto.',
          alvos: [{ id: 'casa', celulas: [[2, 8]], erroEspecifico: 'Essa casa não é a mais perto do Porto. Ache a âncora e veja qual casa está mais perto!' }],
          dica: 'Ache a âncora do Porto. Entre as casas, qual está quase encostada nela?'
        },
        {
          texto: 'Toque na PONTE que fica mais perto da Escola.',
          alvos: [{ id: 'ponte', celulas: [[5, 4]], erroEspecifico: 'Essa ponte é a mais longe da Escola. Ache o prédio amarelo e veja qual ponte está mais perto!' }],
          dica: 'Ache a Escola, o prédio amarelo com bandeira. Há duas pontes: qual está mais perto dela?'
        },
        {
          texto: 'Toque no que fica logo ao NORTE do Hospital, bem em cima dele.',
          alvos: [{ id: 'ferrovia', celulas: [[1, 6]], erroEspecifico: 'Essa ferrovia não está logo em cima do Hospital. O norte é para cima, onde aponta o N da rosa dos ventos!' }],
          dica: 'O norte fica para cima no mapa. Ache o Hospital e olhe o quadradinho logo acima dele.'
        }
      ]
    },
    {
      titulo: 'Completar a legenda',
      tipo: 'legenda-nome',
      quantidade: 5,
      itens: ['casa', 'escola', 'hospital', 'porto', 'ponte', 'estrada', 'passagem', 'ferrovia'],
      instrucao: 'Leve cada nome até o símbolo certo da legenda. Arraste, ou toque no nome e depois no espaço.',
      dica: 'Toque num espaço e veja onde o símbolo dele brilha no mapa. Isso ajuda a lembrar o nome!',
      termosDesbloqueados: ['simbolo-cartografico']
    },
    {
      titulo: 'Símbolo certo',
      tipo: 'legenda-simbolo',
      quantidade: 5,
      itens: ['rio', 'mar', 'praia', 'floresta', 'plantacao', 'ferrovia', 'estrada', 'passagem'],
      instrucao: 'Agora ao contrário! Leve cada símbolo até o nome certo.',
      dica: 'Pense no desenho: ondas lembram água, bolinhas verdes são árvores e fileiras são plantação.',
      termosDesbloqueados: [],
      curiosidade: 'Em muitos mapas a água é azul e a floresta é verde. Mas é a legenda que sempre diz o que cada cor e cada desenho quer dizer.'
    },
    {
      titulo: 'Traçar a rota',
      tipo: 'rota',
      quantidade: 2,
      legendaBase: ['estrada', 'ferrovia', 'passagem'],
      instrucao: 'Leve o capitão até o X, só pela estrada! Use as setas, os botões ou toque no quadradinho vizinho.',
      dica: 'Siga o caminho cinza. A ferrovia só pode ser cruzada na passagem do trem.',
      termosDesbloqueados: ['rota'],
      rotas: [
        { origem: [0, 5], destino: [3, 9], texto: 'Leve o capitão da Escola até o Porto. Vá só pela estrada!', dica: 'Da Escola, desça pela passagem do trem. Depois siga a estrada para a direita, até a âncora.' },
        { origem: [2, 7], destino: [0, 5], texto: 'Leve o capitão da Casa ao lado do Hospital até a Escola. Vá só pela estrada!', dica: 'Saia da casa pela estrada de baixo, vá para a esquerda e suba pela passagem do trem.' },
        { origem: [2, 6], destino: [3, 9], texto: 'Leve o capitão do Hospital até o Porto. Vá só pela estrada!', dica: 'Saia do Hospital para baixo, até a estrada grande. Depois vá para a direita.' },
        { origem: [3, 9], destino: [0, 5], texto: 'Agora volte: leve o capitão do Porto até a Escola. Vá só pela estrada!', dica: 'Volte pela estrada para a esquerda. Suba pela passagem do trem, onde a estrada cruza os trilhos.' }
      ]
    },
    {
      titulo: 'Rota e escala',
      tipo: 'rota',
      metros: true,
      escala: true,
      quantidade: 2,
      legendaBase: ['estrada', 'ponte', 'rio'],
      instrucao: 'Leve o capitão até o X. Cruze o rio pela ponte. Depois conte os metros.',
      dica: 'A ponte fica no meio do mapa. Depois conte os quadradinhos: cada um vale 100 metros.',
      termosDesbloqueados: ['escala'],
      curiosidade: 'A escala mostra quanto o mapa foi diminuído. Se 1 quadradinho vale 100 metros, ele cabe 10 vezes em 1 quilômetro.',
      rotas: [
        { origem: [7, 1], destino: [2, 6], texto: 'Leve o capitão da Casa ao Hospital. Cruze o rio pela ponte. Depois conte os metros.', dica: 'Siga a estrada até a ponte, atravesse o rio e vá até a estrada grande. O Hospital fica logo acima.' },
        { origem: [7, 1], destino: [0, 5], texto: 'Leve o capitão da Casa até a Escola. Cruze o rio pela ponte. Depois conte os metros.', dica: 'Atravesse a ponte, siga a estrada grande e suba pela passagem do trem até a Escola.' },
        { origem: [7, 1], destino: [3, 9], texto: 'Leve o capitão da Casa até o Porto. Cruze o rio pela ponte. Depois conte os metros.', dica: 'Atravesse a ponte e siga a estrada grande para a direita, até a âncora do Porto.' },
        { origem: [0, 5], destino: [7, 1], texto: 'Leve o capitão da Escola até a Casa lá embaixo. Cruze o rio pela ponte. Depois conte os metros.', dica: 'Desça pela passagem do trem, siga a estrada grande, atravesse a ponte e vá até a casa.' }
      ]
    },
    {
      titulo: 'Qual é mais curta?',
      tipo: 'comparar',
      escala: true,
      quantidade: 3,
      legenda: ['estrada', 'ponte', 'rio', 'casa'],
      instrucao: 'Duas rotas levam ao mesmo lugar. Qual é a mais curta? Conte os pontinhos.',
      dica: 'Cada pontinho é um quadradinho. Conte os pontinhos de cada rota. Quem tem menos é a mais curta. Se der igual, são do mesmo tamanho!',
      termosDesbloqueados: [],
      pares: [
        { origem: [7, 1], destino: [3, 9], texto: 'Duas rotas levam da Casa ao Porto. Qual é a mais curta? Conte os pontinhos.', A: 'e' + 'cccc' + 'ddddddddd', B: 'ddd' + 'cccc' + 'ddddd' },
        { origem: [7, 1], destino: [2, 6], texto: 'Duas rotas levam da Casa ao Hospital. Qual é a mais curta? Conte os pontinhos.', A: 'e' + 'cccc' + 'dddddd' + 'c', B: 'ddd' + 'cccc' + 'dd' + 'c' },
        { origem: [7, 1], destino: [0, 5], texto: 'Duas rotas levam da Casa à Escola. Qual é a mais curta? Conte os pontinhos.', A: 'e' + 'cccc' + 'ddddd' + 'ccc', B: 'ddd' + 'cccc' + 'd' + 'ccc' },
        { origem: [7, 1], destino: [3, 3], texto: 'Duas rotas levam da Casa até o X, na estrada. Qual é a mais curta? Conte os pontinhos.', A: 'e' + 'cccc' + 'ddd', B: 'ddd' + 'cccc' + 'e' }
      ]
    }
  ],

  curiosidades: [
    'Os mapas são feitos com fotos tiradas de aviões, drones e satélites. Lá do alto tudo parece pequeno e se vê de cima, como um passarinho vê!',
    'Todo mapa tem legenda, até o de tesouro! Sem ela, ninguém sabe se aquele X marca um tesouro ou só um coqueiro.',
    'A escala mostra quanto o mapa foi diminuído. Se 1 quadradinho vale 100 metros, ele cabe 10 vezes em 1 quilômetro.'
  ],

  quiz: [
    {
      pergunta: 'Como um passarinho voando bem alto vê a cidade?',
      icone: '🐦',
      opcoes: [
        { texto: 'De frente, como numa foto', icone: '📷' },
        { texto: 'De cima, olhando para baixo', icone: '⬇️' },
        { texto: 'De baixo, olhando para cima', icone: '⬆️' }
      ],
      correta: 1,
      explicacao: 'Os mapas mostram o lugar visto de cima.',
      dica: 'Pense em um passarinho lá no alto, olhando para o chão.'
    },
    {
      pergunta: 'Para que serve a legenda de um mapa?',
      icone: '📜',
      opcoes: [
        { texto: 'Para explicar o que cada símbolo quer dizer', icone: '🔎' },
        { texto: 'Para dizer que horas são', icone: '⏰' },
        { texto: 'Para pintar o mapa', icone: '🎨' }
      ],
      correta: 0,
      explicacao: 'A legenda diz o que cada símbolo e cada cor significam.',
      dica: 'Ela fica ao lado do mapa e mostra um desenho com o nome dele.'
    },
    {
      pergunta: 'Que lugar este símbolo mostra no mapa?',
      icone: '<svg viewBox="0 0 40 40" width="64" height="64" aria-hidden="true"><use href="#s-porto"/></svg>',
      opcoes: [
        { texto: 'Hospital', icone: '🏥' },
        { texto: 'Escola', icone: '🏫' },
        { texto: 'Porto', icone: '⚓' }
      ],
      correta: 2,
      explicacao: 'A âncora é o símbolo do porto, onde os barcos ficam.',
      dica: 'A âncora segura os barcos na água.'
    },
    {
      pergunta: 'O que é uma rota?',
      icone: '🛣️',
      opcoes: [
        { texto: 'O caminho escolhido para ir de um lugar a outro', icone: '🧭' },
        { texto: 'O nome de um rio', icone: '🏞️' },
        { texto: 'Um tipo de casa', icone: '🏠' }
      ],
      correta: 0,
      explicacao: 'No mapa, podemos traçar a rota e seguir cada passo.',
      dica: 'É o caminho que o capitão faz da Casa até o Porto.'
    },
    {
      pergunta: 'No mapa, 1 quadradinho vale 100 metros. Uma rota tem 5 quadradinhos. Quantos metros ela tem?',
      icone: '📏',
      opcoes: [
        { texto: '50 metros', icone: '5️⃣' },
        { texto: '500 metros', icone: '🏁' },
        { texto: '105 metros', icone: '➕' }
      ],
      correta: 1,
      explicacao: 'Contando de 100 em 100: 100, 200, 300, 400, 500.',
      dica: 'Conte de 100 em 100, cinco vezes.'
    }
  ],

  mensagens: {
    acerto: ['Muito bem, cartógrafo!', 'Isso aí! Você leu o mapa direitinho!', 'Arrr, que beleza!', 'Mandou bem, marujo!'],
    erro: ['Quase! Olhe a legenda de novo.', 'Ainda não, mas você consegue!', 'Sem problema! Vamos tentar outra vez.', 'Respire fundo e olhe o mapa com calma!']
  }
});
