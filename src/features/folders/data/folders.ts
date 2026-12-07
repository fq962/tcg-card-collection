import { getAbyssEyeM5Cards } from "@/features/cards/services/get-cards";
import type { Folder } from "../types";

export const WISHLIST_FOLDER: Folder = {
  id: "wishlist",
  name: "Wishlist",
  kind: "wishlist",
  loadCards: async () => [],
};

export const customFolders: Folder[] = [
  {
    id: "abyss-eye-m5-ja",
    name: "Abyss Eye M5 (Japonesa)",
    kind: "custom",
    loadCards: getAbyssEyeM5Cards,
  },
];
