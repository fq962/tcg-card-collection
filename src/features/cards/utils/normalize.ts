import type { PokemonType, RarityCode } from "../types";

const RARITY_PATTERNS: [RegExp, RarityCode][] = [
  [/^(mur|mega (ultra|hyper) rare)$/, "MUR"],
  [/^(ur|hyper rare|ultra rare gold|gold)$/, "UR"],
  [/^(sar|special (art|illustration) rare)$/, "SAR"],
  [/^(sr|super rare|ultra rare|full art)$/, "SR"],
  [/^(ar|art rare|illustration rare)$/, "AR"],
  [/^(ace|ace spec( rare)?)$/, "ACE"],
  [/^(rrr|triple rare)$/, "RRR"],
  [/^(rr|double rare)$/, "RR"],
  [/^(r|rare|holo rare)$/, "R"],
  [/^(u|uncommon)$/, "U"],
  [/^(c|common)$/, "C"],
];

export function normalizeRarity(raw?: string): RarityCode | undefined {
  if (!raw) return undefined;
  const value = raw.trim().toLowerCase();
  return RARITY_PATTERNS.find(([re]) => re.test(value))?.[1];
}

const TYPE_ALIASES: Record<string, PokemonType> = {
  grass: "grass", 草: "grass",
  fire: "fire", 炎: "fire",
  water: "water", 水: "water",
  lightning: "lightning", 雷: "lightning",
  psychic: "psychic", 超: "psychic",
  fighting: "fighting", 闘: "fighting",
  darkness: "darkness", 悪: "darkness",
  metal: "metal", 鋼: "metal",
  dragon: "dragon", 竜: "dragon", ドラゴン: "dragon",
  fairy: "fairy", フェアリー: "fairy",
  colorless: "colorless", 無色: "colorless",
};

export function normalizeTypes(raw?: string[]): PokemonType[] | undefined {
  const types = raw
    ?.map((t) => TYPE_ALIASES[t.trim().toLowerCase()] ?? TYPE_ALIASES[t.trim()])
    .filter((t): t is PokemonType => Boolean(t));
  return types?.length ? types : undefined;
}
