import type { Metadata } from "next";
import { BanjarmasinFooter, BanjarmasinGalleryPage } from "../BanjarmasinSubpages";

export const metadata: Metadata = {
  title: "Galeri Kendaraan & Perjalanan Banjarmasin | Vicky Rentcar",
  description:
    "Galeri aset kendaraan dan visual perjalanan Vicky Rentcar. Dokumentasi interior, perjalanan Banjarmasin, dan foto pelanggan berizin ditandai jika belum tersedia.",
  alternates: {
    canonical: "https://www.vickyrentcarnusantara.com/banjarmasin/galeri/",
  },
  openGraph: {
    title: "Galeri Kendaraan & Perjalanan Banjarmasin | Vicky Rentcar",
    description:
      "Jelajahi dokumentasi kendaraan dan aset visual regional dengan keterangan yang transparan.",
    url: "https://www.vickyrentcarnusantara.com/banjarmasin/galeri/",
    type: "website",
    images: [{ url: "/kalimantan/kalimantan-hero.webp", alt: "Visual perjalanan Kalimantan dari koleksi regional VRN" }],
  },
};

export default function GaleriPage() {
  return (
    <>
      <BanjarmasinGalleryPage />
      <BanjarmasinFooter />
    </>
  );
}
