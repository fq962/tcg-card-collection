import type { Card, RarityCode } from "../types";

/** Orden de menor a mayor rareza (cartas japonesas). */
export const RARITY_ORDER: RarityCode[] = ["C", "U", "R", "RR", "RRR", "ACE", "AR", "SR", "SAR", "UR", "MUR"];

/** Clave de filtro: una rareza o "none" para cartas sin rareza impresa. */
export type RarityFilterKey = RarityCode | "none";

export const RARITY_NAME: Record<RarityFilterKey, string> = {
  none: "Sin rareza impresa (sets high class)",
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

export const rarityKey = (card: Card): RarityFilterKey => card.rarity ?? "none";

/** Rarezas presentes en `cards`, ordenadas, con cuántas cartas tiene cada una. */
export function countByRarity(cards: Card[]): { rarity: RarityFilterKey; count: number }[] {
  const counts = new Map<RarityFilterKey, number>();
  for (const card of cards) {
    const key = rarityKey(card);
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  return (["none", ...RARITY_ORDER] as RarityFilterKey[])
    .filter((r) => counts.has(r))
    .map((rarity) => ({ rarity, count: counts.get(rarity)! }));
}
