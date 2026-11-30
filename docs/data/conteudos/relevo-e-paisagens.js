/* GEO – Relevo e Paisagens: textos pedagógicos e dados dos perfis (RNF08).
 * Fatos conferidos: Pico da Neblina (AM), ponto mais alto do Brasil, 2.995 m (IBGE);
 * Brasília fica no Planalto Central, a mais de mil metros de altitude; o Pantanal é uma planície alagável. */
GEO.registrarConteudo('relevo-e-paisagens', {
  objetivo: 'Reconhecer formas de relevo (montanha, planalto, planície, depressão e vale) e diferenciar paisagens naturais das paisagens modificadas pelas pessoas.',
  instrucaoGeral: 'Eu sou o Loro! Vamos explorar o relevo, que é a forma do chão. Toque no terreno, arraste os nomes e descubra como as pessoas mudam a paisagem.',

  abertura: {
    texto: 'Vamos explorar o relevo! Relevo é a forma do chão: tem partes altas, baixas, planas e inclinadas.',
    passos: [
      { icone: '👆', texto: 'Toque na parte do terreno que o jogo pedir.' },
      { icone: '🏷️', texto: 'Arraste cada nome para o lugar certo.' },
      { icone: '🌧️', texto: 'Veja a água correr e como as pessoas mudam a paisagem.' }
    ]
  },

  /* Descrição de cada forma. `fisica` descreve só o que se vê (usada antes de a criança aprender os nomes);
     `curta` explica o nome; `icone` aparece nas etiquetas. */
  formas: {
    montanha:  { nome: 'Montanha',  icone: '⛰️', fisica: 'alto e inclinado, com um pico', curta: 'a parte bem alta, com lados inclinados e um pico' },
    planalto:  { nome: 'Planalto',  icone: '🏔️', fisica: 'alto e plano em cima, com beiradas que descem', curta: 'alto e quase plano em cima, com beiradas que descem' },
    planicie:  { nome: 'Planície',  icone: '🌾', fisica: 'baixo e plano', curta: 'baixa e plana, onde os rios correm devagar' },
    depressao: { nome: 'Depressão', icone: '🥣', fisica: 'largo e plano, mais baixo que as terras em volta', curta: 'larga e plana, mais baixa que as terras em volta' },
    vale:      { nome: 'Vale',      icone: '🏞️', fisica: 'baixo e apertado, entre duas encostas, com um rio no fundo', curta: 'apertado, entre dois morros, com um rio no fundo' },
    mar:       { nome: 'Mar',       icone: '🌊', fisica: 'o mar', curta: 'a água salgada, no nível do mar' }
  },

  /* Mensagens específicas para trocas comuns: etiqueta (primeiro nome) solta na parte errada (segundo nome). */
  trocas: {
    'vale>depressao': 'O vale é apertado, entre dois morros, e tem um rio no fundo. Aqui o chão é largo e plano, sem rio.',
    'depressao>vale': 'A depressão é larga e plana, sem rio, e fica mais baixa que as terras em volta. Aqui o chão é apertado e tem um rio.',
    'montanha>planalto': 'A montanha termina em um pico. Aqui o chão é alto, mas plano em cima.',
    'planalto>montanha': 'O planalto é alto, mas plano em cima. Aqui o chão termina em um pico.',
    'planicie>depressao': 'A planície é baixa e plana. Aqui o chão fica mais baixo que as terras em volta: é outra forma.',
    'depressao>planicie': 'A depressão fica mais baixa que as terras em volta. Aqui o chão é baixo e plano, sem terras altas ao redor.',
    'planicie>planalto': 'A planície é baixa. Aqui o chão é alto, lá em cima.',
    'planalto>planicie': 'O planalto é alto. Aqui o chão é baixo.'
  },

  textos: {
    mar: 'Isso é o mar! Procure na terra, no chão firme.',
    erroZona: 'Aqui o chão é {fisica}.',
    marcou: 'Você marcou {nome}.'
  },

  /* ---------- Perfis de relevo ----------
   * alturas: 12 colunas (0 a 6). O nível do mar é a altura 1.
   * zonas: faixas de colunas (de, ate, inclusive). Cada zona tem pelo menos 2 colunas (alvo de toque >= 48 px).
   * rio: coluna onde corre o rio (fundo do vale). marDe: primeira coluna do mar. */
  perfis: [
    { id: 'serra-e-planalto', alturas: [4, 6, 3, 2, 4, 4, 0, 0, 2, 2, 0, 0], rio: 3, marDe: 10,
      zonas: [ { tipo: 'montanha', de: 0, ate: 1 }, { tipo: 'vale', de: 2, ate: 3 }, { tipo: 'planalto', de: 4, ate: 5 },
               { tipo: 'depressao', de: 6, ate: 7 }, { tipo: 'planicie', de: 8, ate: 9 }, { tipo: 'mar', de: 10, ate: 11 } ] },
    { id: 'chapada-na-costa', alturas: [2, 2, 0, 0, 5, 6, 3, 2, 5, 5, 0, 0], rio: 7, marDe: 10,
      zonas: [ { tipo: 'planicie', de: 0, ate: 1 }, { tipo: 'depressao', de: 2, ate: 3 }, { tipo: 'montanha', de: 4, ate: 5 },
               { tipo: 'vale', de: 6, ate: 7 }, { tipo: 'planalto', de: 8, ate: 9 }, { tipo: 'mar', de: 10, ate: 11 } ] },
    { id: 'planalto-e-pico', alturas: [4, 4, 3, 2, 6, 4, 0, 0, 2, 2, 0, 0], rio: 3, marDe: 10,
      zonas: [ { tipo: 'planalto', de: 0, ate: 1 }, { tipo: 'vale', de: 2, ate: 3 }, { tipo: 'montanha', de: 4, ate: 5 },
               { tipo: 'depressao', de: 6, ate: 7 }, { tipo: 'planicie', de: 8, ate: 9 }, { tipo: 'mar', de: 10, ate: 11 } ] },
    { id: 'montanha-no-litoral', alturas: [2, 2, 0, 0, 4, 4, 3, 2, 6, 3, 0, 0], rio: 7, marDe: 10,
      zonas: [ { tipo: 'planicie', de: 0, ate: 1 }, { tipo: 'depressao', de: 2, ate: 3 }, { tipo: 'planalto', de: 4, ate: 5 },
               { tipo: 'vale', de: 6, ate: 7 }, { tipo: 'montanha', de: 8, ate: 9 }, { tipo: 'mar', de: 10, ate: 11 } ] }
  ],

  /* Perfis simples (só montanha, planalto e planície), usados no nível 2. */
  perfisSimples: [
    { id: 'simples-a', alturas: [4, 4, 4, 5, 6, 3, 2, 2, 2, 2, 0, 0], marDe: 10,
      zonas: [ { tipo: 'planalto', de: 0, ate: 2 }, { tipo: 'montanha', de: 3, ate: 5 }, { tipo: 'planicie', de: 6, ate: 9 }, { tipo: 'mar', de: 10, ate: 11 } ] },
    { id: 'simples-b', alturas: [2, 2, 2, 2, 4, 4, 4, 5, 6, 3, 0, 0], marDe: 10,
      zonas: [ { tipo: 'planicie', de: 0, ate: 3 }, { tipo: 'planalto', de: 4, ate: 6 }, { tipo: 'montanha', de: 7, ate: 9 }, { tipo: 'mar', de: 10, ate: 11 } ] }
  ],

  /* ---------- Cartas de paisagem (níveis 6 e 8) ---------- */
  cartas: [
    { id: 'cachoeira', tipo: 'natural',   icone: '🏞️', nome: 'Cachoeira na mata',        expl: 'A cachoeira e a mata nasceram sozinhas, sem ajuda das pessoas.' },
    { id: 'praia',     tipo: 'natural',   icone: '🏖️', nome: 'Praia deserta',             expl: 'Não há nada construído nessa praia: ela é natural.' },
    { id: 'montanha',  tipo: 'natural',   icone: '⛰️', nome: 'Montanha com floresta',     expl: 'A montanha e a floresta já estavam ali. Ninguém as construiu.' },
    { id: 'rio-mata',  tipo: 'natural',   icone: '🌳', nome: 'Rio com mata na beira',     expl: 'O rio e as árvores da beira são da natureza.' },
    { id: 'campo',     tipo: 'natural',   icone: '🌾', nome: 'Campo com capivaras',       expl: 'O campo e as capivaras vivem ali sem que as pessoas tenham mudado o lugar.' },
    { id: 'dunas',     tipo: 'natural',   icone: '🏜️', nome: 'Dunas de areia',            expl: 'O vento junta a areia e forma as dunas. Ninguém as constrói.' },
    { id: 'caverna',   tipo: 'natural',   icone: '🦇', nome: 'Caverna',                   expl: 'A água e o tempo abrem as cavernas na rocha, sem ajuda das pessoas.' },
    { id: 'cidade',    tipo: 'modificada', icone: '🏙️', nome: 'Cidade com prédios',       expl: 'A cidade foi construída por pessoas: prédios, ruas e casas.' },
    { id: 'soja',      tipo: 'modificada', icone: '🌱', nome: 'Plantação de soja',        expl: 'A plantação foi feita por pessoas: elas tiraram a mata e plantaram.' },
    { id: 'ponte',     tipo: 'modificada', icone: '🌉', nome: 'Ponte sobre o rio',        expl: 'A ponte foi construída por pessoas para atravessar o rio.' },
    { id: 'represa',   tipo: 'modificada', icone: '⚡', nome: 'Represa e usina',          expl: 'A represa foi feita por pessoas: elas fecharam o rio com uma barragem.' },
    { id: 'estrada',   tipo: 'modificada', icone: '🛣️', nome: 'Estrada cortando o morro', expl: 'As pessoas abriram a estrada no morro com máquinas.' },
    { id: 'porto',     tipo: 'modificada', icone: '🚢', nome: 'Porto com navios',         expl: 'O porto foi construído por pessoas para os navios chegarem.' },
    { id: 'pasto',     tipo: 'modificada', icone: '🐄', nome: 'Pasto com cerca e gado',   expl: 'O pasto foi feito por pessoas: elas colocaram cercas e criaram o gado.' }
  ],

  baus: {
    natural:    { nome: 'Paisagem natural',    icone: '🌿' },
    modificada: { nome: 'Paisagem modificada', icone: '🏗️' }
  },

  /* ---------- Níveis ---------- */
  niveis: [
    { /* 1 */
      titulo: 'Alto e baixo',
      instrucao: 'Toque na parte do terreno que o Loro pedir.',
      dica: 'Olhe a linha do chão: onde ela sobe, desce ou fica reta?',
      curiosidade: 'O relevo do Brasil é muito antigo. A chuva e o vento gastaram as montanhas por milhões de anos. Por isso aqui não há picos tão altos quanto os dos Andes.',
      termosDesbloqueados: ['relevo'],
      quantidade: 4,
      alto: 'alto', baixo: 'baixo', medio: 'médio',
      pedidos: [
        { id: 'mais-alta',  texto: 'Toque na parte MAIS ALTA do terreno.',   dica: 'Procure o pico: onde a linha do chão chega mais perto do céu?', ok: 'Isso! Aqui o chão chega mais alto.', erro: 'Procure uma parte ainda mais alta.' },
        { id: 'mais-baixa', texto: 'Toque na parte MAIS BAIXA da terra.',    dica: 'Procure onde a linha do chão desce mais, sem contar o mar.', ok: 'Isso! Aqui o chão é o mais baixo da terra.', erro: 'Procure uma parte ainda mais baixa.' },
        { id: 'plano',      texto: 'Toque em um lugar PLANO.',               dica: 'Plano é como uma mesa: a linha do chão fica reta, deitada.', ok: 'Isso! Aqui o chão é plano: não sobe nem desce.', erro: 'Procure onde a linha do chão fica reta.' },
        { id: 'inclinado',  texto: 'Toque em um lugar INCLINADO, uma ladeira.', dica: 'Inclinado é como um escorregador: a linha sobe ou desce.', ok: 'Isso! Aqui o chão sobe ou desce: é uma ladeira.', erro: 'Procure onde a linha do chão sobe ou desce.' },
        { id: 'alto-plano', texto: 'Toque em um lugar ALTO e PLANO.',        dica: 'Alto fica lá em cima e plano fica reto. Procure os dois juntos!', ok: 'Isso! Aqui o chão é alto e reto, como uma mesa no alto.', erro: 'Procure um lugar que seja alto e reto ao mesmo tempo.' },
        { id: 'baixo-plano', texto: 'Toque em um lugar BAIXO e PLANO.',      dica: 'Baixo fica perto do mar e plano fica reto. Procure os dois juntos!', ok: 'Isso! Aqui o chão é baixo e reto.', erro: 'Procure um lugar que seja baixo e reto ao mesmo tempo.' }
      ]
    },
    { /* 2 */
      titulo: 'Montanha, planalto e planície',
      instrucao: 'Arraste cada nome para o lugar certo do terreno.',
      dica: 'Montanha tem pico. Planalto é alto e reto em cima. Planície é baixa e reta.',
      curiosidade: 'O ponto mais alto do Brasil é o Pico da Neblina, no Amazonas, com 2.995 metros de altura, segundo o IBGE. Ele vive coberto de nuvens, por isso tem esse nome.',
      termosDesbloqueados: ['montanha', 'planalto', 'planicie'],
      etiquetas: ['montanha', 'planalto', 'planicie'],
      quantidadePerguntas: 2,
      perguntas: [
        { texto: 'Sou alto e plano em cima. Quem sou eu?', icone: '🏔️', opcoes: ['Planalto', 'Planície', 'Montanha'], correta: 0, explicacao: 'O planalto é alto e quase plano em cima.' },
        { texto: 'Sou baixa e plana. Os rios passeiam devagar por mim. Quem sou eu?', icone: '🌾', opcoes: ['Planície', 'Montanha', 'Planalto'], correta: 0, explicacao: 'A planície é baixa e plana. Os rios correm devagar por ela.' },
        { texto: 'Sou bem alta, tenho lados inclinados e um pico. Quem sou eu?', icone: '⛰️', opcoes: ['Montanha', 'Planície', 'Planalto'], correta: 0, explicacao: 'A montanha é bem alta e termina em um pico.' },
        { texto: 'Em cima sou quase plano, mas minhas beiradas descem. Quem sou eu?', icone: '🏔️', opcoes: ['Planalto', 'Montanha', 'Planície'], correta: 0, explicacao: 'O planalto tem o alto plano e beiradas que descem.' },
        { texto: 'Sou a parte mais baixa e reta, perto do nível do mar. Quem sou eu?', icone: '🌾', opcoes: ['Planície', 'Planalto', 'Montanha'], correta: 0, explicacao: 'A planície é baixa e reta.' },
        { texto: 'Pessoas sobem em mim para ver tudo lá de cima, até o pico. Quem sou eu?', icone: '🧗', opcoes: ['Montanha', 'Planície', 'Planalto'], correta: 0, explicacao: 'Do pico da montanha se vê tudo de muito alto.' }
      ]
    },
    { /* 3 */
      titulo: 'Vale e depressão',
      instrucao: 'Agora são cinco nomes. Arraste cada um para o lugar certo.',
      dica: 'O vale é apertado, com rio no fundo. A depressão é larga e plana, mais baixa que o redor.',
      curiosidade: 'Os rios nascem em lugares altos e descem para os baixos. Com o tempo, a água cava o chão e ajuda a formar os vales.',
      termosDesbloqueados: ['vale', 'depressao'],
      etiquetas: ['montanha', 'planalto', 'planicie', 'vale', 'depressao'],
      quantidadePerguntas: 2,
      perguntas: [
        { texto: 'Sou apertado, fico entre dois morros e tenho um rio no fundo. Quem sou eu?', icone: '🏞️', opcoes: ['Vale', 'Depressão', 'Planície'], correta: 0, explicacao: 'O vale é apertado e quase sempre tem um rio no fundo.' },
        { texto: 'Sou largo e plano, mais baixo que as terras em volta, e não tenho rio. Quem sou eu?', icone: '🥣', opcoes: ['Depressão', 'Vale', 'Montanha'], correta: 0, explicacao: 'A depressão é larga e fica mais baixa que as terras em volta.' },
        { texto: 'O que costuma correr no fundo de um vale?', icone: '💧', opcoes: ['Um rio', 'Uma estrada', 'Uma nuvem'], correta: 0, explicacao: 'A água desce dos morros e forma o rio no fundo do vale.' },
        { texto: 'Qual destas partes fica mais baixa que as terras em volta?', icone: '🥣', opcoes: ['A depressão', 'O planalto', 'A montanha'], correta: 0, explicacao: 'A depressão é uma parte rebaixada entre terras mais altas.' }
      ]
    },
    { /* 4 */
      titulo: 'Modele o relevo',
      instrucao: 'Suba e desça as colunas para fazer o que o Loro pedir.',
      dica: 'Escolha uma coluna com ◀ ▶ e mude a altura com ▲ ▼. No teclado, use as setas. Depois aperte Pronto!',
      curiosidade: 'As montanhas levam milhões de anos para se formar. No jogo, você faz uma em poucos segundos!',
      termosDesbloqueados: [],
      quantidade: 3,
      colunas: 10,
      alturaInicial: 2,
      textos: {
        titulo: 'Pedido do Loro',
        pronto: 'Pronto!',
        recomecar: 'Recomeçar terreno',
        coluna: 'Coluna {n} de {total}, altura {h}',
        achou: 'Isso! Você modelou {artigo} {nome}.'
      },
      pedidos: [
        { id: 'montanha',  forma: 'montanha',  texto: 'Faça uma MONTANHA.',  icone: '⛰️', dica: 'Levante uma coluna bem alto (5 ou 6) e deixe as vizinhas mais baixas dos dois lados.',
          falta: 'Quase! A montanha precisa de um pico bem alto, com colunas mais baixas dos dois lados.' },
        { id: 'planicie',  forma: 'planicie',  texto: 'Faça uma PLANÍCIE.',  icone: '🌾', dica: 'Deixe 3 colunas vizinhas baixas (1 ou 2) e na mesma altura. Mexa em outra parte para o terreno mudar.',
          falta: 'Quase! A planície é baixa e plana: deixe 3 colunas vizinhas na mesma altura, 1 ou 2. Mexa também em outra parte do terreno.' },
        { id: 'planalto',  forma: 'planalto',  texto: 'Faça um PLANALTO.',   icone: '🏔️', dica: 'Deixe 3 colunas vizinhas bem altas (4 ou mais) e na mesma altura, com uma beirada que desce.',
          falta: 'Quase! O planalto precisa ser alto E plano em cima: deixe 3 colunas vizinhas na mesma altura, 4 ou mais, com uma beirada que desce.' },
        { id: 'vale',      forma: 'vale',      texto: 'Faça um VALE.',       icone: '🏞️', dica: 'Deixe 1 ou 2 colunas baixas (até 2) bem no meio de duas colunas altas (4 ou mais).',
          falta: 'Quase! O vale é baixo e apertado: deixe 1 ou 2 colunas baixas, até 2, entre duas colunas altas, de 4 ou mais.' },
        { id: 'depressao', forma: 'depressao', texto: 'Faça uma DEPRESSÃO.', icone: '🥣', dica: 'Deixe 2 colunas vizinhas bem baixas (0 ou 1) e iguais, com terras bem mais altas dos dois lados.',
          falta: 'Quase! A depressão é larga e baixa: deixe 2 colunas vizinhas iguais, com altura 0 ou 1, e terras bem mais altas dos dois lados.' }
      ],
      artigos: { montanha: 'uma', planicie: 'uma', planalto: 'um', vale: 'um', depressao: 'uma' }
    },
    { /* 5 */
      titulo: 'Para onde a água corre?',
      instrucao: 'Está chovendo! Toque no lugar onde a água da chuva vai parar.',
      dica: 'A água só desce. Siga a ladeira para baixo até o primeiro lugar baixo.',
      curiosidade: 'Brasília fica no Planalto Central, a mais de mil metros de altura. Muitos rios importantes do Brasil nascem nos planaltos.',
      termosDesbloqueados: [],
      quantidade: 3,
      textos: {
        pergunta: 'Onde a água da chuva vai parar? Toque no lugar.',
        aqui: 'A chuva cai aqui, mas a água não fica parada: ela escorre pela ladeira.',
        ainda: 'A água ainda não para aí. Ela desce a ladeira até o lugar mais baixo que alcança.',
        certo: 'A água sempre corre do lugar alto para o baixo. No fundo do vale ela forma o rio!',
        pousou: {
          vale: 'A água parou no vale e forma o rio!',
          depressao: 'A água juntou-se no lugar mais baixo, a depressão.',
          planicie: 'Na planície a água corre devagar.',
          mar: 'Rios e chuva acabam chegando ao mar.'
        }
      }
    },
    { /* 6 */
      titulo: 'Natural ou modificada?',
      instrucao: 'Arraste cada paisagem para o baú certo.',
      dica: 'Se foi a natureza que fez, é natural. Se as pessoas construíram ou plantaram, é modificada.',
      curiosidade: 'Quando as pessoas constroem casas, estradas e plantações, elas modificam a paisagem. Cuidar da mata na beira dos rios ajuda a proteger o solo e a água.',
      termosDesbloqueados: ['paisagem-modificada'],
      quantidade: 8
    },
    { /* 7 */
      titulo: 'O que mudou?',
      instrucao: 'Compare Antes e Depois. Toque no Depois no que as pessoas mudaram.',
      dica: 'Procure o que as pessoas construíram ou plantaram. O morro, o rio e o céu já estavam lá.',
      curiosidade: 'Uma represa guarda a água de um rio para gerar energia e abastecer cidades. Mas ela também muda o rio e o lugar onde os bichos vivem.',
      termosDesbloqueados: [],
      acharMeta: 4,
      textos: {
        antes: 'Antes',
        depois: 'Depois',
        placar: 'Mudanças achadas: {n} de {meta}',
        ultima: 'Você achou {meta}! Olhe: a última mudança estava aqui.',
        achado: 'Achou: {nome}!'
      },
      mudancas: [
        { id: 'ponte',    nome: 'Ponte',            icone: '🌉', frase: 'As pessoas construíram uma ponte para atravessar o rio.' },
        { id: 'estrada',  nome: 'Estrada',          icone: '🛣️', frase: 'As pessoas abriram uma estrada no meio da mata.' },
        { id: 'casas',    nome: 'Casas',            icone: '🏠', frase: 'As pessoas construíram casas onde antes havia mata.' },
        { id: 'plantacao', nome: 'Plantação',       icone: '🌱', frase: 'As pessoas tiraram a mata e fizeram uma plantação.' },
        { id: 'represa',  nome: 'Represa',          icone: '⚡', frase: 'As pessoas fecharam o rio com uma barragem e formaram uma represa.' },
        { id: 'postes',   nome: 'Postes de luz',    icone: '💡', frase: 'As pessoas colocaram postes para levar luz às casas.' },
        { id: 'pasto',    nome: 'Pasto com gado',   icone: '🐄', frase: 'As pessoas fizeram um pasto com cerca e criaram gado.' }
      ],
      iguais: [
        { id: 'morro', nome: 'O morro', msg: 'O morro já estava aí antes. Procure o que as pessoas construíram.' },
        { id: 'rio',   nome: 'O rio',   msg: 'O rio já estava aí antes. Procure o que as pessoas construíram.' },
        { id: 'ceu',   nome: 'O céu',   msg: 'O céu e o sol já estavam aí antes. Procure o que as pessoas construíram.' },
        { id: 'mata',  nome: 'A mata que ficou', msg: 'Essa mata já estava aí antes. Procure o que as pessoas construíram ou plantaram.' }
      ],
      pergunta: {
        texto: 'Uma mudança que ajuda as pessoas e cuida da natureza é…',
        icone: '🌳',
        opcoes: ['plantar árvores na beira do rio', 'jogar lixo no rio', 'cortar toda a mata'],
        correta: 0,
        explicacao: 'As árvores da beira do rio protegem a água e o solo.'
      }
    },
    { /* 8 */
      titulo: 'Expedição do Capitão',
      instrucao: 'Resolva a charada ou o desafio de cada parada.',
      dica: 'Pense no nome de cada forma e olhe o desenho: alto, baixo, plano, apertado.',
      curiosidade: 'O Pantanal é uma das maiores planícies alagáveis do mundo. Na época das chuvas, os rios transbordam e a água cobre os campos.',
      termosDesbloqueados: [],
      quantidade: 6,
      rodadas: [
        { tipo: 'zona', alvo: ['planicie'], icone: '🌾', texto: 'Sou baixa e plana, e não fico no meio de terras altas. Os rios passeiam devagar por mim.',
          erro: 'A pista fala de uma parte baixa e plana, sem terras altas em volta.', ok: 'Isso! A planície é baixa e plana.' },
        { tipo: 'zona', alvo: ['vale'], icone: '🏞️', texto: 'Sou apertado, entre duas encostas. Um rio corre no meu fundo.',
          erro: 'A pista fala de uma parte apertada, entre morros, com um rio no fundo.', ok: 'Isso! No fundo do vale corre um rio.' },
        { tipo: 'zona', alvo: ['depressao'], icone: '🥣', texto: 'Sou larga e plana, mais baixa que as terras em volta, e não tenho rio.',
          erro: 'A pista fala de uma parte larga e mais baixa que as terras em volta.', ok: 'Isso! A depressão é mais baixa que o redor.' },
        { tipo: 'zona', alvo: ['planalto'], icone: '🏔️', texto: 'Sou alto e plano em cima, e tenho beiradas que descem.',
          erro: 'A pista fala de uma parte alta e reta em cima.', ok: 'Isso! Esse é o planalto.' },
        { tipo: 'zona', alvo: ['planicie', 'depressao'], icone: '🌾', texto: 'Onde é melhor plantar arroz, que gosta de terra baixa, plana e molhada?',
          erro: 'O arroz precisa de terra baixa e plana, onde a água demora a escorrer.', ok: 'Isso! Em terra baixa e plana a água fica parada.' },
        { tipo: 'zona', alvo: ['montanha'], icone: '🧗', texto: 'Onde o Capitão sobe para ver tudo lá do alto, até o pico?',
          erro: 'Para ver tudo, o Capitão precisa chegar ao ponto que termina em pico.', ok: 'Isso! Do pico da montanha se vê longe.' },
        { tipo: 'zona', alvo: ['planalto'], icone: '🏙️', texto: 'Onde é bom construir uma cidade plana, lá no alto?',
          erro: 'Procure um lugar alto, mas reto em cima, para caber a cidade.', ok: 'Isso! No alto e reto cabe uma cidade.' },
        { tipo: 'zona', alvo: ['vale'], icone: '💧', texto: 'Onde é melhor procurar o rio que corre no fundo, entre morros?',
          erro: 'O rio desse perfil corre no fundo, entre duas encostas.', ok: 'Isso! O rio corre no fundo do vale.' },
        { tipo: 'carta', carta: 'ponte' },
        { tipo: 'carta', carta: 'cachoeira' },
        { tipo: 'carta', carta: 'soja' },
        { tipo: 'carta', carta: 'dunas' }
      ]
    }
  ],

  curiosidades: [
    'O ponto mais alto do Brasil é o Pico da Neblina, no Amazonas, com 2.995 metros de altura, segundo o IBGE. Ele vive coberto de nuvens, por isso tem esse nome.',
    'O relevo do Brasil é muito antigo. A chuva e o vento gastaram as montanhas por milhões de anos. Por isso aqui não há picos tão altos quanto os dos Andes.',
    'O Pantanal é uma das maiores planícies alagáveis do mundo. Na época das chuvas, os rios transbordam e a água cobre os campos.',
    'Brasília fica no Planalto Central, a mais de mil metros de altura. Muitos rios importantes do Brasil nascem nos planaltos.',
    'Os rios nascem em lugares altos e descem para os baixos. Com o tempo, a água cava o chão e ajuda a formar os vales.',
    'Quando as pessoas constroem casas, estradas e plantações, elas modificam a paisagem. Cuidar da mata na beira dos rios ajuda a proteger o solo e a água.'
  ],

  quiz: [
    {
      pergunta: 'Como se chama a forma do chão, com partes altas e baixas?',
      icone: '⛰️',
      opcoes: [{ texto: 'Relevo', icone: '⛰️' }, { texto: 'Clima', icone: '☀️' }, { texto: 'Mapa', icone: '🗺️' }],
      correta: 0,
      explicacao: 'Relevo é a forma do chão: tem partes altas, baixas, planas e inclinadas.',
      dica: 'É a palavra que descreve se o chão sobe, desce ou é plano.'
    },
    {
      pergunta: 'Qual forma de relevo é alta e quase plana em cima?',
      icone: '🏔️',
      opcoes: [{ texto: 'Planalto', icone: '🏔️' }, { texto: 'Planície', icone: '🌾' }, { texto: 'Vale', icone: '🏞️' }],
      correta: 0,
      explicacao: 'O planalto fica no alto e é quase plano em cima.',
      dica: 'Pense em uma mesa bem alta.'
    },
    {
      pergunta: 'O que costuma correr no fundo de um vale?',
      icone: '🏞️',
      opcoes: [{ texto: 'Um rio', icone: '💧' }, { texto: 'Uma estrada de ferro', icone: '🚂' }, { texto: 'Uma nuvem', icone: '☁️' }],
      correta: 0,
      explicacao: 'A água desce dos morros e forma o rio no fundo do vale.',
      dica: 'A água sempre desce para o lugar mais baixo.'
    },
    {
      pergunta: 'A água da chuva corre…',
      icone: '🌧️',
      opcoes: [{ texto: 'do lugar alto para o lugar baixo', icone: '⬇️' }, { texto: 'do lugar baixo para o lugar alto', icone: '⬆️' }, { texto: 'sempre parada', icone: '⏸️' }],
      correta: 0,
      explicacao: 'A água sempre desce: ela corre do lugar alto para o baixo.',
      dica: 'Pense em uma bola de gude numa ladeira.'
    },
    {
      pergunta: 'Qual destas é uma paisagem modificada pelas pessoas?',
      icone: '🏗️',
      opcoes: [{ texto: 'Uma cidade com ponte e prédios', icone: '🏙️' }, { texto: 'Uma cachoeira na mata', icone: '🏞️' }, { texto: 'Uma praia deserta', icone: '🏖️' }],
      correta: 0,
      explicacao: 'A cidade, a ponte e os prédios foram construídos por pessoas.',
      dica: 'Procure o que as pessoas construíram.'
    }
  ],

  mensagens: {
    acerto: ['Isso! Você é um bom explorador, marujo!', 'Muito bem! O terreno não tem segredos para você!', 'Acertou! Que olho de águia!', 'Perfeito, explorador!'],
    erro: ['Quase! Olhe o terreno de novo, marujo.', 'Ainda não! Tente mais uma vez.', 'Tudo bem errar! Observe a forma do chão.', 'Vamos tentar de novo, explorador!']
  }
});
