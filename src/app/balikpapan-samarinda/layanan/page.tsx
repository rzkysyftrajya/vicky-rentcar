import type { Metadata } from "next";
import Link from "next/link";
import { getTravelWhatsAppUrl } from "../travel-links";
import styles from "../balikpapan-samarinda.module.css";

export const metadata: Metadata = {
  title: "Layanan Antarkota Balikpapan–Samarinda | Vicky Rentcar",
  description:
    "Kenali informasi layanan perjalanan antarkota Balikpapan–Samarinda dan Samarinda–Balikpapan, serta hal yang perlu dikonfirmasi sebelum memesan.",
  alternates: {
    canonical: "https://www.vickyrentcarnusantara.com/balikpapan-samarinda/layanan/",
  },
  openGraph: {
    title: "Layanan Antarkota Balikpapan–Samarinda | Vicky Rentcar",
    description:
      "Informasi perjalanan dua arah dan langkah konfirmasi layanan antarkota Balikpapan–Samarinda.",
    url: "https://www.vickyrentcarnusantara.com/balikpapan-samarinda/layanan/",
    type: "website",
  },
};

const contactUrl = getTravelWhatsAppUrl(
  "Halo Vicky Rentcar, saya ingin bertanya tentang layanan perjalanan Balikpapan–Samarinda."
);

export default function LayananBalikpapanSamarindaPage() {
  return (
    <main className={styles.infoPage}>
      <section className={styles.infoHero} aria-labelledby="layanan-title">
        <div className={styles.infoHeroCopy}>
          <p className={styles.infoEyebrow}>Layanan perjalanan antarkota</p>
          <h1 id="layanan-title">Balikpapan dan Samarinda, dua arah perjalanan.</h1>
          <p>
            Halaman ini merangkum informasi perjalanan antarkota pada kedua
            arah. Tanggal, titik jemput, tujuan, serta ketersediaan perlu
            dikonfirmasi langsung sebelum rencana perjalanan ditetapkan.
          </p>
        </div>
        <aside className={styles.infoHeroAside}>
          <span>Informasi layanan</span>
          <p>
            Sampaikan arah dan tanggal perjalanan agar tim dapat memeriksa
            rincian yang sesuai dengan kebutuhan Anda.
          </p>
        </aside>
      </section>

      <section className={styles.infoSection} aria-labelledby="arah-layanan">
        <div className={styles.infoSectionHeading}>
          <h2 id="arah-layanan">Pilih arah perjalanan</h2>
          <p>
            Informasi setiap perjalanan dikonfirmasi secara langsung. Tidak ada
            detail jadwal atau ketersediaan yang diasumsikan pada halaman ini.
          </p>
        </div>
        <div className={styles.infoCardGrid}>
          <article className={styles.infoCard}>
            <span className={styles.infoCardIndex}>01 / MENUJU SAMARINDA</span>
            <h3>Balikpapan → Samarinda</h3>
            <p>
              Hubungi tim dengan tanggal perjalanan dan detail titik jemput
              serta tujuan untuk mengonfirmasi rencana perjalanan ke Samarinda.
            </p>
          </article>
          <article className={styles.infoCard}>
            <span className={styles.infoCardIndex}>02 / MENUJU BALIKPAPAN</span>
            <h3>Samarinda → Balikpapan</h3>
            <p>
              Untuk arah sebaliknya, sampaikan tanggal dan detail perjalanan
              agar ketersediaan serta ketentuan dapat diperiksa terlebih dahulu.
            </p>
          </article>
        </div>
      </section>

      <section className={styles.infoSection} aria-labelledby="sebelum-menghubungi">
        <div className={styles.infoCallout}>
          <div>
            <h2 id="sebelum-menghubungi">Siapkan detail perjalanan</h2>
            <p>
              Sertakan tanggal, arah perjalanan, titik jemput, dan tujuan saat
              menghubungi tim. Rincian akhir akan dikonfirmasi sebelum
              pemesanan.
            </p>
          </div>
          <a
            className={styles.infoPrimaryLink}
            href={contactUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Hubungi via WhatsApp
          </a>
        </div>
        <div className={styles.infoLinkRow}>
          <Link className={styles.infoSecondaryLink} href="/balikpapan-samarinda/rute-perjalanan/">
            Lihat rute perjalanan
          </Link>
          <Link className={styles.infoSecondaryLink} href="/balikpapan-samarinda/proses-pemesanan/">
            Pelajari proses pemesanan
          </Link>
        </div>
      </section>
    </main>
  );
}
