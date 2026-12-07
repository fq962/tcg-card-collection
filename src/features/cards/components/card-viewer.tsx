"use client";

import { useEffect, useRef } from "react";
import type { Card } from "../types";
import { formatSetName } from "../utils/format-set-name";
import { Card3D } from "./card-3d";
import { CardName } from "./card-name";
import { RarityBadge } from "./rarity-badge";

/**
 * Visor modal de una carta. Usa <dialog> nativo: Esc cierra y el foco queda
 * atrapado dentro. Clic fuera de la carta también cierra.
 */
export function CardViewer({ card, onClose }: { card: Card | null; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (card && !dialog.open) dialog.showModal();
    if (!card && dialog.open) dialog.close();
  }, [card]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      aria-label={card ? `${card.name}, vista ampliada` : undefined}
      className="card-viewer m-0 h-dvh max-h-none w-full max-w-none bg-transparent p-0 text-foreground backdrop:bg-black/75 backdrop:backdrop-blur-sm"
    >
      {card && (
        <div
          className="flex h-full flex-col items-center justify-center gap-6 p-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          {/* key: reinicia la animación de giro al cambiar de carta */}
          <Card3D key={card.id} card={card} />

          <div className="flex w-full max-w-sm flex-col items-center gap-1 rounded-xl bg-background/90 px-4 py-3 text-center">
            <CardName card={card} />
            {card.localName && <p className="text-sm text-foreground/50">{card.localName}</p>}
            <p className="text-foreground/70">
              {formatSetName(card.set)} · #{card.number}
            </p>
            <RarityBadge card={card} />
          </div>

          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 rounded-lg bg-background/90 px-3 py-1 hover:bg-background"
            aria-label="Cerrar"
          >
            ✕
          </button>
        </div>
      )}
    </dialog>
  );
}
