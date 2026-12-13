import { getFormat } from "@/lib/taxonomy";

export function FormatBadge({ format }: { format: string }) {
  if (format === "standard") return null;
  const f = getFormat(format);
  if (!f) return null;
  return <span className={format === "izmenilos" ? "bdg co" : "bdg"}>{f.title}</span>;
}
