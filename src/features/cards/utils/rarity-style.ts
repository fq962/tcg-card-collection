import type { RarityCode } from "../types";

export type NameEffect = "plain" | "tinted" | "chrome" | "holo" | "chrome-shine" | "holo-shine" | "gold-shine";

/** Qué tan llamativo se ve el nombre según la rareza. */
export const RARITY_EFFECT: Record<RarityCode, NameEffect> = {
  C: "plain",
  U: "plain",
  R: "tinted",
  RR: "chrome",
  RRR: "chrome",
  ACE: "chrome-shine",
  AR: "holo",
  SR: "chrome-shine",
  SAR: "holo-shine",
  UR: "gold-shine",
  MUR: "gold-shine",
};

export function nameEffect(rarity?: RarityCode): NameEffect {
  return rarity ? RARITY_EFFECT[rarity] : "plain";
}

/** Rarezas que además hacen brillar el borde de la carta. */
export function isFlashy(rarity?: RarityCode): boolean {
  const effect = nameEffect(rarity);
  return effect !== "plain" && effect !== "tinted";
}
