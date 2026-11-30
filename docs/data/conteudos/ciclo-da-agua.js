/* GEO – Ciclo da Água: textos pedagógicos (RNF08).
 * Cuidados científicos: o vapor de água é invisível; nuvem é feita de gotinhas de água líquida (ou cristais
 * de gelo), não de vapor; precipitação = chuva, neve ou granizo; depois da chuva a água escorre
 * (escoamento) ou entra na terra (infiltração); o ciclo não tem começo nem fim.
 * Números e fatos: ver curiosidades (água doce ≈ 3% da água do planeta). */
GEO.registrarConteudo('ciclo-da-agua', {
  objetivo: 'Entender como a água viaja: sobe com o Sol, vira nuvem, cai como chuva, escorre ou entra na terra. E aprender a cuidar dela!',
  instrucaoGeral: 'Eu sou a Gotinha! Vamos fazer a água viajar: esquentar, juntar nuvens, chover e escolher o caminho. Nunca existe pressa.',

  abertura: {
    texto: 'Siga a Gotinha pelo ciclo da água. A viagem dela nunca termina!',
    passos: [
      { icone: '☀️', texto: 'Toque no Sol e nas coisas da cena' },
      { icone: '☁️', texto: 'Junte gotinhas, leve a nuvem e faça chover' },
      { icone: '💧', texto: 'Escolha o caminho da Gotinha até o mar' }
    ]
  },

  /* Textos curtos usados pela tela. */
  textos: {
    fimAcerto: ['Muito bem!', 'Isso mesmo!', 'Você acertou!', 'Que legal!'],
    ouvir: 'Ouvir',
    vaporAviso: 'O vapor de água é invisível. As setinhas só mostram por onde ele sobe.',
    n1: {
      passoSol: 'Toque no Sol para ligar o calor.',
      passoLugares: 'Toque nos lugares de onde a água evapora.',
      solLigado: 'O Sol esquentou! Agora a água pode evaporar.',
      status: 'Achados: {n} de {total}.',
      statusSol: 'Falta ligar o calor do Sol.',
      fim: 'Isso! O calor do Sol faz a água virar vapor (invisível) e subir.',
      solAria: 'Sol. Toque para ligar o calor.'
    },
    n2: {
      intro: 'O vapor sobe e esfria lá no alto. Aí ele vira gotinhas!',
      frio: '❄️ ar frio lá no alto',
      quente: 'vapor quente',
      status: 'Gotinhas na nuvem: {n} de {total}.',
      gota: 'Gotinha de água. Toque para juntar à nuvem.',
      vaporAria: 'Vapor ainda quente, abaixo da linha de ar frio.',
      vaporQuente: 'Esse vapor ainda está quente. Ele precisa subir e esfriar para virar gotinha.',
      juntou: ['Mais uma gotinha na nuvem!', 'A nuvem está crescendo!', 'Isso! Gotinhas juntas formam a nuvem.'],
      cresceu: 'A nuvem cresceu e ficou mais escura!',
      estagios: ['Nuvem pequena', 'Nuvem crescendo', 'Nuvem grande', 'Nuvem carregada']
    },
    n3: {
      esquerda: 'Nuvem para a esquerda',
      direita: 'Nuvem para a direita',
      chover: 'Chover',
      sobre: 'Nuvem sobre: {nome}',
      zona: 'Levar a nuvem para: {nome}',
      semMais: 'A nuvem não vai mais para esse lado.'
    },
    n4: {
      pergunta: 'A chuva cai neste lugar. O que acontece com a água?',
      escorre: 'Escorre',
      entra: 'Entra na terra',
      escorreAria: 'Escorre: a água corre por cima do chão',
      entraAria: 'Entra na terra: a água entra no chão',
      erroPrefixo: 'Ainda não. ',
      rio: 'rio',
      subterranea: 'água subterrânea',
      legendaEscorre: 'A água escorre até o rio. Isso é escoamento.',
      legendaEntra: 'A água entra na terra e vai para baixo. Isso é infiltração.'
    },
    n5: {
      cartasRotulo: 'Cartas dos processos',
      faltam: 'Faltam {n} cartas.',
      falta1: 'Falta 1 carta.',
      slotAria: 'Seta {n}: {trecho}. Espaço vazio.',
      slotCheioAria: 'Seta {n}: {trecho}. Carta: {carta}.',
      erro: 'Nessa seta {trecho}. {carta} é quando {def}.',
      volta: 'A Gotinha dá uma volta completa. O ciclo não tem começo nem fim!',
      cartaAria: 'Carta: {nome}'
    },
    n6: {
      onde: 'A Gotinha está: {onde}',
      pergunta: 'O que acontece com a Gotinha agora?',
      fim: 'A viagem nunca termina! A água volta sempre ao começo.',
      vaporRotulo: 'vapor (invisível)',
      passo: 'Passo {n} de {total}'
    },
    n7: {
      pergunta: 'Em qual pote esta carta fica?',
      potes: {
        solido:  { nome: 'Sólido',  icone: '🧊', aria: 'Pote Sólido', dica: 'duro, com forma' },
        liquido: { nome: 'Líquido', icone: '💧', aria: 'Pote Líquido', dica: 'escorre' },
        gasoso:  { nome: 'Gasoso',  icone: '💨', aria: 'Pote Gasoso', dica: 'no ar, invisível' }
      },
      erro: 'Essa carta não é {estado}. {explicacao}',
      acerto: 'Isso! {explicacao}',
      cartaAria: 'Carta: {nome}'
    },
    n8: {
      toque: 'Toque na cena onde acontece {proc}.',
      cuida: 'Cuida da água ✅ ou desperdiça e polui ❌?',
      cuidaBtn: 'Cuida da água',
      desperdicaBtn: 'Desperdiça ou polui',
      erroToque: 'Aí é {nome}. {explica} Procure onde acontece {proc}.',
      despedida: 'Parabéns, Guardião da Água! Você mostrou como a água viaja e como cuidar dela. A Gotinha agradece!',
      despedidaTitulo: 'A Gotinha agradece'
    }
  },

  /* Lugares tocáveis do nível 1 (pos = [x, y] no viewBox 600x400 da cena).
   * 9 lugares; a cada partida aparecem 6 (3 ou 4 molhados + secos). */
  lugares: [
    { id: 'mar',    nome: 'Mar',            icone: '🌊', molhado: true,  pos: [90, 330],  acerto: 'O mar evapora! O Sol faz a água virar vapor, que é invisível.' },
    { id: 'rio',    nome: 'Rio',            icone: '🏞️', molhado: true,  pos: [470, 125], acerto: 'O rio também evapora, bem devagarinho, o tempo todo.' },
    { id: 'poca',   nome: 'Poça',           icone: '💦', molhado: true,  pos: [325, 282], acerto: 'A poça some porque a água evapora!' },
    { id: 'roupa',  nome: 'Roupa no varal', icone: '👕', molhado: true,  pos: [345, 185], acerto: 'A roupa seca no varal porque a água evapora!' },
    { id: 'folhas', nome: 'Folhas',         icone: '🌿', molhado: true,  pos: [505, 265], acerto: 'As plantas devolvem água ao ar pelas folhas.' },
    { id: 'pedra',  nome: 'Pedra seca',     icone: '🪨', molhado: false, pos: [545, 175], erro: 'A pedra está seca. Não tem água para evaporar.' },
    { id: 'telhado', nome: 'Telhado seco',  icone: '🏠', molhado: false, pos: [250, 180], erro: 'O telhado está seco. Sem água, nada evapora.' },
    { id: 'cerca',  nome: 'Cerca seca',     icone: 'cerca', molhado: false, pos: [415, 268], erro: 'A cerca está seca. Procure onde tem água.' },
    { id: 'areia',  nome: 'Areia seca',     icone: '🏖️', molhado: false, pos: [235, 272], erro: 'A areia está seca. Nela não tem água para subir.' }
  ],

  /* Gotinhas do nível 2: posições [x, y] acima da linha de ar frio e 3 vapores quentes abaixo dela. */
  gotas: [[135, 40], [130, 125], [225, 128], [315, 132], [405, 128], [495, 128], [445, 42], [535, 42]],
  vapores: [[255, 228], [345, 258], [435, 228]],

  /* Lugares da chuva do nível 3: x = posição da nuvem; alvoY = onde a chuva termina. */
  locais: [
    { id: 'mar',       nome: 'o mar',                em: 'no mar',                 x: 95,  alvoY: 255, icone: '🌊' },
    { id: 'plantacao', nome: 'a plantação',          em: 'na plantação',           x: 255, alvoY: 235, icone: '🌱' },
    { id: 'floresta',  nome: 'a floresta',           em: 'na floresta',            x: 345, alvoY: 235, icone: '🌳' },
    { id: 'rio',       nome: 'o rio da montanha',    em: 'no rio da montanha',     x: 440, alvoY: 160, icone: '🏞️' },
    { id: 'pico',      nome: 'o pico gelado',        em: 'no pico gelado',         x: 520, alvoY: 100, icone: '🏔️' }
  ],

  /* Setas do nível 5 (círculo da água). */
  setas: [
    { n: 1, seta: '⬆️', pos: [140, 205], estilo: 'dashed', rot: 'baixo', trecho: 'a água sobe do mar para o ar' },
    { n: 2, seta: '↗️', pos: [215, 100], estilo: 'dotted', rot: 'cima', trecho: 'o vapor vira nuvem' },
    { n: 3, seta: '↘️', pos: [400, 120], estilo: 'double', rot: 'cima', trecho: 'a água cai da nuvem' },
    { n: 4, seta: '⬅️', pos: [315, 305], estilo: 'solid',  rot: 'esq', trecho: 'a água volta para o mar pelo chão' }
  ],

  /* Lugares da viagem da Gotinha (nível 6). */
  paradas: {
    mar:       { nome: 'No mar',                 pos: [90, 335],  vapor: false },
    rio:       { nome: 'No rio',                 pos: [440, 195], vapor: false },
    vapor:     { nome: 'Lá no alto, como vapor', pos: [215, 150], vapor: true },
    nuvem:     { nome: 'Na nuvem',               pos: [300, 52],  vapor: false },
    montanha:  { nome: 'No chão da montanha',    pos: [545, 140], vapor: false },
    solo:      { nome: 'Debaixo da terra',       pos: [370, 355], vapor: false },
    pico:      { nome: 'No pico gelado, como neve', pos: [505, 85], vapor: false }
  },

  /* Pontos de alvo da cena no nível 8 (pos = [x, y]). */
  alvos8: {
    mar:   { nome: 'o mar',    icone: '🌊', pos: [90, 330],  explica: 'No mar a água evapora: o Sol faz ela subir.' },
    nuvem: { nome: 'a nuvem',  icone: '☁️', pos: [290, 48],  explica: 'Na nuvem acontece a condensação: o vapor vira gotinhas.' },
    chuva: { nome: 'a chuva',  icone: '🌧️', pos: [335, 140], explica: 'Na chuva acontece a precipitação: a água cai das nuvens.' },
    solo:  { nome: 'o solo',   icone: '🕳️', pos: [350, 345], explica: 'No solo acontece a infiltração: a água entra na terra.' },
    rio:   { nome: 'o rio da encosta', icone: '🏞️', pos: [478, 130], explica: 'No rio da encosta a água escorre: é o escoamento.' }
  },

  niveis: [
    {
      titulo: 'O Sol esquenta',
      instrucao: 'Toque no Sol. Depois ache os lugares de onde a água evapora.',
      dica: 'Evaporar é virar vapor com o calor. Procure o que está molhado: mar, rio, poça e roupa. O que está seco não evapora.',
      curiosidade: 'A roupa seca no varal porque a água evapora. Quanto mais sol e vento, mais rápido o vapor sobe!',
      termosDesbloqueados: ['ciclo-da-agua', 'evaporacao'],
      quantidadeMolhados: [3, 4],
      total: 6
    },
    {
      titulo: 'Nasce uma nuvem',
      instrucao: 'Toque nas gotinhas lá no alto para juntar a nuvem.',
      dica: 'Só as gotinhas lá em cima, no ar frio, viram nuvem. O vapor quente embaixo ainda precisa subir.',
      curiosidade: 'A nuvem não é fumaça nem vapor. Ela é feita de milhões de gotinhas de água tão pequenas e leves que conseguem flutuar no ar.',
      termosDesbloqueados: ['condensacao'],
      pergunta: {
        texto: 'Do que é feita a nuvem?',
        icone: '☁️',
        opcoes: ['De gotinhas de água bem pequenas', 'De fumaça', 'De algodão'],
        correta: 0,
        explicacao: 'A nuvem é feita de gotinhas de água bem pequenas, que flutuam no ar.'
      }
    },
    {
      titulo: 'Hora da chuva',
      instrucao: 'Leve a nuvem até o lugar certo e aperte Chover.',
      dica: 'Use as setas ◀ ▶ para mover a nuvem. Pare sobre o lugar do pedido e aperte Chover.',
      curiosidade: 'Em lugares muito frios, a água das nuvens cai como neve. Quando gotas congelam dentro de nuvens de tempestade, cai granizo: pedrinhas de gelo.',
      termosDesbloqueados: ['precipitacao'],
      quantidade: 3,
      pedidos: [
        { alvo: 'plantacao', instrucao: 'A plantação está seca. Leve a chuva até ela.',
          dica: 'A plantação fica no meio da terra, à esquerda das árvores. Leve a nuvem até lá.',
          acerto: 'A plantação ficou verdinha!', continua: 'A plantação continua seca. Leve a nuvem até ela.' },
        { alvo: 'rio', instrucao: 'Encha o rio lá na montanha.',
          dica: 'O rio desce pela montanha, à direita. Leve a nuvem até lá.',
          acerto: 'O rio encheu com a água da chuva!', continua: 'O rio continua baixo. Leve a nuvem até a montanha.' },
        { alvo: 'floresta', instrucao: 'Regue a floresta.',
          dica: 'A floresta tem várias árvores, no meio da cena. Leve a nuvem até elas.',
          acerto: 'A floresta ficou bem verde!', continua: 'A floresta continua seca. Leve a nuvem até as árvores.' },
        { alvo: 'pico', instrucao: 'Faça nevar no pico gelado da montanha.',
          dica: 'O pico gelado é o ponto mais alto da montanha, à direita. Lá faz tanto frio que cai neve.',
          acerto: 'No pico faz muito frio. Lá a precipitação cai como neve!', continua: 'O pico continua sem neve. Leve a nuvem lá para o alto, à direita.' },
        { alvo: 'mar', instrucao: 'Chova no mar.',
          dica: 'O mar fica à esquerda da cena. Leve a nuvem até lá.',
          acerto: 'A chuva também cai no mar!', continua: 'Para chover no mar, leve a nuvem até lá, à esquerda.' }
      ],
      quedas: {
        mar: 'A chuva caiu no mar.',
        plantacao: 'A chuva caiu na plantação.',
        floresta: 'A chuva caiu na floresta.',
        rio: 'A chuva caiu no rio da montanha.',
        pico: 'A neve caiu no pico gelado.'
      }
    },
    {
      titulo: 'Escorre ou entra na terra?',
      instrucao: 'Veja o lugar onde a chuva cai. A água escorre ou entra na terra?',
      dica: 'Chão duro e liso: a água escorre. Terra fofa, areia ou raízes: a água entra.',
      curiosidade: 'Nas cidades, o asfalto não deixa a água entrar na terra. Por isso, quando chove muito, a água escorre toda de uma vez e pode causar enchentes.',
      termosDesbloqueados: ['escoamento', 'infiltracao'],
      quantidade: 6,
      terrenos: [
        { id: 'asfalto', nome: 'Asfalto da rua', icone: '🛣️', cor: '#7b7b7b', resposta: 'escorre',
          porque: 'O asfalto é duro e liso. A água não entra e escorre pela rua.' },
        { id: 'telhado', nome: 'Telhado', icone: '🏠', cor: '#c1523a', resposta: 'escorre',
          porque: 'O telhado é liso e inclinado. A água escorre pela calha.' },
        { id: 'rocha', nome: 'Rocha lisa', icone: '🪨', cor: '#9a948b', resposta: 'escorre',
          porque: 'A rocha lisa não tem buraquinhos. A água não entra e escorre.' },
        { id: 'morro', nome: 'Morro sem plantas', icone: '⛰️', cor: '#b08a5a', resposta: 'escorre',
          porque: 'Sem plantas, a terra fica dura e a água escorre morro abaixo.' },
        { id: 'floresta', nome: 'Solo da floresta', icone: '🌳', cor: '#5d4a2a', resposta: 'entra',
          porque: 'O solo da floresta é fofo e tem raízes. A água entra na terra.' },
        { id: 'horta', nome: 'Horta com terra fofa', icone: '🥕', cor: '#6b4423', resposta: 'entra',
          porque: 'A terra fofa da horta deixa a água entrar.' },
        { id: 'gramado', nome: 'Gramado', icone: '🌱', cor: '#6aa84f', resposta: 'entra',
          porque: 'A grama e a terra embaixo dela deixam a água entrar.' },
        { id: 'areia', nome: 'Areia', icone: '🏖️', cor: '#e5c97b', resposta: 'entra',
          porque: 'A areia tem espacinhos entre os grãos. A água passa por eles e entra.' },
        { id: 'calcada', nome: 'Calçada com grama entre as pedras', icone: '🧱', cor: '#a8a29a', resposta: 'entra',
          porque: 'Pela terra entre as pedras a água entra um pouco. Nas pedras ela escorre.' },
        { id: 'ladeira', nome: 'Ladeira com mata', icone: '🌲', cor: '#4d7c3a', resposta: 'entra',
          porque: 'As raízes das árvores seguram a água e ela entra na terra, mesmo na ladeira.' }
      ]
    },
    {
      titulo: 'Monte o ciclo',
      instrucao: 'Arraste cada carta para a seta certa do ciclo da água.',
      dica: 'Siga a água: ela sobe do mar, vira nuvem, cai e volta para o mar. A seta 1 sai do mar.',
      curiosidade: 'As árvores da Amazônia soltam tanta água no ar que formam os "rios voadores": ventos carregados de umidade que levam chuva para outras partes do Brasil.',
      termosDesbloqueados: [],
      cartas: [
        { id: 'evaporacao',    nome: 'Evaporação',                  icone: '☀️', seta: 1, def: 'o Sol faz a água virar vapor e subir', acerto: 'Evaporação: o calor do Sol faz a água subir.' },
        { id: 'condensacao',   nome: 'Condensação',                 icone: '☁️', seta: 2, def: 'o vapor esfria e vira gotinhas de nuvem', acerto: 'Condensação: o vapor esfria e vira nuvem.' },
        { id: 'precipitacao',  nome: 'Precipitação',                icone: '🌧️', seta: 3, def: 'a água cai da nuvem', acerto: 'Precipitação: a água cai como chuva, neve ou granizo.' },
        { id: 'escoamento',    nome: 'Escoamento e infiltração',    icone: '🏞️', seta: 4, def: 'a água escorre ou entra na terra', acerto: 'No chão a água escorre ou entra na terra, e volta ao mar.' }
      ],
      quantidade: 2,
      perguntas: [
        { texto: 'O que vem depois da evaporação?', icone: '☀️',
          opcoes: ['A condensação: o vapor vira nuvem', 'A chuva cai no mar', 'A água entra na terra'], correta: 0,
          explicacao: 'Depois de subir como vapor, a água esfria e vira nuvem.' },
        { texto: 'O que vem depois da condensação?', icone: '☁️',
          opcoes: ['A precipitação: a água cai', 'A água evapora do mar', 'O Sol desaparece'], correta: 0,
          explicacao: 'Com muitas gotinhas juntas, a nuvem solta chuva, neve ou granizo.' },
        { texto: 'O que vem depois da precipitação?', icone: '🌧️',
          opcoes: ['A água escorre ou entra na terra', 'A água sobe direto para a nuvem', 'A água some para sempre'], correta: 0,
          explicacao: 'A água da chuva escorre até o rio e o mar, ou entra na terra.' },
        { texto: 'Depois que a água chega ao mar, o que pode acontecer?', icone: '🌊',
          opcoes: ['O Sol esquenta e ela evapora de novo', 'Ela fica parada para sempre', 'Ela vira areia'], correta: 0,
          explicacao: 'O ciclo não tem fim: a água do mar evapora e a viagem começa outra vez.' }
      ]
    },
    {
      titulo: 'A viagem da Gotinha',
      instrucao: 'Ajude a Gotinha a viajar. Escolha o que acontece com ela em cada parada.',
      dica: 'Veja onde a Gotinha está. No mar o Sol a faz subir. Na nuvem ela cai. No chão ela escorre ou entra na terra.',
      curiosidade: 'A água que existe na Terra é sempre a mesma, há milhões de anos. A água que você bebe hoje pode já ter sido bebida por um dinossauro!',
      termosDesbloqueados: [],
      passos: 5,
      inicios: ['mar', 'rio', 'nuvem', 'solo', 'pico'],
      acoes: {
        sobe:    { icone: '☀️', rotulo: 'O Sol esquenta e ela sobe' },
        esfria:  { icone: '❄️', rotulo: 'Ela esfria e vira nuvem' },
        cai:     { icone: '🌧️', rotulo: 'Ela cai como chuva' },
        escorre: { icone: '🏞️', rotulo: 'Ela escorre até o rio' },
        entra:   { icone: '🕳️', rotulo: 'Ela entra na terra' }
      },
      transicoes: {
        mar:   { opcoes: [{ acao: 'sobe', vai: ['vapor'], texto: 'O Sol esquentou o mar e a Gotinha virou vapor e subiu!' }],
                 erro: 'No mar a Gotinha precisa do calor do Sol para subir.' },
        rio:   { opcoes: [{ acao: 'sobe', vai: ['vapor'], texto: 'O Sol esquentou o rio e a Gotinha subiu como vapor!' }],
                 erro: 'A Gotinha está no rio. Quem faz a água subir é o calor do Sol.' },
        vapor: { opcoes: [{ acao: 'esfria', vai: ['nuvem'], texto: 'No ar frio o vapor virou gotinhas e formou uma nuvem!' }],
                 erro: 'A Gotinha já subiu. Lá no alto o ar é frio e ela precisa esfriar para virar nuvem.' },
        nuvem: { opcoes: [{ acao: 'cai', vai: ['montanha', 'montanha', 'mar', 'pico'], texto: 'A nuvem ficou pesada e a Gotinha caiu!',
                            chegada: {
                              montanha: 'A Gotinha caiu como chuva na montanha.',
                              mar: 'A Gotinha caiu como chuva no mar.',
                              pico: 'No pico faz tanto frio que a Gotinha caiu como neve!'
                            } }],
                 erro: 'Lá na nuvem a Gotinha já está no alto. Agora ela precisa cair!' },
        montanha: { opcoes: [
                      { acao: 'escorre', vai: ['rio'], texto: 'A Gotinha escorreu pela montanha até o rio. Isso é escoamento!' },
                      { acao: 'entra', vai: ['solo'], texto: 'A Gotinha entrou na terra e foi para a água subterrânea. Isso é infiltração!' }],
                    erro: 'No chão da montanha a Gotinha só pode escorrer até o rio ou entrar na terra.' },
        solo:  { opcoes: [{ acao: 'escorre', rotulo: 'Ela sai numa nascente e vai ao rio', vai: ['rio'],
                            texto: 'Debaixo da terra a água anda devagar até sair numa nascente. Daí ela vai para o rio.' }],
                 erro: 'Debaixo da terra a Gotinha anda devagar até uma nascente, onde a água sai da terra.' },
        pico:  { opcoes: [{ acao: 'sobe', rotulo: 'O Sol derrete a neve e ela escorre', vai: ['rio'],
                            texto: 'O Sol derreteu a neve e a Gotinha escorreu até o rio.' }],
                 erro: 'A Gotinha virou neve no pico gelado. Para seguir viagem, o Sol precisa derreter a neve.' }
      }
    },
    {
      titulo: 'Sólido, líquido ou gasoso?',
      instrucao: 'Arraste cada carta para o pote certo: sólido, líquido ou gasoso.',
      dica: 'Sólido é duro, como o gelo. Líquido escorre, como a chuva. Gasoso é invisível e fica no ar, como o vapor.',
      curiosidade: 'Quase toda a água do planeta é salgada e está nos mares. De cada 100 copos de água da Terra, só uns 3 são de água doce.',
      termosDesbloqueados: [],
      quantidade: 8,
      cartas: [
        { id: 'gelo', nome: 'Gelo', icone: '🧊', estado: 'solido', explicacao: 'O gelo é água congelada.' },
        { id: 'neve', nome: 'Neve', icone: '❄️', estado: 'solido', explicacao: 'A neve é feita de cristaizinhos de gelo.' },
        { id: 'granizo', nome: 'Granizo', icone: '🌨️', estado: 'solido', explicacao: 'Granizo são pedrinhas de gelo que caem da nuvem.' },
        { id: 'geada', nome: 'Geada na folha', icone: '🍃', estado: 'solido', explicacao: 'A geada é uma camadinha de gelo sobre as folhas.' },
        { id: 'chuva', nome: 'Chuva', icone: '🌧️', estado: 'liquido', explicacao: 'A chuva é água líquida.' },
        { id: 'rio', nome: 'Água do rio', icone: '🏞️', estado: 'liquido', explicacao: 'A água do rio corre e escorre: é líquida.' },
        { id: 'mar', nome: 'Água do mar', icone: '🌊', estado: 'liquido', explicacao: 'A água do mar é líquida (e salgada).' },
        { id: 'orvalho', nome: 'Orvalho na folha', icone: '💧', estado: 'liquido', explicacao: 'O orvalho são gotinhas de água líquida.' },
        { id: 'nuvem', nome: 'Nuvem', icone: '☁️', estado: 'liquido', pegadinha: true,
          explicacao: 'A nuvem é feita de gotinhas de água bem pequenas. O vapor de verdade é invisível!' },
        { id: 'fumacinha', nome: 'Fumacinha branca da chaleira', icone: '♨️', estado: 'liquido', pegadinha: true,
          explicacao: 'A parte branca que a gente vê já são gotinhas. O vapor de verdade é invisível!' },
        { id: 'vapor-ar', nome: 'Vapor de água no ar (invisível)', icone: '💨', estado: 'gasoso', explicacao: 'O vapor de água é gasoso e invisível.' },
        { id: 'vapor-roupa', nome: 'Vapor que sobe da roupa secando', icone: '👕', estado: 'gasoso', explicacao: 'A água da roupa vira vapor invisível e sobe.' },
        { id: 'vapor-panela', nome: 'Vapor saindo da água fervendo, antes da fumacinha', icone: '🍲', estado: 'gasoso', explicacao: 'Logo que sai da água fervendo, o vapor é invisível.' }
      ],
      estadosNome: { solido: 'sólida', liquido: 'líquida', gasoso: 'gasosa' }
    },
    {
      titulo: 'Guardião da Água',
      instrucao: 'Responda 6 desafios para ser Guardião da Água.',
      dica: 'Evaporação: a água sobe. Condensação: vira nuvem. Precipitação: cai. Infiltração: entra na terra. Escoamento: escorre.',
      curiosidade: 'Debaixo do chão existe água guardada entre as pedras e a areia. É dela que vem a água dos poços e das nascentes dos rios.',
      termosDesbloqueados: [],
      toques: [
        { proc: 'a EVAPORAÇÃO', alvo: 'mar',   dica: 'Evaporação é quando o Sol faz a água subir. Procure a grande quantidade de água, à esquerda.',
          acerto: 'Isso! Na evaporação o Sol faz a água do mar subir.' },
        { proc: 'a CONDENSAÇÃO', alvo: 'nuvem', dica: 'Condensação é quando o vapor vira gotinhas e forma a nuvem. Olhe para o céu.',
          acerto: 'Isso! Na condensação o vapor vira gotinhas de nuvem.' },
        { proc: 'a PRECIPITAÇÃO', alvo: 'chuva', dica: 'Precipitação é a água que cai das nuvens. Procure a chuva.',
          acerto: 'Isso! Na precipitação a água cai da nuvem.' },
        { proc: 'a INFILTRAÇÃO', alvo: 'solo',  dica: 'Infiltração é a água entrando na terra. Olhe embaixo do chão.',
          acerto: 'Isso! Na infiltração a água entra na terra.' },
        { proc: 'o ESCOAMENTO', alvo: 'rio',   dica: 'Escoamento é a água correndo por cima do chão, descendo a encosta. Procure o rio.',
          acerto: 'Isso! No escoamento a água escorre até os rios.' }
      ],
      quantidadeToques: 3,
      cuidados: [
        { texto: 'Fechar a torneira ao escovar os dentes', icone: '🪥', cuida: true,
          explicacao: 'Fechar a torneira economiza muita água.' },
        { texto: 'Tomar um banho bem demorado', icone: '🚿', cuida: false,
          explicacao: 'Banho demorado gasta muita água. Banho rápido ajuda a cuidar dela.' },
        { texto: 'Jogar lixo no rio', icone: '🗑️', cuida: false,
          explicacao: 'O lixo suja o rio e prejudica os peixes e as pessoas.' },
        { texto: 'Plantar árvores na beira do rio', icone: '🌳', cuida: true,
          explicacao: 'As árvores protegem o rio e ajudam a água a entrar na terra.' },
        { texto: 'Consertar o cano que pinga', icone: '🔧', cuida: true,
          explicacao: 'Uma gotinha por vez desperdiça muita água. Consertar o cano ajuda.' },
        { texto: 'Lavar a calçada com mangueira', icone: '🚿', cuida: false,
          explicacao: 'A mangueira gasta muita água. Uma vassoura limpa a calçada sem gastar.' },
        { texto: 'Guardar água da chuva para regar as plantas', icone: '🪣', cuida: true,
          explicacao: 'A água da chuva guardada pode regar as plantas.' },
        { texto: 'Jogar óleo na pia', icone: '🛢️', cuida: false,
          explicacao: 'O óleo suja a água e é difícil de limpar. Guarde o óleo numa garrafa.' }
      ],
      quantidadeCuidados: 3
    }
  ],

  curiosidades: [
    'A água que existe na Terra é sempre a mesma, há milhões de anos. A água que você bebe hoje pode já ter sido bebida por um dinossauro!',
    'A nuvem não é fumaça nem vapor. Ela é feita de milhões de gotinhas de água tão pequenas e leves que conseguem flutuar no ar.',
    'Quase toda a água do planeta é salgada e está nos mares. De cada 100 copos de água da Terra, só uns 3 são de água doce.',
    'Em lugares muito frios, a água das nuvens cai como neve. Quando gotas congelam dentro de nuvens de tempestade, cai granizo: pedrinhas de gelo.',
    'Nas cidades, o asfalto não deixa a água entrar na terra. Por isso, quando chove muito, a água escorre toda de uma vez e pode causar enchentes.',
    'As árvores da Amazônia soltam tanta água no ar que formam os "rios voadores": ventos carregados de umidade que levam chuva para outras partes do Brasil.',
    'Debaixo do chão existe água guardada entre as pedras e a areia. É dela que vem a água dos poços e das nascentes dos rios.',
    'A roupa seca no varal porque a água evapora. Quanto mais sol e vento, mais rápido o vapor sobe!'
  ],

  quiz: [
    {
      pergunta: 'O que faz a água do mar subir para o ar?',
      icone: '🌊',
      opcoes: [{ texto: 'O calor do Sol', icone: '☀️' }, { texto: 'O vento da noite', icone: '🌬️' }, { texto: 'Os peixes', icone: '🐟' }],
      correta: 0,
      explicacao: 'O calor do Sol transforma a água em vapor, e o vapor sobe. Isso é a evaporação.'
    },
    {
      pergunta: 'Como se chama quando o vapor esfria e vira gotinhas, formando nuvens?',
      icone: '☁️',
      opcoes: [{ texto: 'Condensação', icone: '☁️' }, { texto: 'Evaporação', icone: '☀️' }, { texto: 'Infiltração', icone: '🕳️' }],
      correta: 0,
      explicacao: 'Condensação é quando o vapor esfria lá no alto e volta a ser gotinhas de água.'
    },
    {
      pergunta: 'A água que cai das nuvens como chuva, neve ou granizo é a…',
      icone: '🌧️',
      opcoes: [{ texto: 'Precipitação', icone: '🌧️' }, { texto: 'Evaporação', icone: '☀️' }, { texto: 'Condensação', icone: '☁️' }],
      correta: 0,
      explicacao: 'A água que cai das nuvens, em qualquer forma, é a precipitação.'
    },
    {
      pergunta: 'Quando a água da chuva entra na terra, acontece a…',
      icone: '🕳️',
      opcoes: [{ texto: 'Infiltração', icone: '🕳️' }, { texto: 'Evaporação', icone: '☀️' }, { texto: 'Condensação', icone: '☁️' }],
      correta: 0,
      explicacao: 'A água que entra na terra faz a infiltração e abastece as nascentes e os poços.'
    },
    {
      pergunta: 'Qual atitude cuida da água?',
      icone: '💧',
      opcoes: [{ texto: 'Fechar a torneira ao escovar os dentes', icone: '🪥' }, { texto: 'Jogar lixo no rio', icone: '🗑️' }, { texto: 'Lavar a calçada com mangueira', icone: '🚿' }],
      correta: 0,
      explicacao: 'Fechar a torneira economiza água. Lixo suja o rio, e a mangueira gasta muita água.'
    }
  ],

  mensagens: {
    acerto: ['Isso mesmo!', 'Muito bem!', 'Você acertou!', 'Que legal, continue!'],
    erro: ['Quase! Tente de novo.', 'Vamos pensar mais um pouquinho.', 'Tudo bem, tente outra vez!']
  }
});
