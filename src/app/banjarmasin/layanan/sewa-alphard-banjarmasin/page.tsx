import type { Metadata } from "next";
import { BanjarmasinAlphardPage, BanjarmasinFooter } from "../../BanjarmasinSubpages";

export const metadata: Metadata = {
  title: "Konsultasi Sewa Alphard Banjarmasin | Vicky Rentcar",
  description:
    "Halaman konsultasi Alphard Banjarmasin. Ketersediaan unit lokal dan detail spesifikasi belum tercantum, sehingga perlu dikonfirmasi langsung sebelum pemesanan.",
  alternates: {
    canonical: "https://www.vickyrentcarnusantara.com/banjarmasin/layanan/sewa-alphard-banjarmasin/",
  },
  openGraph: {
    title: "Konsultasi Sewa Alphard Banjarmasin | Vicky Rentcar",
    description:
      "Tanyakan kebutuhan perjalanan dengan Alphard dan konfirmasikan ketersediaan unit di Banjarmasin.",
    url: "https://www.vickyrentcarnusantara.com/banjarmasin/layanan/sewa-alphard-banjarmasin/",
    type: "website",
    images: [{ url: "/kalimantan/armada/Alphard.webp", alt: "Aset armada regional Toyota Alphard, bukan konfirmasi unit Banjarmasin" }],
  },
};

export default function SewaAlphardBanjarmasinPage() {
  return (
    <>
      <BanjarmasinAlphardPage />
      <BanjarmasinFooter />
    </>
  );
}
