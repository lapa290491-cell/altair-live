import type { Metadata } from "next";
import { FormatPage } from "@/components/news/FormatPage";
import { getFormat } from "@/lib/taxonomy";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Изменилось",
  description: getFormat("izmenilos")?.description,
  alternates: { canonical: absoluteUrl("/izmenilos") },
};

export default function IzmenilosPage() {
  return <FormatPage slug="izmenilos" />;
}
