// demo.ts — demonstração determinística e offline do ARA 141.
import {
  BIOMAS, classificarClima, comparar, filtrarPorClima, maisParecidos,
  ordenarPorChuva, resumo,
} from "./geografia.ts";

export function executarDemo(): Record<string, unknown> {
  const amazonia = BIOMAS[0];
  const caatinga = BIOMAS[3];
  return {
    agente: "ara141",
    titulo: "Geografia Viva — demonstração",
    dataReferencia: "2026-12-16",
    resumo: resumo(),
    rankingChuva: ordenarPorChuva().map((b) => ({
      bioma: b.nome, chuvaAnualMm: b.chuvaAnualMm, clima: b.clima,
    })),
    climaTropicalSazonal: filtrarPorClima("tropical sazonal").map((b) => b.nome),
    comparacao: comparar(amazonia, caatinga),
    pontoExemplo: {
      lugar: "cidade fictícia a 27 °C e 650 mm/ano",
      clima: classificarClima(27, 650),
      parecidoCom: maisParecidos(27, 650).map((b) => b.nome),
    },
  };
}

export function relatorioDemo(): string {
  const d = executarDemo();
  const r = d.resumo as Record<string, unknown>;
  const ranking = d.rankingChuva as { bioma: string; chuvaAnualMm: number; clima: string }[];
  const comp = d.comparacao as Record<string, unknown>;
  const ponto = d.pontoExemplo as Record<string, unknown>;
  const linhas = [
    "ARA 141 · Geografia Viva — demonstração (dados fictícios de referência, 2026-12-16)",
    `Biomas no atlas: ${r.biomas} · somam ~${r.areaSomadaPercentual}% do território`,
    `Mais chuvoso: ${r.maisChuvoso} · mais seco: ${r.maisSeco} · maior: ${r.maior} · menor: ${r.menor}`,
    "",
    "Chuva média anual por bioma (mm/ano, aproximado):",
    ...ranking.map((x, i) => `  ${i + 1}. ${x.bioma.padEnd(15)} ${String(x.chuvaAnualMm).padStart(5)} mm  (${x.clima})`),
    "",
    `Clima tropical sazonal: ${(d.climaTropicalSazonal as string[]).join(", ")}`,
    `${comp.a} × ${comp.b}: ${comp.diferencaChuvaMm} mm de diferença de chuva, ` +
      `${comp.diferencaTemperatura} °C de temperatura, área ${comp.razaoArea}× maior (${comp.maior})`,
    `Ponto de exemplo (${ponto.lugar}): clima ${ponto.clima}, parecido com ${(ponto.parecidoCom as string[]).join(", ")}`,
  ];
  return linhas.join("\n") + "\n";
}
