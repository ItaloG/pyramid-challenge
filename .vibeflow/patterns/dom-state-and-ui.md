---
tags: [state-management, dom, styling, layout, css]
modules: [./]
applies_to: [components, configs]
confidence: inferred
---
# Pattern: Estado no DOM e estrutura da UI

<!-- vibeflow:auto:start -->
## What
Sem framework e sem estado em variáveis: os valores dos inputs são a fonte da verdade e tudo é recalculado a partir deles. A UI é uma página única com CSS puro baseado em variáveis.

## Where
`index.html` (estrutura estática), `index.js` (`buildPyramid`, `buildNumbers`, handlers), `index.css`.

## The Pattern
- **HTML:** só a estrutura fixa (cabeçalho, `form#pyramid-form` com `#pyramid` vazio, botões, `#alert`, `aside` com regras e `ul#numbers`). Quadrados e números são criados pelo JS.
- **Eventos:** um `input` por quadrado; `submit` e `reset` no form, ambos com `preventDefault()` e tratados à mão.
- **CSS:** variáveis em `:root` (cores em camelCase, `--cellSize`, `--cellGap`, `--radius`), layout com grid (duas colunas, uma abaixo de 720px) e flexbox, classes em kebab-case com prefixo do componente (`cell-computed`, `button-primary`) e estados com `is-*` (`is-used`, `is-solved`).
- **Acessibilidade:** `aria-label` por quadrado, `:focus-visible` com contorno da cor de destaque, `prefers-reduced-motion` desliga a animação.
- **Design system / componentes / rotas:** não existem; página única.

## Rules
- Tons de azul (o fundo `--bgColor: #63bbddaf` é o azul original do projeto); use as variáveis, não cores soltas. Texto direto sobre o fundo usa `--mutedOnBg`, porque `--muted` não tem contraste suficiente ali.
- Nomes: funções/variáveis em camelCase, constantes em UPPER_SNAKE_CASE, ids e classes em kebab-case.
- Indentação: 2 espaços em JS (aspas duplas, ponto e vírgula); 4 espaços em HTML/CSS.

## Examples from this codebase
File: index.js
```js
function refreshHighlights() {
  const counts = countValues();
  for (const cell of cells.flat()) {
    const value = readValue(cell);
    const filled = value !== null;
    cell.classList.toggle("cell-invalid", filled && !isValidNumber(value));
    cell.classList.toggle("cell-duplicate", filled && counts.get(value) > 1);
  }
  // ... mesmo processo para os chips tip-N
}
```

File: index.css
```css
.pyramid.is-solved .cell {
    border-color: var(--success);
    animation: pop 400ms ease-out backwards;
    animation-delay: calc(var(--order) * 40ms);
}
```
<!-- vibeflow:auto:end -->

## Anti-patterns (if found)
- Versão antiga: `<li>` soltos sem lista, cada número como `<ul>`, inputs fixos no HTML e números removidos do DOM sem nunca voltar.
