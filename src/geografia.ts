// geografia.ts — núcleo do ARA 141 Geografia Viva.
// Dados educativos aproximados dos seis biomas brasileiros (ordens de
// grandeza consagradas em material escolar, ex. IBGE/MMA): servem para
// aprender e comparar, não substituem fonte oficial para pesquisa.

export const VERSAO = "1.0.0";
export const PORTA_PADRAO = 1410;

export interface Bioma {
  id: string;
  nome: string;
  clima: string;
  regiao: string;
  areaPercentual: number; // % aproximada do território brasileiro
  temperaturaMedia: number; // °C
  chuvaAnualMm: number; // mm/ano aproximado
  paisagem: string;
  destaque: string;
  ameaca: string;
  cor: string;
}

export const BIOMAS: Bioma[] = [
  {
    id: "amazonia", nome: "Amazônia", clima: "equatorial úmido",
    regiao: "Norte", areaPercentual: 49.3, temperaturaMedia: 26,
    chuvaAnualMm: 2300, paisagem: "Floresta densa cortada por rios gigantes",
    destaque: "Maior floresta tropical do planeta e bacia do rio Amazonas",
    ameaca: "Desmatamento e garimpo ilegal", cor: "#2ee6a8",
  },
  {
    id: "cerrado", nome: "Cerrado", clima: "tropical sazonal",
    regiao: "Centro-Oeste", areaPercentual: 23.9, temperaturaMedia: 24,
    chuvaAnualMm: 1500, paisagem: "Savana de árvores retorcidas e capim alto",
    destaque: "Berço das águas: nascentes de grandes bacias brasileiras",
    ameaca: "Expansão agropecuária e queimadas", cor: "#ffd166",
  },
  {
    id: "mata-atlantica", nome: "Mata Atlântica", clima: "tropical úmido",
    regiao: "Litoral do Sudeste e Sul", areaPercentual: 13.0,
    temperaturaMedia: 22, chuvaAnualMm: 1800,
    paisagem: "Floresta úmida sobre serras perto do mar",
    destaque: "Altíssimo endemismo: espécies que só existem ali",
    ameaca: "Urbanização; resta pequena fração da mata original",
    cor: "#4cc9f0",
  },
  {
    id: "caatinga", nome: "Caatinga", clima: "semiárido",
    regiao: "Nordeste interior", areaPercentual: 9.9, temperaturaMedia: 27,
    chuvaAnualMm: 700, paisagem: "Mata seca de cactos e arbustos que perdem folhas",
    destaque: "Bioma exclusivamente brasileiro, adaptado à seca",
    ameaca: "Desertificação e uso insustentável da lenha", cor: "#ff9f6e",
  },
  {
    id: "pampa", nome: "Pampa", clima: "subtropical",
    regiao: "Sul do Rio Grande do Sul", areaPercentual: 2.1,
    temperaturaMedia: 18, chuvaAnualMm: 1400,
    paisagem: "Campos planos de gramíneas até o horizonte",
    destaque: "Pastagens naturais e cultura gaúcha do campo",
    ameaca: "Conversão em lavouras e plantações florestais",
    cor: "#b8f26d",
  },
  {
    id: "pantanal", nome: "Pantanal", clima: "tropical sazonal",
    regiao: "Mato Grosso e Mato Grosso do Sul", areaPercentual: 1.8,
    temperaturaMedia: 25, chuvaAnualMm: 1200,
    paisagem: "Planície que alaga na estação das chuvas",
    destaque: "Uma das maiores áreas úmidas continentais do mundo",
    ameaca: "Queimadas e alterações no regime dos rios", cor: "#7bf1d3",
  },
];

function normalizar(texto: string): string {
  return texto.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").trim();
}

export function buscarBioma(termo: string): Bioma | null {
  const t = normalizar(termo);
  return BIOMAS.find((b) => normalizar(b.id) === t || normalizar(b.nome) === t)
    ?? BIOMAS.find((b) => normalizar(b.nome).includes(t)) ?? null;
}

export function filtrarPorClima(clima: string): Bioma[] {
  const c = normalizar(clima);
  return BIOMAS.filter((b) => normalizar(b.clima).includes(c));
}

export function ordenarPorChuva(): Bioma[] {
  return [...BIOMAS].sort((a, b) => b.chuvaAnualMm - a.chuvaAnualMm);
}

export function ordenarPorArea(): Bioma[] {
  return [...BIOMAS].sort((a, b) => b.areaPercentual - a.areaPercentual);
}

/** Classifica um ponto (temperatura média, chuva anual) num tipo de clima. */
export function classificarClima(temperatura: number, chuvaMm: number): string {
  if (!Number.isFinite(temperatura) || !Number.isFinite(chuvaMm) || chuvaMm < 0) {
    throw new Error("temperatura e chuva precisam ser números válidos (chuva ≥ 0)");
  }
  if (chuvaMm < 500) return "árido";
  if (chuvaMm < 900) return "semiárido";
  if (temperatura >= 25 && chuvaMm >= 2000) return "equatorial úmido";
  if (temperatura >= 23) return "tropical";
  if (temperatura >= 18) return "subtropical";
  if (temperatura >= 10) return "temperado";
  return "frio de altitude";
}

/** Biomas mais parecidos com um ponto climático (distância normalizada). */
export function maisParecidos(temperatura: number, chuvaMm: number, limite = 3): Bioma[] {
  return [...BIOMAS]
    .map((b) => ({
      b,
      d: Math.hypot((b.temperaturaMedia - temperatura) / 5,
                    (b.chuvaAnualMm - chuvaMm) / 600),
    }))
    .sort((x, y) => x.d - y.d)
    .slice(0, limite)
    .map((x) => x.b);
}

export interface Comparacao {
  a: string; b: string;
  diferencaTemperatura: number;
  diferencaChuvaMm: number;
  razaoArea: number;
  maisChuvoso: string;
  maior: string;
}

export function comparar(a: Bioma, b: Bioma): Comparacao {
  return {
    a: a.nome, b: b.nome,
    diferencaTemperatura: Math.abs(a.temperaturaMedia - b.temperaturaMedia),
    diferencaChuvaMm: Math.abs(a.chuvaAnualMm - b.chuvaAnualMm),
    razaoArea: Math.round((Math.max(a.areaPercentual, b.areaPercentual)
      / Math.min(a.areaPercentual, b.areaPercentual)) * 10) / 10,
    maisChuvoso: a.chuvaAnualMm >= b.chuvaAnualMm ? a.nome : b.nome,
    maior: a.areaPercentual >= b.areaPercentual ? a.nome : b.nome,
  };
}

export interface Consulta {
  clima?: string;
  bioma?: string;
  temperatura?: number;
  chuva?: number;
}

export function explorar(consulta: Consulta): Record<string, unknown> {
  if (consulta.bioma) {
    const b = buscarBioma(consulta.bioma);
    if (!b) throw new Error(`bioma não encontrado: ${consulta.bioma}`);
    return { tipo: "bioma", bioma: b };
  }
  if (consulta.clima) {
    const achados = filtrarPorClima(consulta.clima);
    return { tipo: "clima", clima: consulta.clima, biomas: achados };
  }
  if (consulta.temperatura !== undefined && consulta.chuva !== undefined) {
    return {
      tipo: "ponto",
      temperatura: consulta.temperatura,
      chuva: consulta.chuva,
      climaClassificado: classificarClima(consulta.temperatura, consulta.chuva),
      biomasParecidos: maisParecidos(consulta.temperatura, consulta.chuva),
    };
  }
  throw new Error('consulta precisa de "clima", "bioma" ou "temperatura"+"chuva"');
}

export function resumo(): Record<string, unknown> {
  const totalArea = BIOMAS.reduce((s, b) => s + b.areaPercentual, 0);
  return {
    biomas: BIOMAS.length,
    areaSomadaPercentual: Math.round(totalArea * 10) / 10,
    maisChuvoso: ordenarPorChuva()[0].nome,
    maisSeco: ordenarPorChuva()[BIOMAS.length - 1].nome,
    maior: ordenarPorArea()[0].nome,
    menor: ordenarPorArea()[BIOMAS.length - 1].nome,
  };
}
