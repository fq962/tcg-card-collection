import Link from "next/link";
import { notFound } from "next/navigation";
import { Section } from "@/components/ui/section";
import { CardGrid } from "@/features/cards/components/card-grid";
import { getCustomFolderIds, getFolderById } from "@/features/folders/services/get-folders";

export async function generateStaticParams() {
  return (await getCustomFolderIds()).map((folderId) => ({ folderId }));
}

export default async function FolderDetailPage({
  params,
}: PageProps<"/folders/[folderId]">) {
  const { folderId } = await params;
  const folder = await getFolderById(folderId);
  if (!folder || folder.kind !== "custom") notFound();

  const cards = await folder.loadCards();

  return (
    <div className="flex flex-col gap-6">
      <Link href="/" className="text-foreground/60 hover:text-foreground">
        ← Volver
      </Link>
      <Section title={folder.name} count={cards.length}>
        {cards.length > 0 ? (
          <CardGrid cards={cards} />
        ) : (
          <p className="text-foreground/60">Este folder está vacío.</p>
        )}
      </Section>
    </div>
  );
}
