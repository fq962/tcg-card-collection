import { CardsIcon } from "@/components/icons";

export function OwnedCardsEmpty() {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-foreground/20 px-6 py-16 text-center">
      <span className="flex size-12 items-center justify-center rounded-full bg-foreground/5 text-foreground/50">
        <CardsIcon className="size-6" />
      </span>
      <div>
        <p className="font-medium">Todavía no tienes cartas</p>
        <p className="text-sm text-foreground/60">
          Cuando marques una carta como tuya, aparecerá aquí.
        </p>
      </div>
    </div>
  );
}
