import type { Metadata } from "next";
import Link from "next/link";
import { getTravelWhatsAppUrl } from "../travel-links";
import styles from "../balikpapan-samarinda.module.css";

export const metadata: Metadata = {
  title: "Proses Pemesanan Travel Balikpapan–Samarinda | Vicky Rentcar",
  description:
    "Ikuti langkah menanyakan dan mengonfirmasi perjalanan Balikpapan–Samarinda: siapkan tanggal, pilih arah, lalu bahas detail dengan tim.",
  alternates: {
    canonical:
      "https://www.vickyrentcarnusantara.com/balikpapan-samarinda/proses-pemesanan/",
  },
  openGraph: {
    title: "Proses Pemesanan Travel Balikpapan–Samarinda | Vicky Rentcar",
    description:
      "Panduan menghubungi tim dan mengonfirmasi detail sebelum perjalanan.",
    url: "https://www.vickyrentcarnusantara.com/balikpapan-samarinda/proses-pemesanan/",
    type: "website",
  },
};

const contactUrl = getTravelWhatsAppUrl(
  "Halo Vicky Rentcar, saya ingin menanyakan proses perjalanan Balikpapan–Samarinda."
);

const steps = [
  {
    title: "Tentukan rencana",
    body: "Siapkan tanggal dan pilih arah perjalanan: Balikpapan ke Samarinda atau sebaliknya.",
  },
  {
    title: "Sampaikan detail",
    body: "Hubungi tim melalui WhatsApp dan jelaskan titik jemput, tujuan, serta kebutuhan yang ingin dikonfirmasi.",
  },
  {
    title: "Periksa konfirmasi",
    body: "Tanyakan ketersediaan dan bahas rincian perjalanan sebelum mengambil keputusan pemesanan.",
  },
  {
    title: "Pastikan kesepakatan",
    body: "Lanjutkan setelah rincian yang diperlukan telah dikonfirmasi langsung dengan tim.",
  },
];

export default function ProsesPemesananPage() {
  return (
    <main className={styles.infoPage}>
      <section className={styles.infoHero} aria-labelledby="pemesanan-title">
        <div className={styles.infoHeroCopy}>
          <p className={styles.infoEyebrow}>Panduan pemesanan</p>
          <h1 id="pemesanan-title">Mulai dengan rencana, lanjutkan dengan konfirmasi.</h1>
          <p>
            Gunakan langkah berikut untuk menanyakan perjalanan antarkota
            Balikpapan–Samarinda. Rincian akhir dibicarakan langsung sebelum
            pemesanan.
          </p>
        </div>
        <aside className={styles.infoHeroAside}>
          <span>Kontak layanan</span>
          <p>
            WhatsApp digunakan untuk menanyakan rute, tanggal, dan rincian
            perjalanan yang perlu dikonfirmasi.
          </p>
        </aside>
      </section>

      <section className={styles.infoSection} aria-label="Langkah proses pemesanan">
        <div className={styles.infoSteps}>
          {steps.map(({ title, body }, index) => (
            <article className={styles.infoStep} key={title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h2>{title}</h2>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.infoSection} aria-labelledby="siapkan-detail">
        <div className={styles.infoSectionHeading}>
          <h2 id="siapkan-detail">Detail yang membantu proses konfirmasi</h2>
          <p>
            Informasi tanggal dan arah rute membantu tim memahami kebutuhan
            Anda. Titik penjemputan, tujuan, dan pertanyaan lain dapat
            disampaikan saat menghubungi.
          </p>
        </div>
        <div className={styles.infoLinkRow}>
          <a
            className={styles.infoPrimaryLink}
            href={contactUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Mulai percakapan WhatsApp
          </a>
          <Link className={styles.infoSecondaryLink} href="/balikpapan-samarinda/rute-perjalanan/">
            Tinjau rute perjalanan
          </Link>
        </div>
      </section>
    </main>
  );
}
