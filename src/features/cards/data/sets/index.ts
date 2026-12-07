/**
 * Registro de sets disponibles. Para agregar uno:
 *   1. node scripts/sync-tcgdex-set.mjs <serie> <setId> src/features/cards/data/sets/<archivo>.json [nombres.json]
 *   2. Registrarlo aquí con su nombre en inglés.
 */
import { defineJapaneseSet } from "../define-japanese-set";
import m2a from "./m2a-mega-dream-ex.json";
import m5 from "./m5-abyss-eye.json";

export const SETS = {
  M2a: defineJapaneseSet(m2a, "MEGA Dream ex"),
  M5: defineJapaneseSet(m5, "Abyss Eye"),
};

export type SetCode = keyof typeof SETS;
