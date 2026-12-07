import type { Card } from "@/features/cards/types";

export type FolderKind = "wishlist" | "custom";

export interface Folder {
  id: string;
  name: string;
  kind: FolderKind;
  /** Carga las cartas del folder (desde la API, persistencia, etc.) */
  loadCards: () => Promise<Card[]>;
}

export interface FolderSummary {
  id: string;
  name: string;
  kind: FolderKind;
  cardCount: number;
}
