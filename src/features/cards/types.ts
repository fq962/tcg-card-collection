export type CardLanguage = "en" | "ja";

export type PokemonType =
  | "grass"
  | "fire"
  | "water"
  | "lightning"
  | "psychic"
  | "fighting"
  | "darkness"
  | "metal"
  | "dragon"
  | "fairy"
  | "colorless";

/** Rareza normalizada a los códigos impresos en cartas japonesas. */
export type RarityCode =
  | "C"
  | "U"
  | "R"
  | "RR"
  | "RRR"
  | "AR"
  | "SR"
  | "SAR"
  | "UR"
  | "MUR"
  | "ACE";

export interface CardSet {
  /** Código del set, p. ej. "M5" */
  code: string;
  /** Nombre del set en inglés, p. ej. "Abyss Eye" */
  name: string;
  /** Nombre original, p. ej. "アビスアイ" */
  localName?: string;
  language: CardLanguage;
}

export type CardCategory = "pokemon" | "trainer" | "energy";

export interface Card {
  id: string;
  /** Nombre en inglés si se pudo resolver; si no, el original */
  name: string;
  /** Nombre original impreso en la carta (japonés) */
  localName?: string;
  category: CardCategory;
  /** Número impreso en la carta, p. ej. "026/081" */
  number: string;
  set: CardSet;
  rarity?: RarityCode;
  /** Texto de rareza tal cual viene de la fuente, si no se pudo normalizar */
  rarityLabel?: string;
  types?: PokemonType[];
  /** URLs de imagen en orden de preferencia (se usa la primera que cargue) */
  images: string[];
}
