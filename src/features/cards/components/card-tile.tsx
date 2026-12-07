import type { Card } from "../types";
import { formatSetName } from "../utils/format-set-name";
import { isFlashy } from "../utils/rarity-style";
import { CardImage } from "./card-image";
import { CardName } from "./card-name";
import { RarityBadge } from "./rarity-badge";

export function CardTile({ card, onSelect }: { card: Card; onSelect?: () => void }) {
  const flashy = isFlashy(card.rarity);

  return (
    <article className="flex flex-col gap-2">
      <button
        type="button"
        onClick={onSelect}
        aria-label={`Ver ${card.name} en grande`}
        className={`card-frame relative aspect-[63/88] cursor-zoom-in overflow-hidden rounded-lg border-2 bg-foreground/5 transition hover:-translate-y-1 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 ${
          flashy ? "border-transparent" : "border-foreground/15"
        }`}
        data-flashy={flashy || undefined}
        data-type={card.types?.[0] ?? "trainer"}
      >
        <CardImage sources={card.images} alt={card.name} />
      </button>

      <div className="flex flex-col gap-1">
        <CardName card={card} />
        {card.localName && (
          <p className="text-sm text-foreground/50">{card.localName}</p>
        )}
        <p className="text-foreground/60">{formatSetName(card.set)}</p>
        <div className="flex items-center justify-between gap-2 text-foreground/60">
          <span>#{card.number}</span>
          <RarityBadge card={card} />
        </div>
      </div>
    </article>
  );
}
