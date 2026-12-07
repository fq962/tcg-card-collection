import { customFolders, WISHLIST_FOLDER } from "../data/folders";
import type { Folder, FolderSummary } from "../types";

/** Folders del usuario. La Wishlist siempre va primero. TODO: persistencia. */
function allFolders(): Folder[] {
  return [WISHLIST_FOLDER, ...customFolders];
}

export async function getFolderSummaries(): Promise<FolderSummary[]> {
  return Promise.all(
    allFolders().map(async ({ loadCards, ...folder }) => ({
      ...folder,
      cardCount: (await loadCards()).length,
    })),
  );
}

export async function getFolderById(id: string): Promise<Folder | undefined> {
  return allFolders().find((f) => f.id === id);
}

export async function getCustomFolderIds(): Promise<string[]> {
  return customFolders.map((f) => f.id);
}
