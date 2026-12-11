import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const root = path.resolve(import.meta.dirname, "..");

function createDomStub() {
  const makeElement = () => ({
    dataset: {},
    style: { setProperty() {} },
    classList: { add() {}, remove() {}, toggle() {} },
    options: [
      { value: "illustrated" },
      { value: "photo" },
      { value: "halloween" },
      { value: "halloween-photo" },
      { value: "christmas" },
      { value: "christmas-photo" },
    ],
    value: "illustrated",
    textContent: "",
    hidden: false,
    setAttribute() {},
    addEventListener() {},
    append() {},
    appendChild() {},
    replaceChildren() {},
    animate() {
      return { finished: Promise.resolve() };
    },
    querySelectorAll() {
      return [];
    },
  });

  return {
    document: {
      querySelector() {
        return makeElement();
      },
      querySelectorAll() {
        return [];
      },
      createElement() {
        return makeElement();
      },
      addEventListener() {},
    },
    localStorage: {
      getItem() {
        return null;
      },
      setItem() {},
    },
    matchMedia() {
      return { matches: true };
    },
    window: {},
    addEventListener() {},
  };
}

test("required static assets exist", () => {
  for (const file of ["index.html", "game.js", "style.css", "config/default.json"]) {
    assert.ok(fs.existsSync(path.join(root, file)), `Missing ${file}`);
  }
});

test("slide merges matching cupcakes and awards calories", () => {
  const code = fs.readFileSync(path.join(root, "game.js"), "utf8");
  const context = vm.createContext(createDomStub());
  vm.runInContext(code, context);

  // Row 0: [1, 1, 0, 0] -> merges to [2, 0, 0, 0] (Bubblegum Pink = 250 kcal)
  const board = [
    1, 1, 0, 0,
    0, 0, 0, 0,
    0, 0, 0, 0,
    0, 0, 0, 0,
  ];
  const result = context.slide(board, "ArrowLeft");
  assert.equal(result.changed, true);
  assert.equal(result.points, 250);
  assert.deepEqual(Array.from(result.board.slice(0, 4)), [2, 0, 0, 0]);
});

test("slide does not merge a tile twice in one move", () => {
  const code = fs.readFileSync(path.join(root, "game.js"), "utf8");
  const context = vm.createContext(createDomStub());
  vm.runInContext(code, context);

  // Row 0: [1, 1, 1, 1] -> [2, 2, 0, 0], not [3, 0, 0, 0]
  const board = [
    1, 1, 1, 1,
    0, 0, 0, 0,
    0, 0, 0, 0,
    0, 0, 0, 0,
  ];
  const result = context.slide(board, "ArrowLeft");
  assert.equal(result.changed, true);
  assert.equal(result.points, 500);
  assert.deepEqual(Array.from(result.board.slice(0, 4)), [2, 2, 0, 0]);
});

test("exposes a small control API for INDEX", () => {
  const code = fs.readFileSync(path.join(root, "game.js"), "utf8");
  const context = vm.createContext(createDomStub());
  vm.runInContext(code, context);

  const control = context.window.cupcake.control;
  assert.equal(typeof control.getState, "function");
  assert.equal(typeof control.move, "function");
  assert.equal(typeof control.restart, "function");
  assert.equal(typeof control.simulate, "function");

  const state = control.getState();
  assert.equal(state.board.length, 16);
  assert.equal(typeof state.score, "number");
  assert.equal(typeof state.finished, "boolean");

  const result = control.simulate(
    [
      1, 1, 0, 0,
      0, 0, 0, 0,
      0, 0, 0, 0,
      0, 0, 0, 0,
    ],
    "ArrowLeft",
  );
  assert.equal(result.changed, true);
  assert.equal(result.points, 250);
  assert.deepEqual(Array.from(result.board.slice(0, 4)), [2, 0, 0, 0]);
});
