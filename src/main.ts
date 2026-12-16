// main.ts — CLI do ARA 141 Geografia Viva.
//   bin/ara141 demo [--json]
//   bin/ara141 explorar <consulta.json> [--json]
//   bin/ara141 grafico [arquivo.svg]
//   bin/ara141 serve [--porta 1410]
//   bin/ara141 --version
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { VERSAO, explorar } from "./geografia.ts";
import { executarDemo, relatorioDemo } from "./demo.ts";
import { gerarGrafico } from "./grafico.ts";
import { PORTA_PADRAO, servir } from "./servidor.ts";

const AJUDA = `ARA 141 · Geografia Viva ${VERSAO}
Mapas, clima e territórios explicados, sem sair desta máquina.

Comandos:
  demo [--json]              demonstração determinística offline
  explorar <consulta.json>   consulta por {"clima":...}, {"bioma":...}
                             ou {"temperatura":26,"chuva":1800}
  grafico [arquivo.svg]      gráfico de chuva por bioma (SVG)
  serve [--porta 1410]       página + API em 127.0.0.1
  --version                  versão
`;

export function executar(argv: string[]): number {
  const [comando, ...resto] = argv;
  try {
    switch (comando) {
      case "--version":
      case "-v":
        console.log(`ara141 ${VERSAO}`);
        return 0;
      case "demo":
        console.log(resto.includes("--json")
          ? JSON.stringify(executarDemo(), null, 2)
          : relatorioDemo().trimEnd());
        return 0;
      case "explorar": {
        const arquivo = resto.find((a) => !a.startsWith("--"));
        if (!arquivo) throw new Error("uso: explorar <consulta.json>");
        const consulta = JSON.parse(readFileSync(arquivo, "utf-8"));
        const resultado = explorar(consulta);
        if (resto.includes("--json")) {
          console.log(JSON.stringify(resultado, null, 2));
        } else if (resultado.tipo === "ponto") {
          const parecidos = (resultado.biomasParecidos as { nome: string }[])
            .map((b) => b.nome).join(", ");
          console.log(`${resultado.temperatura} °C e ${resultado.chuva} mm/ano → ` +
            `clima ${resultado.climaClassificado}; parecido com ${parecidos}`);
        } else if (resultado.tipo === "clima") {
          const nomes = (resultado.biomas as { nome: string }[])
            .map((b) => b.nome).join(", ") || "nenhum bioma";
          console.log(`Clima "${resultado.clima}": ${nomes}`);
        } else {
          const b = resultado.bioma as Record<string, unknown>;
          console.log(`${b.nome} (${b.clima}, ${b.regiao}): ${b.areaPercentual}% do território, ` +
            `${b.temperaturaMedia} °C, ${b.chuvaAnualMm} mm/ano. ${b.destaque}.`);
        }
        return 0;
      }
      case "grafico": {
        const svg = gerarGrafico();
        const destino = resto.find((a) => !a.startsWith("--"));
        if (destino) writeFileSync(destino, svg);
        else process.stdout.write(svg);
        return 0;
      }
      case "serve": {
        const i = resto.indexOf("--porta");
        servir(i >= 0 ? Number(resto[i + 1]) : PORTA_PADRAO);
        return 0;
      }
      default:
        console.log(AJUDA);
        return comando ? 2 : 0;
    }
  } catch (e) {
    console.error(`erro: ${e instanceof Error ? e.message : String(e)}`);
    return 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = executar(process.argv.slice(2));
}
