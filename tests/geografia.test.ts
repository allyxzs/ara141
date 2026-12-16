import assert from "node:assert/strict";
import { test } from "node:test";
import {
  BIOMAS, buscarBioma, classificarClima, comparar, explorar,
  filtrarPorClima, maisParecidos, ordenarPorChuva, resumo,
} from "../src/geografia.ts";
import { executarDemo, relatorioDemo } from "../src/demo.ts";
import { gerarGrafico } from "../src/grafico.ts";

test("atlas tem os seis biomas e áreas somam ~100%", () => {
  assert.equal(BIOMAS.length, 6);
  const soma = BIOMAS.reduce((s, b) => s + b.areaPercentual, 0);
  assert.ok(Math.abs(soma - 100) < 0.5, `soma=${soma}`);
});

test("busca ignora acentos e caixa", () => {
  assert.equal(buscarBioma("amazonia")?.nome, "Amazônia");
  assert.equal(buscarBioma("MATA ATLÂNTICA")?.id, "mata-atlantica");
  assert.equal(buscarBioma("tundra"), null);
});

test("filtro por clima tropical sazonal acha Cerrado e Pantanal", () => {
  assert.deepEqual(filtrarPorClima("tropical sazonal").map((b) => b.nome),
    ["Cerrado", "Pantanal"]);
});

test("ranking de chuva: Amazônia no topo, Caatinga no fim", () => {
  const r = ordenarPorChuva();
  assert.equal(r[0].nome, "Amazônia");
  assert.equal(r[r.length - 1].nome, "Caatinga");
});

test("classificação de clima por temperatura e chuva", () => {
  assert.equal(classificarClima(27, 650), "semiárido");
  assert.equal(classificarClima(26, 2300), "equatorial úmido");
  assert.equal(classificarClima(18, 1400), "subtropical");
  assert.equal(classificarClima(30, 300), "árido");
});

test("classificação rejeita chuva negativa", () => {
  assert.throws(() => classificarClima(25, -10));
});

test("ponto seco e quente parece com a Caatinga", () => {
  assert.equal(maisParecidos(27, 650)[0].nome, "Caatinga");
  assert.equal(maisParecidos(18, 1400)[0].nome, "Pampa");
});

test("comparar Amazônia × Caatinga", () => {
  const c = comparar(buscarBioma("amazônia")!, buscarBioma("caatinga")!);
  assert.equal(c.diferencaChuvaMm, 1600);
  assert.equal(c.maisChuvoso, "Amazônia");
  assert.equal(c.maior, "Amazônia");
  assert.ok(c.razaoArea > 4.9 && c.razaoArea < 5.1);
});

test("explorar aceita clima, bioma e ponto; rejeita consulta vazia", () => {
  assert.equal(explorar({ clima: "semiárido" }).tipo, "clima");
  assert.equal(explorar({ bioma: "pampa" }).tipo, "bioma");
  const ponto = explorar({ temperatura: 26, chuva: 2300 });
  assert.equal(ponto.climaClassificado, "equatorial úmido");
  assert.throws(() => explorar({}));
  assert.throws(() => explorar({ bioma: "sahara" }));
});

test("resumo aponta extremos certos", () => {
  const r = resumo();
  assert.equal(r.maisChuvoso, "Amazônia");
  assert.equal(r.menor, "Pantanal");
});

test("demo é determinística", () => {
  assert.deepEqual(executarDemo(), executarDemo());
  assert.match(relatorioDemo(), /Geografia Viva/);
});

test("grafico é determinístico e cita os biomas", () => {
  assert.equal(gerarGrafico(), gerarGrafico());
  assert.match(gerarGrafico(), /Amazônia/);
  assert.match(gerarGrafico(), /<svg/);
});
