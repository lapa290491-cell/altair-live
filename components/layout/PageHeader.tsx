export function PageHeader({ kicker, title, description }: { kicker?: string; title: string; description?: string }) {
  return (
    <div className="mb-8 border-b-[3px] border-blue pb-6">
      {kicker && <div className="pg-k mb-3">{kicker}</div>}
      <h1 className="pg-h">{title}</h1>
      {description && <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink/80">{description}</p>}
    </div>
  );
}
