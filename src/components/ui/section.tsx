export function Section({
  title,
  count,
  children,
}: {
  title: string;
  count?: number;
  children: React.ReactNode;
}) {
  return (
    <section className="flex flex-col gap-4">
      <div className="flex items-baseline gap-2">
        <h2 className="text-sm sm:text-base">{title}</h2>
        {count !== undefined && (
          <span className="text-xs text-foreground/50">{count}</span>
        )}
      </div>
      {children}
    </section>
  );
}
