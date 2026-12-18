# Conventions

<!-- vibeflow:auto:start -->
## Organização
- Tudo na raiz: `index.html`, `index.css`, `index.js`. Sem módulos ES, sem bundler; funções globais declaradas com `function`.
- `index.js` segue a ordem: constantes → referências do DOM → construção → helpers → recálculo/destaques → validação/alerta → handlers → inicialização.
- Elementos repetidos (quadrados, números) são gerados em JS; o HTML guarda só a estrutura fixa.
- Sem dependências; a única externa é a fonte Karla (Google Fonts, via `<link>` no `<head>`).

## Nomenclatura
- Funções/variáveis: camelCase com verbo (`buildPyramid`, `computeUpperSquares`, `refreshHighlights`).
- Constantes: UPPER_SNAKE_CASE (`ROWS`, `TOTAL`, `MESSAGES`); chaves de `MESSAGES` = códigos de resultado.
- Ids: kebab-case, sufixo numérico para itens gerados (`square-<n>`, `tip-<n>`).
- Classes CSS: kebab-case com prefixo do bloco (`cell-computed`, `button-primary`); estados com `is-*`.
- Variáveis CSS: camelCase (`--bgColor`, `--cellSize`).

## Estilo
- JS: 2 espaços, aspas duplas, ponto e vírgula, vírgula final, `const`/`let`, template literals, `for...of` e métodos de array.
- HTML/CSS: 4 espaços.
- Early return nos fluxos de erro.

## Estado e eventos
- O DOM é o estado: leia com `readValue` na hora; derive tudo (destaques, números usados) recontando.
- Listeners com `addEventListener` (nunca `onclick` no HTML). `submit`/`reset` com `preventDefault()`.
- Topologia pela matriz `cells[row][position]`, nunca pelo texto do id.

## Textos e acessibilidade
- Mensagens em `MESSAGES`, pt-BR, tom leve; `<html lang="pt-br">`.
- Feedback em região `aria-live`; foco visível; respeitar `prefers-reduced-motion`.

## Testes
- `tests/*.test.js` com o runner nativo (`node:test` + `node:assert/strict`), rodando com `node --test`, sem dependências. O teste reimplementa a regra da diferença em vez de importar `index.js` (que depende do DOM); mantenha as duas em sincronia.
- Mudanças de UI ainda são conferidas no navegador. Só existem 2 soluções: linhas de baixo `6 14 15 3 13` e o espelho `13 3 15 14 6`.

## Don'ts
- NÃO identifique quadrados por substring do id (`id.includes("5")`) — foi a origem do bug de queda da versão antiga.
- NÃO escreva textos de UI fora de `MESSAGES` (exceto o conteúdo estático do HTML).
- NÃO use o literal `15` no JS — use `TOTAL`/`ROWS`.
- NÃO guarde cópias de valores em variáveis globais; o DOM é a fonte da verdade.
- NÃO use cores soltas no CSS — use as variáveis de `:root`.
- NÃO apague valores digitados pelo usuário no recálculo; só os marcados como calculados.
<!-- vibeflow:auto:end -->
