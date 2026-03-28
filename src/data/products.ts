import seedSoy from "@/assets/seed-soy.jpg";
import seedCorn from "@/assets/seed-corn.jpg";
import seedWheat from "@/assets/seed-wheat.jpg";

export type Culture = "soja" | "milho" | "trigo";
export type Climate = "seco" | "tropical" | "temperado";
export type Problem = "seca" | "pragas" | "doencas";
export type SoilType = "arenoso" | "argiloso" | "misto";

export interface Product {
  id: string;
  name: string;
  image: string;
  tag: string;
  culture: Culture;
  traits: string[];
  price: string;
  priceValue: number;
  unit: string;
  description: string;
  cycle: string;
  productivity: string;
  technology: string;
  resistances: Problem[];
  climates: Climate[];
  soils: SoilType[];
  regions: string[];
}

export const products: Product[] = [
  {
    id: "soja-genx-pro",
    name: "Soja GEN-X Pro",
    image: seedSoy,
    tag: "Mais Vendida",
    culture: "soja",
    traits: ["Alto rendimento", "Resistente a ferrugem", "Ciclo precoce"],
    price: "R$ 890",
    priceValue: 890,
    unit: "/saca 40kg",
    description: "Cultivar de soja com tecnologia genética avançada para máxima produtividade. Resistência a ferrugem asiática e ciclo precoce para maior flexibilidade no planejamento.",
    cycle: "95-105 dias",
    productivity: "75 sacas/ha",
    technology: "Intacta 2 Xtend®",
    resistances: ["doencas", "pragas"],
    climates: ["tropical", "temperado"],
    soils: ["argiloso", "misto"],
    regions: ["Sul", "Sudeste", "Centro-Oeste"],
  },
  {
    id: "soja-shield-rr",
    name: "Soja Shield RR",
    image: seedSoy,
    tag: "Resistente",
    culture: "soja",
    traits: ["Resistência a seca", "RR2", "Porte baixo"],
    price: "R$ 950",
    priceValue: 950,
    unit: "/saca 40kg",
    description: "Soja desenvolvida para regiões com déficit hídrico. Sistema radicular profundo garante absorção eficiente de água mesmo em períodos de estiagem prolongada.",
    cycle: "110-120 dias",
    productivity: "65 sacas/ha",
    technology: "Roundup Ready 2®",
    resistances: ["seca"],
    climates: ["seco", "tropical"],
    soils: ["arenoso", "misto"],
    regions: ["Centro-Oeste", "Nordeste", "Norte"],
  },
  {
    id: "milho-hypercorn-bt",
    name: "Milho HyperCorn BT",
    image: seedCorn,
    tag: "Novo",
    culture: "milho",
    traits: ["Tolerância à seca", "BT integrado", "Grão duro"],
    price: "R$ 1.250",
    priceValue: 1250,
    unit: "/saca 60k",
    description: "Milho híbrido com gene BT integrado para controle de lagartas. Excelente performance em condições de estresse hídrico com grão duro ideal para exportação.",
    cycle: "120-135 dias",
    productivity: "180 sacas/ha",
    technology: "VT PRO 4®",
    resistances: ["seca", "pragas"],
    climates: ["seco", "tropical"],
    soils: ["argiloso", "misto"],
    regions: ["Centro-Oeste", "Sul", "Sudeste"],
  },
  {
    id: "milho-tropical-max",
    name: "Milho Tropical Max",
    image: seedCorn,
    tag: "Alta Performance",
    culture: "milho",
    traits: ["Adaptado ao calor", "Resistente a cigarrinha", "Alto potencial"],
    price: "R$ 1.380",
    priceValue: 1380,
    unit: "/saca 60k",
    description: "Híbrido desenvolvido especificamente para clima tropical com resistência à cigarrinha-do-milho e enfezamento. Potencial produtivo acima de 200 sacas/ha.",
    cycle: "130-145 dias",
    productivity: "210 sacas/ha",
    technology: "PowerCore Ultra®",
    resistances: ["pragas", "doencas"],
    climates: ["tropical"],
    soils: ["argiloso", "misto", "arenoso"],
    regions: ["Centro-Oeste", "Norte", "Nordeste"],
  },
  {
    id: "trigo-neonfield",
    name: "Trigo NeonField",
    image: seedWheat,
    tag: "Premium",
    culture: "trigo",
    traits: ["Alta proteína", "Resistência ao frio", "Duplo propósito"],
    price: "R$ 720",
    priceValue: 720,
    unit: "/saca 40kg",
    description: "Trigo de alta qualidade com teor proteico acima de 13%. Ideal para panificação premium. Resistência a geadas e possibilidade de uso como pastagem antes do espigamento.",
    cycle: "115-130 dias",
    productivity: "55 sacas/ha",
    technology: "Biofortificado",
    resistances: ["doencas"],
    climates: ["temperado"],
    soils: ["argiloso", "misto"],
    regions: ["Sul", "Sudeste"],
  },
  {
    id: "trigo-cerrado-adapt",
    name: "Trigo Cerrado Adapt",
    image: seedWheat,
    tag: "Inovação",
    culture: "trigo",
    traits: ["Adaptado ao Cerrado", "Irrigado", "Ciclo curto"],
    price: "R$ 680",
    priceValue: 680,
    unit: "/saca 40kg",
    description: "Primeira cultivar de trigo desenvolvida especificamente para o Cerrado brasileiro. Ideal para sistema irrigado em safrinha com ciclo curto e alta estabilidade.",
    cycle: "90-105 dias",
    productivity: "70 sacas/ha",
    technology: "CRISPR Adaptativo",
    resistances: ["seca", "doencas"],
    climates: ["seco", "tropical"],
    soils: ["argiloso", "arenoso"],
    regions: ["Centro-Oeste", "Sudeste"],
  },
];

export const cultureLabels: Record<Culture, string> = {
  soja: "Soja",
  milho: "Milho",
  trigo: "Trigo",
};

export const climateLabels: Record<Climate, string> = {
  seco: "Seco",
  tropical: "Tropical",
  temperado: "Temperado",
};

export const problemLabels: Record<Problem, string> = {
  seca: "Seca",
  pragas: "Pragas",
  doencas: "Doenças",
};

export const soilLabels: Record<SoilType, string> = {
  arenoso: "Arenoso",
  argiloso: "Argiloso",
  misto: "Misto",
};
