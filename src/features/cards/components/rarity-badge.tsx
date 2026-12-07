import type { Card } from "../types";
import { nameEffect } from "../utils/rarity-style";

export function RarityBadge({ card }: { card: Card }) {
  const label = card.rarity ?? card.rarityLabel ?? "—";
  return (
    <span
      className="rarity-badge rounded border border-foreground/20 px-1.5 text-xs"
      data-effect={nameEffect(card.rarity)}
      title={card.rarityLabel}
    >
      {label}
    </span>
  );
}
