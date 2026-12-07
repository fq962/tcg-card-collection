import type { FolderSummary } from "../types";
import { FolderTile } from "./folder-tile";

export function FolderGrid({ folders }: { folders: FolderSummary[] }) {
  return (
    <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
      {folders.map((folder) => (
        <li key={folder.id}>
          <FolderTile folder={folder} />
        </li>
      ))}
    </ul>
  );
}
