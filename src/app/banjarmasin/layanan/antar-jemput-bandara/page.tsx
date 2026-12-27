import type { Metadata } from "next";
import { BanjarmasinAirportPage, BanjarmasinFooter } from "../../BanjarmasinSubpages";

export const metadata: Metadata = {
  title: "Antar Jemput Bandara Syamsudin Noor | Vicky Rentcar",
  description:
    "Informasi antar jemput 24 jam ke dan dari Bandara Syamsudin Noor. Konfirmasikan jadwal penerbangan, titik temu, tujuan akhir, dan cakupan operasional Banjarmasin.",
  alternates: {
    canonical: "https://www.vickyrentcarnusantara.com/banjarmasin/layanan/antar-jemput-bandara/",
  },
  openGraph: {
    title: "Antar Jemput Bandara Syamsudin Noor | Vicky Rentcar",
    description:
      "Rencanakan perjalanan bandara Banjarmasin dengan konfirmasi waktu penerbangan, tujuan, dan ketersediaan.",
    url: "https://www.vickyrentcarnusantara.com/banjarmasin/layanan/antar-jemput-bandara/",
    type: "website",
    images: [{ url: "/kalimantan/kalimantan-hero.webp", alt: "Visual perjalanan Kalimantan untuk pengenalan layanan bandara" }],
  },
};

export default function AntarJemputBandaraPage() {
  return (
    <>
      <BanjarmasinAirportPage />
      <BanjarmasinFooter />
    </>
  );
}
