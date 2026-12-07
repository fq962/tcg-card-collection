import type { Card, CardCategory, CardSet } from "../types";
import { japaneseCardImageSources } from "../utils/image-sources";
import { normalizeRarity, normalizeTypes } from "../utils/normalize";

/** Forma del JSON generado por scripts/sync-tcgdex-set.mjs */
export interface SetSnapshot {
  set: { id: string; serie: string; nameJa?: string; releaseDate?: string; official: number; total: number };
  cards: {
    localId: string;
    number: string;
    name: string;
    nameJa?: string;
    category?: string;
    rarity?: string;
    types?: string[];
  }[];
}

const CATEGORY: Record<string, CardCategory> = {
  Pokemon: "pokemon",
  Trainer: "trainer",
  Energy: "energy",
};

/** Convierte un snapshot de TCGdex en el set y las cartas que usa la app. */
export function defineJapaneseSet(snapshot: SetSnapshot, englishName: string) {
  const set: CardSet = {
    code: snapshot.set.id,
    name: englishName,
    localName: snapshot.set.nameJa,
    language: "ja",
  };

  const cards: Card[] = snapshot.cards.map((c) => ({
    id: `${set.code}-${c.localId}`,
    name: c.name,
    localName: c.nameJa !== c.name ? c.nameJa : undefined,
    category: CATEGORY[c.category ?? ""] ?? "trainer",
    number: c.number,
    set,
    rarity: normalizeRarity(c.rarity),
    // Sets "high class" (p. ej. M2a) no imprimen rareza en cartas normales: "None"
    rarityLabel: c.rarity && c.rarity !== "None" ? c.rarity : undefined,
    types: normalizeTypes(c.types),
    images: japaneseCardImageSources(snapshot.set.serie, set.code, c.localId),
  }));

  return { set, cards };
}
