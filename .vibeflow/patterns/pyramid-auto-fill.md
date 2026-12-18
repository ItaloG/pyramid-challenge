---
tags: [game-logic, auto-fill, dom-events, pyramid]
modules: [./]
applies_to: [handlers]
confidence: inferred
---
# Pattern: Geração e auto-preenchimento da pirâmide

<!-- vibeflow:auto:start -->
## What
A pirâmide é gerada em JS a partir de `ROWS` e guardada numa matriz `cells[row][position]`. A cada digitação, `computeUpperSquares` recalcula de baixo para cima os quadrados cujos dois apoios estão preenchidos.

## Where
`index.js`: `ROWS`, `TOTAL`, `cells`, `buildPyramid`, `setComputed`, `computeUpperSquares`, `onCellInput`.

## The Pattern
- Topologia por índice, nunca por id: `(row, position)` apoia-se em `(row + 1, position)` e `(row + 1, position + 1)`; a linha 0 é o topo.
- Os ids `square-1..TOTAL` são gerados em ordem de leitura só para o DOM/testes; a lógica não depende deles.
- Um quadrado calculado fica `readOnly`, fora da ordem de Tab e com a classe `cell-computed`; se um apoio é apagado, ele volta a ficar vazio e editável.
- O recálculo percorre de baixo para cima numa única passada, então valores calculados alimentam a linha de cima.

## Rules
- Mudou o tamanho? Mude só `ROWS`; `TOTAL`, `maxLength` e mensagens derivam dele (os textos do `index.html` não).
- Use `Math.abs(left - right)` para a diferença.
- Só calcule quando os dois apoios passam em `isValidNumber`.
- Nunca apague um quadrado que o usuário digitou; só os com `dataset.computed === "true"`.

## Examples from this codebase
File: index.js
```js
function computeUpperSquares() {
  for (let row = ROWS - 2; row >= 0; row--) {
    for (let position = 0; position <= row; position++) {
      const cell = cells[row][position];
      const left = readValue(cells[row + 1][position]);
      const right = readValue(cells[row + 1][position + 1]);

      if (isValidNumber(left) && isValidNumber(right)) {
        cell.value = Math.abs(left - right);
        setComputed(cell, true);
      } else if (cell.dataset.computed === "true") {
        cell.value = "";
        setComputed(cell, false);
      }
    }
  }
}
```

File: index.js
```js
function setComputed(cell, computed) {
  cell.dataset.computed = String(computed);
  cell.readOnly = computed;
  cell.tabIndex = computed ? -1 : 0;
  cell.classList.toggle("cell-computed", computed);
}
```
<!-- vibeflow:auto:end -->

## Anti-patterns (if found)
- Versão antiga (até o commit `2f81de1`): um bloco `if (input.id.includes("N"))` por quadrado, que casava ids por substring e caía em blocos errados. Não volte a codificar a topologia à mão.
- Quando dois apoios são iguais, o quadrado de cima vira `0`; ele aparece como inválido e a validação recusa. É o comportamento esperado, não um bug.
