/* GEO – Regiões e Estados: textos pedagógicos e dados do mapa (RNF08).
 * Regiões e estados: IBGE. Contornos: @svg-maps/brazil 2.0.0 (Victor Cazanave), licença CC BY 4.0,
 * simplificados para fins educativos (viewBox 0 0 613 639). Áreas e população: IBGE (Censo 2022). */
GEO.registrarConteudo('regioes-e-estados', {
  objetivo: 'Reconhecer as cinco regiões do Brasil (IBGE), seus estados, siglas e capitais, e localizá-los no mapa.',
  credito: 'Mapa: IBGE (regiões e estados) · contornos © @svg-maps/brazil, CC BY 4.0 – simplificado para fins educativos',
  instrucaoGeral: 'Eu sou o Loro! Vamos explorar o mapa do Brasil: as cinco regiões, os estados, as siglas e as capitais. Depois, viaje de estado em estado com o capitão!',

  abertura: {
    texto: 'O Brasil tem cinco regiões, 26 estados e o Distrito Federal. Vamos explorar o mapa de pertinho!',
    passos: [
      { icone: '👆', texto: 'Toque no lugar que o Loro pedir. O mapa chega bem pertinho!' },
      { icone: '🧩', texto: 'Monte o quebra-cabeça das regiões.' },
      { icone: '🧭', texto: 'Viaje de estado em estado, passando pelas divisas.' }
    ]
  },

  /* As cinco regiões do IBGE. `desc` descreve a região quando a criança toca nela por engano;
   * `onde` ajuda a achar a região pedida. */
  regioes: {
    'norte':        { nome: 'Norte',        desc: 'a maior do Brasil',                        onde: 'fica lá em cima, no alto do mapa',                 fato: 'Tem 7 estados e é a maior região do Brasil.' },
    'nordeste':     { nome: 'Nordeste',     desc: 'a que tem nove estados',                   onde: 'fica na ponta leste do Brasil, perto do mar',      fato: 'Tem 9 estados, todos com praias.' },
    'centro-oeste': { nome: 'Centro-Oeste', desc: 'a do meio do Brasil, onde fica Brasília',  onde: 'fica bem no meio do mapa',                         fato: 'Tem 3 estados e o Distrito Federal, onde fica Brasília.' },
    'sudeste':      { nome: 'Sudeste',      desc: 'a que tem São Paulo e o Rio de Janeiro',   onde: 'fica acima da região Sul, junto ao mar',           fato: 'Tem 4 estados: São Paulo, Rio de Janeiro, Minas Gerais e Espírito Santo.' },
    'sul':          { nome: 'Sul',          desc: 'a menor do Brasil, com três estados',      onde: 'fica lá embaixo no mapa',                          fato: 'É a menor região, com 3 estados: Paraná, Santa Catarina e Rio Grande do Sul.' }
  },

  /* Nome com artigo (para frases) e uma pista curta por estado (usada em dicas e erros). */
  estadosExtra: {
    'AC': { art: 'o Acre',                pista: 'no extremo oeste do Brasil, vizinho do Peru e da Bolívia' },
    'AL': { art: 'Alagoas',               pista: 'pequeno, entre Pernambuco e Sergipe' },
    'AM': { art: 'o Amazonas',            pista: 'o maior estado do Brasil' },
    'AP': { art: 'o Amapá',               pista: 'no extremo norte, cortado pela linha do Equador' },
    'BA': { art: 'a Bahia',               pista: 'o maior estado do Nordeste' },
    'CE': { art: 'o Ceará',               pista: 'na costa norte do Nordeste, onde fica Fortaleza' },
    'DF': { art: 'o Distrito Federal',    pista: 'pequeno, dentro de Goiás; lá fica Brasília' },
    'ES': { art: 'o Espírito Santo',      pista: 'pequeno, no litoral, entre a Bahia e o Rio de Janeiro' },
    'GO': { art: 'Goiás',                 pista: 'o estado que abraça o Distrito Federal' },
    'MA': { art: 'o Maranhão',            pista: 'fica entre o Pará e o Piauí' },
    'MG': { art: 'Minas Gerais',          pista: 'grande e sem mar' },
    'MS': { art: 'Mato Grosso do Sul',    pista: 'onde fica boa parte do Pantanal' },
    'MT': { art: 'Mato Grosso',           pista: 'grande, quase no centro da América do Sul' },
    'PA': { art: 'o Pará',                pista: 'o segundo maior, onde fica a foz do rio Amazonas' },
    'PB': { art: 'a Paraíba',             pista: 'onde fica o ponto mais a leste do Brasil' },
    'PE': { art: 'Pernambuco',            pista: 'comprido, de leste a oeste' },
    'PI': { art: 'o Piauí',               pista: 'tem o menor litoral do Brasil' },
    'PR': { art: 'o Paraná',              pista: 'o mais ao norte da região Sul' },
    'RJ': { art: 'o Rio de Janeiro',      pista: 'pequeno, com a cidade do Rio de Janeiro' },
    'RN': { art: 'o Rio Grande do Norte', pista: 'na esquina do Brasil, no canto do Nordeste' },
    'RO': { art: 'Rondônia',              pista: 'entre o Amazonas e o Mato Grosso' },
    'RR': { art: 'Roraima',               pista: 'o estado mais ao norte do Brasil' },
    'RS': { art: 'o Rio Grande do Sul',   pista: 'o estado mais ao sul do Brasil' },
    'SC': { art: 'Santa Catarina',        pista: 'entre o Paraná e o Rio Grande do Sul' },
    'SE': { art: 'Sergipe',               pista: 'o menor estado do Brasil' },
    'SP': { art: 'São Paulo',             pista: 'o estado com mais moradores do Brasil' },
    'TO': { art: 'o Tocantins',           pista: 'o mais novo, criado em 1988' }
  },

  /* Modelos de frase. {em}, {de}, {art}: nome com artigo ("no Paraná", "do Paraná", "o Paraná"). */
  textos: {
    n1Pergunta: 'Toque na região {regiao}.',
    n1Acerto: 'Isso! Essa é a região {regiao}.',
    n1Erro: 'Você tocou na região {tocada}, {desc}. A região {alvo} {onde}.',
    n1Dica: 'Cada região tem uma cor e um nome escrito. A {alvo} {onde}.',
    pecaErro: 'Aí não é o lugar da região {peca}. A região {peca} {onde}. Olhe a forma!',
    pecaAcerto: 'Encaixou! Essa é a região {regiao}.',
    pecaDica: 'Olhe a forma da peça. A Norte é a maior e fica no alto. A Sul é a menor e fica embaixo.',
    estadoPergunta: 'Toque {em}.',
    estadoPerguntaDF: 'Toque no Distrito Federal, onde fica Brasília.',
    estadoAcerto: 'Isso! {Art}.',
    estadoErro: 'Você tocou {emTocado}. Procure {art}: {pista}.',
    estadoDica: 'Procure {art}: {pista}.',
    siglaPergunta: 'Qual estado tem a sigla {uf}?',
    siglaRegiao: 'Ele fica na região {regiao}.',
    siglaErro: 'Você tocou {emTocado} ({ufTocado}). Procure {uf}: {pista}.',
    siglaDica: 'A sigla {uf} é {de}. Procure: {pista}.',
    siglaAcerto: 'Isso! {uf} é a sigla {de}.',
    capAPergunta: '{capital} é a capital de qual estado?',
    capAErro: 'Você tocou {emTocado}, e a capital dele é {capTocada}. Procure o estado de {capital}.',
    capADica: 'Os pontos vermelhos são as capitais. {capital} fica na região {regiao}. Qual estado é o dela?',
    capAcerto: 'Isso! {capital} é a capital {de}.',
    capBPergunta: 'Qual é a capital {de}?',
    capBDica: 'O estado destacado fica na região {regiao}. Pense no nome da cidade principal dele.',
    viagemPergunta: 'Vá {deOrigem} até {destino}.',
    viagemErro: '{Atual} não encosta {emTocado}. Escolha um estado que faça divisa com {atual}.',
    viagemJa: 'Você já está {emAtual}! Toque num estado vizinho.',
    viagemLonge: 'Você deu uma volta grande! O caminho mais curto tinha {n} passos.',
    viagemChegou: 'Chegou! Foram {passos} passos. O caminho mais curto tinha {curto}.',
    viagemDica: 'Ande de estado em estado, sempre para um vizinho que encosta no estado atual. Olhe onde fica o destino e vá nessa direção.'
  },

  /* 8 viagens possíveis (3 por partida). Todas com 2 a 4 divisas de distância (conferido em busca em largura). */
  viagens: [
    { de: 'RS', para: 'SP' }, { de: 'PR', para: 'BA' }, { de: 'SP', para: 'DF' }, { de: 'CE', para: 'BA' },
    { de: 'AC', para: 'MT' }, { de: 'MA', para: 'GO' }, { de: 'RJ', para: 'GO' }, { de: 'RR', para: 'MT' }
  ],

  niveis: [
    {
      tipo: 'regioes', titulo: 'As cinco regiões',
      instrucao: 'Toque na região que o Loro pedir.',
      dica: 'Cada região tem uma cor e um nome escrito. Leia os nomes no mapa.',
      curiosidade: 'O IBGE divide o Brasil em cinco grandes regiões: Norte, Nordeste, Centro-Oeste, Sudeste e Sul. Juntas, elas têm 26 estados e o Distrito Federal.',
      termosDesbloqueados: ['regiao']
    },
    {
      tipo: 'quebra-cabeca', titulo: 'Quebra-cabeça das regiões',
      instrucao: 'Arraste cada peça para o lugar dela no mapa.',
      dica: 'Olhe a forma da peça. A Norte é a maior e fica no alto. A Sul é a menor e fica embaixo.',
      curiosidade: 'A região Norte é a maior do Brasil: ocupa quase metade do país. A região Sul é a menor, com apenas três estados.',
      termosDesbloqueados: []
    },
    {
      tipo: 'estados', titulo: 'Estados do Sul e do Sudeste', regioes: ['sul', 'sudeste'], quantidade: 5,
      instrucao: 'Toque no estado que o Loro pedir.',
      dica: 'O Sul fica embaixo e tem 3 estados. O Sudeste fica acima dele e tem 4.',
      curiosidade: 'São Paulo é o estado com mais moradores do Brasil: mais de 44 milhões de pessoas.',
      termosDesbloqueados: ['estado']
    },
    {
      tipo: 'estados', titulo: 'Estados do Nordeste', regioes: ['nordeste'], quantidade: 6,
      instrucao: 'Toque no estado que o Loro pedir.',
      dica: 'O Nordeste tem nove estados. Quase todos ficam colados ao mar.',
      curiosidade: 'O Nordeste é a região com mais estados: são nove. E todos eles têm praia!',
      termosDesbloqueados: []
    },
    {
      tipo: 'estados', titulo: 'Norte e Centro-Oeste', regioes: ['norte', 'centro-oeste'], quantidade: 6, incluir: ['DF'],
      instrucao: 'Toque no estado que o Loro pedir.',
      dica: 'O Norte é a região grande lá em cima. O Centro-Oeste fica no meio e tem o Distrito Federal.',
      curiosidade: 'Tocantins é o estado mais novo do Brasil. Ele foi criado em 1988, separado de Goiás.',
      termosDesbloqueados: ['distrito-federal']
    },
    {
      tipo: 'siglas', titulo: 'Siglas dos estados', quantidade: 6, maxPorRegiao: 2,
      instrucao: 'Ache o estado que tem a sigla pedida.',
      dica: 'A sigla é o nome do estado escrito com duas letras. O mapa chega perto da região certa.',
      curiosidade: 'O Amazonas é o maior estado do Brasil. Sergipe é o menor. Dentro do Amazonas caberiam mais de 70 Sergipes!',
      termosDesbloqueados: ['sigla']
    },
    {
      tipo: 'capitais', titulo: 'Capitais', quantidadeA: 3, quantidadeB: 3,
      instrucao: 'Descubra a capital ou o estado pedido.',
      dica: 'Cada ponto vermelho é uma capital. Pense na cidade mais importante de cada estado.',
      curiosidade: 'Brasília foi construída para ser a capital do Brasil e foi inaugurada em 1960. Vista de cima, a cidade lembra um avião.',
      termosDesbloqueados: ['capital']
    },
    {
      tipo: 'viagem', titulo: 'Viagem do Capitão', quantidade: 3,
      instrucao: 'Toque em estados vizinhos, um a um, até chegar ao destino.',
      dica: 'Ande de estado em estado, sempre para um vizinho que encosta no estado atual.',
      curiosidade: 'O Brasil encosta em quase todos os países da América do Sul. Só o Chile e o Equador não fazem fronteira com a gente.',
      termosDesbloqueados: ['divisa']
    }
  ],

  curiosidades: [
    'O IBGE divide o Brasil em cinco grandes regiões: Norte, Nordeste, Centro-Oeste, Sudeste e Sul. Juntas, elas têm 26 estados e o Distrito Federal.',
    'A região Norte é a maior do Brasil: ocupa quase metade do país. A região Sul é a menor, com apenas três estados.',
    'O Amazonas é o maior estado do Brasil. Sergipe é o menor. Dentro do Amazonas caberiam mais de 70 Sergipes!',
    'O Nordeste é a região com mais estados: são nove. E todos eles têm praia!',
    'Tocantins é o estado mais novo do Brasil. Ele foi criado em 1988, separado de Goiás.',
    'Brasília foi construída para ser a capital do Brasil e foi inaugurada em 1960. Vista de cima, a cidade lembra um avião.',
    'O Brasil encosta em quase todos os países da América do Sul. Só o Chile e o Equador não fazem fronteira com a gente.',
    'São Paulo é o estado com mais moradores do Brasil: mais de 44 milhões de pessoas.'
  ],

  quiz: [
    {
      pergunta: 'Quantas regiões tem o Brasil, segundo o IBGE?', icone: '🗺️',
      opcoes: [{ texto: 'Três', icone: '3️⃣' }, { texto: 'Cinco', icone: '5️⃣' }, { texto: 'Vinte e seis', icone: '🔢' }],
      correta: 1,
      explicacao: 'O IBGE divide o Brasil em cinco regiões: Norte, Nordeste, Centro-Oeste, Sudeste e Sul.',
      dica: 'Lembre das cores do mapa: verde, laranja, amarelo, rosa e azul.'
    },
    {
      pergunta: 'Qual é a região com mais estados?', icone: '🏖️',
      opcoes: [{ texto: 'Sul', icone: '🔵' }, { texto: 'Norte', icone: '🟢' }, { texto: 'Nordeste', icone: '🟠' }],
      correta: 2,
      explicacao: 'O Nordeste tem nove estados. O Norte tem sete.',
      dica: 'É a região laranja, na ponta leste do Brasil.'
    },
    {
      pergunta: 'O que é a sigla de um estado?', icone: '🔤',
      opcoes: [{ texto: 'O nome escrito com duas letras', icone: '✍️' }, { texto: 'A capital do estado', icone: '🏙️' }, { texto: 'O desenho do estado no mapa', icone: '🖼️' }],
      correta: 0,
      explicacao: 'A sigla é um jeito curto de escrever o nome. PR é o Paraná, e BA é a Bahia.',
      dica: 'PR, SP e BA são exemplos de siglas.'
    },
    {
      pergunta: 'Onde fica Brasília, a capital do Brasil?', icone: '🏛️',
      opcoes: [{ texto: 'Em São Paulo', icone: '🌆' }, { texto: 'No Amazonas', icone: '🌴' }, { texto: 'No Distrito Federal', icone: '⭐' }],
      correta: 2,
      explicacao: 'Brasília fica no Distrito Federal, no meio do Centro-Oeste.',
      dica: 'No mapa ela tem uma estrela, bem pequenininha.'
    },
    {
      pergunta: 'Dois estados que encostam um no outro são…', icone: '🧭',
      opcoes: [{ texto: 'vizinhos, separados por uma divisa', icone: '🤝' }, { texto: 'duas capitais do Brasil', icone: '🏙️' }, { texto: 'duas regiões diferentes', icone: '🎨' }],
      correta: 0,
      explicacao: 'A linha que separa um estado do outro é a divisa. Quem encosta é vizinho.',
      dica: 'Pense na linha que separa o Paraná de Santa Catarina.'
    }
  ],

  mapa: {
    fonte: "Contornos: @svg-maps/brazil 2.0.0 (Victor Cazanave), licença CC BY 4.0, simplificados. Regiões e capitais: IBGE.",
    viewBox: "0 0 613 639",
    estados: [
      {"uf":"AC","nome":"Acre","regiao":"norte","capital":"Rio Branco","capitalXY":[96.7,237.5],"centro":[55.3,227.0],"caixa":[0.3,192.8,115.2,255.9],"d":"M30.7 238L28.7 238L29 235.4L25.8 230L12.8 228.5L16.5 224.5L16.5 222.1L7.6 212.1L5.8 206.8L3.9 205.7L4.9 203.1L0.3 199.6L1.4 196.5L4.9 195.8L3.5 192.8L21.5 200.3L57.3 209.1L83.7 223.3L115.2 236.7L108.4 242.2L100.5 245.9L98.6 248.9L93 248.6L89.6 253.4L82 255.9L82.1 253.8L71.9 252.7L63.9 252.4L57.6 254.8L54.6 252.7L52.9 253.9L53.3 231.3L54.7 229L42.5 237.9Z","vizinhos":["AM","RO"]},
      {"uf":"AL","nome":"Alagoas","regiao":"nordeste","capital":"Maceió","capitalXY":[597.4,232.8],"centro":[583.6,230.3],"caixa":[558.5,219.6,606.7,245.8],"d":"M562.2 230.6L558.5 227.5L566 220L577.9 227L587.7 225.5L593.3 220.5L597.6 221.1L601.6 219.6L606.7 220.9L587.1 245.8L579 240L577.7 237.6Z","vizinhos":["BA","PE","SE"]},
      {"uf":"AM","nome":"Amazonas","regiao":"norte","capital":"Manaus","capitalXY":[218.4,130.5],"centro":[145.2,147.3],"caixa":[3.5,47.6,275.5,235.4],"d":"M166.1 47.6L176.8 52.4L175.2 57.2L178 60.9L180.7 69.5L179.1 71L180.1 74.2L179.1 83.1L182.9 91.4L179.7 94.1L187.2 99.9L189.7 103.6L193.9 104.2L195 93.3L199.9 89.8L204.3 90.7L207.1 95.2L213.6 93L212.8 89.3L218 78.6L236.5 78.6L236.6 87.2L238.7 89.2L238.3 92L243.1 95.2L244 98.4L255.2 106.7L264.4 110.3L269.5 115.9L273.6 115.7L275.5 118.6L245.6 182.9L242.8 186.3L247.9 196.2L244.1 204L245.3 208.1L242.8 217.6L193.7 218.6L192 217.2L188.8 220.3L185.6 218.8L184.9 215.9L182.9 215.6L181.6 212.3L179.1 211.4L176.5 207.7L174.3 206.6L163.6 206.6L160.5 210.9L156.6 213.2L157.6 215L154.4 218.4L154.5 221.7L144.2 222L139.7 229L137.3 226.2L129.2 231.2L125.8 228.5L119 228.6L117.4 232.3L112.2 235.4L83.7 223.3L57.3 209.1L21.5 200.3L3.5 192.8L5.4 187.9L14 182.3L12.4 176.8L16.5 169.8L18.3 161.7L33.1 152.2L47.8 150.1L50.9 146.5L57.8 146.4L59.7 149.4L63.5 148.3L72.5 102.9L71.6 97.6L68.8 93.8L68.9 90.2L61.9 84.6L62.1 73.1L71.2 70.7L73.9 72.5L76.4 72.1L76.2 68.7L74.2 66.1L65.2 65.5L65.2 55.6L69.7 54.5L91.6 55.4L90 53.4L90.9 51.5L95.3 55.1L103 48.9L108.5 57L108.4 63.9L111.6 63.2L120.7 70.5L123.2 70.7L131.5 66.8L132.8 68.1L131.7 70.8L132.7 72.1L135.8 68L137.8 67.8L138.7 64.8L145.5 62.5L150.3 58.7L152.3 59.2L155.2 56.8L156.4 51.9L165.8 48.8Z","vizinhos":["AC","MT","PA","RO","RR"]},
      {"uf":"AP","nome":"Amapá","regiao":"norte","capital":"Macapá","capitalXY":[358.1,81.7],"centro":[344.1,59.7],"caixa":[300.4,14.1,376.7,100.4],"d":"M345.2 100L339.4 99.7L335.7 95.8L333.9 88.2L330.9 84.9L329.3 85.1L327.8 81.6L326.1 76.1L326.3 70.9L321.6 67.5L321.2 62.6L317.7 60L314.2 60.4L308 55.3L301 54.7L300.4 44L301.7 44.1L301.7 46.1L310.8 49.4L316.4 45.4L319.8 47.3L322.8 45.7L324.3 47.9L329.7 47.9L334.9 43L338.3 33.2L347.2 20.3L350.9 17.7L352.3 20.5L350.7 14.1L358.1 21.8L358.9 33.6L364.3 48.6L367.6 53.6L376 55.7L376.6 61.6L373.2 63.4L376 62.8L376.2 64.3L367.9 71.9L363 79.1L359.9 80L354.3 85.6L348.4 93.8L348.2 98ZM368.6 53L367.1 50.8L367.1 49.9L369 49L370.3 51.7ZM371.1 70.6L370.6 69.6L371.7 68.5L373.9 68.6L374.8 67.9L373.8 69.9Z","vizinhos":["PA"]},
      {"uf":"BA","nome":"Bahia","regiao":"nordeste","capital":"Salvador","capitalXY":[554.3,285.0],"centro":[504.3,277.5],"caixa":[428.4,215.0,571.1,371.3],"d":"M527.8 365.6L527.5 361.8L523.4 358.8L522.9 355.5L521.5 356.2L522.9 348.5L527.2 347.1L526.8 343L531.7 338.8L533.2 335.7L527.5 330.6L516.3 328.3L510.3 329.5L509.8 325.6L503.3 319.4L498.6 320.4L481.7 311.6L476.6 314L471.3 312.6L470.4 310.6L471.8 306.9L465.3 305.4L459.7 306.9L454.8 311.1L444.2 316.4L441.3 319.8L438.5 319.5L436.1 321.2L438.7 312.6L438.6 307.5L433.7 301L433.1 295.9L436.1 290.7L434.4 288.6L436.3 284.6L433.6 282.2L434.7 277.4L432 275L432.2 271.2L436.3 268.4L433 266.3L436 263.3L430.5 261.7L428.4 258.8L431.5 253.4L433.7 252.2L432.6 250L441.1 243.2L443.5 243.2L447.8 250.3L452 252.2L455.9 251.8L462.2 247.3L466.4 247.6L473 239.2L473.4 234.6L471.2 229.2L474.5 227.6L478.7 229.1L482.2 228.2L486.1 230.8L492.3 229.9L494.6 227.3L498.9 225.7L502 226.4L503.9 224.5L503.8 222.1L507.6 221.3L509.5 217.8L516.6 219.6L517.7 224.8L519.9 225.7L519.3 229.4L521.1 230L525.8 228L527 223.6L531.6 223L532.6 219.8L540.7 215L544.3 217.8L549.7 219L552.2 222.1L554.4 219.7L554.2 221.6L557.3 223.6L559 229L561.9 230L561.7 234L565.7 239.6L565.6 248L562.1 250.1L559.2 249.4L558.4 252L562.4 257.3L562.7 260.4L567.2 263L571.1 262.5L567.1 271.4L557.2 284.6L553.8 285.9L554.2 281.3L552.3 281L551.2 279L549.9 282.8L548.8 282.8L548.7 280.3L547.8 281.6L550.7 283.6L545.3 294.2L546.4 293.7L547.1 296.6L546.6 302.5L545.3 303.9L547.7 300.4L545.5 312L548.5 331.7L543.3 352.6L544.4 361L539.5 365.3L536.2 371.3Z","vizinhos":["AL","ES","GO","MG","PE","PI","SE","TO"]},
      {"uf":"CE","nome":"Ceará","regiao":"nordeste","capital":"Fortaleza","capitalXY":[553.7,139.9],"centro":[537.2,161.5],"caixa":[508.6,125.5,574.1,204.3],"d":"M574.1 157.1L566.6 160.7L559.6 173.9L557.6 176.6L555.3 176.4L553 179.5L552.7 181.5L553.9 181.8L550.5 190.5L554 195.8L551.3 200.6L547.1 204.2L545.5 204.3L541.2 199.5L536.6 196.8L522.6 197L521.9 194.1L524.5 188L519.9 185.7L518.9 183.1L515.4 165.6L516.7 163.4L515.1 158.4L515.6 150.9L510.6 141.1L508.7 133.6L511.9 126.8L523.6 125.5L531 126.3L554.5 139.9L567.7 153.3L572.8 155.1Z","vizinhos":["PB","PE","PI","RN"]},
      {"uf":"DF","nome":"Distrito Federal","regiao":"centro-oeste","capital":"Brasília","capitalXY":[407.9,330.2],"centro":[409.4,329.8],"caixa":[401.8,325.3,417.0,334.1],"d":"M417 334.1L402.3 334.1L401.8 330.9L402.7 329L403.1 325.3L415 325.3L416.8 327.3L416.9 329.5L416.3 330.7L416.1 333.1Z","vizinhos":["GO","MG"]},
      {"uf":"ES","nome":"Espírito Santo","regiao":"sudeste","capital":"Vitória","capitalXY":[525.6,404.1],"centro":[520.5,391.8],"caixa":[501.6,364.2,536.2,419.9],"d":"M501.9 411.6L502.2 404.3L503.9 402.3L509.6 402L512.8 393.4L516 390.1L516.3 384.7L513.9 380.6L511.7 379.8L516.6 378.9L514.9 376.4L515.3 372.9L513.1 370.9L516.5 367.7L518.9 368.5L517.3 365.4L524.3 364.2L536.2 371.3L534.9 377.5L535.5 389.7L534 392.9L530.7 394.9L527.2 403.5L525.5 402.6L526.6 404.4L524.7 408.7L521.2 412.5L519.1 412.9L515.9 419.9L504.5 417.1L503.8 412.4Z","vizinhos":["BA","MG","RJ"]},
      {"uf":"GO","nome":"Goiás","regiao":"centro-oeste","capital":"Goiânia","capitalXY":[386.5,344.6],"centro":[381.2,333.9],"caixa":[324.6,277.0,438.7,390.3],"d":"M417 334.1L416.8 327.3L415 325.3L403.1 325.3L402.3 334.1L417 334.1L414.6 341.5L417.7 344.1L419.4 348.7L413.4 357.1L417.4 359L416.2 363.5L417.4 366.9L406.9 373.9L401.9 371.3L391.6 370.9L384.6 376.4L381.4 374.7L378.3 376.4L374.5 375.7L369.8 377.2L366.4 384.1L364.3 384.4L361.7 387.2L361.4 390.3L357.6 387.1L346.1 383.2L336.4 377.6L329.8 377L331.7 372.5L327.4 371.7L325 354.3L327.9 347.5L333.8 342.1L336.8 335.2L339.9 331.6L345.6 330.3L349.3 320.3L357.8 315.6L361.5 302L361.4 296.9L365.6 290.3L367.9 280.6L370.9 277L369.2 283L384.9 287.9L389.8 278.4L393.7 288.4L396.4 286.2L403.7 286L403.4 288.3L409.9 290.4L411.1 287L413.6 289.9L417.9 286.9L433.6 282.1L436.3 284.5L434.4 288.5L436.1 290.6L434.3 292L433.1 297.4L435.4 304.4L438.6 307L438.5 313.3L436 316.3L432.8 316L429.4 312.7L428.3 318.5L423.6 318L422.8 321.2L424 322.5L422.8 326L424.4 331.1Z","vizinhos":["BA","DF","MG","MS","MT","TO"]},
      {"uf":"MA","nome":"Maranhão","regiao":"nordeste","capital":"São Luís","capitalXY":[463.8,121.4],"centro":[448.3,161.4],"caixa":[394.4,98.8,502.6,243.0],"d":"M458.8 129.2L456.3 133.3L461.9 127.6L464.1 120.6L468 119.6L466.5 123.5L463.3 125.3L464 126.1L465.6 125L465.4 126.6L469.7 121.7L477.1 121.5L477.3 118.8L485.2 120.5L496.1 125.6L500.5 126.3L500.1 124.9L502.3 124.6L502.6 127.7L496.3 135.5L492.2 135.8L484.3 147.9L486.3 151.9L484.9 156.2L486.9 164.5L482.6 169.4L482.4 171.9L483 176.3L486.6 179.8L485.4 185.9L484.2 187.2L478 188.1L473 186.2L468.3 187.2L458.1 196.1L447.6 199.7L445.5 201.6L443.5 209.9L437.6 221.1L440.5 229.3L438.1 243L435.4 241L431.9 240.8L427.5 234.3L428.9 230.3L425 228.3L423.6 224L420.4 222.7L423.2 219.4L424.3 214L429.6 212.5L429.8 206.2L428 205L421.5 207.3L414.5 199.3L413.9 195.5L410.2 194.2L413.9 190.7L415.9 179.6L414.1 168.3L408.7 165.8L407.7 163.7L403.6 163.9L400.8 162.4L394.4 165.3L409.1 153.4L412.6 152.7L416.7 145.4L420.3 142.6L422.7 134.8L426.9 130L428 126.1L427 124.5L430.6 121.5L431 117.4L434 112.1L432.5 109L434.2 108.2L434.7 102.4L437.7 98.8L439.5 101.7L441.4 100.4L442 103.4L443.4 102L445.9 102.5L445.7 106.1L447.8 102.5L447.4 109.1L449.5 108.1L450.4 105.1L455.1 104.3L453.7 107L455.6 106.6L457.7 110.3L460.1 110.6L460.8 113.9L458.3 118.2L461.5 115.5L462.9 118.2L459.5 122L457.8 128.6Z","vizinhos":["PA","PI","TO"]},
      {"uf":"MG","nome":"Minas Gerais","regiao":"sudeste","capital":"Belo Horizonte","capitalXY":[469.4,397.5],"centro":[458.0,373.9],"caixa":[358.9,305.3,533.2,447.1],"d":"M527.8 365.6L524.3 364.2L517.3 365.4L518.9 368.5L516.5 367.7L513.1 370.9L515.3 372.9L514.9 376.4L516.6 378.9L511.7 379.8L513.9 380.6L516.3 384.7L516 390.1L512.8 393.4L509.6 402L503.9 402.3L502.2 404.3L501.9 411.6L497.6 414.8L498.3 415.5L494 425.2L495.5 427.2L483.4 432.7L471.6 433L447.2 442.7L441.5 441.9L441.5 445.2L439.5 446.5L432 446.6L430 443.3L431.2 442.5L430.7 440.8L427.1 438.8L426.8 429.2L429.4 423L425.5 421.4L421.8 422.1L418.3 413.9L420 409.4L417.2 406L417.8 401.6L414.6 398.3L408.4 398.5L407.8 400.6L405.1 401.3L402.4 399.4L401.4 400.6L393.2 401.3L392.2 406L391 405.4L390.4 401.3L387.3 403.8L385.9 399.4L382 397.2L376.8 397.9L369.9 396.9L367.4 395.2L359.2 400.1L359.9 390.1L361.7 390L363.4 385.1L366.4 384.1L369.8 377.2L374.5 375.7L378.3 376.4L381.4 374.7L384.6 376.4L391.6 370.9L401.9 371.3L406.9 373.9L417.4 366.9L416.2 363.5L417.4 359L413.4 357.1L419.4 348.7L417.7 344.1L414.6 341.5L417 334.1L424.4 331.1L422.8 326L424 322.5L422.8 321.2L423.6 318L428.3 318.5L429.4 312.7L432.8 316L437 315.3L436.5 321.4L438.5 319.5L441.4 319.7L444.2 316.4L463.5 305.3L471.9 306.9L470.4 310.5L471.3 312.5L476.6 314L481.7 311.5L498.5 320.4L503.3 319.3L509.8 325.5L510.3 329.5L518.2 328.4L527.5 330.6L532 333.5L533.2 335.7L531.7 338.8L526.8 343L527.2 347.1L523.7 347.6L522 351.8L521.5 356.2L522.9 355.5L523.4 358.8L527.6 361.8Z","vizinhos":["BA","DF","ES","GO","MS","RJ","SP"]},
      {"uf":"MS","nome":"Mato Grosso do Sul","regiao":"centro-oeste","capital":"Campo Grande","capitalXY":[302.7,406.1],"centro":[299.5,404.7],"caixa":[247.6,352.7,360.5,466.6],"d":"M359.2 400.1L358.5 402.9L355.2 404L350.3 408.6L349.5 413.2L345.7 417.8L346 420.7L342.8 425.3L342.8 427.3L338 433.7L328.5 440.1L325.6 443.9L319.1 446.9L316.8 454L313 456.3L311.1 465.1L308.7 466.6L302.7 462.4L296.4 465.6L290.4 465L286.8 446.4L287.4 442.7L283.6 436.9L278.1 436.6L275.1 433.2L271.4 436.2L267.6 436.6L250.3 433.5L253 415L247.6 401.5L252.4 398.4L248.2 394.5L253.5 383.1L254.7 383L253.6 380.8L257.5 369.3L254.5 361.5L258.3 364.3L264 362.4L269.5 354.8L274.4 354.9L279.5 352.7L287.6 356.1L288.6 358L294.1 360.8L298.7 360.2L301.8 357.9L304.3 358L307.4 360.7L310.5 359.9L317.5 353.8L316.3 360.4L314.5 361.1L312.8 364.9L315.8 366.3L327.3 366.2L327.7 372.1L331.7 372.5L329.8 377L336.4 377.6L346.1 383.2L357.6 387.1L360.5 389.8L358.9 394.2Z","vizinhos":["GO","MG","MT","PR","SP"]},
      {"uf":"MT","nome":"Mato Grosso","regiao":"centro-oeste","capital":"Cuiabá","capitalXY":[279.6,327.1],"centro":[282.5,285.4],"caixa":[193.6,196.2,371.3,366.5],"d":"M207.2 296.3L212.8 292.3L214.8 286.1L217.8 284.1L220.5 279L220.6 271.5L217.6 267.7L217.2 264.4L220.2 259.5L218.8 255.9L213.1 255.5L212.2 253.8L195 253.7L195.9 244.7L194.1 240.2L195.7 232.3L193.6 227.2L195.7 220.8L193.7 218.6L241.5 218.3L245.3 208.1L244.1 204L247.9 196.2L255.4 210.6L256.4 217.7L264.3 223.2L264.7 225.8L268.1 226.4L269.2 228.6L371.3 235.5L365.8 249.2L363.3 261.1L364.8 263.3L363.8 265.6L364.9 267.8L364.6 279.1L365.6 282.4L367.4 283.6L365.6 290.3L361.4 296.9L359.8 309.8L356.4 317L352.9 317.4L349.3 320.3L345.6 330.3L339.9 331.6L332.5 344.1L327.9 347.5L324.6 357.7L327.3 366.2L315.8 366.3L312.8 364.9L314.5 361.1L316.3 360.4L317.5 353.8L310.5 359.9L306.4 360.7L304.3 358L301.8 357.9L298.7 360.2L294.1 360.8L288.6 358L287.6 356.1L279.5 352.7L274.4 354.9L269.5 354.8L264 362.4L258.3 364.3L251.6 357.2L249.8 357.8L244 353.9L242.6 344.4L244.7 341.7L244.9 338L216.3 337.8L215.3 325.1L209.9 319L214.8 318.9L214.5 311.4L211.3 304.1L212.8 301.2L211.4 298.3Z","vizinhos":["AM","GO","MS","PA","RO","TO"]},
      {"uf":"PA","nome":"Pará","regiao":"norte","capital":"Belém","capitalXY":[398.2,104.8],"centro":[323.9,147.3],"caixa":[234.9,42.6,436.0,235.5],"d":"M371.3 235.5L274.3 229.6L269.2 228.6L268.1 226.4L264.7 225.8L264.3 223.2L256.4 217.7L255.4 210.6L251.6 201.4L246.6 192.4L243.5 189.7L242.7 186.3L245.5 182.9L275.4 118.6L273.6 115.7L269.5 115.9L264.3 110.3L255.1 106.7L248.6 102.2L243.9 98.4L243 95.2L238.3 92L238.7 89.2L236.6 87.2L234.9 61.7L237.4 63.8L239.2 62.2L241.9 62.5L242.2 59.6L245.4 57.6L249.9 58.7L253.8 55.5L257.4 55.5L260.5 51.6L264.1 50.8L267.6 52.8L273.9 52L281.8 53.5L282.8 50.4L279.5 47.3L281.5 43L285.7 44.9L297.4 42.6L301 44.6L301.1 54.7L308 55.3L314.2 60.4L317.7 60L321.2 62.6L321.6 67.6L326.4 70.9L326.1 76.1L327.9 81.6L329.4 85.1L331 84.9L333.9 88.2L335.7 95.8L339.5 99.7L345.3 100L343.6 103.9L340.2 103L332.7 107L339.2 105.9L340.5 108.4L355.5 100.9L359.4 96.5L362 96.5L361.9 102.9L364.5 109.6L362.2 111.6L357.3 110.4L354.1 107.7L351.2 113.9L353.2 118.1L351.9 113.7L354.5 109.5L356.8 110.7L359.4 113.6L358.5 116.2L359.4 119.6L361.8 121L359.2 118.4L359.6 114.2L360.4 113L361.8 113.8L363.8 116.6L362.1 112.5L364.3 110.2L367.9 110.9L368.4 112.4L374.9 110.4L380.6 111.2L385.4 108.7L386.2 109.5L382.6 117.1L382.9 121.9L387.6 111.5L391 110.6L395.3 104.9L399.5 107.8L399.7 105.3L403.2 104.8L398.7 105L398.6 102.3L400.8 102.5L401.3 97.4L405.3 93.1L406.7 94.1L410.1 92L410.3 93.7L413.2 92L415.5 94.7L414.6 91.4L417.3 91.4L420.7 93.8L422.4 93L422.4 96.1L424.4 93.2L425 95.2L427.5 94.9L427.8 98.2L434.4 97L433.3 100.4L435.4 99.3L436 100.9L434.2 108.2L432.5 109L434.1 110.5L433.1 115.2L431 117.4L430.7 121.5L427 124.5L428 126.1L427 130L422.7 134.8L420.3 142.6L416.8 145.4L412.6 152.7L409.1 153.4L394.4 165.3L400.3 166L403.9 169.3L401.5 171.3L402.6 174.1L401.7 176.8L399.3 178.2L399.4 180.8L395.8 183.5L395.7 185.5L387.1 190L387.6 194.9L384.7 199.2L388.1 203.4L385.7 212.6L381.8 219.2L378.6 221.1L374 227.4ZM392.5 105.2L387.9 107.2L382.5 107.4L380 109.7L378.7 107.5L377.8 110.3L374.1 108.6L369.1 110.6L365.9 110L362.2 102.8L362.7 100L366.1 99.3L363.6 99L362.5 97.2L362.8 92.2L366.2 92.7L363.6 89.9L364.8 86.2L369.8 83.7L380.5 86L387.6 84.3L399.7 86.2L400.3 87.9L397.7 96.1ZM345.2 105L344.5 104.5L345.6 102.3L345.5 100.5L348.1 99.8L349 98.9L348.9 96.1L349.8 93.5L351.1 92L353.3 90.5L356.2 90.3L356.9 92.7L355 97.9L353.9 98.6L351.8 101.4L346.8 104.7ZM373.7 82.1L369.5 81.8L368.8 80.4L368.8 79.2L372.2 78.8L374.4 77.5L379.2 76.9L380.6 77.9L380.5 78.9L377.9 80.3L376.1 82.8L375 83.3ZM378.5 82.1L380.4 80.9L382.4 81L384 81.6L384.6 83.2L383.7 84L379.7 84.6L377.4 83.7L377.2 83.1ZM361.5 86.5L358.9 85.6L359.7 83.5L364 82.2L365.3 82.3L366.1 83ZM371 76.8L370.1 76.5L370.1 74.3L371.3 73L374 72.2L374.6 73.7ZM357.1 97L358.2 92.9L360.8 91.2L362.2 91.1L362.1 92.9L360.5 93.3ZM368 79.5L366.5 78.7L367.4 77.7L368.1 73.8L369 72.5L370 77.3L369.6 78.2L368.6 78.6ZM353.2 89.7L353.1 88.9L355.6 85.3L357.8 84.1L357.2 86.5ZM367.1 82.6L365.7 81.8L364.7 80.1L365.7 78.9L367.8 80.2L368.1 82.2ZM361.7 113.2L360.2 112.6L359.5 113L358.7 112.7L357.1 111L357.1 110.4L358.3 110.4L361.4 111.7ZM340.6 107.7L340.4 106.3L341 105.3L343.4 104.5L345 105.7L343.7 106.5L341.2 106.9ZM353.3 101L353.6 99.6L355.4 98L356.1 95.2L356.5 97.1L355.6 99.9L354.9 100.5Z","vizinhos":["AM","AP","MA","MT","RR","TO"]},
      {"uf":"PB","nome":"Paraíba","regiao":"nordeste","capital":"João Pessoa","capitalXY":[611.2,192.8],"centro":[580.6,192.8],"caixa":[550.5,175.6,612.3,211.0],"d":"M610.7 199.4L608.2 197.4L604.7 196.9L598.6 202.1L584.6 205.3L583.2 208.5L578.4 211L575.8 209.3L575.6 206.2L572.5 206.5L575.2 202.9L574.8 199.8L577.8 198.8L577.4 197.1L572.4 195.6L562.5 203L558.3 204.2L556.9 202L554.1 202.9L551.2 200.4L554 195.8L551.7 193.6L550.7 189.6L554.6 180.8L560.3 183.5L565.5 180L566 178L574.5 175.7L575.1 177.3L569.7 185.9L573.2 186.4L574.1 188.3L581 187.2L582.2 190.7L585.1 189L585 185.4L586.5 185.2L585.5 181.4L587.4 180L593.6 182.6L609.6 183.2L610.6 192.9L611.7 190.6L612.3 193.6L612 198.8Z","vizinhos":["CE","PE","RN"]},
      {"uf":"PE","nome":"Pernambuco","regiao":"nordeste","capital":"Recife","capitalXY":[610.9,207.4],"centro":[562.4,211.7],"caixa":[509.6,195.1,612.1,229.9],"d":"M558.5 227.5L557.3 223.5L554.3 221.4L554.4 219.6L552.2 221.9L549.7 218.9L544.4 217.7L540.7 214.9L532.7 219.6L531.6 222.8L527.1 223.4L525.8 227.9L521.2 229.9L519.3 229.3L520 225.6L517.8 224.7L517.1 220L509.6 217.7L521.9 208.4L522.7 204.4L520.8 202.2L520.8 197.2L536.6 196.8L541.2 199.5L545.5 204.3L551.3 200.6L554.1 202.9L556.9 202L558.3 204.2L562.5 203L573.9 195.1L577.9 198.5L574.8 199.8L575.2 202.9L572.5 206.5L575.6 206.2L575.8 209.3L578.4 211L583.2 208.5L584.6 205.3L598.6 202.1L604.7 196.9L611.6 199.6L610.8 203.6L611.9 205.5L606.7 220.9L601.6 219.6L597.6 221.1L593.3 220.5L587.7 225.5L577.9 227L566 220Z","vizinhos":["AL","BA","CE","PB","PI"]},
      {"uf":"PI","nome":"Piauí","regiao":"nordeste","capital":"Teresina","capitalXY":[487.2,161.2],"centro":[484.6,197.2],"caixa":[437.7,125.0,524.5,252.1],"d":"M506 127.2L510.2 127.6L511.5 129L508.6 135.1L515.6 150.9L515.1 158.4L516.7 163.4L515.4 165.6L517.1 175.3L519.9 185.7L524.5 188L521.9 194.1L522.6 197L520.2 198L520.8 202.2L522.7 204.4L521.9 208.4L509.6 217.7L507.6 221.2L503.8 222L503.9 224.4L502.1 226.2L499 225.6L489.1 230.5L485.3 230.4L482.2 228.1L478.7 229L476.5 227.5L471.3 229.1L473.4 234.5L473.3 238.2L469.4 245.1L465 247.9L460 247.9L456 251.7L452 252.1L447.9 250.2L443.5 243.2L438.2 243L440.6 229.3L437.7 221.1L443.5 209.9L445.5 201.6L447.6 199.7L458.1 196.2L468.4 187.2L473 186.2L478.1 188.1L484.3 187.2L485.5 185.9L486.6 179.8L483.1 176.3L482.5 171.9L482.6 169.4L486.9 164.5L484.9 156.2L486.3 151.9L484.4 147.9L492.2 135.8L496.4 135.5L502.3 129.3L502.3 125Z","vizinhos":["BA","CE","MA","PE","TO"]},
      {"uf":"PR","nome":"Paraná","regiao":"sul","capital":"Curitiba","capitalXY":[386.2,490.2],"centro":[349.6,476.7],"caixa":[302.9,440.8,404.8,512.3],"d":"M397 499.7L388.8 499.9L382.6 504L375.7 500.2L366.5 500.5L361.7 504.4L356.2 505.2L354.8 507.5L355.6 510.5L352.9 512.3L351.6 510.4L343.6 510.1L340.8 507.9L331.2 505.8L326.2 506.4L322.8 504.2L317.9 504.5L314.2 493.7L310.8 491.3L305.4 493.7L303.1 492.6L308.6 471.7L307.2 468.2L311.1 465.1L313 456.3L316.8 454L319.1 446.9L328.9 441.6L340 442.4L342.3 440.8L350.1 443.4L355.1 443L362.5 447.5L375.2 447.2L380.8 453.3L381.5 463.1L387.1 471.8L385.9 477L397 477.3L398.6 478.6L396.9 482.9L398.3 484.2L400 480.6L402.9 481L403.3 486.3L404.8 488.2L402.9 490.7L402.6 488.6L404 487.7L400 487.9L398.6 491L394.9 490.1L395.1 491.3L400.5 492.7L398 496.2L394.3 497.5L397.1 497.8Z","vizinhos":["MS","SC","SP"]},
      {"uf":"RJ","nome":"Rio de Janeiro","regiao":"sudeste","capital":"Rio de Janeiro","capitalXY":[481.0,447.3],"centro":[489.5,435.2],"caixa":[455.1,411.6,516.0,454.8],"d":"M468.6 450.5L468.9 449.5L474.7 449.1L472.2 447.6L468 447.8L465.6 449.7L463 447.5L457.7 450.7L457.5 452.6L460.8 453.7L456.8 454.5L455.1 452.4L456.2 448.9L464.4 445.8L466 443.7L465.3 442L458.7 442.1L456.3 438.4L471.6 433L483.5 432.8L495.5 427.2L494.1 425.2L498.3 415.5L497.6 414.8L501.9 411.6L503.9 412.4L504.5 417.1L516 419.9L514.7 425L515.9 431.7L503.5 437.8L500 441.5L499.3 447.5L482.7 448L483.9 444.1L483 443.3L480 445.1L481.3 448.5Z","vizinhos":["ES","MG","SP"]},
      {"uf":"RN","nome":"Rio Grande do Norte","regiao":"nordeste","capital":"Natal","capitalXY":[605.7,172.1],"centro":[582.8,172.9],"caixa":[552.7,157.1,609.6,190.7],"d":"M609.6 183.2L593.6 182.6L587.4 180L585.5 181.4L586.5 185.2L585 185.4L585.1 189L582.2 190.7L581 187.2L574.1 188.3L573.2 186.4L569.7 185.9L575.1 177.3L574.5 175.7L566 178L565.5 180L560.3 183.5L554.6 180.8L552.7 181.5L554.5 177.3L557.6 176.6L559.6 173.9L566.6 160.7L574.1 157.1L582.7 161.3L593.8 160.5L601.5 162.3L605.5 168.8Z","vizinhos":["CE","PB"]},
      {"uf":"RO","nome":"Rondônia","regiao":"norte","capital":"Porto Velho","capitalXY":[157.8,218.5],"centro":[174.5,252.6],"caixa":[112.2,206.6,221.1,296.3],"d":"M187.6 291.2L185.9 287.9L175.6 285.5L172.1 282.9L171 280L166.9 280.7L161.5 277L157.5 278.2L150.6 277L148.4 273.4L140.7 269.4L139.8 265.7L137.8 265.6L138.2 263.5L134.7 258.1L136.1 253.5L133.9 245.4L136.3 241L134.9 233.3L131.9 235.4L124 234.4L115.2 236.7L112.2 235.4L117.4 232.3L119 228.6L125.8 228.5L129.2 231.2L137.3 226.2L139.7 229L144.2 222L154.5 221.7L154.4 218.4L157.6 215L156.6 213.2L160.5 210.9L163.6 206.6L174.3 206.6L176.5 207.7L179.1 211.4L181.6 212.3L182.9 215.6L184.9 215.9L185.6 218.8L188.8 220.3L190.1 218.3L193.4 217.5L195.7 220.8L193.6 227.2L195.7 232.3L194.1 240.2L195.9 244.7L195 253.7L212.2 253.8L213.1 255.5L218.8 255.9L220.2 259.5L217.2 264.4L217.6 267.7L220.6 271.5L221.1 276.7L218.3 283.2L214.8 286.1L212.8 292.3L207.2 296.3L202.6 293.3L190.6 294.2Z","vizinhos":["AC","AM","MT"]},
      {"uf":"RR","nome":"Roraima","regiao":"norte","capital":"Boa Vista","capitalXY":[208.2,38.4],"centro":[197.0,50.0],"caixa":[143.9,0.3,236.5,104.2],"d":"M234.9 61.7L236.5 78.6L218 78.6L212.8 89.3L213.6 93L207.1 95.2L204.3 90.7L199.9 89.8L195 93.3L193.9 104.2L189.7 103.6L187.2 99.9L179.7 94.1L182.9 91.4L179.1 83.1L180.1 74.2L179.1 71L180.7 69.5L178 60.9L175.2 57.2L176.8 52.4L171.2 50.5L169.9 48.4L166.8 48.3L166.3 44.6L155.9 43.8L156.6 40L153.2 32.6L153.4 26.4L146.6 20.6L143.9 15.9L146.2 16.3L147.2 18.1L154.4 18.4L156.1 21.8L162 20.9L164.3 22.3L166.8 20.7L173.9 26.9L176.2 25.1L176.3 19.5L180.8 17.2L185.4 18.6L194.6 16.2L195.3 14L198.3 12.2L203.4 12L205 9L208.7 7L209.8 5.2L207.4 1.3L217.1 0.7L219.1 4.2L218.4 9.1L216.5 12L223.9 14.1L223 16.7L225.6 21.6L221.5 27.5L219.1 37.8L220.5 45.5L223 46.7L222.8 53.3L224.6 53.6L223.9 54.7L230.6 60.6Z","vizinhos":["AM","PA"]},
      {"uf":"RS","nome":"Rio Grande do Sul","regiao":"sul","capital":"Porto Alegre","capitalXY":[355.6,570.8],"centro":[323.1,566.1],"caixa":[256.2,518.7,379.6,638.8],"d":"M322.3 638.8L319.8 637.2L320 627.6L326.6 619.9L319.5 614.8L314.4 606.1L308 603L303.2 596.7L293.3 592.9L287.8 585.6L283.8 589.7L281.1 589.8L281.2 584.7L268.6 572.2L264.6 572.3L262.3 575.6L257.5 575.3L256.2 573.7L260.6 570L261.3 566.9L265 565.1L272 555L274.6 553.7L276.7 548.9L282.9 541.3L286 542L285.2 538.7L289.9 536.4L291.9 533.5L296.5 531.9L299.8 526.7L308.1 524.7L312.4 520.7L318.5 520.7L322.3 518.7L323.5 520.2L332.7 522L339.7 521.6L344.4 523.9L345.4 526.4L348.9 525.7L358.1 531.8L365.4 541.6L378.7 543.1L379.6 545.5L376.3 547.5L375.4 553.1L372.3 557.7L374.1 558.9L374.1 556.7L375.6 555.9L379.6 558.3L363.8 589.1L358.3 595.8L345.7 605.4L342.6 609.7L343.4 605.5L342.3 603.4L345.9 604.3L355.4 596.9L356.8 589.8L359.8 590.6L360 587.1L363.9 583.9L364.2 578.8L366.1 578.6L365.5 573.8L359.8 577.7L355 570.5L354.4 573.2L356.1 577.6L355 584.8L353.8 581.8L352 589.5L344.3 594.5L342.7 600.6L340.3 601.9L340.9 605.5L339.7 607.6L342.3 609.6L337.8 615.8L333.9 627.1Z","vizinhos":["SC"]},
      {"uf":"SC","nome":"Santa Catarina","regiao":"sul","capital":"Florianópolis","capitalXY":[397.4,527.6],"centro":[367.1,521.8],"caixa":[315.0,499.6,398.5,558.9],"d":"M379.6 558.3L375.6 555.9L374.1 556.7L374.1 558.9L372.3 557.7L375.4 553.1L376.3 547.5L379.6 545.5L378.7 543.1L365.4 541.6L358.1 531.8L348.9 525.7L345.4 526.3L344.4 523.9L339.6 521.6L332.7 522L323.5 520.2L322.3 518.7L318.5 520.7L315 520.3L317.2 515.3L317.9 504.5L322.8 504.2L326.2 506.3L331.2 505.8L340.8 507.8L343.5 510L351.5 510.3L352.9 512.2L355.6 510.5L354.7 507.5L356.1 505.1L361.7 504.4L366.4 500.4L375.7 500.2L382.5 503.9L388.8 499.8L397 499.6L397 503L395.5 504.1L393.7 501.1L394.3 505L396.6 507.6L395.4 512.2L396.5 519.2L398.5 521L396.4 521.4L396 528.6L397.3 532.4L395.9 538.8L394.2 543.5L392.5 540.8L393.8 544L392.9 545.7L384.4 552ZM397.4 531.7L397.5 529.5L398.3 527.1L398.1 524.9L399.7 524.2L400.3 525.1L399.8 527.7L398.4 529.8L398.6 531ZM397 507.4L395.1 505.3L397.9 502.9L398.6 504Z","vizinhos":["PR","RS"]},
      {"uf":"SE","nome":"Sergipe","regiao":"nordeste","capital":"Aracaju","capitalXY":[576.7,252.4],"centro":[570.8,247.1],"caixa":[558.4,230.6,587.1,262.8],"d":"M570.2 262L567.3 262.8L562.8 260.2L562.4 257.1L558.4 251.8L559.3 249.2L562.1 249.9L565.7 247.8L565.7 239.5L561.7 233.9L562.2 230.6L577.7 237.6L579 240L587.1 245.8L580.2 249.5L577.6 252.6L575.4 249.8L577.2 251.2L576.7 253.2L575.4 255.3L573.5 254.1L574.6 257.2L572 260.5L572.5 256.7Z","vizinhos":["AL","BA"]},
      {"uf":"SP","nome":"São Paulo","regiao":"sudeste","capital":"São Paulo","capitalXY":[427.4,458.1],"centro":[394.9,436.6],"caixa":[325.7,395.2,466.1,488.2],"d":"M404.8 488.2L403.3 486.3L402.9 481L400 480.6L398.3 484.2L397.2 483.7L398.6 478.6L397 477.3L385.9 477L387.1 471.8L381.5 463.1L380.8 453.3L375.2 447.2L362.5 447.5L355.1 443L350.1 443.4L342.3 440.8L340 442.4L328.9 441.6L325.7 443.9L328.5 440.1L338 433.7L342.8 427.3L342.8 425.3L346 420.7L345.7 417.8L349.5 413.2L350.3 408.6L355.2 404L358.5 402.9L360.4 399L365.9 395.8L376.7 397.9L382 397.2L385.9 399.4L387.3 403.8L390.4 401.3L391 405.4L392.2 406L393.3 401.3L401.4 400.6L402.4 399.4L405.1 401.3L407.8 400.6L408.4 398.5L414.6 398.3L417.9 401.6L417.2 406L420.1 409.4L418.3 413.9L421.9 422.1L425.5 421.4L429.5 423.1L426.9 429.2L426.4 437.2L430.7 440.9L431.2 442.6L430 443.3L432 446.6L440.8 446.2L441.6 441.9L447.2 442.7L455.6 438.8L458.7 442.1L465.3 442L466.1 443.6L462.9 446.5L457.3 447.7L455.1 452.3L457.2 454.9L454.5 454.5L452.1 457.2L446.6 459.4L446.5 462.8L439.1 461.8L433.1 466.2L431.5 463.5L430.6 466.1L405.8 483L407.8 484.5ZM449.2 465.2L446 464.3L446.1 463.5L447 462.9L448.1 461L449.5 461.9L449.6 464.9Z","vizinhos":["MG","MS","PR","RJ"]},
      {"uf":"TO","nome":"Tocantins","regiao":"norte","capital":"Palmas","capitalXY":[400.9,240.9],"centro":[401.1,240.1],"caixa":[363.3,162.3,441.1,290.4],"d":"M433.6 282.1L417.9 286.9L413.6 289.9L411.1 287L409.9 290.4L403.4 288.3L403.7 286L396.4 286.2L393.7 288.4L389.8 278.4L384.9 287.9L369.2 283L370.9 277L367.4 283L365.6 282.4L363.8 265.6L364.8 263.3L363.3 261.1L365.8 249.2L374 227.4L378.6 221.1L381.8 219.2L385.7 212.6L388.1 203.4L384.8 199.2L387.6 194.8L387.1 190L395.7 185.5L396.7 182.2L399.5 180.7L399.6 177.7L401.7 176.8L402.6 174.1L401.5 171.3L403.9 169.3L400.4 166L394.9 165.3L398.1 162.8L407.8 163.7L408.7 165.8L414.2 168.3L416 179.6L413.9 190.7L410.2 194.2L414 195.4L414.5 199.3L421.6 207.3L428 205L429.8 206.2L429.7 212.6L424.4 214L423.3 219.4L420.4 222.7L423.6 224.1L425.1 228.3L428.9 230.3L427.5 234.3L432 240.8L441.1 243.2L432.6 249.9L433.7 252.1L431.5 253.4L428.4 258.7L430.5 261.6L436 263.3L433 266.2L436.3 268.3L432 272L432.3 276.1L434.9 277.7Z","vizinhos":["BA","GO","MA","MT","PA","PI"]}
    ]
  }
});
