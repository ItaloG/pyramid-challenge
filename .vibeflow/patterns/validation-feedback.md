---
tags: [validation, feedback, alerts, messages]
modules: [./]
applies_to: [handlers]
confidence: inferred
---
# Pattern: Validação e mensagem ao usuário

<!-- vibeflow:auto:start -->
## What
`validatePyramid` devolve um código de resultado; `showAlert` o traduz para um texto de `MESSAGES` e para `#alert[data-type]`. O feedback ao vivo (quadrados e números repetidos ou inválidos) vem de `refreshHighlights`.

## Where
`index.js`: `MESSAGES`, `validatePyramid`, `showAlert`, `clearAlert`, `refreshHighlights`, `onSubmit`. CSS: `.alert[data-type]`, `.cell-invalid`, `.cell-duplicate`, `.number.is-used`, `.number.is-duplicate`.

## The Pattern
- Códigos em CAIXA_ALTA iguais às chaves de `MESSAGES`: `MISSING`, `INVALID_NUMBER`, `DUPLICATED_NUMBERS`, `WRONG_SOLVE`, `SOLVED`.
- Ordem das checagens: vazio → fora de 1..TOTAL → repetido → regra da diferença. Retorna no primeiro erro.
- `#alert` tem `role="status"` e `aria-live="polite"`; a cor vem de `data-type="success|error"`, não de classes.
- Qualquer digitação chama `clearAlert`, para a mensagem não ficar desatualizada.

## Rules
- Toda mensagem ao usuário fica em `MESSAGES`, em pt-BR, com tom leve.
- Nova regra: novo código em `validatePyramid` + nova chave em `MESSAGES` (o mapeamento é direto, sem `switch`).
- Destaques ao vivo usam `classList.toggle(classe, condição)`, recalculados do zero a cada mudança.

## Examples from this codebase
File: index.js
```js
function validatePyramid() {
  const values = cells.flat().map(readValue);

  if (values.some((value) => value === null)) return "MISSING";
  if (!values.every(isValidNumber)) return "INVALID_NUMBER";
  if (new Set(values).size !== values.length) return "DUPLICATED_NUMBERS";
  // ... regra da diferença → "WRONG_SOLVE"
  return "SOLVED";
}

function showAlert(result) {
  const solved = result === "SOLVED";
  alertBox.textContent = MESSAGES[result];
  alertBox.dataset.type = solved ? "success" : "error";
  pyramid.classList.toggle("is-solved", solved);
}
```
<!-- vibeflow:auto:end -->

## Anti-patterns (if found)
- Versão antiga: a validação não checava a regra da diferença e cada `case` repetia as mesmas três linhas de troca de classe.
