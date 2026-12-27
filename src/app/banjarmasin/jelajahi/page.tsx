import type { Metadata } from "next";
import { KnowledgeHub } from "./KnowledgeHub";

const canonical =
  "https://www.vickyrentcarnusantara.com/banjarmasin/jelajahi/";

export const metadata: Metadata = {
  title: "Panduan Lokal Banjarmasin | Vicky Rentcar",
  description:
    "Panduan Banjarmasin untuk kuliner, budaya, destinasi, hotel, dan wilayah sekitar dengan sumber serta status verifikasi yang transparan.",
  alternates: { canonical },
  openGraph: {
    title: "Panduan Lokal Banjarmasin | Vicky Rentcar",
    description:
      "Kenali Banjarmasin dan wilayah sekitar melalui panduan lokal yang bersumber dan transparan.",
    url: canonical,
    type: "website",
  },
};

export default function BanjarmasinKnowledgeHubPage() {
  return <KnowledgeHub />;
}
