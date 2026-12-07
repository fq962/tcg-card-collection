import Link from "next/link";
import { FolderIcon, HeartIcon } from "@/components/icons";
import type { FolderSummary } from "../types";

export function FolderTile({ folder }: { folder: FolderSummary }) {
  const isWishlist = folder.kind === "wishlist";
  const href = isWishlist ? "/wishlist" : `/folders/${folder.id}`;
  const Icon = isWishlist ? HeartIcon : FolderIcon;

  return (
    <Link
      href={href}
      className={`group flex flex-col gap-4 rounded-2xl border p-5 transition hover:-translate-y-0.5 hover:shadow-lg ${
        isWishlist
          ? "border-rose-200 bg-rose-50 dark:border-rose-900/60 dark:bg-rose-950/30"
          : "border-black/10 bg-white dark:border-white/10 dark:bg-white/5"
      }`}
    >
      <span
        className={`flex size-11 items-center justify-center rounded-xl ${
          isWishlist
            ? "bg-rose-500 text-white"
            : "bg-amber-400/20 text-amber-600 dark:text-amber-400"
        }`}
      >
        <Icon className="size-6" />
      </span>
      <div>
        <h3 className="font-semibold">{folder.name}</h3>
        <p className="text-xs text-foreground/60">
          {folder.cardCount}{" "}
          {folder.cardCount === 1 ? "carta" : "cartas"}
        </p>
      </div>
    </Link>
  );
}
