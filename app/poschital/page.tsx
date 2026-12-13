import type { Metadata } from "next";
import { FormatPage } from "@/components/news/FormatPage";
import { getFormat } from "@/lib/taxonomy";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Альтаир посчитал",
  description: getFormat("poschital")?.description,
  alternates: { canonical: absoluteUrl("/poschital") },
};

export default function PoschitalPage() {
  return <FormatPage slug="poschital" />;
}
