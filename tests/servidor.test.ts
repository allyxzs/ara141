import assert from "node:assert/strict";
import { test, before, after } from "node:test";
import type { Server } from "node:http";
import { criarServidor } from "../src/servidor.ts";

let servidor: Server;
let base = "";

before(async () => {
  servidor = criarServidor();
  await new Promise<void>((resolve) => servidor.listen(0, "127.0.0.1", resolve));
  const endereco = servidor.address();
  base = `http://127.0.0.1:${typeof endereco === "object" && endereco ? endereco.port : 0}`;
});
after(() => servidor.close());

test("GET /api/health", async () => {
  const r = await fetch(`${base}/api/health`);
  assert.deepEqual(await r.json(), { ok: true, agente: "ara141", porta: 1410 });
});

test("GET /api/demo e /api/biomas", async () => {
  const demo = await (await fetch(`${base}/api/demo`)).json();
  assert.equal(demo.agente, "ara141");
  const biomas = await (await fetch(`${base}/api/biomas`)).json();
  assert.equal(biomas.biomas.length, 6);
});

test("POST /api/explorar classifica ponto", async () => {
  const r = await fetch(`${base}/api/explorar`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ temperatura: 27, chuva: 650 }),
  });
  const d = await r.json();
  assert.equal(d.climaClassificado, "semiárido");
  assert.equal(d.biomasParecidos[0].nome, "Caatinga");
});

test("POST inválido devolve 400 e rota desconhecida 404", async () => {
  const ruim = await fetch(`${base}/api/explorar`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({}),
  });
  assert.equal(ruim.status, 400);
  assert.equal((await fetch(`${base}/nada`)).status, 404);
});

test("página inicial traz o mapa e o título", async () => {
  const html = await (await fetch(`${base}/`)).text();
  assert.match(html, /Geografia Viva/);
  assert.match(html, /data-id="amazonia"/);
});
