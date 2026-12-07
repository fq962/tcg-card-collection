import type { CardSet } from "../types";

/** "Abyss Eye (アビスアイ)" o "Abyss Eye (Japonés)" si no hay nombre local. */
export function formatSetName(set: CardSet): string {
  const original = set.localName ?? (set.language === "ja" ? "Japonés" : "Inglés");
  return `${set.name} (${original})`;
}
