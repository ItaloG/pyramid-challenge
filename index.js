const ROWS = 5;
const TOTAL = (ROWS * (ROWS + 1)) / 2;

const MESSAGES = {
  MISSING: "Ainda faltam quadrados para preencher.",
  INVALID_NUMBER: `Use apenas números inteiros de 1 a ${TOTAL}.`,
  DUPLICATED_NUMBERS: "Tem número repetido. Cada um só pode aparecer uma vez!",
  WRONG_SOLVE: "Algum quadrado não é a diferença dos dois de baixo.",
  SOLVED: "Parabéns, você resolveu a pirâmide!",
};

const form = document.getElementById("pyramid-form");
const pyramid = document.getElementById("pyramid");
const numbersList = document.getElementById("numbers");
const alertBox = document.getElementById("alert");

// cells[row][position]: row 0 is the top of the pyramid.
// The square at (row, position) sits on (row + 1, position) and (row + 1, position + 1).
const cells = [];

function buildPyramid() {
  let id = 1;
  for (let row = 0; row < ROWS; row++) {
    const rowElement = document.createElement("div");
    rowElement.className = "pyramid-row";
    cells[row] = [];

    for (let position = 0; position <= row; position++) {
      const input = document.createElement("input");
      input.type = "text";
      input.inputMode = "numeric";
      input.autocomplete = "off";
      input.maxLength = String(TOTAL).length;
      input.id = `square-${id}`;
      input.className = "cell";
      input.style.setProperty("--order", id);
      input.setAttribute(
        "aria-label",
        `Linha ${row + 1}, quadrado ${position + 1}`
      );
      input.addEventListener("input", onCellInput);

      rowElement.appendChild(input);
      cells[row][position] = input;
      id++;
    }

    pyramid.appendChild(rowElement);
  }
}

function buildNumbers() {
  for (let number = 1; number <= TOTAL; number++) {
    const item = document.createElement("li");
    item.id = `tip-${number}`;
    item.className = "number";
    item.textContent = number;
    numbersList.appendChild(item);
  }
}

function readValue(input) {
  const value = input.value.trim();
  return value === "" ? null : Number(value);
}

function isValidNumber(value) {
  return Number.isInteger(value) && value >= 1 && value <= TOTAL;
}

function setComputed(cell, computed) {
  cell.dataset.computed = String(computed);
  cell.readOnly = computed;
  cell.tabIndex = computed ? -1 : 0;
  cell.classList.toggle("cell-computed", computed);
}

// Walks from the second-to-last row up to the top, so a computed value
// can feed the square above it in the same pass.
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

function countValues() {
  const counts = new Map();
  for (const cell of cells.flat()) {
    const value = readValue(cell);
    if (value !== null) counts.set(value, (counts.get(value) || 0) + 1);
  }
  return counts;
}

function refreshHighlights() {
  const counts = countValues();

  for (const cell of cells.flat()) {
    const value = readValue(cell);
    const filled = value !== null;
    cell.classList.toggle("cell-invalid", filled && !isValidNumber(value));
    cell.classList.toggle("cell-duplicate", filled && counts.get(value) > 1);
  }

  for (let number = 1; number <= TOTAL; number++) {
    const item = document.getElementById(`tip-${number}`);
    const count = counts.get(number) || 0;
    item.classList.toggle("is-used", count === 1);
    item.classList.toggle("is-duplicate", count > 1);
  }
}

function validatePyramid() {
  const values = cells.flat().map(readValue);

  if (values.some((value) => value === null)) return "MISSING";
  if (!values.every(isValidNumber)) return "INVALID_NUMBER";
  if (new Set(values).size !== values.length) return "DUPLICATED_NUMBERS";

  for (let row = 0; row < ROWS - 1; row++) {
    for (let position = 0; position <= row; position++) {
      const value = readValue(cells[row][position]);
      const left = readValue(cells[row + 1][position]);
      const right = readValue(cells[row + 1][position + 1]);
      if (value !== Math.abs(left - right)) return "WRONG_SOLVE";
    }
  }

  return "SOLVED";
}

function showAlert(result) {
  const solved = result === "SOLVED";
  alertBox.textContent = MESSAGES[result];
  alertBox.dataset.type = solved ? "success" : "error";
  pyramid.classList.toggle("is-solved", solved);
}

function clearAlert() {
  alertBox.textContent = "";
  delete alertBox.dataset.type;
  pyramid.classList.remove("is-solved");
}

function onCellInput(event) {
  const input = event.target;
  input.value = input.value.replace(/\D/g, "");
  computeUpperSquares();
  refreshHighlights();
  clearAlert();
}

function onSubmit(event) {
  event.preventDefault();
  showAlert(validatePyramid());
}

function onReset(event) {
  event.preventDefault();
  for (const cell of cells.flat()) {
    cell.value = "";
    setComputed(cell, false);
  }
  refreshHighlights();
  clearAlert();
  cells[ROWS - 1][0].focus();
}

buildPyramid();
buildNumbers();
form.addEventListener("submit", onSubmit);
form.addEventListener("reset", onReset);
