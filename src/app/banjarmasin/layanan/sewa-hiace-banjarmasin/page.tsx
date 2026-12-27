import type { Metadata } from "next";
import { BanjarmasinFooter, BanjarmasinHiacePage } from "../../BanjarmasinSubpages";

export const metadata: Metadata = {
  title: "Sewa Hiace Banjarmasin | Hiace Premio untuk Rombongan",
  description:
    "Konsultasikan sewa Hiace Premio Banjarmasin dengan kapasitas tercantum 14–16 penumpang. Kirim jumlah peserta, bagasi, tanggal, titik jemput, dan tujuan untuk konfirmasi.",
  alternates: {
    canonical: "https://www.vickyrentcarnusantara.com/banjarmasin/layanan/sewa-hiace-banjarmasin/",
  },
  openGraph: {
    title: "Sewa Hiace Banjarmasin | Vicky Rentcar",
    description:
      "Informasi Hiace Premio Banjarmasin, kapasitas rombongan, pertanyaan layanan, dan konsultasi perjalanan.",
    url: "https://www.vickyrentcarnusantara.com/banjarmasin/layanan/sewa-hiace-banjarmasin/",
    type: "website",
    images: [{ url: "/kalimantan/armada/hiace-premio.webp", alt: "Hiace Premio yang tercantum untuk layanan Banjarmasin" }],
  },
};

export default function SewaHiaceBanjarmasinPage() {
  return (
    <>
      <BanjarmasinHiacePage />
      <BanjarmasinFooter />
    </>
  );
}
