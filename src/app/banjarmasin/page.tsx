import type { Metadata } from "next";
import BanjarmasinExperience from "./BanjarmasinExperience";

export const metadata: Metadata = {
  title: "VICKY RENTCAR BANJARMASIN | Rental Mobil",
  description:
    "Rental mobil Banjarmasin untuk perjalanan bisnis, wisata Pasar Terapung, dan antar jemput Bandara Syamsudin Noor. Pilih layanan dengan sopir atau lepas kunci.",
  keywords: [
    "Vicky Rentcar Banjarmasin",
    "Rental mobil Banjarmasin",
    "Sewa mobil Banjarmasin",
    "Sewa mobil Bandara Syamsudin Noor",
  ],
  alternates: {
    canonical: "https://www.vickyrentcarnusantara.com/banjarmasin/",
  },
  openGraph: {
    title: "VICKY RENTCAR BANJARMASIN | Rental Mobil",
    description:
      "Sewa mobil Banjarmasin untuk bisnis, wisata, dan antar jemput bandara.",
    url: "https://www.vickyrentcarnusantara.com/banjarmasin/",
    type: "website",
    images: ["/kalimantan/kalimantan-hero.webp"],
  },
};

export default function BanjarmasinPage() {
  return <BanjarmasinExperience />;
}
