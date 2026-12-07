import type { Card, CardCategory, CardSet } from "../types";
import { japaneseCardImageSources } from "../utils/image-sources";
import { normalizeRarity, normalizeTypes } from "../utils/normalize";
import snapshot from "./sets/m5-abyss-eye.json";

/**
 * M5 Abyss Eye (japonés). Datos generados con:
 *   npm run sync:m5
 * desde la base de datos pública de TCGdex (ver scripts/sync-tcgdex-set.mjs).
 */
export const ABYSS_EYE_M5: CardSet = {
  code: snapshot.set.id,
  name: "Abyss Eye",
  localName: snapshot.set.nameJa,
  language: "ja",
};

const CATEGORY: Record<string, CardCategory> = {
  Pokemon: "pokemon",
  Trainer: "trainer",
  Energy: "energy",
};

export const abyssEyeM5Cards: Card[] = snapshot.cards.map((c) => ({
  id: `${snapshot.set.id}-${c.localId}`,
  name: c.name,
  localName: c.nameJa !== c.name ? c.nameJa : undefined,
  category: CATEGORY[c.category] ?? "trainer",
  number: c.number,
  set: ABYSS_EYE_M5,
  rarity: normalizeRarity(c.rarity),
  rarityLabel: c.rarity,
  types: normalizeTypes(c.types),
  images: japaneseCardImageSources("M", snapshot.set.id, c.localId),
}));
