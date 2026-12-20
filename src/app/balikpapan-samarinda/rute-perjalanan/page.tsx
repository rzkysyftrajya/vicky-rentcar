import type { Metadata } from "next";
import Link from "next/link";
import { getTravelWhatsAppUrl } from "../travel-links";
import styles from "../balikpapan-samarinda.module.css";

export const metadata: Metadata = {
  title: "Rute Balikpapan–Samarinda Dua Arah | Vicky Rentcar",
  description:
    "Informasi rute perjalanan Balikpapan ke Samarinda dan Samarinda ke Balikpapan. Konfirmasikan tanggal, titik perjalanan, dan ketersediaan melalui WhatsApp.",
  alternates: {
    canonical:
      "https://www.vickyrentcarnusantara.com/balikpapan-samarinda/rute-perjalanan/",
  },
  openGraph: {
    title: "Rute Balikpapan–Samarinda Dua Arah | Vicky Rentcar",
    description:
      "Lihat informasi kedua arah perjalanan antarkota Balikpapan dan Samarinda.",
    url: "https://www.vickyrentcarnusantara.com/balikpapan-samarinda/rute-perjalanan/",
    type: "website",
  },
};

const contactUrl = getTravelWhatsAppUrl(
  "Halo Vicky Rentcar, saya ingin mengonfirmasi rute perjalanan Balikpapan–Samarinda."
);

export default function RutePerjalananPage() {
  return (
    <main className={styles.infoPage}>
      <section className={styles.infoHero} aria-labelledby="rute-title">
        <div className={styles.infoHeroCopy}>
          <p className={styles.infoEyebrow}>Rute perjalanan</p>
          <h1 id="rute-title">Satu koridor perjalanan, dua arah.</h1>
          <p>
            Informasi rute untuk perjalanan antara Balikpapan dan Samarinda.
            Pilih arah yang direncanakan, lalu konfirmasikan tanggal dan detail
            perjalanan kepada tim.
          </p>
        </div>
        <aside className={styles.infoHeroAside}>
          <span>Balikpapan ↔ Samarinda</span>
          <p>
            Detail titik perjalanan dan ketersediaan dikonfirmasi berdasarkan
            rencana tanggal yang Anda sampaikan.
          </p>
        </aside>
      </section>

      <section className={styles.infoSection} aria-label="Pilihan arah rute">
        <div className={styles.infoRoutePair}>
          <article className={styles.infoRouteCard}>
            <div>
              <span>Arah 01</span>
              <h2>Balikpapan → Samarinda</h2>
            </div>
            <p>
              Sampaikan tanggal serta titik jemput dan tujuan yang direncanakan
              untuk mengonfirmasi rincian perjalanan ke Samarinda.
            </p>
          </article>
          <article className={styles.infoRouteCard}>
            <div>
              <span>Arah 02</span>
              <h2>Samarinda → Balikpapan</h2>
            </div>
            <p>
              Untuk perjalanan kembali menuju Balikpapan, konfirmasikan tanggal
              dan detail titik perjalanan terlebih dahulu.
            </p>
          </article>
        </div>
      </section>

      <section className={styles.infoSection} aria-labelledby="detail-rute">
        <div className={styles.infoSectionHeading}>
          <h2 id="detail-rute">Pastikan detail sebelum berangkat</h2>
          <p>
            Informasi jarak, durasi, titik singgah, dan jadwal tidak dicantumkan
            tanpa konfirmasi. Hubungi tim untuk membicarakan rincian sesuai
            tanggal serta arah perjalanan.
          </p>
        </div>
        <div className={styles.infoLinkRow}>
          <a
            className={styles.infoPrimaryLink}
            href={contactUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Tanyakan rute via WhatsApp
          </a>
          <Link className={styles.infoSecondaryLink} href="/balikpapan-samarinda/layanan/">
            Lihat informasi layanan
          </Link>
        </div>
      </section>
    </main>
  );
}
