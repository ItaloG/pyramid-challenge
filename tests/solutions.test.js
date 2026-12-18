// Counts every solved pyramid by brute force.
// A pyramid is fully determined by its bottom row, so it is enough to try
// every ordered choice of ROWS distinct numbers for that row
// (15 × 14 × 13 × 12 × 11 = 360 360 candidates for 5 rows).
// Run with: node --test

const test = require("node:test");
const assert = require("node:assert/strict");

const ROWS = 5;
const TOTAL = (ROWS * (ROWS + 1)) / 2;

// Builds the pyramid from its bottom row, returning the rows top-first,
// or null as soon as a number repeats or falls outside 1..TOTAL.
function buildFromBottom(bottom) {
  const used = new Set(bottom);
  const rows = [bottom];
  let current = bottom;

  while (current.length > 1) {
    const next = [];
    for (let i = 0; i < current.length - 1; i++) {
      const value = Math.abs(current[i] - current[i + 1]);
      if (value < 1 || value > TOTAL || used.has(value)) return null;
      used.add(value);
      next.push(value);
    }
    rows.unshift(next);
    current = next;
  }

  return rows;
}

function findSolutions() {
  const solutions = [];
  const bottom = [];
  const taken = new Set();

  function chooseNext() {
    if (bottom.length === ROWS) {
      const rows = buildFromBottom([...bottom]);
      if (rows) solutions.push(rows);
      return;
    }
    for (let number = 1; number <= TOTAL; number++) {
      if (taken.has(number)) continue;
      taken.add(number);
      bottom.push(number);
      chooseNext();
      bottom.pop();
      taken.delete(number);
    }
  }

  chooseNext();
  return solutions;
}

const solutions = findSolutions();

test("there are exactly 2 solved pyramids", () => {
  for (const rows of solutions) {
    console.log(rows.map((row) => row.join(" ")).join(" / "));
  }
  assert.equal(solutions.length, 2);
});

test("every solution uses each number from 1 to 15 exactly once", () => {
  for (const rows of solutions) {
    const numbers = rows.flat().sort((a, b) => a - b);
    assert.deepEqual(
      numbers,
      Array.from({ length: TOTAL }, (_, i) => i + 1)
    );
  }
});

test("the two solutions are mirror images of each other", () => {
  const [first, second] = solutions;
  assert.deepEqual(
    second,
    first.map((row) => [...row].reverse())
  );
});

test("the solution in the README is one of them", () => {
  const bottoms = solutions.map((rows) => rows[ROWS - 1].join(" "));
  assert.ok(bottoms.includes("6 14 15 3 13"));
});
