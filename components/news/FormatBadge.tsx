import { getFormat } from "@/lib/taxonomy";

export function FormatBadge({ format }: { format: string }) {
  if (format === "standard") return null;
  const f = getFormat(format);
  if (!f) return null;
  return <span className="rounded-full bg-blue-soft px-2.5 py-1 font-medium text-blue">{f.title}</span>;
}
