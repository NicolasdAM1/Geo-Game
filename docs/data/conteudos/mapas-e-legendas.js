/* Conteúdo pedagógico do jogo "Mapas e Legendas" (2º e 3º ano).
 * Tudo que a criança lê fica aqui. O código do jogo só interpreta estes dados.
 *
 * Mapa: grade de 12 colunas x 9 linhas (r = 0..8 de cima para baixo, c = 0..11 da esquerda
 * para a direita). Cada letra de `mapa.linhas` é um tipo de terreno (ver `terreno`).
 *
 * Tipos de nível (tipo):
 *  - 'vistas'         : escolher o desenho visto de cima (visão vertical) entre 2.
 *  - 'achar'          : ler a legenda e tocar no símbolo certo do mapa.
 *                       alvos: { id, celulas?: [[r,c]...], erroEspecifico? }
 *  - 'legenda-nome'   : arrastar o NOME para o espaço ao lado de cada símbolo.
 *  - 'legenda-simbolo': arrastar o SÍMBOLO para o espaço ao lado de cada nome.
 *  - 'rota'           : levar o capitão de `origem` até `destino` só pelo que a legenda permite.
 *                       metros: true → depois pergunta quantos metros tem a rota (escala).
 *  - 'comparar'       : duas rotas já desenhadas (passos: c=cima, b=baixo, e=esquerda, d=direita).
 */
GEO.registrarConteudo('mapas-e-legendas', {
  objetivo: 'Entender que o mapa mostra o lugar visto de cima e usar símbolos e legenda para ler o mapa.',
  instrucaoGeral: 'Vamos ler o mapa da Baía do Papagaio! Toque, arraste ou use o teclado. Setas movem, Enter escolhe.',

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
    casa:      { nome: 'Casa',            descricao: 'telhado vermelho visto de cima' },
    escola:    { nome: 'Escola',          descricao: 'prédio amarelo com bandeira' },
    hospital:  { nome: 'Hospital',        descricao: 'cruz branca em quadrado vermelho com a letra H' },
    porto:     { nome: 'Porto',           descricao: 'âncora azul' },
    ponte:     { nome: 'Ponte',           descricao: 'faixa de madeira atravessando a água' },
    estrada:   { nome: 'Estrada',         descricao: 'faixa cinza com tracinhos no meio' },
    ferrovia:  { nome: 'Ferrovia',        descricao: 'dois trilhos com travessas' },
    passagem:  { nome: 'Passagem do trem', descricao: 'estrada cruzando os trilhos' },
    rio:       { nome: 'Rio',             descricao: 'azul-claro com ondas compridas' },
    mar:       { nome: 'Mar',             descricao: 'azul-escuro com pontinhas brancas' },
    praia:     { nome: 'Praia',           descricao: 'areia amarela com pontinhos' },
    floresta:  { nome: 'Floresta',        descricao: 'verde com bolinhas de copas de árvores' },
    plantacao: { nome: 'Plantação',       descricao: 'amarelo com fileiras' },
    campo:     { nome: 'Campo',           descricao: 'grama' }
  },

  textos: {
    celula: 'Linha {r}, coluna {c}: {nome}',
    legendaTitulo: 'Legenda',
    legendaResumo: '📜 Legenda',
    bancoNomes: 'Nomes',
    bancoSimbolos: 'Símbolos',
    espacoNome: 'Solte o nome aqui',
    espacoNomeAria: 'Espaço para o nome do símbolo: {desc}',
    espacoSimboloAria: 'Espaço para o símbolo de {nome}',
    simboloAria: 'Símbolo: {desc}',
    jaPronto: 'Esse espaço já está pronto.',
    encaixouCerto: 'Isso! {nome} no lugar certo.',
    encaixouErrado: 'Esse não combina com esse espaço. Olhe bem o desenho!',
    achouUm: 'Achou: {nome}!',
    achouErrado: 'Esse é o símbolo de {nome}. Procure o de {alvo}.',
    achouRepetido: 'Esse você já achou. Procure o outro!',
    vistaErrada: 'Esse desenho mostra de lado. O passarinho olha de cima!',
    vistaCerta: 'Isso! Esse é o desenho visto de cima.',
    vistaCartaCima: 'Visto de cima (visão vertical)',
    vistaCartaLado: 'Visto de lado (visão oblíqua)',
    cartaRotulo: 'Desenho {n}',
    proximoDesenho: 'Próximo desenho ➜',
    ultimoDesenho: 'Terminei! ➜',
    passos: 'Quadradinhos andados: {n}',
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
    erroMetros: 'Ainda não. Conte os quadradinhos e some 100 por quadradinho.',
    perguntaCurta: 'Qual rota é a mais curta? Conte os pontinhos de cada uma.',
    opcaoRotaA: 'Rota A (linha cheia laranja)',
    opcaoRotaB: 'Rota B (linha tracejada roxa)',
    explicaCurta: 'A Rota {curta} tem {nc} quadradinhos e a Rota {longa} tem {nl}. A mais curta é a {curta}!',
    erroCurta: 'Quase! Conte os pontinhos de cada rota e compare.',
    perguntaMetrosCurta: 'A rota mais curta tem {n} quadradinhos. Quantos metros ela tem?',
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
      instrucao: 'Um passarinho voa bem alto. Toque no desenho que mostra como ele vê o lugar: de cima!',
      dica: 'O passarinho olha para baixo. De cima não se vê a porta nem a janela: só o topo das coisas.',
      termosDesbloqueados: ['visao-vertical', 'visao-obliqua'],
      curiosidade: 'Os mapas são feitos com fotos tiradas de aviões, drones e satélites. Lá do alto tudo parece pequeno e se vê de cima, como um passarinho vê!',
      rodadas: [
        {
          objeto: 'casa',
          pergunta: 'Como o passarinho vê a CASA lá de cima?',
          explicacao: 'De cima só dá para ver o telhado.',
          desc: {
            lado: 'casa vista de lado, com parede, porta, janelas e telhado inclinado',
            cima: 'casa vista de cima, só o telhado vermelho com uma linha no meio'
          }
        },
        {
          objeto: 'arvore',
          pergunta: 'E a ÁRVORE? Qual desenho é de cima?',
          explicacao: 'De cima, a árvore parece uma bola verde: é a copa.',
          desc: {
            lado: 'árvore vista de lado, com tronco marrom e copa verde',
            cima: 'árvore vista de cima, uma bola verde cheia de folhas'
          }
        },
        {
          objeto: 'carro',
          pergunta: 'E o CARRO? Qual desenho é de cima?',
          explicacao: 'De cima, o carro parece uma caixa comprida com vidros.',
          desc: {
            lado: 'carro visto de lado, com rodas e janelas',
            cima: 'carro visto de cima, uma caixa comprida com o vidro da frente e o de trás'
          }
        },
        {
          objeto: 'cena',
          pergunta: 'Agora a RUA toda! Qual desenho é de cima?',
          explicacao: 'Isso! Os mapas mostram o lugar assim, visto de cima.',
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
      legenda: 'todas',
      instrucao: 'Leia a legenda. Depois toque no mapa, no símbolo que ela mostra.',
      dica: 'Olhe a legenda ao lado: cada nome tem um desenho. Procure esse mesmo desenho no mapa!',
      termosDesbloqueados: ['mapa'],
      rodadas: [
        { texto: 'Onde fica o HOSPITAL? Toque no símbolo dele no mapa.', alvos: [{ id: 'hospital' }] },
        { texto: 'Onde fica a ESCOLA? Toque no símbolo dela no mapa.', alvos: [{ id: 'escola' }] },
        { texto: 'Onde fica o PORTO? Toque no símbolo dele no mapa.', alvos: [{ id: 'porto' }] },
        { texto: 'Onde fica a PONTE? Toque no símbolo dela no mapa.', alvos: [{ id: 'ponte' }] }
      ]
    },
    {
      titulo: 'Achar e combinar',
      tipo: 'achar',
      legenda: 'todas',
      instrucao: 'Ache dois símbolos, ou o que fica ao lado de outro. Use a legenda!',
      dica: 'Ache primeiro o símbolo que a pista cita. Depois olhe ao redor dele para ver o que está ao lado.',
      termosDesbloqueados: ['legenda'],
      curiosidade: 'Todo mapa tem legenda, até o de tesouro! Sem ela, ninguém sabe se aquele X marca um tesouro ou só um coqueiro.',
      rodadas: [
        { texto: 'Toque no HOSPITAL e na ESCOLA.', alvos: [{ id: 'hospital' }, { id: 'escola' }] },
        { texto: 'Toque na PONTE e no PORTO.', alvos: [{ id: 'ponte' }, { id: 'porto' }] },
        {
          texto: 'Toque na CASA que fica ao lado do Hospital.',
          alvos: [{ id: 'casa', celulas: [[2, 7]], erroEspecifico: 'Essa casa não fica ao lado do Hospital. Procure junto da cruz vermelha!' }]
        },
        {
          texto: 'Toque na PLANTAÇÃO que fica ao lado do Rio.',
          alvos: [{ id: 'plantacao', celulas: [[6, 5], [6, 6]], erroEspecifico: 'Essa plantação não está ao lado do Rio. Procure junto do azul!' }]
        }
      ]
    },
    {
      titulo: 'Completar a legenda',
      tipo: 'legenda-nome',
      itens: ['casa', 'escola', 'hospital', 'porto', 'ponte'],
      instrucao: 'Leve cada nome até o símbolo certo da legenda. Arraste, ou toque no nome e depois no espaço.',
      dica: 'Toque num espaço e veja onde o símbolo dele brilha no mapa. Isso ajuda a lembrar o nome!',
      termosDesbloqueados: ['simbolo-cartografico']
    },
    {
      titulo: 'Símbolo certo',
      tipo: 'legenda-simbolo',
      itens: ['rio', 'mar', 'floresta', 'plantacao', 'ferrovia'],
      instrucao: 'Agora ao contrário! Leve cada símbolo até o nome certo.',
      dica: 'Pense no desenho: ondas lembram água, bolinhas verdes são árvores e fileiras são plantação.',
      termosDesbloqueados: [],
      curiosidade: 'Em muitos mapas a água é azul e a floresta é verde. Mas é a legenda que sempre diz o que cada cor e cada desenho quer dizer.'
    },
    {
      titulo: 'Traçar a rota',
      tipo: 'rota',
      legenda: ['estrada', 'ferrovia', 'passagem', 'escola', 'porto'],
      origem: [0, 5],
      destino: [3, 9],
      instrucao: 'Leve o capitão da Escola até o Porto. Vá só pela estrada! Use as setas.',
      dica: 'Siga o caminho cinza. A ferrovia só pode ser cruzada na passagem do trem.',
      termosDesbloqueados: ['rota']
    },
    {
      titulo: 'Rota e escala',
      tipo: 'rota',
      metros: true,
      escala: true,
      legenda: ['estrada', 'ponte', 'rio', 'casa', 'hospital'],
      origem: [7, 1],
      destino: [2, 6],
      instrucao: 'Leve o capitão da Casa ao Hospital. Cruze o rio pela ponte. Depois conte os metros.',
      dica: 'A ponte fica no meio do mapa. Depois conte os quadradinhos: cada um vale 100 metros.',
      termosDesbloqueados: ['escala'],
      curiosidade: 'A escala mostra quanto o mapa foi diminuído. Se 1 quadradinho vale 100 metros, ele cabe 10 vezes em 1 quilômetro.'
    },
    {
      titulo: 'Qual é mais curta?',
      tipo: 'comparar',
      escala: true,
      legenda: ['estrada', 'ponte', 'rio', 'casa', 'porto'],
      origem: [7, 1],
      destino: [3, 9],
      rotas: {
        A: 'ecccc' + 'ddddddddd',
        B: 'ddd' + 'cccc' + 'ddddd'
      },
      instrucao: 'Duas rotas levam da Casa ao Porto. Qual é a mais curta? Conte os pontinhos.',
      dica: 'Cada pontinho é um quadradinho. Conte os pontinhos de cada rota. Quem tem menos é a mais curta.',
      termosDesbloqueados: []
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
