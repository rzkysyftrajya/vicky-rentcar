import type { Metadata } from "next";
import { BanjarmasinFleetPage, BanjarmasinFooter } from "../BanjarmasinSubpages";

export const metadata: Metadata = {
  title: "Armada Banjarmasin | Vicky Rentcar",
  description:
    "Lihat Avanza, Innova Reborn, dan Hiace Premio yang tercantum untuk layanan Banjarmasin. Kapasitas, detail kendaraan, dan ketersediaan dikonfirmasi sebelum pemesanan.",
  alternates: {
    canonical: "https://www.vickyrentcarnusantara.com/banjarmasin/armada/",
  },
  openGraph: {
    title: "Armada Banjarmasin | Vicky Rentcar",
    description:
      "Pilihan kendaraan Banjarmasin dengan kapasitas yang tercantum dan detail operasional yang transparan.",
    url: "https://www.vickyrentcarnusantara.com/banjarmasin/armada/",
    type: "website",
    images: [{ url: "/armada/innova-reborn.webp", alt: "Innova Reborn dari daftar armada Banjarmasin" }],
  },
};

export default function ArmadaPage() {
  return (
    <>
      <BanjarmasinFleetPage />
      <BanjarmasinFooter />
    </>
  );
}
