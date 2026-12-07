"use client";

import { RARITY_NAME, type RarityFilterKey } from "../utils/rarity";
import { nameEffect } from "../utils/rarity-style";

const chip =
  "rounded-lg border-2 px-2.5 py-1 text-xs transition focus-visible:outline-2 focus-visible:outline-offset-2";

/**
 * Filtro de rarezas con selección múltiple. Sin selección = todas.
 */
export function RarityFilter({
  options,
  total,
  selected,
  onChange,
}: {
  options: { rarity: RarityFilterKey; count: number }[];
  total: number;
  selected: ReadonlySet<RarityFilterKey>;
  onChange: (next: Set<RarityFilterKey>) => void;
}) {
  const toggle = (rarity: RarityFilterKey) => {
    const next = new Set(selected);
    if (next.has(rarity)) next.delete(rarity);
    else next.add(rarity);
    onChange(next);
  };

  const allActive = selected.size === 0;

  return (
    <div role="group" aria-label="Filtrar por rareza" className="flex flex-wrap gap-2">
      <button
        type="button"
        aria-pressed={allActive}
        onClick={() => onChange(new Set())}
        className={`${chip} ${
          allActive
            ? "border-foreground bg-foreground text-background"
            : "border-foreground/15 hover:border-foreground/40"
        }`}
      >
        Todas <span className="opacity-60">{total}</span>
      </button>

      {options.map(({ rarity, count }) => {
        const active = selected.has(rarity);
        return (
          <button
            key={rarity}
            type="button"
            aria-pressed={active}
            title={RARITY_NAME[rarity]}
            onClick={() => toggle(rarity)}
            data-effect={rarity === "none" ? "plain" : nameEffect(rarity)}
            className={`rarity-chip ${chip} ${
              active ? "bg-foreground/10" : "border-foreground/15 hover:border-foreground/40"
            }`}
          >
            {rarity === "none" ? "Sin rareza" : rarity} <span className="opacity-60">{count}</span>
          </button>
        );
      })}
    </div>
  );
}
