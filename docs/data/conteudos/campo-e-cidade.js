/* Conteúdo pedagógico do jogo "Campo e Cidade" (2º ao 4º ano).
 * Tudo que a criança lê fica aqui. O código do jogo só interpreta estes dados.
 *
 * Mensagem-chave: campo e cidade dependem um do outro; nenhum é "melhor".
 * Cada nível sorteia rodadas/cartas de listas maiores (a quantidade jogada está em `quantidade`).
 *
 * N1  cartas       { id, icone, nome, onde: 'campo'|'cidade', por }
 * N2  trabalhadores{ id, icone, nome, frase, onde: 'campo'|'cidade'|'dois', por }
 * N3  cadeias      { id, titulo, dica, etapas: [{ icone, nome, det }] x4 }  (ordem certa = ordem escrita)
 * N4  pares        { id, de, pista, acerto, mp: { icone, nome }, produto: { icone, nome } }
 * N5  viagens      { id, certos[8], errados[6] } (cada item: { icone, nome, por })
 * N6  quadros      (do mais antigo ao mais novo) + `mudou` (5 rodadas de toque) + `quem` (pergunta)
 * N7  problemas    { id, nome, icone, texto, mx, my (posição na cena 800x300), certa, erradas[2], explicacao }
 * N8  rodadas      { icone, texto, opcoes: [..], correta, explicacao }  (correta = índice escrito)
 */
GEO.registrarConteudo('campo-e-cidade', {
  objetivo: 'Descobrir os trabalhos do campo e da cidade e como um depende do outro.',
  instrucaoGeral: 'Uma estrada liga o campo à cidade. Vamos viajar de caminhão e descobrir como um ajuda o outro!',

  abertura: {
    texto: 'Uma estrada liga o campo à cidade! Dirija o caminhãozinho e descubra como um ajuda o outro.',
    passos: [
      { icone: '👆', texto: 'Toque na carta e depois no lugar certo. Ou arraste!' },
      { icone: '🚚', texto: 'Leve cargas pela estrada, do campo à cidade.' },
      { icone: '🦜', texto: 'Ficou difícil? O Loro dá uma dica.' }
    ]
  },

  textos: {
    campo: 'Campo', cidade: 'Cidade', doisLugares: 'Nos dois',
    jaOcupada: 'Essa casa já tem uma carta. Escolha outra.',
    outroLado: 'Isso! E também existe no outro lugar.',
    partir: '🚚 Partir!',
    carroceria: 'Carroceria',
    cheia: 'Carroceria cheia! Toque em Partir.',
    chegouCidade: 'O caminhão chegou na feira! As coisas do campo foram entregues.',
    chegouCampo: 'O caminhão chegou no campo! As coisas da cidade foram entregues.',
    precisam: 'O campo e a cidade precisam um do outro!'
  },

  niveis: [
    /* ---------- N1 ---------- */
    {
      titulo: 'Campo ou cidade?', icone: '🚜',
      instrucao: 'Leve cada carta para o lado certo: campo ou cidade.',
      dica: 'Pense onde você vê isso. Plantação e bichos ficam no campo. Prédios, ônibus e semáforos ficam na cidade.',
      curiosidade: 'O campo também é chamado de zona rural. A cidade é a zona urbana. No Brasil, de cada 10 pessoas, quase 9 moram em cidades. (IBGE, Censo 2022)',
      termosDesbloqueados: ['campo', 'cidade'],
      quantidade: 6,
      cartas: [
        { id: 'trator', icone: '🚜', nome: 'Trator', onde: 'campo', por: 'O trator prepara a terra para plantar, lá no campo.' },
        { id: 'milho', icone: '🌽', nome: 'Plantação de milho', onde: 'campo', por: 'A plantação de milho cresce no campo, onde há muita terra.' },
        { id: 'vaca', icone: '🐄', nome: 'Vaca no pasto', onde: 'campo', por: 'A vaca come capim no pasto, no campo.' },
        { id: 'silo', icone: '🛢️', nome: 'Silo de grãos', onde: 'campo', por: 'O silo guarda os grãos colhidos, perto da plantação, no campo.' },
        { id: 'galinheiro', icone: '🐔', nome: 'Galinheiro', onde: 'campo', por: 'O galinheiro fica no sítio, no campo.' },
        { id: 'porteira', icone: '🚧', nome: 'Porteira', onde: 'campo', por: 'A porteira abre e fecha o caminho da fazenda, no campo.' },
        { id: 'colheitadeira', icone: '🌾', nome: 'Colheitadeira', onde: 'campo', por: 'A colheitadeira colhe os grãos na plantação, no campo.' },
        { id: 'predio', icone: '🏢', nome: 'Prédio alto', onde: 'cidade', por: 'Prédios altos aparecem na cidade, onde moram muitas pessoas.' },
        { id: 'semaforo', icone: '🚦', nome: 'Semáforo', onde: 'cidade', por: 'O semáforo organiza o trânsito das ruas da cidade.' },
        { id: 'onibus', icone: '🚌', nome: 'Ônibus urbano', onde: 'cidade', por: 'O ônibus urbano leva as pessoas pelas ruas da cidade.' },
        { id: 'lojas', icone: '🛍️', nome: 'Shopping e lojas', onde: 'cidade', por: 'Shopping e lojas ficam na cidade, perto de muita gente.' },
        { id: 'metro', icone: '🚇', nome: 'Metrô', onde: 'cidade', por: 'O metrô corre por túneis nas grandes cidades.' },
        { id: 'fabrica', icone: '🏭', nome: 'Fábrica', onde: 'cidade', por: 'Muitas fábricas ficam perto das cidades. (No campo também há pequenas fábricas de alimentos!)' },
        { id: 'avenida', icone: '🚗', nome: 'Avenida com muitos carros', onde: 'cidade', por: 'Avenidas cheias de carros são coisa de cidade.' }
      ]
    },

    /* ---------- N2 ---------- */
    {
      titulo: 'Quem trabalha onde?', icone: '👩‍🌾',
      instrucao: 'Leve cada trabalhador ao seu lugar: campo, cidade ou nos dois.',
      dica: 'Tem trabalho que só existe no campo, como cuidar do gado. Outros existem nos dois lugares, como ensinar na escola.',
      curiosidade: 'Agricultura é plantar e colher. Pecuária é criar animais. As duas são trabalhos do campo, mas os alimentos delas chegam à cidade.',
      termosDesbloqueados: ['agricultura', 'pecuaria'],
      quantidade: 6,
      trabalhadores: [
        { id: 'agricultora', icone: '👩‍🌾', nome: 'Agricultora', frase: 'Eu planto e colho feijão.', onde: 'campo', por: 'A agricultora planta e colhe no campo. Isso é agricultura!' },
        { id: 'vaqueiro', icone: '🤠', nome: 'Pecuarista', frase: 'Eu cuido do gado no pasto.', onde: 'campo', por: 'Quem cria gado trabalha no campo. Isso é pecuária!' },
        { id: 'pescador', icone: '🎣', nome: 'Pescador do rio', frase: 'Eu pesco peixes no rio.', onde: 'campo', por: 'O pescador artesanal pesca nos rios e lagos, no campo.' },
        { id: 'apicultor', icone: '🐝', nome: 'Apicultor', frase: 'Eu cuido das abelhas e colho o mel.', onde: 'campo', por: 'O apicultor cria abelhas no campo para colher o mel.' },
        { id: 'tratorista', icone: '🚜', nome: 'Tratorista', frase: 'Eu dirijo o trator na lavoura.', onde: 'campo', por: 'O tratorista trabalha a terra da lavoura, no campo.' },
        { id: 'operaria', icone: '👷‍♀️', nome: 'Operária da fábrica', frase: 'Eu faço produtos na fábrica.', onde: 'cidade', por: 'A operária trabalha numa fábrica, que fica perto das cidades.' },
        { id: 'vendedor', icone: '🧑‍💼', nome: 'Vendedor da loja', frase: 'Eu vendo roupas na loja.', onde: 'cidade', por: 'O vendedor trabalha numa loja da cidade.' },
        { id: 'motorista-onibus', icone: '🚌', nome: 'Motorista de ônibus', frase: 'Eu levo gente pelas ruas da cidade.', onde: 'cidade', por: 'O ônibus da cidade passa pelas ruas, cheio de passageiros.' },
        { id: 'padeira', icone: '🧑‍🍳', nome: 'Padeira', frase: 'Eu faço pão na padaria.', onde: 'cidade', por: 'A padeira trabalha na padaria do bairro, na cidade.' },
        { id: 'professora', icone: '👩‍🏫', nome: 'Professora', frase: 'Eu ensino as crianças na escola.', onde: 'dois', por: 'Tem escola no campo e na cidade!' },
        { id: 'enfermeiro', icone: '🧑‍⚕️', nome: 'Enfermeiro', frase: 'Eu cuido da saúde das pessoas.', onde: 'dois', por: 'Tem posto de saúde no campo e na cidade!' },
        { id: 'motorista-caminhao', icone: '🚚', nome: 'Motorista de caminhão', frase: 'Eu levo cargas pela estrada.', onde: 'dois', por: 'O caminhão leva e traz coisas entre o campo e a cidade!' }
      ]
    },

    /* ---------- N3 ---------- */
    {
      titulo: 'Do campo à mesa', icone: '🍞',
      instrucao: 'Ponha as etapas em ordem, do campo até chegar a você.',
      dica: 'Tudo começa na natureza ou no campo. Depois vem a fábrica e, por último, o produto pronto.',
      curiosidade: 'Quase tudo o que comemos começa no campo: o arroz, o feijão, o leite, as frutas e as verduras. Depois, caminhões levam os alimentos até a cidade.',
      termosDesbloqueados: ['industria'],
      quantidade: 3,
      cadeias: [
        { id: 'pao', titulo: 'Do trigo ao pão', dica: 'O trigo é colhido, vira farinha, a farinha vira massa e, por fim, pão.',
          etapas: [
            { icone: '🌾', nome: 'Trigo', det: 'O trigo cresce na lavoura, no campo.' },
            { icone: '⚙️', nome: 'Moinho', det: 'No moinho, o trigo vira farinha.' },
            { icone: '🥖', nome: 'Padaria', det: 'Na padaria, a farinha vira massa e vai ao forno.' },
            { icone: '🍞', nome: 'Pão', det: 'O pão fica pronto para comer.' }
          ] },
        { id: 'queijo', titulo: 'Da vaca ao queijo', dica: 'Primeiro a vaca, depois o leite é tirado, a fábrica transforma e o queijo chega.',
          etapas: [
            { icone: '🐄', nome: 'Vaca', det: 'A vaca vive no pasto, no campo.' },
            { icone: '🥛', nome: 'Ordenha', det: 'Na ordenha, o leite é tirado da vaca.' },
            { icone: '🏭', nome: 'Laticínio', det: 'No laticínio, o leite vira queijo.' },
            { icone: '🧀', nome: 'Queijo', det: 'O queijo fica pronto para comer.' }
          ] },
        { id: 'camiseta', titulo: 'Do algodão à camiseta', dica: 'O algodão é colhido, vira fio e tecido e depois a roupa é costurada.',
          etapas: [
            { icone: '☁️', nome: 'Algodão', det: 'O algodão é plantado e colhido no campo.' },
            { icone: '🏭', nome: 'Tecelagem', det: 'Na tecelagem, o algodão vira fio e tecido.' },
            { icone: '✂️', nome: 'Confecção', det: 'Na confecção, o tecido é cortado e costurado.' },
            { icone: '👕', nome: 'Camiseta', det: 'A camiseta fica pronta para vestir.' }
          ] },
        { id: 'bolo', titulo: 'Da cana ao bolo', dica: 'A cana é colhida, a usina faz o açúcar e o açúcar entra na receita do bolo.',
          etapas: [
            { icone: '🎋', nome: 'Cana', det: 'A cana-de-açúcar cresce na plantação.' },
            { icone: '🏭', nome: 'Usina', det: 'Na usina, a cana vira açúcar.' },
            { icone: '📦', nome: 'Açúcar', det: 'O açúcar vai em pacotes para as casas.' },
            { icone: '🍰', nome: 'Bolo', det: 'Com açúcar, farinha e ovos se faz o bolo.' }
          ] },
        { id: 'suco', titulo: 'Da laranja ao suco', dica: 'Primeiro o pé de laranja, depois a colheita, a fábrica de suco e a caixinha.',
          etapas: [
            { icone: '🍊', nome: 'Laranjal', det: 'As laranjas crescem nos pés de laranja.' },
            { icone: '🧺', nome: 'Colheita', det: 'As laranjas maduras são colhidas.' },
            { icone: '🏭', nome: 'Fábrica', det: 'Na fábrica de suco, as laranjas são espremidas.' },
            { icone: '🧃', nome: 'Suco', det: 'O suco vai para a caixinha, pronto para beber.' }
          ] },
        { id: 'caderno', titulo: 'Da árvore ao caderno', dica: 'A árvore plantada vira papel na fábrica; a gráfica faz o caderno.',
          etapas: [
            { icone: '🌲', nome: 'Eucalipto', det: 'O eucalipto é plantado para fazer papel.' },
            { icone: '📄', nome: 'Papel', det: 'Na fábrica de papel, a madeira vira folhas.' },
            { icone: '🖨️', nome: 'Gráfica', det: 'Na gráfica, o papel é cortado e encadernado.' },
            { icone: '📓', nome: 'Caderno', det: 'O caderno fica pronto para a escola.' }
          ] }
      ]
    },

    /* ---------- N4 ---------- */
    {
      titulo: 'Matéria-prima e produto', icone: '🧀',
      instrucao: 'Toque numa matéria-prima e depois no produto que sai dela.',
      dica: 'Pense no que dá para fazer com cada coisa. O leite vira queijo. O trigo vira pão.',
      curiosidade: 'Matéria-prima é o que serve para fazer outra coisa. O trigo vira farinha no moinho. A farinha vira pão na padaria.',
      termosDesbloqueados: ['materia-prima'],
      quantidade: 5,
      pares: [
        { id: 'leite', de: 'do leite', pista: 'O leite é branco e vem da vaca.', acerto: 'No laticínio, o leite vira queijo!',
          mp: { icone: '🥛', nome: 'Leite' }, produto: { icone: '🧀', nome: 'Queijo' } },
        { id: 'trigo', de: 'do trigo', pista: 'O trigo vira farinha no moinho.', acerto: 'A farinha do trigo vira pão!',
          mp: { icone: '🌾', nome: 'Trigo' }, produto: { icone: '🍞', nome: 'Pão' } },
        { id: 'algodao', de: 'do algodão', pista: 'O algodão vira fio e tecido macio.', acerto: 'O tecido do algodão vira camiseta!',
          mp: { icone: '☁️', nome: 'Algodão' }, produto: { icone: '👕', nome: 'Camiseta' } },
        { id: 'madeira', de: 'da madeira', pista: 'A madeira vem das árvores.', acerto: 'O marceneiro faz cadeira com a madeira!',
          mp: { icone: '🪵', nome: 'Madeira' }, produto: { icone: '🪑', nome: 'Cadeira' } },
        { id: 'cacau', de: 'do cacau', pista: 'O cacau é uma fruta que cresce em árvore.', acerto: 'As sementes do cacau viram chocolate!',
          mp: { icone: '🌰', nome: 'Cacau' }, produto: { icone: '🍫', nome: 'Chocolate' } },
        { id: 'tomate', de: 'do tomate', pista: 'O tomate é vermelho e cresce na horta.', acerto: 'Tomates cozidos viram molho!',
          mp: { icone: '🍅', nome: 'Tomate' }, produto: { icone: '🥫', nome: 'Molho' } },
        { id: 'couro', de: 'do couro', pista: 'O couro vem da pele do boi.', acerto: 'O couro vira sapato!',
          mp: { icone: '🐂', nome: 'Couro' }, produto: { icone: '👞', nome: 'Sapato' } },
        { id: 'milho', de: 'do milho', pista: 'O milho é um grão amarelinho.', acerto: 'O milho vira pipoca e fubá!',
          mp: { icone: '🌽', nome: 'Milho' }, produto: { icone: '🍿', nome: 'Pipoca' } },
        { id: 'cana', de: 'da cana', pista: 'A cana é doce e cresce em canaviais.', acerto: 'O caldo da cana vira açúcar!',
          mp: { icone: '🎋', nome: 'Cana' }, produto: { icone: '🍬', nome: 'Açúcar' } }
      ]
    },

    /* ---------- N5 ---------- */
    {
      titulo: 'O caminhão das trocas', icone: '🚚',
      instrucao: 'Carregue o caminhão com 4 coisas certas e toque em Partir.',
      dica: 'O campo manda alimentos e matérias-primas. A cidade manda coisas feitas em fábricas.',
      curiosidade: 'A feira é um lugar de encontro entre o campo e a cidade. Muitos agricultores vendem ali o que plantaram e colheram com a família.',
      termosDesbloqueados: ['comercio'],
      viagens: [
        {
          id: 'ida', pergunta: 'O que o campo manda para a cidade?',
          dica: 'Pense no que se planta, se cria ou se colhe: alimentos e matérias-primas.',
          certos: [
            { icone: '🥛', nome: 'Leite', por: 'O leite vem das vacas, no campo.' },
            { icone: '🥬', nome: 'Verduras', por: 'As verduras são plantadas e colhidas no campo.' },
            { icone: '🍎', nome: 'Frutas', por: 'As frutas crescem nos pomares do campo.' },
            { icone: '🌾', nome: 'Grãos', por: 'Arroz, feijão e milho são grãos do campo.' },
            { icone: '🥚', nome: 'Ovos', por: 'Os ovos vêm das galinhas do sítio.' },
            { icone: '🥩', nome: 'Carne', por: 'A carne vem de animais criados no campo.' },
            { icone: '🪵', nome: 'Madeira', por: 'A madeira vem de árvores plantadas para isso.' },
            { icone: '☁️', nome: 'Algodão', por: 'O algodão é plantado e colhido no campo.' }
          ],
          errados: [
            { icone: '📱', nome: 'Celular', por: 'O celular é feito na fábrica, na cidade.' },
            { icone: '📺', nome: 'Televisão', por: 'A televisão é feita numa fábrica, na cidade.' },
            { icone: '🚗', nome: 'Carro', por: 'O carro é montado numa fábrica, na cidade.' },
            { icone: '👟', nome: 'Tênis', por: 'O tênis é feito numa fábrica, na cidade.' },
            { icone: '💻', nome: 'Computador', por: 'O computador é feito numa fábrica, na cidade.' },
            { icone: '🚌', nome: 'Ônibus', por: 'O ônibus é montado numa fábrica, na cidade.' }
          ]
        },
        {
          id: 'volta', pergunta: 'O que a cidade manda para o campo?',
          dica: 'Pense no que o campo não faz sozinho: máquinas, remédios, roupas e material da escola.',
          certos: [
            { icone: '🚜', nome: 'Trator e máquinas', por: 'Tratores e máquinas são feitos em fábricas.' },
            { icone: '🔧', nome: 'Ferramentas', por: 'Enxadas e martelos são feitos em fábricas.' },
            { icone: '👕', nome: 'Roupas', por: 'As roupas são feitas em fábricas de tecido.' },
            { icone: '💊', nome: 'Remédios', por: 'Os remédios são feitos em laboratórios.' },
            { icone: '✏️', nome: 'Material escolar', por: 'Lápis e cadernos são feitos em fábricas.' },
            { icone: '🧪', nome: 'Adubo', por: 'O adubo ajuda a plantação e é feito em fábrica.' },
            { icone: '⛽', nome: 'Combustível', por: 'O combustível move tratores e caminhões.' },
            { icone: '⚙️', nome: 'Peças', por: 'As peças consertam as máquinas do campo.' }
          ],
          errados: [
            { icone: '🥛', nome: 'Leite', por: 'O leite já vem do campo. Ele não precisa voltar para lá!' },
            { icone: '🥚', nome: 'Ovos', por: 'Os ovos já vêm do sítio. Escolha algo que o campo recebe.' },
            { icone: '🥬', nome: 'Verduras', por: 'As verduras já são colhidas no campo.' },
            { icone: '🌾', nome: 'Grãos', por: 'Os grãos nascem no campo. Escolha algo da fábrica.' },
            { icone: '🍎', nome: 'Frutas', por: 'As frutas crescem no próprio campo.' },
            { icone: '🪵', nome: 'Madeira', por: 'A madeira vem de árvores do campo.' }
          ]
        }
      ]
    },

    /* ---------- N6 ---------- */
    {
      titulo: 'A paisagem muda', icone: '🏞️',
      instrucao: 'Ponha os quadros em ordem: do lugar mais antigo até hoje.',
      dica: 'Quanto mais tempo passa, mais casas, ruas e prédios aparecem e menos árvores sobram.',
      curiosidade: 'Muitas cidades começaram bem pequenas, perto de um rio ou de uma estrada. Com o tempo, ganharam ruas, pontes e prédios. A paisagem mudou!',
      termosDesbloqueados: [],
      rotulos: ['Muito tempo atrás', 'Há algum tempo', 'Mais perto de hoje', 'Hoje'],
      quadros: [
        { nome: 'Mata fechada com rio', det: 'Tem só mata e rio. Ainda não há casas.' },
        { nome: 'Sítio com roça e casa', det: 'Chegaram moradores: uma casa e uma roça.' },
        { nome: 'Vila com igreja e escola', det: 'Agora há vila, ruas, escola e uma ponte.' },
        { nome: 'Cidade com prédios', det: 'Hoje há prédios, avenida e fábrica.' }
      ],
      quantidadeMudou: 3,
      mudou: [
        { instrucao: 'Antes não tinha. Toque na ponte que atravessa o rio.', alvo: ['ponte'],
          por: 'Isso! As pessoas construíram uma ponte para atravessar o rio.' },
        { instrucao: 'Toque nos prédios altos, onde muita gente mora.', alvo: ['predios'],
          por: 'Isso! Os prédios apareceram quando a cidade cresceu.' },
        { instrucao: 'Toque na avenida por onde andam carros e ônibus.', alvo: ['avenida'],
          por: 'Isso! A avenida foi feita depois, com o crescimento da cidade.' },
        { instrucao: 'Toque na fábrica, onde se fazem produtos com máquinas.', alvo: ['fabrica'],
          por: 'Isso! A fábrica não existia no quadro antigo.' },
        { instrucao: 'Toque no que já existia antes e continua lá.', alvo: ['rio', 'morro'],
          por: 'Isso! O rio e o morro já estavam lá antes.' }
      ],
      erroMudou: {
        ponte: 'Esta é a ponte. Ela foi construída pelas pessoas.',
        predios: 'Estes são prédios. Eles foram construídos depois.',
        avenida: 'Esta é a avenida, feita pelas pessoas.',
        fabrica: 'Esta é a fábrica. Ela foi construída depois.',
        rio: 'O rio já existia antes das cidades!',
        morro: 'O morro já existia antes das cidades!'
      },
      nomesMudou: { ponte: 'Ponte', predios: 'Prédios', avenida: 'Avenida', fabrica: 'Fábrica', rio: 'Rio', morro: 'Morro' },
      quem: {
        texto: 'Quem transformou essa paisagem?', icone: '🏞️',
        opcoes: [{ texto: 'As pessoas, com o seu trabalho' }, { texto: 'O vento, sozinho', por: 'O vento mexe nas folhas, mas não constrói pontes e prédios.' }, { texto: 'Os peixes do rio', por: 'Os peixes vivem no rio e não constroem casas nem ruas.' }],
        correta: 0,
        explicacao: 'As pessoas, com o seu trabalho, construíram casas, ruas e pontes.'
      }
    },

    /* ---------- N7 ---------- */
    {
      titulo: 'Problemas e soluções', icone: '⚠️',
      instrucao: 'Toque em cada ⚠️ e escolha a solução que cuida do lugar.',
      dica: 'Pense no que resolve o problema de verdade, sem criar outro. Cuidar do lugar é bom para todos.',
      curiosidade: 'No campo também tem tecnologia: tratores guiados por satélite, drones que observam a plantação e internet para vender a colheita.',
      termosDesbloqueados: [],
      quantidade: 4,
      problemas: [
        { id: 'lixo', nome: 'Lixo no rio', icone: '🗑️', texto: 'O rio está cheio de lixo. Os peixes ficam doentes.', mx: 365, my: 185,
          certa: { icone: '♻️', texto: 'Lixeiras e coleta seletiva', por: 'O lixo vai para o lugar certo e o rio fica limpo.' },
          erradas: [
            { icone: '🏃', texto: 'Jogar o lixo mais longe', por: 'O lixo só muda de lugar e continua sujando a natureza.' },
            { icone: '🪨', texto: 'Tapar o rio com terra', por: 'O rio é a casa dos peixes e dá água para todos.' }
          ],
          explicacao: 'Com lixeiras e coleta seletiva, o rio volta a ficar limpo.' },
        { id: 'fumaca', nome: 'Fumaça no ar', icone: '🏭', texto: 'A fumaça da fábrica e dos carros deixa o ar sujo.', mx: 620, my: 150,
          certa: { icone: '🚲', texto: 'Filtro na chaminé e mais ônibus e bicicletas', por: 'O filtro segura a fumaça e menos carros sujam o ar.' },
          erradas: [
            { icone: '🪟', texto: 'Fechar as janelas', por: 'A fumaça continua no ar da cidade.' },
            { icone: '🗼', texto: 'Fazer a chaminé mais alta', por: 'A fumaça só vai mais longe, mas continua no ar.' }
          ],
          explicacao: 'Com filtro e mais bicicletas e ônibus, o ar fica mais limpo.' },
        { id: 'transito', nome: 'Trânsito parado', icone: '🚗', texto: 'Há muitos carros parados na avenida.', mx: 500, my: 215,
          certa: { icone: '🚌', texto: 'Mais ônibus e ciclovias', por: 'Muita gente cabe num ônibus e as bicicletas não pegam fila.' },
          erradas: [
            { icone: '🚙', texto: 'Colocar mais carros na rua', por: 'Com mais carros, o trânsito para ainda mais.' },
            { icone: '📯', texto: 'Buzinar bem alto', por: 'A buzina faz barulho, mas não faz o trânsito andar.' }
          ],
          explicacao: 'Mais ônibus e ciclovias deixam o trânsito andar melhor.' },
        { id: 'mata', nome: 'Mata derrubada na beira do rio', icone: '🪓', texto: 'As árvores da beira do rio foram derrubadas.', mx: 322, my: 205,
          certa: { icone: '🌱', texto: 'Replantar árvores na beira do rio', por: 'As raízes seguram a terra e protegem a água.' },
          erradas: [
            { icone: '🪓', texto: 'Derrubar mais árvores', por: 'Sem árvores, a terra escorre para dentro do rio.' },
            { icone: '🧱', texto: 'Cobrir a terra com cimento', por: 'O cimento não é casa para plantas e bichos.' }
          ],
          explicacao: 'Árvores na beira do rio protegem a água e os bichos.' },
        { id: 'queimada', nome: 'Queimada na roça', icone: '🔥', texto: 'Alguém ateou fogo na roça e a fumaça sobe.', mx: 150, my: 195,
          certa: { icone: '🚜', texto: 'Preparar a terra sem fogo', por: 'A terra fica rica e os bichinhos do solo não morrem.' },
          erradas: [
            { icone: '🔥', texto: 'Queimar um pedaço maior', por: 'O fogo maior pode chegar na mata e nas casas.' },
            { icone: '🤷', texto: 'Deixar o fogo apagar sozinho', por: 'O fogo pode se espalhar antes de apagar.' }
          ],
          explicacao: 'Preparar a terra sem fogo protege o solo e a mata.' },
        { id: 'comida', nome: 'Desperdício de comida na feira', icone: '🍎', texto: 'Sobrou comida boa na feira e foi para o lixo.', mx: 700, my: 205,
          certa: { icone: '🤝', texto: 'Aproveitar e doar os alimentos', por: 'Quem precisa recebe comida e nada se perde.' },
          erradas: [
            { icone: '🗑️', texto: 'Jogar tudo fora', por: 'Comida boa não deve ir para o lixo.' },
            { icone: '🛒', texto: 'Comprar ainda mais comida', por: 'Se já sobra, comprar mais só aumenta o desperdício.' }
          ],
          explicacao: 'Doar e aproveitar os alimentos evita o desperdício.' },
        { id: 'enchente', nome: 'Enchente na rua asfaltada', icone: '🌧️', texto: 'A chuva forte alagou a rua. A água não tem por onde sair.', mx: 560, my: 225,
          certa: { icone: '🌳', texto: 'Mais áreas verdes e bueiros limpos', por: 'A terra bebe a água e os bueiros levam o resto.' },
          erradas: [
            { icone: '🛣️', texto: 'Cobrir mais chão com asfalto', por: 'O asfalto não deixa a água entrar na terra.' },
            { icone: '🚫', texto: 'Fechar os bueiros', por: 'Sem bueiros, a água não tem por onde escoar.' }
          ],
          explicacao: 'Árvores, praças e bueiros limpos ajudam a água a escoar.' }
      ]
    },

    /* ---------- N8 ---------- */
    {
      titulo: 'A feira do Capitão', icone: '🧺',
      instrucao: 'Ajude os fregueses da feira. Responda às perguntas do Loro!',
      dica: 'Lembre da viagem do caminhão: o campo manda matérias-primas e alimentos; a fábrica transforma; a feira vende.',
      curiosidade: 'No campo e na cidade há tecnologia, escola e saúde. Quem planta, quem faz e quem vende trabalham juntos: um precisa do outro!',
      termosDesbloqueados: ['campo', 'cidade', 'agricultura', 'pecuaria', 'industria', 'materia-prima', 'comercio'],
      quantidade: 6,
      rodadas: [
        { icone: '🍞', texto: 'Um freguês quer pão. Qual é a matéria-prima do pão?',
          opcoes: ['A farinha de trigo', 'O leite', 'O algodão'], correta: 0,
          pista: 'Pense no que se mistura para fazer a massa do pão.',
          explicacao: 'O pão é feito de farinha, e a farinha vem do trigo.' },
        { icone: '🧀', texto: 'Uma freguesa quer queijo. Qual é a matéria-prima do queijo?',
          opcoes: ['O leite', 'O trigo', 'A madeira'], correta: 0,
          pista: 'Pense no que é branco e vem da vaca.',
          explicacao: 'O queijo é feito com o leite das vacas.' },
        { icone: '👕', texto: 'Alguém quer uma camiseta. Qual é a matéria-prima dela?',
          opcoes: ['O algodão', 'A cana', 'O leite'], correta: 0,
          pista: 'Pense no que vira fio e tecido macio.',
          explicacao: 'O algodão vira fio, tecido e depois camiseta.' },
        { icone: '🍬', texto: 'Uma criança quer açúcar. Qual é a matéria-prima dele?',
          opcoes: ['A cana-de-açúcar', 'O cacau', 'O tomate'], correta: 0,
          pista: 'Pense na planta alta e doce que a usina espreme.',
          explicacao: 'A usina transforma a cana em açúcar.' },
        { icone: '🥛', texto: 'De onde vem o leite do queijo?',
          opcoes: ['Das vacas, criadas no campo', 'Do metrô', 'De uma loja de roupas'], correta: 0,
          pista: 'Pense em onde ficam as vacas que dão leite.',
          explicacao: 'O leite vem das vacas, criadas no campo.' },
        { icone: '🐄', texto: 'Quem trabalha criando vacas e tirando o leite?',
          opcoes: ['O pecuarista', 'A padeira', 'O motorista de ônibus'], correta: 0,
          pista: 'Pense em quem cuida dos animais.',
          explicacao: 'Quem cria animais faz pecuária.' },
        { icone: '🥖', texto: 'Quem faz o pão na padaria?',
          opcoes: ['A padeira', 'O pecuarista', 'A agricultora'], correta: 0,
          pista: 'Pense em quem faz a massa e assa no forno.',
          explicacao: 'A padeira assa o pão com a farinha.' },
        { icone: '🚚', texto: 'Quem leva as frutas do sítio até a feira?',
          opcoes: ['O motorista de caminhão', 'A professora', 'A operária da fábrica'], correta: 0,
          pista: 'Pense em quem dirige pela estrada levando cargas.',
          explicacao: 'O caminhão leva as frutas do campo até a feira.' },
        { icone: '🌾', texto: 'O que vem antes: a farinha ou o pão?',
          opcoes: ['A farinha', 'O pão', 'Vêm juntos'], correta: 0,
          pista: 'Pense: para fazer o pão, o que precisa ficar pronto antes?',
          explicacao: 'Primeiro vem a farinha. Depois, com ela, se faz o pão.' },
        { icone: '🍊', texto: 'Isto é agricultura, pecuária, indústria ou comércio? "Vender frutas na feira."',
          opcoes: ['Agricultura', 'Pecuária', 'Indústria', 'Comércio'], correta: 3,
          pista: 'Comprar e vender acontece na feira, no mercado e nas lojas.',
          explicacao: 'Vender é comércio! A feira é um lugar de comércio.' },
        { icone: '🐔', texto: 'Isto é agricultura, pecuária, indústria ou comércio? "Criar galinhas."',
          opcoes: ['Agricultura', 'Pecuária', 'Indústria', 'Comércio'], correta: 1,
          pista: 'Os animais são criados no pasto e no galinheiro.',
          explicacao: 'Criar animais é pecuária.' },
        { icone: '🥬', texto: 'Isto é agricultura, pecuária, indústria ou comércio? "Plantar alface."',
          opcoes: ['Agricultura', 'Pecuária', 'Indústria', 'Comércio'], correta: 0,
          pista: 'Plantar e colher é o que se faz na lavoura.',
          explicacao: 'Plantar e colher é agricultura.' },
        { icone: '🏭', texto: 'Isto é agricultura, pecuária, indústria ou comércio? "Fazer tecido na fábrica."',
          opcoes: ['Agricultura', 'Pecuária', 'Indústria', 'Comércio'], correta: 2,
          pista: 'A fábrica transforma a matéria-prima em produto.',
          explicacao: 'Transformar matéria-prima em produto, na fábrica, é indústria.' }
      ]
    }
  ],

  curiosidades: [
    'O campo também é chamado de zona rural. A cidade é a zona urbana. No Brasil, de cada 10 pessoas, quase 9 moram em cidades. (IBGE, Censo 2022)',
    'Quase tudo o que comemos começa no campo: o arroz, o feijão, o leite, as frutas e as verduras. Depois, caminhões levam os alimentos até a cidade.',
    'O campo também precisa da cidade! É na cidade que são feitos tratores, ferramentas, roupas e remédios usados por quem mora no campo.',
    'Matéria-prima é o que serve para fazer outra coisa. O trigo vira farinha no moinho. A farinha vira pão na padaria.',
    'A feira é um lugar de encontro entre o campo e a cidade. Muitos agricultores vendem ali o que plantaram e colheram com a família.',
    'Muitas cidades começaram bem pequenas, perto de um rio ou de uma estrada. Com o tempo, ganharam ruas, pontes e prédios. A paisagem mudou!',
    'No campo também tem tecnologia: tratores guiados por satélite, drones que observam a plantação e internet para vender a colheita.'
  ],

  quiz: [
    { pergunta: 'Como também se chama o campo?', icone: '🚜',
      opcoes: [{ texto: 'Zona rural' }, { texto: 'Zona urbana' }, { texto: 'Centro' }], correta: 0,
      explicacao: 'O campo é a zona rural. A cidade é a zona urbana.' },
    { pergunta: 'Plantar e colher alimentos é o trabalho da…', icone: '🌱',
      opcoes: [{ texto: 'agricultura' }, { texto: 'indústria' }, { texto: 'pecuária' }], correta: 0,
      explicacao: 'Agricultura é plantar e colher. Pecuária é criar animais.' },
    { pergunta: 'Qual é a matéria-prima do queijo?', icone: '🧀',
      opcoes: [{ texto: 'O leite' }, { texto: 'O trigo' }, { texto: 'O algodão' }], correta: 0,
      explicacao: 'O queijo é feito com o leite das vacas.' },
    { pergunta: 'O que a cidade costuma mandar para o campo?', icone: '🚚',
      opcoes: [{ texto: 'Tratores, ferramentas e remédios' }, { texto: 'Leite e verduras' }, { texto: 'Chuva' }], correta: 0,
      explicacao: 'As fábricas da cidade fazem máquinas, ferramentas e remédios que o campo usa.' },
    { pergunta: 'O campo e a cidade…', icone: '🤝',
      opcoes: [{ texto: 'precisam um do outro' }, { texto: 'não têm nada a ver um com o outro' }, { texto: 'são iguais' }], correta: 0,
      explicacao: 'O campo manda alimentos para a cidade. A cidade manda produtos para o campo.' }
  ],

  mensagens: {
    acerto: ['Isso mesmo!', 'Muito bem!', 'Achou!', 'Boa, capitão!'],
    erro: ['Quase! Olhe de novo.', 'Tente outra vez. Você consegue!', 'Ainda não. Pense mais um pouco.']
  }
});
