import Link from "next/link";

export function Header() {
  return (
    <header className="border-b border-foreground/10">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center px-6">
        <Link href="/" className="font-display text-sm sm:text-base">
          TCG Collection
        </Link>
      </div>
    </header>
  );
}
