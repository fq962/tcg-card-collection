import { abyssEyeM5Cards } from "../data/abyss-eye-m5";
import type { Card } from "../types";

export async function getAbyssEyeM5Cards(): Promise<Card[]> {
  return abyssEyeM5Cards;
}
