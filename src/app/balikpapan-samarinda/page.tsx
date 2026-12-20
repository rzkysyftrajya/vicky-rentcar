import type { Metadata } from "next";
import BalikpapanSamarindaExperience from "./BalikpapanSamarindaExperience";

export const metadata: Metadata = {
  title: "Perjalanan Balikpapan–Samarinda | Vicky Rentcar",
  description:
    "Informasi perjalanan antarkota Balikpapan–Samarinda dan Samarinda–Balikpapan. Hubungi tim untuk mengonfirmasi tanggal dan rincian perjalanan.",
  keywords: [
    "Travel Balikpapan Samarinda",
    "Perjalanan Balikpapan Samarinda",
    "Perjalanan Samarinda Balikpapan",
  ],
  alternates: {
    canonical: "https://www.vickyrentcarnusantara.com/balikpapan-samarinda/",
  },
  openGraph: {
    title: "Perjalanan Balikpapan–Samarinda | Vicky Rentcar",
    description:
      "Informasi perjalanan antarkota dua arah Balikpapan–Samarinda dan Samarinda–Balikpapan.",
    url: "https://www.vickyrentcarnusantara.com/balikpapan-samarinda/",
    type: "website",
  },
};

export default function BalikpapanSamarindaPage() {
  return <BalikpapanSamarindaExperience />;
}
