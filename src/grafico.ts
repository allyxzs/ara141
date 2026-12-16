// grafico.ts — SVG determinístico gerado pelo próprio código:
// barras de chuva média anual por bioma, do mais chuvoso ao mais seco.
import { ordenarPorChuva } from "./geografia.ts";

function esc(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
}

export function gerarGrafico(): string {
  const dados = ordenarPorChuva();
  const W = 880, H = 460, base = 390, topo = 80;
  const max = Math.max(...dados.map((b) => b.chuvaAnualMm));
  const larguraBarra = 92, passo = 132, x0 = 70;
  const barras = dados.map((b, i) => {
    const h = Math.round(((base - topo) * b.chuvaAnualMm) / max);
    const x = x0 + i * passo;
    return [
      `<rect x="${x}" y="${base - h}" width="${larguraBarra}" height="${h}" rx="10" fill="${b.cor}" opacity="0.9"/>`,
      `<text x="${x + larguraBarra / 2}" y="${base - h - 12}" text-anchor="middle" font-size="19" font-weight="bold" fill="#e8fbff">${b.chuvaAnualMm}</text>`,
      `<text x="${x + larguraBarra / 2}" y="${base + 28}" text-anchor="middle" font-size="16" fill="#bfe9f2">${esc(b.nome)}</text>`,
      `<text x="${x + larguraBarra / 2}" y="${base + 50}" text-anchor="middle" font-size="12" fill="#7fb6c4">${esc(b.clima)}</text>`,
    ].join("\n  ");
  }).join("\n  ");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" rx="24" fill="#04222b"/>
  <text x="48" y="46" font-family="sans-serif" font-size="26" font-weight="bold" fill="#e8fbff">Chuva média anual por bioma</text>
  <text x="48" y="70" font-family="sans-serif" font-size="14" fill="#7fb6c4">mm/ano aproximados · ARA 141 Geografia Viva · valores educativos</text>
  <line x1="48" y1="${base}" x2="${W - 40}" y2="${base}" stroke="#1d5a6b" stroke-width="2"/>
  <g font-family="sans-serif">
  ${barras}
  </g>
</svg>
`;
}
