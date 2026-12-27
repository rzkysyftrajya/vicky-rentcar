import type { Metadata } from "next";
import { BanjarmasinFooter, BanjarmasinServicesPage } from "../BanjarmasinSubpages";

export const metadata: Metadata = {
  title: "Layanan Rental Mobil Banjarmasin | Vicky Rentcar",
  description:
    "Kenali layanan Hiace, konsultasi Alphard, dan antar jemput Bandara Syamsudin Noor di Banjarmasin. Detail operasional dikonfirmasi sesuai kebutuhan perjalanan.",
  alternates: {
    canonical: "https://www.vickyrentcarnusantara.com/banjarmasin/layanan/",
  },
  openGraph: {
    title: "Layanan Rental Mobil Banjarmasin | Vicky Rentcar",
    description:
      "Pilih layanan perjalanan Banjarmasin dan konsultasikan detail rute, jadwal, serta ketersediaan.",
    url: "https://www.vickyrentcarnusantara.com/banjarmasin/layanan/",
    type: "website",
    images: [{ url: "/kalimantan/hero-section.webp", alt: "Visual perjalanan darat Kalimantan untuk pengenalan layanan" }],
  },
};

export default function LayananPage() {
  return (
    <>
      <BanjarmasinServicesPage />
      <BanjarmasinFooter />
    </>
  );
}
