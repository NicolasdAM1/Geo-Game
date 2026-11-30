# Verificação automática do GEO

`verificar.js` confere o site inteiro (hub + todos os jogos marcados como jogáveis no catálogo) com Node + Playwright, sem dependências novas no projeto.

## Como rodar

1. Instale o Playwright e o Chromium uma vez, se ainda não tiver (`npm i -g playwright && npx playwright install chromium`; o script usa `require('playwright')`).
2. Sirva a pasta `docs/` (em outro terminal):
   ```bash
   cd docs && python3 -m http.server 8000
   ```
3. Na raiz do repositório:
   ```bash
   node tests/verificar.js
   ```

A porta é configurável: `GEO_PORT=8200 node tests/verificar.js`. Para outra base completa, use `GEO_URL=http://localhost:8200`.

O relatório lista `PASSOU` / `FALHOU` por item, `AVISO` para o que é só informativo (células de mapa com menos de 48px, que têm alternativa por teclado/D-pad) e termina com `RESULTADO: PASSOU` ou `FALHOU` (código de saída 0 ou 1).

## O que é verificado

- Todas as páginas carregam sem erros de console, sem `pageerror` e sem 404 (fontes do Google são ignoradas se estiver offline); `<meta viewport>` sem `maximum-scale`/`user-scalable=no`; `lang="pt-BR"`.
- Navegação: cada card jogável abre o jogo certo, "Voltar ao Hub" volta ao `index.html`, os cards "Em breve" (se houver) não navegam.
- Dados: `jogos.json` = `jogos.js`; 10 jogos nas trilhas certas, jogáveis com níveis; curiosidades e definições com no máximo 40 palavras; quiz de 3 a 5 perguntas; ids de termos existem no dicionário; nenhuma palavra proibida ("game over", "fim de jogo", "vidas", "você perdeu").
- Sem rolagem horizontal em 360x740, 740x360, 768x1024, 1024x768 e 1366x768.
- Teclado: escolher personagem, alcançar Dica e Voltar ao Hub só com Tab/Enter; diálogo prende o foco e Esc fecha (exceto escolha de personagem).
- Alvos de toque: todo botão visível com altura de pelo menos 48px.
- PWA: manifest válido; com o service worker ativo e `setOffline(true)`, hub e um jogo recarregam.

Partidas completas (jogar até o selo) não fazem parte deste script; foram feitas à parte com scripts temporários.
