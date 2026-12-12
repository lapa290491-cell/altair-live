export function PageHeader({ kicker, title, description }: { kicker?: string; title: string; description?: string }) {
  return (
    <div className="mb-8">
      {kicker && <div className="mb-2 text-sm font-semibold uppercase tracking-wide text-blue">{kicker}</div>}
      <h1 className="text-3xl font-bold tracking-tight md:text-4xl">{title}</h1>
      {description && <p className="mt-3 max-w-2xl text-lg text-muted">{description}</p>}
    </div>
  );
}
