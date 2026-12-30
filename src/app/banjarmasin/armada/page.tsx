import type { Metadata } from "next";
import { BanjarmasinFleetPage, BanjarmasinFooter } from "../BanjarmasinSubpages";

export const metadata: Metadata = {
  title: "Armada Banjarmasin | Vicky Rentcar",
  description:
    "Lihat 23 model armada Banjarmasin, dari mobil keluarga hingga kendaraan rombongan. Konfirmasikan spesifikasi dan ketersediaan sebelum pemesanan.",
  alternates: {
    canonical: "https://www.vickyrentcarnusantara.com/banjarmasin/armada/",
  },
  openGraph: {
    title: "Armada Banjarmasin | Vicky Rentcar",
    description:
      "Daftar model kendaraan Banjarmasin. Konfirmasikan spesifikasi dan ketersediaan unit sebelum pemesanan.",
    url: "https://www.vickyrentcarnusantara.com/banjarmasin/armada/",
    type: "website",
    images: [
      {
        url: "/banjarmasin/armada/innova-reborn.webp",
        alt: "Innova Reborn dari daftar armada Banjarmasin",
      },
    ],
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
