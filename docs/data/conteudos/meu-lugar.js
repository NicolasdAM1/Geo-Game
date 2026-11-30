/* Conteúdo pedagógico do jogo "Meu Lugar" (1º e 2º ano).
 * Tudo que a criança lê fica aqui. O código do jogo só interpreta estes dados.
 *
 * Tabuleiro: 5 colunas (c = 0..4, da esquerda para a direita) e 4 linhas
 * (r = 0..3, de cima para baixo). dir do capitão: 'cima' | 'direita' | 'baixo' | 'esquerda'.
 *
 * Tipos de nível (modo):
 *  - 'toque'  : a criança toca no lugar certo. As rodadas são SORTEADAS pelo código a partir de `gerar`.
 *  - 'montar' : a criança coloca lugares no mapa seguindo pistas (qualquer célula que cumpra vale).
 *               `rodadas` é uma lista maior; o jogo sorteia `quantidade` delas (só as que não têm beco sem saída).
 *               pista = { rel: 'direita'|'esquerda'|'perto'|'longe', ref: id }
 *  - 'andar'  : a criança dá as ordens ao capitão (frente / esquerda / direita) até o destino.
 *
 * `gerar` = lista de blocos. Cada bloco gera `quantidade` rodadas:
 *   { tipo: 'toque', quantidade, perguntas: [pergunta...], direcoes: ['cima'...], numItens: [2, 3], reserva: [rodada fixa...] }
 *       pergunta = { lado?: 'frente'|'tras'|'direita'|'esquerda', ordem?: 'perto'|'longe' } (sempre em relação ao capitão).
 *       O código sorteia capitão e lugares e só aceita a rodada se a resposta for única e sem dúvida
 *       (lado: lugares na mesma linha/coluna do capitão; ordem: diferença de pelo menos 2 quadradinhos).
 *       Se não achar em 80 tentativas, usa uma das rodadas de `reserva`.
 *   { tipo: 'andar', quantidade, trechos: n, frente: [min, max], reserva: [rodada fixa...] }
 *       O código sorteia início e direção, sorteia a rota (frente n, vira, frente n...), simula a caminhada e
 *       põe o destino na célula final, mais 1 ou 2 lugares fora do caminho.
 * luva: true mostra a bandeirinha 🚩 na mão direita do capitão (também em apoio 'luva').
 * apoio: 'completo' (rótulos frente/trás/esquerda/direita) | 'luva' (só a bandeirinha na mão direita) | 'nenhum'
 * modal: true abre o aviso "Vamos!" no começo do nível (só quando a mecânica muda).
 */
GEO.registrarConteudo('meu-lugar', {
  objetivo: 'Usar perto, longe, direita e esquerda para se achar no seu lugar.',
  instrucaoGeral: 'Vamos passear pelo bairro! Toque nos lugares. No teclado, use as setas e o Enter.',

  abertura: {
    titulo: 'Meu Lugar',
    texto: 'Vamos passear pelo bairro com o capitão! Para achar o caminho, a gente usa perto, longe, direita e esquerda.',
    passos: [
      { icone: '👆', texto: 'Toque no lugar certo do mapa.' },
      { icone: '🧩', texto: 'Arraste um lugar para montar o bairro.' },
      { icone: '🚶', texto: 'Dê ordens e veja o capitão andar.' }
    ],
    botao: 'Vamos!'
  },

  lugares: {
    casa:    { emoji: '🏠', nome: 'Casa',            de: 'da Casa',            artigo: 'a' },
    escola:  { emoji: '🏫', nome: 'Escola',          de: 'da Escola',          artigo: 'a' },
    praca:   { emoji: '⛲', nome: 'Praça',           de: 'da Praça',           artigo: 'a' },
    padaria: { emoji: '🥖', nome: 'Padaria',         de: 'da Padaria',         artigo: 'a' },
    posto:   { emoji: '🏥', nome: 'Posto de Saúde',  de: 'do Posto de Saúde',  artigo: 'o' },
    arvore:  { emoji: '🌳', nome: 'Árvore',          de: 'da Árvore',          artigo: 'a' }
  },

  /* Enfeites sorteados nos quarteirões vazios (só decoração; não são lugares). */
  enfeites: ['🌼', '🌷', '🚲', '🐕', '🦋', '🐈'],

  textos: {
    frente: 'frente', tras: 'trás', direita: 'direita', esquerda: 'esquerda',
    olhando: { cima: 'para cima', baixo: 'para baixo', direita: 'para a direita', esquerda: 'para a esquerda' },
    olhaFrase: 'O capitão olha {dir}.',

    /* Perguntas montadas a partir dos dados da rodada */
    perguntaOrdem: {
      perto: 'Toque no lugar mais PERTO do capitão.',
      longe: 'Toque no lugar mais LONGE do capitão.'
    },
    perguntaLado: {
      direita: 'Toque no que está à DIREITA do capitão.',
      esquerda: 'Toque no que está à ESQUERDA do capitão.',
      frente: 'Toque no que está na FRENTE do capitão.',
      tras: 'Toque no que está ATRÁS do capitão.'
    },
    perguntaComposta: 'Toque no que está {lado} e {ordem} do capitão.',
    ladoComposto: { direita: 'à DIREITA', esquerda: 'à ESQUERDA', frente: 'na FRENTE', tras: 'ATRÁS' },
    ordemComposta: { perto: 'PERTO', longe: 'LONGE' },
    iconesPergunta: { perto: '🤏', longe: '🔭', direita: '👉', esquerda: '👈', frente: '⬆️', tras: '⬇️' },

    /* Dicas específicas de cada pergunta */
    dicaPergunta: {
      perto: 'Conte os quadradinhos entre o capitão e cada lugar. Perto tem poucos!',
      longe: 'Conte os quadradinhos entre o capitão e cada lugar. Longe tem muitos!',
      direita: 'A direita do capitão é o lado da mão direita dele, para onde ele olha.',
      esquerda: 'A esquerda do capitão é o lado da mão esquerda dele, para onde ele olha.',
      frente: 'A frente é para onde o capitão olha. A setinha dourada mostra o caminho.',
      tras: 'Atrás é o lado das costas do capitão, o contrário da setinha dourada.'
    },
    dicaOlhando: 'O capitão olha {dir}.',

    /* Erros que ensinam */
    demonstrativo: { a: 'Essa é a', o: 'Esse é o' },
    pronome: { a: 'Ela', o: 'Ele' },
    artigoMaiusculo: { a: 'A', o: 'O' },
    posicao: { direita: 'à DIREITA', esquerda: 'à ESQUERDA', frente: 'na FRENTE', tras: 'ATRÁS' },
    erroLado: '{demo} {nome}. {pron} está {pos} do capitão.',
    erroLadoIndefinido: '{demo} {nome}. Olhe de novo para onde o capitão olha.',
    erroOrdemPerto: '{art} {nome} está mais longe. Conte os quadradinhos!',
    erroOrdemLonge: '{art} {nome} está mais perto. Procure o mais longe!',

    pistaDireita: 'à direita {de}',
    pistaEsquerda: 'à esquerda {de}',
    pistaPerto: 'perto {de}',
    pistaLonge: 'longe {de}',
    montarInstrucao: 'Coloque {emoji} {nome} no mapa. Siga as pistas!',
    montarFim: 'Mapa pronto! Que bairro bonito!',
    montarOcupado: 'Esse lugar já tem uma construção. Escolha outro.',
    montarFalha: {
      direita: 'Quase! {item} precisa ficar à direita {de}.',
      esquerda: 'Quase! {item} precisa ficar à esquerda {de}.',
      perto: 'Quase! {item} precisa ficar perto {de}.',
      longe: 'Quase! {item} precisa ficar longe {de}.'
    },

    andarModelo: {
      inicio: 'Ande {n} {passos}',
      inicioFrente: 'Ande {n} {passos} para a frente',
      vire: 'vire à {lado}',
      ande: 'ande {n} {passos}',
      passo: 'passo', passos: 'passos',
      direita: 'direita', esquerda: 'esquerda'
    },
    andarOrdem: {
      frente: 'Agora é: andar para a frente!',
      esquerda: 'Agora é: virar à esquerda!',
      direita: 'Agora é: virar à direita!'
    },
    andarChegou: 'Chegamos! Muito bem, capitão!',
    certo: 'Achou!',
    tocarVazio: 'Toque em um lugar do mapa.',
    tocarCapitao: 'Esse é o capitão. Toque em outro lugar.'
  },

  niveis: [
    {
      titulo: 'Perto e longe', icone: '📏', modo: 'toque', apoio: 'nenhum', modal: true,
      instrucao: 'Toque no lugar mais perto do capitão.',
      dica: 'Conte os quadradinhos entre o capitão e cada lugar. Perto tem poucos!',
      curiosidade: 'Perto e longe mudam com o ponto de onde você olha. A padaria pode ficar perto da sua casa e longe da casa de um amigo.',
      termosDesbloqueados: ['lugar-de-vivencia', 'perto-e-longe'],
      gerar: [{
        tipo: 'toque', quantidade: 4,
        perguntas: [{ ordem: 'perto' }, { ordem: 'longe' }],
        direcoes: ['cima'], numItens: [2, 3],
        reserva: [
          { capitao: { c: 2, r: 2, dir: 'cima' },
            itens: [{ id: 'casa', c: 2, r: 1 }, { id: 'escola', c: 0, r: 0 }],
            pergunta: { ordem: 'perto' } },
          { capitao: { c: 0, r: 3, dir: 'cima' },
            itens: [{ id: 'padaria', c: 1, r: 3 }, { id: 'praca', c: 4, r: 0 }, { id: 'arvore', c: 0, r: 1 }],
            pergunta: { ordem: 'longe' } }
        ]
      }]
    },
    {
      titulo: 'Direita e esquerda', icone: '👉', modo: 'toque', apoio: 'completo',
      instrucao: 'O capitão olha para cima. Toque no que está à direita dele.',
      dica: 'Olhe para onde o capitão olha. A direita dele é a sua direita!',
      curiosidade: 'Dá para treinar: levante a mão direita e diga "direita". Depois a esquerda. Logo o seu corpo lembra sozinho!',
      termosDesbloqueados: ['lateralidade'],
      gerar: [{
        tipo: 'toque', quantidade: 4,
        perguntas: [{ lado: 'direita' }, { lado: 'esquerda' }],
        direcoes: ['cima'], numItens: [2, 3],
        reserva: [
          { capitao: { c: 2, r: 2, dir: 'cima' },
            itens: [{ id: 'escola', c: 0, r: 2 }, { id: 'padaria', c: 4, r: 2 }],
            pergunta: { lado: 'direita' } },
          { capitao: { c: 1, r: 1, dir: 'cima' },
            itens: [{ id: 'casa', c: 3, r: 1 }, { id: 'arvore', c: 0, r: 1 }],
            pergunta: { lado: 'esquerda' } }
        ]
      }]
    },
    {
      titulo: 'Frente e trás', icone: '↕️', modo: 'toque', apoio: 'completo',
      instrucao: 'Toque no que está na frente do capitão.',
      dica: 'Frente é para onde o capitão olha. Trás é as costas dele.',
      curiosidade: 'Para explicar um caminho, a gente usa frente, trás, direita e esquerda. "Siga em frente e vire à direita" ajuda muito!',
      termosDesbloqueados: [],
      gerar: [{
        tipo: 'toque', quantidade: 4,
        perguntas: [{ lado: 'frente' }, { lado: 'tras' }, { lado: 'direita', ordem: 'perto' }, { lado: 'esquerda', ordem: 'longe' }],
        direcoes: ['cima'], numItens: [2, 3],
        reserva: [
          { capitao: { c: 2, r: 2, dir: 'cima' },
            itens: [{ id: 'escola', c: 2, r: 0 }, { id: 'casa', c: 2, r: 3 }],
            pergunta: { lado: 'frente' } },
          { capitao: { c: 1, r: 2, dir: 'cima' },
            itens: [{ id: 'casa', c: 2, r: 2 }, { id: 'praca', c: 4, r: 2 }, { id: 'escola', c: 1, r: 0 }],
            pergunta: { lado: 'direita', ordem: 'perto' } }
        ]
      }]
    },
    {
      titulo: 'Monte o bairro 1', icone: '🧩', modo: 'montar', apoio: 'nenhum', modal: true,
      instrucao: 'Arraste o lugar para o mapa. Ou toque nele e depois no mapa.',
      dica: 'Leia as pistas. Direita é o lado da sua mão direita. Perto é poucos quadradinhos.',
      curiosidade: 'Pontos de referência são lugares fáceis de reconhecer, como a padaria ou a praça. Eles ajudam a explicar onde fica o seu endereço.',
      termosDesbloqueados: ['ponto-de-referencia'],
      quantidade: 2,
      rodadas: [
        { fixos: [{ id: 'escola', c: 1, r: 1 }, { id: 'casa', c: 3, r: 2 }],
          bandeja: [{ id: 'praca', pistas: [{ rel: 'direita', ref: 'escola' }, { rel: 'perto', ref: 'casa' }] }] },
        { fixos: [{ id: 'casa', c: 3, r: 1 }, { id: 'escola', c: 4, r: 3 }],
          bandeja: [{ id: 'posto', pistas: [{ rel: 'esquerda', ref: 'casa' }, { rel: 'longe', ref: 'escola' }] }] },
        { fixos: [{ id: 'casa', c: 0, r: 1 }, { id: 'padaria', c: 3, r: 3 }],
          bandeja: [{ id: 'praca', pistas: [{ rel: 'direita', ref: 'casa' }, { rel: 'longe', ref: 'padaria' }] }] },
        { fixos: [{ id: 'escola', c: 4, r: 0 }, { id: 'posto', c: 1, r: 2 }],
          bandeja: [{ id: 'arvore', pistas: [{ rel: 'esquerda', ref: 'escola' }, { rel: 'perto', ref: 'posto' }] }] }
      ]
    },
    {
      titulo: 'Monte o bairro 2', icone: '🏘️', modo: 'montar', apoio: 'nenhum',
      instrucao: 'Coloque um lugar de cada vez. Siga as pistas!',
      dica: 'Um lugar de cada vez. Use os lugares que já estão no mapa como guia.',
      curiosidade: 'Quando juntamos casas, escola, praça e padaria, formamos uma vizinhança. Cada lugar ajuda a gente a se achar no bairro!',
      termosDesbloqueados: ['vizinhanca'],
      quantidade: 2,
      rodadas: [
        { fixos: [{ id: 'casa', c: 1, r: 3 }, { id: 'escola', c: 3, r: 0 }],
          bandeja: [
            { id: 'praca',   pistas: [{ rel: 'esquerda', ref: 'escola' }, { rel: 'perto', ref: 'casa' }] },
            { id: 'padaria', pistas: [{ rel: 'direita', ref: 'praca' }, { rel: 'longe', ref: 'casa' }] },
            { id: 'arvore',  pistas: [{ rel: 'perto', ref: 'padaria' }, { rel: 'direita', ref: 'casa' }] }
          ] },
        { fixos: [{ id: 'escola', c: 0, r: 1 }, { id: 'casa', c: 4, r: 2 }],
          bandeja: [
            { id: 'posto',   pistas: [{ rel: 'perto', ref: 'escola' }, { rel: 'longe', ref: 'casa' }] },
            { id: 'padaria', pistas: [{ rel: 'direita', ref: 'posto' }, { rel: 'perto', ref: 'casa' }] },
            { id: 'arvore',  pistas: [{ rel: 'esquerda', ref: 'casa' }, { rel: 'longe', ref: 'escola' }] }
          ] },
        { fixos: [{ id: 'casa', c: 0, r: 0 }, { id: 'escola', c: 4, r: 3 }],
          bandeja: [
            { id: 'posto',   pistas: [{ rel: 'direita', ref: 'casa' }, { rel: 'perto', ref: 'casa' }] },
            { id: 'praca',   pistas: [{ rel: 'esquerda', ref: 'escola' }, { rel: 'longe', ref: 'casa' }] },
            { id: 'padaria', pistas: [{ rel: 'perto', ref: 'posto' }, { rel: 'longe', ref: 'escola' }] }
          ] },
        { fixos: [{ id: 'escola', c: 2, r: 1 }, { id: 'casa', c: 0, r: 3 }],
          bandeja: [
            { id: 'arvore',  pistas: [{ rel: 'direita', ref: 'escola' }, { rel: 'perto', ref: 'escola' }] },
            { id: 'posto',   pistas: [{ rel: 'esquerda', ref: 'arvore' }, { rel: 'longe', ref: 'casa' }] },
            { id: 'praca',   pistas: [{ rel: 'direita', ref: 'casa' }, { rel: 'perto', ref: 'casa' }] }
          ] }
      ]
    },
    {
      titulo: 'O capitão vira', icone: '🔄', modo: 'toque', apoio: 'completo', luva: true, modal: true,
      instrucao: 'O capitão vira! A direita dele muda. Ache a bandeirinha 🚩.',
      dica: 'A bandeirinha 🚩 fica na mão direita do capitão. Olhe para onde ele olha.',
      curiosidade: 'Direita e esquerda dependem de quem olha. Se duas pessoas ficam de frente uma para a outra, a direita de uma é a esquerda da outra!',
      termosDesbloqueados: [],
      gerar: [{
        tipo: 'toque', quantidade: 4,
        perguntas: [{ lado: 'direita' }, { lado: 'esquerda' }],
        direcoes: ['baixo', 'esquerda', 'direita'], numItens: [2, 3],
        reserva: [
          { capitao: { c: 2, r: 1, dir: 'baixo' },
            itens: [{ id: 'padaria', c: 0, r: 1 }, { id: 'escola', c: 4, r: 1 }, { id: 'praca', c: 2, r: 3 }],
            pergunta: { lado: 'direita' } },
          { capitao: { c: 3, r: 2, dir: 'esquerda' },
            itens: [{ id: 'casa', c: 3, r: 0 }, { id: 'posto', c: 3, r: 3 }, { id: 'escola', c: 0, r: 2 }],
            pergunta: { lado: 'esquerda' } }
        ]
      }]
    },
    {
      titulo: 'Ande com o capitão', icone: '🚶', modo: 'andar', apoio: 'luva', modal: true,
      instrucao: 'Dê as ordens ao capitão. Use os botões ou as setas.',
      dica: 'Virar à direita é virar para o lado da bandeirinha 🚩. Depois, ande para a frente.',
      curiosidade: 'Os mapas do tesouro dos piratas dizem: "dê 10 passos e vire à esquerda". Direita, esquerda e passos levam a qualquer lugar!',
      termosDesbloqueados: [],
      gerar: [
        { tipo: 'andar', quantidade: 2, trechos: 2, frente: [1, 3],
          reserva: [
            { capitao: { c: 0, r: 3, dir: 'cima' },
              itens: [{ id: 'padaria', c: 2, r: 1 }, { id: 'arvore', c: 4, r: 3 }],
              destino: 'padaria',
              passos: [{ a: 'frente', n: 2 }, { a: 'direita', n: 1 }, { a: 'frente', n: 2 }] },
            { capitao: { c: 0, r: 0, dir: 'baixo' },
              itens: [{ id: 'posto', c: 1, r: 2 }, { id: 'casa', c: 4, r: 0 }],
              destino: 'posto',
              passos: [{ a: 'frente', n: 2 }, { a: 'esquerda', n: 1 }, { a: 'frente', n: 1 }] }
          ] },
        { tipo: 'toque', quantidade: 1,
          perguntas: [{ lado: 'tras' }, { lado: 'frente' }],
          direcoes: ['esquerda', 'direita', 'baixo'], numItens: [2, 3],
          reserva: [
            { capitao: { c: 3, r: 1, dir: 'esquerda' },
              itens: [{ id: 'escola', c: 4, r: 1 }, { id: 'praca', c: 3, r: 3 }],
              pergunta: { lado: 'tras' } }
          ] }
      ]
    },
    {
      titulo: 'Sem ajuda!', icone: '🧭', modo: 'andar', apoio: 'nenhum',
      instrucao: 'Agora sem bandeirinha. Você já sabe a direita do capitão!',
      dica: 'Veja para onde o capitão olha. Direita dele é à sua direita só se ele olhar para cima.',
      curiosidade: 'Os navegadores usam as mesmas ideias: frente, direita, esquerda e distância. Com elas, o capitão chega ao tesouro sem ajuda!',
      termosDesbloqueados: [],
      gerar: [
        { tipo: 'toque', quantidade: 1,
          perguntas: [{ lado: 'direita', ordem: 'longe' }, { lado: 'esquerda', ordem: 'perto' }, { lado: 'direita', ordem: 'perto' }, { lado: 'esquerda', ordem: 'longe' }],
          direcoes: ['esquerda', 'direita', 'baixo', 'cima'], numItens: [3],
          reserva: [
            { capitao: { c: 3, r: 3, dir: 'esquerda' },
              itens: [{ id: 'casa', c: 3, r: 2 }, { id: 'praca', c: 3, r: 0 }, { id: 'posto', c: 0, r: 3 }],
              pergunta: { lado: 'direita', ordem: 'longe' } }
          ] },
        { tipo: 'andar', quantidade: 2, trechos: 3, frente: [1, 3],
          reserva: [
            { capitao: { c: 4, r: 3, dir: 'esquerda' },
              itens: [{ id: 'casa', c: 1, r: 1 }, { id: 'arvore', c: 4, r: 0 }],
              destino: 'casa',
              passos: [{ a: 'frente', n: 2 }, { a: 'direita', n: 1 }, { a: 'frente', n: 2 }, { a: 'esquerda', n: 1 }, { a: 'frente', n: 1 }] },
            { capitao: { c: 0, r: 0, dir: 'direita' },
              itens: [{ id: 'praca', c: 2, r: 2 }, { id: 'escola', c: 4, r: 3 }],
              destino: 'praca',
              passos: [{ a: 'frente', n: 3 }, { a: 'direita', n: 1 }, { a: 'frente', n: 2 }, { a: 'direita', n: 1 }, { a: 'frente', n: 1 }] }
          ] }
      ]
    }
  ],

  curiosidades: [
    'Perto e longe mudam com o ponto de onde você olha. A padaria pode ficar perto da sua casa e longe da casa de um amigo.',
    'Para explicar um caminho, a gente usa frente, trás, direita e esquerda. "Siga em frente e vire à direita" ajuda muito!',
    'Pontos de referência são lugares fáceis de reconhecer, como a padaria ou a praça. Eles ajudam a explicar onde fica o seu endereço.',
    'Direita e esquerda dependem de quem olha. Se duas pessoas ficam de frente uma para a outra, a direita de uma é a esquerda da outra!',
    'Os mapas do tesouro dos piratas dizem: "dê 10 passos e vire à esquerda". Direita, esquerda e passos levam a qualquer lugar!'
  ],

  quiz: [
    {
      pergunta: 'O que está mais PERTO da casa?',
      icone: '🏠',
      opcoes: [{ texto: 'A padaria da esquina', icone: '🥖' }, { texto: 'Uma praia de outra cidade', icone: '🏖️' }, { texto: 'Uma montanha de outro estado', icone: '⛰️' }],
      correta: 0,
      explicacao: 'Isso! A padaria da esquina fica a poucos passos. A praia e a montanha estão longe.'
    },
    {
      pergunta: 'Qual palavra mostra um lado do corpo?',
      icone: '🤚',
      opcoes: [{ texto: 'Dormir', icone: '😴' }, { texto: 'Direita', icone: '👉' }, { texto: 'Redonda', icone: '⚽' }],
      correta: 1,
      explicacao: 'Direita é um lado do corpo. Esquerda é o outro lado.'
    },
    {
      pergunta: 'O que ajuda a explicar onde sua casa fica?',
      icone: '📍',
      opcoes: [{ texto: 'Uma estrela do céu', icone: '⭐' }, { texto: 'A praça perto de casa', icone: '⛲' }, { texto: 'Uma nuvem que passa', icone: '☁️' }],
      correta: 1,
      explicacao: 'A praça é um ponto de referência. Ela fica sempre no mesmo lugar e ajuda a achar o caminho.'
    },
    {
      pergunta: 'Quem são os vizinhos?',
      icone: '🏘️',
      opcoes: [{ texto: 'Quem mora ou trabalha perto de você', icone: '👋' }, { texto: 'Quem mora em outro país', icone: '✈️' }, { texto: 'Quem mora muito longe, em outra cidade', icone: '🚌' }],
      correta: 0,
      explicacao: 'Vizinhos ficam perto de você, na sua vizinhança.'
    },
    {
      pergunta: 'O capitão vira para outro lado. A direita dele muda?',
      icone: '🧭',
      opcoes: [{ texto: 'Sim, muda com o jeito que ele olha', icone: '🔄' }, { texto: 'Não, é sempre a mesma da tela', icone: '🖥️' }, { texto: 'Só muda quando ele anda para a frente', icone: '🚶' }],
      correta: 0,
      explicacao: 'A direita é sempre a da mão direita do capitão, para onde ele estiver olhando. Ela muda quando ele vira.'
    }
  ],

  mensagens: {
    acerto: ['Muito bem, marujo!', 'Isso aí! Você achou!', 'Arrr, que beleza!', 'Mandou bem!'],
    erro: ['Quase! Tente de novo, marujo!', 'Ainda não, mas você consegue!', 'Sem problema! Olhe com calma.', 'Vamos tentar outra vez!']
  }
});
