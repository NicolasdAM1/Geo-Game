# GEO – Game Educativo Orientado (nome provisório)

Jogos educativos de Geografia para crianças de 6 a 11 anos (1º ao 5º ano), em tom de aventura pirata gentil, com o Capitão Maurujo e a Capitã Miarr. Desenvolvido com o apoio do Departamento de Ciências Geográficas da Universidade Estadual de Ponta Grossa (UEPG), por meio do Projeto de Extensão **Geografia Viva**.

Teste online: https://nicolasdam1.github.io/Geo-Game/

Tecnologia: HTML, CSS e JavaScript puros (sem build, sem frameworks), funciona como PWA (instalável e offline).

## Jogos

Os 10 jogos estão jogáveis:

- 🧭 **Rosa dos Ventos** (2º–4º ano): oriente-se com pontos cardeais, colaterais e o Sol (11 níveis).
- 🏡 **Meu Lugar** (1º–2º ano): perto, longe, direita e esquerda no seu bairro (8 níveis).
- 🗺️ **Mapas e Legendas** (2º–3º ano): visão de cima, símbolos, legenda, rota e escala (8 níveis).
- 🌎 **Continentes e Oceanos** (3º–5º ano): continentes, oceanos e rotas no planisfério (8 níveis).
- 🌳 **Biomas do Brasil** (4º–5º ano): os seis biomas do IBGE, seus bichos e plantas (8 níveis).
- 🇧🇷 **Regiões e Estados** (4º–5º ano): quebra-cabeça das regiões, estados, siglas e capitais (8 níveis).
- ⛰️ **Relevo e Paisagens** (3º–5º ano): montanha, planalto, planície, vale e paisagens modificadas (8 níveis).
- 💧 **Ciclo da Água** (2º–5º ano): a viagem da Gotinha pela evaporação, condensação e chuva (8 níveis).
- ⛅ **Tempo e Clima** (2º–5º ano): termômetro, pluviômetro, biruta e estações do ano (8 níveis).
- 🚜 **Campo e Cidade** (2º–4º ano): trabalhos, trocas e transformação da paisagem (8 níveis).

Os desafios de cada nível são sorteados a cada partida, há sons (com botão para desligar), comemoração ao concluir e o site pode ser instalado como aplicativo (botão "📲 Instalar o GEO" no Hub).

Versão publicada: https://geo-game-sandy.vercel.app

Cada jogo dá estrelas por nível (sem Game Over e sem perder progresso ao errar), curiosidades, quiz final, selo e termos para o Dicionário Geográfico.

## Estrutura de pastas

```
docs/                    site publicado (GitHub Pages)
  index.html             hub com os jogos, álbum e Área do Professor
  manifest.json, sw.js   PWA e cache offline
  icons/  Assets/        ícones e sprites
  shared/                config.js, state.js, engine.js, styles.css, README.md (API para novos jogos)
  data/                  jogos.json / jogos.js (catálogo), dicionario.js, conteudos/<jogo>.js
  Frontend/              uma página HTML por jogo
tests/                   verificar.js e README.md (verificação automática)
```

## Testar localmente

```bash
cd docs && python3 -m http.server 8000
```

Abra http://localhost:8000. Abrir `docs/index.html` direto no navegador (`file://`) também funciona, mas sem o modo offline (o service worker exige http/https).

## Verificação automática

Com o servidor rodando, na raiz do repositório:

```bash
node tests/verificar.js            # porta padrão 8000
GEO_PORT=8200 node tests/verificar.js
```

Requer Node e Playwright com Chromium instalado. Detalhes em `tests/README.md`.

## Adicionar um novo jogo

Veja `docs/shared/README.md`: ele explica a API (`GEO.engine`, `GEO.state`), o modelo de página, o arquivo de conteúdo em `docs/data/conteudos/`, o registro em `docs/data/jogos.json` e `jogos.js` (mantenha os dois idênticos) e a inclusão dos arquivos na lista do `docs/sw.js` (suba a versão do cache).

## Privacidade

Nenhum dado pessoal é coletado: não há nome, login, cookies nem analytics. O progresso (estrelas, selos, personagem) fica apenas no `localStorage` do aparelho e pode ser apagado pelo botão "Apagar meu progresso" no hub.

## Publicação

O GitHub Pages deve servir a pasta `/docs` da branch principal (Settings → Pages → Branch: principal, pasta `/docs`).

## Créditos

Projeto de Extensão Geografia Viva – Departamento de Ciências Geográficas da UEPG. As habilidades da BNCC citadas são sugestões e devem ser validadas pela equipe pedagógica. Mapa dos biomas baseado em dados do IBGE (simplificado para fins educativos).
