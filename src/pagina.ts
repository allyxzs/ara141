// pagina.ts — página única do ARA 141: azul-petróleo escuro, vidro,
// neon ciano, mapa estilizado dos biomas como herói clicável.
export function paginaHtml(): string {
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 141 · Geografia Viva</title>
<style>
  * { box-sizing: border-box; margin: 0; }
  body { font-family: system-ui, sans-serif; color: #e8fbff; min-height: 100vh;
    background: radial-gradient(900px 500px at 85% -10%, #0a4a5e 0%, transparent 60%),
                radial-gradient(700px 500px at -10% 110%, #06303d 0%, transparent 55%),
                #03181f; padding: 28px clamp(16px, 4vw, 48px) 48px; }
  header { display: flex; flex-wrap: wrap; gap: 14px; align-items: center;
    justify-content: space-between; margin-bottom: 22px; }
  .marca { display: flex; gap: 14px; align-items: center; }
  .marca .num { font-size: 40px; font-weight: 800; color: #22d3ee;
    text-shadow: 0 0 24px rgba(34,211,238,.55); }
  h1 { font-size: 26px; letter-spacing: .2px; }
  .sub { color: #8fc7d4; font-size: 14px; }
  .pilulas { display: flex; gap: 8px; flex-wrap: wrap; }
  .pilula { border: 1px solid rgba(125,211,252,.35); background: rgba(8,47,60,.55);
    color: #c9f2fb; padding: 8px 16px; border-radius: 999px; cursor: pointer;
    font-size: 13px; backdrop-filter: blur(8px); }
  .pilula.ativa { background: #22d3ee; color: #03222b; font-weight: 700;
    box-shadow: 0 0 18px rgba(34,211,238,.6); }
  .grade { display: grid; grid-template-columns: 1.25fr 1fr; gap: 20px; }
  @media (max-width: 900px) { .grade { grid-template-columns: 1fr; } }
  .vidro { background: linear-gradient(160deg, rgba(16,70,88,.55), rgba(5,35,46,.65));
    border: 1px solid rgba(125,211,252,.22); border-radius: 24px; padding: 22px;
    backdrop-filter: blur(14px); box-shadow: 0 18px 40px rgba(0,0,0,.35); }
  .vidro h2 { font-size: 15px; text-transform: uppercase; letter-spacing: 2px;
    color: #67e8f9; margin-bottom: 14px; }
  svg.mapa { width: 100%; height: auto; display: block; }
  svg.mapa path { cursor: pointer; stroke: #04222b; stroke-width: 2.5;
    transition: filter .15s, opacity .15s; }
  svg.mapa path:hover { filter: brightness(1.25); }
  svg.mapa path.apagado { opacity: .22; }
  svg.mapa text { fill: #e8fbff; font-size: 15px; font-weight: 700;
    pointer-events: none; text-shadow: 0 1px 6px #000; }
  .numeros { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px;
    margin: 16px 0; }
  .numero { background: rgba(3,24,31,.5); border-radius: 16px; padding: 14px;
    border: 1px solid rgba(125,211,252,.15); }
  .numero b { font-size: 30px; display: block; color: #fff; }
  .numero span { font-size: 12px; color: #8fc7d4; }
  .detalhe p { margin: 8px 0; color: #d7f3fa; line-height: 1.55; font-size: 15px; }
  .detalhe .rotulo { color: #67e8f9; font-weight: 700; }
  .cartoes { display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
    gap: 14px; margin-top: 20px; }
  .cartao { cursor: pointer; }
  .cartao:hover { border-color: rgba(34,211,238,.7); }
  .cartao h3 { font-size: 18px; margin-bottom: 4px; }
  .cartao .clima { color: #67e8f9; font-size: 13px; margin-bottom: 10px; }
  .barra { height: 8px; border-radius: 99px; background: rgba(255,255,255,.12);
    overflow: hidden; margin: 6px 0 10px; }
  .barra i { display: block; height: 100%; border-radius: 99px; }
  .cartao small { color: #8fc7d4; line-height: 1.5; display: block; }
  label { display: block; font-size: 13px; color: #8fc7d4; margin: 14px 0 6px; }
  input[type=range] { width: 100%; accent-color: #22d3ee; }
  .resultado { margin-top: 16px; font-size: 16px; line-height: 1.6; }
  .resultado b { color: #22d3ee; font-size: 22px; }
  footer { margin-top: 28px; color: #5f93a1; font-size: 13px; }
</style>
</head>
<body>
<header>
  <div class="marca"><div class="num">141</div>
    <div><h1>Geografia Viva</h1>
    <div class="sub">Mapas, clima e territórios explicados — clique num bioma do mapa</div></div>
  </div>
  <nav class="pilulas" id="filtros"></nav>
</header>

<div class="grade">
  <section class="vidro">
    <h2>Mapa dos biomas (estilizado)</h2>
    <svg class="mapa" viewBox="0 0 560 520" role="img" aria-label="Mapa estilizado dos biomas brasileiros">
      <path data-id="amazonia" fill="#2ee6a8" opacity=".85" d="M40 60 L300 30 L360 90 L330 190 L210 220 L70 200 L30 120 Z"/>
      <path data-id="cerrado" fill="#ffd166" opacity=".85" d="M210 220 L330 190 L390 240 L360 350 L250 380 L200 300 Z"/>
      <path data-id="caatinga" fill="#ff9f6e" opacity=".9" d="M360 90 L470 80 L520 160 L450 230 L390 240 L330 190 Z"/>
      <path data-id="mata-atlantica" fill="#4cc9f0" opacity=".85" d="M450 230 L520 160 L530 260 L470 380 L400 430 L360 350 L390 240 Z"/>
      <path data-id="pantanal" fill="#7bf1d3" opacity=".9" d="M120 260 L200 300 L250 380 L190 430 L110 380 L90 300 Z"/>
      <path data-id="pampa" fill="#b8f26d" opacity=".9" d="M250 380 L360 350 L400 430 L340 500 L230 480 L190 430 Z"/>
      <text x="150" y="130">Amazônia</text>
      <text x="268" y="292">Cerrado</text>
      <text x="398" y="162">Caatinga</text>
      <text x="432" y="318">Mata Atlântica</text>
      <text x="118" y="352">Pantanal</text>
      <text x="282" y="440">Pampa</text>
    </svg>
  </section>

  <section class="vidro detalhe" id="detalhe">
    <h2 id="d-nome">Escolha um bioma</h2>
    <div class="numeros">
      <div class="numero"><b id="d-area">—</b><span>do território</span></div>
      <div class="numero"><b id="d-temp">—</b><span>temperatura média</span></div>
      <div class="numero"><b id="d-chuva">—</b><span>chuva por ano</span></div>
    </div>
    <p><span class="rotulo">Clima:</span> <span id="d-clima">—</span> · <span id="d-regiao">—</span></p>
    <p><span class="rotulo">Paisagem:</span> <span id="d-paisagem">—</span></p>
    <p><span class="rotulo">Por que importa:</span> <span id="d-destaque">—</span></p>
    <p><span class="rotulo">Ameaça:</span> <span id="d-ameaca">—</span></p>

    <h2 style="margin-top:26px">Classifique um lugar</h2>
    <label>Temperatura média: <b id="rot-temp">26 °C</b></label>
    <input type="range" id="in-temp" min="5" max="32" value="26">
    <label>Chuva anual: <b id="rot-chuva">1800 mm</b></label>
    <input type="range" id="in-chuva" min="200" max="3000" step="50" value="1800">
    <div class="resultado" id="resultado">Arraste os controles…</div>
  </section>
</div>

<section class="cartoes" id="cartoes"></section>
<footer>ARA 141 · roda só em 127.0.0.1:1410 · valores educativos aproximados · nenhum dado sai desta máquina.</footer>

<script>
let biomas = [];
const $ = (id) => document.getElementById(id);

function mostrar(b) {
  $("d-nome").textContent = b.nome;
  $("d-area").textContent = b.areaPercentual.toFixed(1).replace(".", ",") + "%";
  $("d-temp").textContent = b.temperaturaMedia + " °C";
  $("d-chuva").textContent = b.chuvaAnualMm + " mm";
  $("d-clima").textContent = b.clima;
  $("d-regiao").textContent = b.regiao;
  $("d-paisagem").textContent = b.paisagem;
  $("d-destaque").textContent = b.destaque;
  $("d-ameaca").textContent = b.ameaca;
  document.querySelectorAll("svg.mapa path").forEach(p =>
    p.classList.toggle("apagado", p.dataset.id !== b.id));
}

function cartoes(lista) {
  $("cartoes").innerHTML = lista.map(b =>
    '<article class="vidro cartao" data-id="' + b.id + '">' +
    "<h3>" + b.nome + '</h3><div class="clima">' + b.clima + " · " + b.regiao + "</div>" +
    "<small>Chuva " + b.chuvaAnualMm + " mm/ano</small>" +
    '<div class="barra"><i style="width:' + Math.round(b.chuvaAnualMm / 23) +
    "%;background:" + b.cor + '"></i></div>' +
    "<small>" + b.destaque + "</small></article>").join("");
  document.querySelectorAll(".cartao").forEach(c =>
    c.onclick = () => mostrar(biomas.find(b => b.id === c.dataset.id)));
}

async function classificar() {
  const temperatura = Number($("in-temp").value);
  const chuva = Number($("in-chuva").value);
  $("rot-temp").textContent = temperatura + " °C";
  $("rot-chuva").textContent = chuva + " mm";
  const r = await fetch("/api/explorar", { method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ temperatura, chuva }) });
  const d = await r.json();
  $("resultado").innerHTML = "Clima: <b>" + d.climaClassificado + "</b><br>" +
    "Parecido com: " + d.biomasParecidos.map(b => b.nome).join(", ");
}

async function iniciar() {
  const r = await fetch("/api/biomas");
  biomas = (await r.json()).biomas;
  const climas = ["todos", ...new Set(biomas.map(b => b.clima))];
  $("filtros").innerHTML = climas.map((c, i) =>
    '<button class="pilula' + (i === 0 ? " ativa" : "") + '" data-clima="' + c + '">' + c + "</button>").join("");
  document.querySelectorAll(".pilula").forEach(p => p.onclick = () => {
    document.querySelectorAll(".pilula").forEach(x => x.classList.remove("ativa"));
    p.classList.add("ativa");
    cartoes(p.dataset.clima === "todos" ? biomas
      : biomas.filter(b => b.clima === p.dataset.clima));
  });
  document.querySelectorAll("svg.mapa path").forEach(p =>
    p.onclick = () => mostrar(biomas.find(b => b.id === p.dataset.id)));
  cartoes(biomas);
  mostrar(biomas[0]);
  $("in-temp").oninput = classificar;
  $("in-chuva").oninput = classificar;
  classificar();
}
iniciar();
</script>
</body>
</html>
`;
}
