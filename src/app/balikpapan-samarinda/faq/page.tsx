import type { Metadata } from "next";
import Link from "next/link";
import { getTravelWhatsAppUrl } from "../travel-links";
import styles from "../balikpapan-samarinda.module.css";

export const metadata: Metadata = {
  title: "FAQ Travel Balikpapan–Samarinda | Vicky Rentcar",
  description:
    "Jawaban atas pertanyaan umum tentang arah perjalanan, informasi yang perlu disiapkan, armada, dan konfirmasi layanan Balikpapan–Samarinda.",
  alternates: {
    canonical: "https://www.vickyrentcarnusantara.com/balikpapan-samarinda/faq/",
  },
  openGraph: {
    title: "FAQ Travel Balikpapan–Samarinda | Vicky Rentcar",
    description:
      "Temukan informasi dasar sebelum menghubungi tim untuk perjalanan Balikpapan–Samarinda.",
    url: "https://www.vickyrentcarnusantara.com/balikpapan-samarinda/faq/",
    type: "website",
  },
};

const contactUrl = getTravelWhatsAppUrl(
  "Halo Vicky Rentcar, saya memiliki pertanyaan tentang perjalanan Balikpapan–Samarinda."
);

const questions = [
  {
    question: "Apakah rute melayani kedua arah?",
    answer:
      "Informasi halaman ini mencakup Balikpapan–Samarinda dan Samarinda–Balikpapan. Tanggal serta ketersediaan perjalanan perlu dikonfirmasi langsung.",
  },
  {
    question: "Informasi apa yang perlu disiapkan saat bertanya?",
    answer:
      "Sampaikan tanggal perjalanan, arah rute, titik jemput, dan tujuan. Detail tambahan dapat dibicarakan saat konfirmasi.",
  },
  {
    question: "Apakah jenis kendaraan dapat dipastikan dari halaman ini?",
    answer:
      "Tidak. Jenis kendaraan dan ketersediaan armada harus dikonfirmasi untuk tanggal serta kebutuhan perjalanan Anda.",
  },
  {
    question: "Bagaimana cara mengetahui rincian sebelum memesan?",
    answer:
      "Hubungi tim melalui WhatsApp, sampaikan rencana perjalanan, lalu konfirmasikan rincian yang diperlukan sebelum pemesanan.",
  },
];

export default function FAQPerjalananPage() {
  return (
    <main className={styles.infoPage}>
      <section className={styles.infoHero} aria-labelledby="faq-title">
        <div className={styles.infoHeroCopy}>
          <p className={styles.infoEyebrow}>Pertanyaan umum</p>
          <h1 id="faq-title">Yang perlu diketahui sebelum perjalanan.</h1>
          <p>
            Ringkasan jawaban untuk membantu Anda menyiapkan pertanyaan tentang
            perjalanan Balikpapan–Samarinda dan arah sebaliknya.
          </p>
        </div>
        <aside className={styles.infoHeroAside}>
          <span>Butuh jawaban lebih spesifik?</span>
          <p>
            Konfirmasikan tanggal, arah perjalanan, dan kebutuhan Anda
            langsung kepada tim.
          </p>
        </aside>
      </section>

      <section className={styles.infoSection} aria-label="Daftar pertanyaan umum">
        <div className={styles.infoFaqList}>
          {questions.map(({ question, answer }) => (
            <article className={styles.infoFaqItem} key={question}>
              <h2>{question}</h2>
              <p>{answer}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.infoSection} aria-labelledby="faq-cta">
        <div className={styles.infoCallout}>
          <div>
            <h2 id="faq-cta">Tanyakan sesuai rencana Anda</h2>
            <p>
              Jadwal, ketersediaan, dan rincian perjalanan dikonfirmasi secara
              langsung.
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
          <Link className={styles.infoSecondaryLink} href="/balikpapan-samarinda/layanan/">
            Baca informasi layanan
          </Link>
          <Link className={styles.infoSecondaryLink} href="/balikpapan-samarinda/proses-pemesanan/">
            Lihat proses pemesanan
          </Link>
        </div>
      </section>
    </main>
  );
}
