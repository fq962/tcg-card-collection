"use client";

import { useMemo, useState } from "react";
import type { Card, RarityCode } from "../types";
import { countByRarity } from "../utils/rarity";
import { CardGrid } from "./card-grid";
import { RarityFilter } from "./rarity-filter";

/** Cuadrícula de cartas con filtro por rareza. */
export function CardCollection({ cards }: { cards: Card[] }) {
  const [rarities, setRarities] = useState<Set<RarityCode>>(new Set());

  const options = useMemo(() => countByRarity(cards), [cards]);
  const visible = useMemo(
    () => (rarities.size === 0 ? cards : cards.filter((c) => c.rarity && rarities.has(c.rarity))),
    [cards, rarities],
  );

  return (
    <div className="flex flex-col gap-4">
      <RarityFilter
        options={options}
        total={cards.length}
        selected={rarities}
        onChange={setRarities}
      />
      {rarities.size > 0 && (
        <p className="text-xs text-foreground/60" aria-live="polite">
          Mostrando {visible.length} de {cards.length} cartas
        </p>
      )}
      <CardGrid cards={visible} />
    </div>
  );
}
