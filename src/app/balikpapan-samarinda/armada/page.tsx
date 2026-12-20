import type { Metadata } from "next";
import Link from "next/link";
import { getTravelWhatsAppUrl } from "../travel-links";
import styles from "../balikpapan-samarinda.module.css";

export const metadata: Metadata = {
  title: "Informasi Armada Perjalanan Balikpapan–Samarinda | Vicky Rentcar",
  description:
    "Tanyakan informasi jenis kendaraan dan ketersediaan armada untuk perjalanan Balikpapan–Samarinda atau Samarinda–Balikpapan.",
  alternates: {
    canonical: "https://www.vickyrentcarnusantara.com/balikpapan-samarinda/armada/",
  },
  openGraph: {
    title: "Informasi Armada Balikpapan–Samarinda | Vicky Rentcar",
    description:
      "Konfirmasikan jenis kendaraan dan ketersediaan untuk tanggal perjalanan Anda.",
    url: "https://www.vickyrentcarnusantara.com/balikpapan-samarinda/armada/",
    type: "website",
  },
};

const contactUrl = getTravelWhatsAppUrl(
  "Halo Vicky Rentcar, saya ingin bertanya tentang armada dan ketersediaan untuk perjalanan Balikpapan–Samarinda."
);

export default function ArmadaPerjalananPage() {
  return (
    <main className={styles.infoPage}>
      <section className={styles.infoHero} aria-labelledby="armada-title">
        <div className={styles.infoHeroCopy}>
          <p className={styles.infoEyebrow}>Informasi armada</p>
          <h1 id="armada-title">Kendaraan yang sesuai, dikonfirmasi langsung.</h1>
          <p>
            Jenis kendaraan dan ketersediaan dapat berbeda menurut tanggal serta
            kebutuhan perjalanan. Hubungi tim untuk memastikan informasi
            armada sebelum membuat rencana.
          </p>
        </div>
        <aside className={styles.infoHeroAside}>
          <span>Tanpa asumsi armada</span>
          <p>
            Detail kendaraan tidak ditampilkan sebelum jenis dan
            ketersediaannya dikonfirmasi.
          </p>
        </aside>
      </section>

      <section className={styles.infoSection} aria-labelledby="konfirmasi-armada">
        <div className={styles.infoSectionHeading}>
          <h2 id="konfirmasi-armada">Hal yang dapat ditanyakan</h2>
          <p>
            Sampaikan kebutuhan perjalanan agar tim dapat memberikan informasi
            yang sesuai, bukan perkiraan yang belum terverifikasi.
          </p>
        </div>
        <div className={styles.infoCardGrid}>
          <article className={styles.infoCard}>
            <span className={styles.infoCardIndex}>01 / JENIS KENDARAAN</span>
            <h3>Konfirmasi pilihan yang tersedia</h3>
            <p>
              Tanyakan jenis kendaraan yang tersedia untuk rute serta tanggal
              yang Anda rencanakan.
            </p>
          </article>
          <article className={styles.infoCard}>
            <span className={styles.infoCardIndex}>02 / KETERSEDIAAN</span>
            <h3>Periksa tanggal perjalanan</h3>
            <p>
              Ketersediaan armada perlu dikonfirmasi langsung untuk tanggal dan
              arah perjalanan yang dipilih.
            </p>
          </article>
        </div>
      </section>

      <section className={styles.infoSection} aria-labelledby="detail-perjalanan">
        <div className={styles.infoCallout}>
          <div>
            <h2 id="detail-perjalanan">Ceritakan kebutuhan perjalanan</h2>
            <p>
              Sertakan tanggal, arah rute, jumlah penumpang jika relevan, dan
              detail perjalanan lain yang ingin dikonfirmasi.
            </p>
          </div>
          <a
            className={styles.infoPrimaryLink}
            href={contactUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Tanyakan armada
          </a>
        </div>
        <div className={styles.infoLinkRow}>
          <Link className={styles.infoSecondaryLink} href="/balikpapan-samarinda/rute-perjalanan/">
            Lihat rute
          </Link>
          <Link className={styles.infoSecondaryLink} href="/balikpapan-samarinda/proses-pemesanan/">
            Proses pemesanan
          </Link>
        </div>
      </section>
    </main>
  );
}
