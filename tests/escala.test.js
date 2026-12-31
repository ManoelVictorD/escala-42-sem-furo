import { test } from "node:test";
import assert from "node:assert/strict";
import { regimeNaData, valorHora, conferirSemana, coberturaMinima } from "../src/lib/escala.js";

test("regimes da transicao", () => {
  assert.equal(regimeNaData("2026-12-15").divisor, 220);
  assert.equal(regimeNaData("2026-12-16").horasSemana, 42);
  assert.equal(regimeNaData("2027-12-15").divisor, 210);
  assert.equal(regimeNaData("2027-12-16").horasSemana, 40);
});
test("valor hora sem reducao salarial", () => {
  assert.ok(valorHora(220000, "2027-01-10") > valorHora(220000, "2026-12-10"));
});
test("semana 5x8h24 com 2 folgas fecha", () => {
  const r = conferirSemana([504, 504, 504, 504, 504, 0, 0]);
  assert.equal(r.ok, true);
  assert.equal(conferirSemana([540, 540, 540, 540, 540, 0, 0]).ok, false);
});
test("cobertura aponta furo", () => {
  assert.equal(coberturaMinima([3, 3, 2, 3, 3, 1, 3], 3).filter((d) => d.furo).length, 2);
});
