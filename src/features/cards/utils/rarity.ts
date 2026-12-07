import type { Card, RarityCode } from "../types";

/** Orden de menor a mayor rareza (cartas japonesas). */
export const RARITY_ORDER: RarityCode[] = ["C", "U", "R", "RR", "RRR", "ACE", "AR", "SR", "SAR", "UR", "MUR"];

export const RARITY_NAME: Record<RarityCode, string> = {
  C: "Common",
  U: "Uncommon",
  R: "Rare",
  RR: "Double Rare",
  RRR: "Triple Rare",
  ACE: "ACE SPEC",
  AR: "Art Rare",
  SR: "Super Rare",
  SAR: "Special Art Rare",
  UR: "Ultra Rare",
  MUR: "Mega Ultra Rare",
};

/** Rarezas presentes en `cards`, ordenadas, con cuántas cartas tiene cada una. */
export function countByRarity(cards: Card[]): { rarity: RarityCode; count: number }[] {
  const counts = new Map<RarityCode, number>();
  for (const { rarity } of cards) {
    if (rarity) counts.set(rarity, (counts.get(rarity) ?? 0) + 1);
  }
  return RARITY_ORDER.filter((r) => counts.has(r)).map((rarity) => ({
    rarity,
    count: counts.get(rarity)!,
  }));
}
