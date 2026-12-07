import { Section } from "@/components/ui/section";
import { CardGrid } from "@/features/cards/components/card-grid";
import { OwnedCardsEmpty } from "@/features/cards/components/owned-cards-empty";
import { getOwnedCards } from "@/features/cards/services/get-owned-cards";
import { FolderGrid } from "@/features/folders/components/folder-grid";
import { getFolderSummaries } from "@/features/folders/services/get-folders";

export default async function HomePage() {
  const [folders, ownedCards] = await Promise.all([
    getFolderSummaries(),
    getOwnedCards(),
  ]);

  return (
    <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-10 p-6">
      <Section title="Folders" count={folders.length}>
        <FolderGrid folders={folders} />
      </Section>

      <Section title="Mis cartas" count={ownedCards.length}>
        {ownedCards.length > 0 ? (
          <CardGrid cards={ownedCards} />
        ) : (
          <OwnedCardsEmpty />
        )}
      </Section>
    </main>
  );
}
