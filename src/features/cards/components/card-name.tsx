import type { Card } from "../types";
import { nameEffect } from "../utils/rarity-style";

/**
 * Nombre de la carta. En rarezas altas usa texto cromado/holo teñido por el
 * tipo de Pokémon (ver estilos `.card-name` en globals.css).
 */
export function CardName({ card }: { card: Card }) {
  return (
    <h3
      className="card-name text-lg font-semibold leading-tight"
      data-effect={nameEffect(card.rarity)}
      data-type={card.types?.[0] ?? "trainer"}
    >
      {card.name}
    </h3>
  );
}
