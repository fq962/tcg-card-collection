"use client";

import { useState } from "react";
import type { Card } from "../types";
import { CardTile } from "./card-tile";
import { CardViewer } from "./card-viewer";

export function CardGrid({ cards }: { cards: Card[] }) {
  const [selected, setSelected] = useState<Card | null>(null);

  return (
    <>
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {cards.map((card) => (
          <li key={card.id}>
            <CardTile card={card} onSelect={() => setSelected(card)} />
          </li>
        ))}
      </ul>
      <CardViewer card={selected} onClose={() => setSelected(null)} />
    </>
  );
}
