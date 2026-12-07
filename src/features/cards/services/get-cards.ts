import { SETS, type SetCode } from "../data/sets";
import type { Card } from "../types";

export async function getSetCards(code: SetCode): Promise<Card[]> {
  return SETS[code].cards;
}
