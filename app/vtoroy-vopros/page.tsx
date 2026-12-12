import type { Metadata } from "next";
import { FormatPage } from "@/components/news/FormatPage";
import { getFormat } from "@/lib/taxonomy";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Второй вопрос",
  description: getFormat("vtoroy-vopros")?.description,
  alternates: { canonical: absoluteUrl("/vtoroy-vopros") },
};

export default function VtoroyVoprosPage() {
  return <FormatPage slug="vtoroy-vopros" />;
}
