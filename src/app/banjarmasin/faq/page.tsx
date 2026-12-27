import type { Metadata } from "next";
import { BanjarmasinFaqPage, BanjarmasinFooter } from "../BanjarmasinSubpages";

export const metadata: Metadata = {
  title: "FAQ Rental Mobil Banjarmasin | Vicky Rentcar",
  description:
    "Jawaban mengenai pemesanan, persyaratan sewa, layanan sopir, lepas kunci, pembayaran, durasi, dan antar jemput Bandara Syamsudin Noor.",
  alternates: {
    canonical: "https://www.vickyrentcarnusantara.com/banjarmasin/faq/",
  },
  openGraph: {
    title: "FAQ Rental Mobil Banjarmasin | Vicky Rentcar",
    description:
      "Panduan pemesanan dan layanan rental mobil Banjarmasin dengan informasi yang belum tersedia ditandai secara jelas.",
    url: "https://www.vickyrentcarnusantara.com/banjarmasin/faq/",
    type: "website",
    images: [{ url: "/kalimantan/bukan-cuma-soal-sampai-tujuan.webp", alt: "Visual perjalanan darat dari koleksi regional VRN" }],
  },
};

export default function FAQPage() {
  return (
    <>
      <BanjarmasinFaqPage />
      <BanjarmasinFooter />
    </>
  );
}
