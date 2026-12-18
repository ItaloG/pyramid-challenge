# Project: pyramid-challenge (Desafio Pirâmide)
> Analyzed: 2026-12-18
> Stack: HTML + CSS + JavaScript puro (vanilla, sem dependências, sem build)
> Type: single app — página estática web-frontend (jogo/puzzle no navegador)
> Suggested budget: ≤ 4 files per task

## Structure
Três arquivos na raiz, sem pastas nem tooling. `index.html` tem só a estrutura fixa; `index.js` (com `defer`) gera a pirâmide e os números e contém toda a lógica; `index.css` cuida do visual (tons de azul do projeto original, responsivo). Roda abrindo o `index.html` no navegador. Textos de UI em pt-BR.

## Structural Units
- **Pirâmide** (`#pyramid` + `buildPyramid`/`computeUpperSquares`) — matriz `cells[row][position]` gerada a partir de `ROWS`, com cálculo automático das diferenças.
- **Painel de regras e números** (`aside`, `#numbers` + `buildNumbers`/`refreshHighlights`) — chips 1..15 marcados como usados ou repetidos.
- **Validação e feedback** (`validatePyramid`, `showAlert`, `MESSAGES`, `#alert`).

## Pattern Registry

<!-- vibeflow:patterns:start -->
patterns:
  - file: patterns/pyramid-auto-fill.md
    tags: [game-logic, auto-fill, dom-events, pyramid]
    modules: [./]
  - file: patterns/validation-feedback.md
    tags: [validation, feedback, alerts, messages]
    modules: [./]
  - file: patterns/dom-state-and-ui.md
    tags: [state-management, dom, styling, layout, css]
    modules: [./]
<!-- vibeflow:patterns:end -->

## Pattern Docs Available
- [pyramid-auto-fill.md](patterns/pyramid-auto-fill.md) — geração da matriz da pirâmide e recálculo de baixo para cima.
- [validation-feedback.md](patterns/validation-feedback.md) — códigos de resultado → `MESSAGES` → `#alert[data-type]`, e destaques ao vivo.
- [dom-state-and-ui.md](patterns/dom-state-and-ui.md) — DOM como estado, eventos do form, variáveis e convenções de CSS.

Padrões obrigatórios do domínio web-frontend: design system / biblioteca de componentes — **não encontrado**; composição de páginas/rotas — **não encontrado** (página única); gerenciamento de estado — DOM como estado (ver `dom-state-and-ui.md`).

## Key Files
- `index.html` — estrutura fixa: cabeçalho, form com `#pyramid` vazio, botões Limpar (reset) e Verificar (submit), painel de regras.
- `index.js` — `ROWS`/`TOTAL`, `MESSAGES`, geração, recálculo, destaques, validação e handlers.
- `index.css` — variáveis `:root`, grid responsivo, estados das células e animação de vitória.
- `favicon.svg` / `apple-touch-icon.png` — ícone (pirâmide de quadrados); o PNG de 180px é a versão do SVG sem cantos arredondados, para iOS.
- `tests/solutions.test.js` — força bruta que confirma que existem exatamente 2 soluções (uma o espelho da outra).
- `CLAUDE.md` — instruções para o Claude Code.
- `README.md` — apresentação do jogo, como jogar e como rodar.

## Dependencies (critical only)
- Nenhuma dependência de pacote. Única externa: fonte Karla do Google Fonts, via `<link>` no `<head>` do `index.html`.

## Known Issues / Tech Debt
- Sem lint ou formatter. O único teste (`tests/solutions.test.js`) cobre a matemática, não a UI; a lógica do jogo em `index.js` não é testada direto por depender do DOM.
- Os textos do `index.html` citam "15" fixo; mudar `ROWS` exige ajustá-los.
