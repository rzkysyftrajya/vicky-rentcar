"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronRight, MapPin, Plus } from "lucide-react";
import styles from "./balikpapan-samarinda.module.css";
import { getTravelWhatsAppUrl } from "./travel-links";

const bookingMessage =
  "Halo Vicky Rentcar, saya ingin bertanya mengenai perjalanan Balikpapan–Samarinda.";
const bookingUrl = getTravelWhatsAppUrl(bookingMessage);
const intercityBookingMessage =
  "Halo Vicky Rentcar, saya ingin bertanya mengenai perjalanan Balikpapan–Samarinda atau Samarinda–Balikpapan. Mohon konfirmasi rincian perjalanan.";
const intercityBookingUrl = getTravelWhatsAppUrl(intercityBookingMessage);

const faqs = [
  ["Apakah perjalanan tersedia untuk kedua arah?", "Halaman ini ditujukan untuk perjalanan Balikpapan–Samarinda maupun Samarinda–Balikpapan. Hubungi tim untuk mengonfirmasi tanggal dan rincian perjalanan."],
  ["Informasi apa yang perlu disampaikan?", "Sampaikan tanggal perjalanan, arah perjalanan, titik penjemputan, dan tujuan agar tim dapat mengonfirmasi rinciannya."],
  ["Bagaimana cara menanyakan perjalanan?", "Hubungi tim melalui WhatsApp dan jelaskan rute serta tanggal yang direncanakan. Rincian perjalanan dikonfirmasi sebelum pemesanan."],
];

function Reveal({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 34, filter: "blur(8px)" }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function BalikpapanSamarindaExperience() {
  const reduceMotion = useReducedMotion();

  return (
    <div className={styles.optPage}>
      <main>
        <section className={styles.optHero} aria-labelledby="hero-title">
          <div className={styles.optGrid} aria-hidden="true" />
          <Image
            className={styles.optHeroImage}
            src="/kalimantan/kalimantan-road.webp"
            alt="Rute perjalanan antarkota Kalimantan Timur"
            fill
            priority
            sizes="100vw"
          />
          <div className={styles.optHeroShade} />
          <div className={styles.optHeroInner}>
            <motion.p className={styles.optEyebrow} initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.7 }}>
              Perjalanan antarkota <span>·</span> Kalimantan Timur
            </motion.p>
            <motion.h1 id="hero-title" initial={reduceMotion ? false : { opacity: 0, y: 38 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
              Perjalanan Balikpapan
              <em>menuju Samarinda.</em>
            </motion.h1>
            <motion.div className={styles.optHeroBottom} initial={reduceMotion ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55, duration: 0.7 }}>
              <p>Untuk keluarga, agenda kerja, dan perjalanan yang membutuhkan ketepatan rute.</p>
              <a href={bookingUrl} target="_blank" rel="noopener noreferrer" className={styles.optPrimaryCta}>
                Pesan perjalanan <ArrowRight size={17} aria-hidden="true" />
              </a>
            </motion.div>
          </div>
          <div className={styles.optHeroRoute} aria-label="Rute Balikpapan ke Samarinda">
            <span><MapPin size={14} aria-hidden="true" /> BDP</span>
            <i />
            <span>SMR <MapPin size={14} aria-hidden="true" /></span>
          </div>
        </section>

        <div className={styles.optMarquee} aria-label="Fitur perjalanan">
          <div className={styles.optMarqueeTrack}>
            {[0, 1].map((copy) => (
              <div className={styles.optMarqueeSet} key={copy} aria-hidden={copy === 1}>
                <span>Rute dua arah</span><i>Balikpapan</i><b>↔</b><i>Samarinda</i><span>Titik penjemputan fleksibel</span><b>·</b><span>Konsultasi sebelum berangkat</span>
              </div>
            ))}
          </div>
        </div>

        <section className={styles.optManifesto} id="tentang">
          <Reveal className={styles.optSectionIndex}>
            <span>01</span><small>PERJALANAN</small>
          </Reveal>
          <Reveal className={styles.optManifestoCopy}>
            <p className={styles.optLabel}>Lebih dari sekadar menuju lokasi</p>
            <h2>Setiap perjalanan punya <em>ritme sendiri.</em></h2>
          </Reveal>
          <Reveal className={styles.optManifestoAside} delay={0.12}>
            <p>Atur keberangkatan, penjemputan, dan tujuan sesuai kebutuhan. Tim akan membantu mengonfirmasi rincian sebelum perjalanan disepakati.</p>
            <Link className={styles.optTextLink} href="/balikpapan-samarinda/rute-perjalanan/">Lihat rute perjalanan <ChevronRight size={16} aria-hidden="true" /></Link>
          </Reveal>
        </section>

        <section className={styles.optRoute} id="rute">
          <Reveal className={styles.optRouteCopy}>
            <p className={styles.optLabel}>Rute dua arah</p>
            <h2>Dua kota.<br /><em>Satu perjalanan.</em></h2>
            <p>Pilih arah perjalanan yang sesuai dengan agenda Anda. Sampaikan tanggal, titik penjemputan, dan tujuan untuk mendapatkan konfirmasi rincian.</p>
            <div className={styles.optRouteActions}>
              <a href={intercityBookingUrl} target="_blank" rel="noopener noreferrer" className={styles.optPrimaryCta}>Pesan perjalanan <ArrowRight size={17} aria-hidden="true" /></a>
              <Link className={styles.optOutlineCta} href="/balikpapan-samarinda/rute-perjalanan/">Rincian rute</Link>
            </div>
          </Reveal>
          <Reveal className={styles.optRouteVisual} delay={0.1}>
            <Image src="/kalimantan/balikpapan-ikn.webp" alt="Pemandangan kota Balikpapan dan rute menuju IKN" fill sizes="(max-width: 900px) 100vw, 58vw" />
            <div className={styles.optRouteOverlay}>
              <span>Keberangkatan</span>
              <strong>Balikpapan</strong>
              <i />
              <strong>Samarinda</strong>
              <span>Tujuan</span>
            </div>
          </Reveal>
        </section>

        <section className={styles.optServices} id="layanan">
          <Reveal className={styles.optServicesHead}>
            <p className={styles.optLabel}>Pilihan layanan</p>
            <h2>Untuk kebutuhan yang <em>berbeda.</em></h2>
          </Reveal>
          <div className={styles.optServiceGrid}>
            {[
              ["01", "Perjalanan keluarga", "Perjalanan lebih nyaman untuk keluarga dengan ruang dan ketersediaan kendaraan yang sesuai."],
              ["02", "Agenda bisnis", "Atur waktu berangkat dan tujuan dengan koordinasi yang jelas sebelum perjalanan."],
              ["03", "Antar jemput", "Sampaikan lokasi penjemputan dan tujuan agar rute dapat dikonfirmasi."],
              ["04", "Perjalanan dua arah", "Tersedia untuk rute Balikpapan–Samarinda maupun arah sebaliknya."],
            ].map(([number, title, text]) => (
              <Reveal className={styles.optServiceCard} key={number}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{text}</p>
                <Link href="/balikpapan-samarinda/layanan/" aria-label={`Lihat ${title}`}><ArrowRight size={18} aria-hidden="true" /></Link>
              </Reveal>
            ))}
          </div>
        </section>

        <section className={styles.optFleet} id="armada">
          <Reveal className={styles.optFleetCopy}>
            <p className={styles.optLabel}>Armada & ketersediaan</p>
            <h2>Kendaraan yang pas,<br /><em>bukan asal ada.</em></h2>
            <p>Pilihan kendaraan dikonfirmasi berdasarkan jumlah penumpang, tujuan, dan tanggal perjalanan.</p>
            <div className={styles.optRouteActions}>
              <a href={bookingUrl} target="_blank" rel="noopener noreferrer" className={styles.optLightCta}>Hubungi kami <ArrowRight size={17} aria-hidden="true" /></a>
              <Link className={styles.optDarkOutlineCta} href="/balikpapan-samarinda/armada/">Lihat armada</Link>
            </div>
          </Reveal>
          <Reveal className={styles.optFleetVisual} delay={0.1}>
            <Image src="/kalimantan/hero-section-armada.webp" alt="Pilihan armada Vicky Rentcar Kalimantan" fill sizes="(max-width: 900px) 100vw, 46vw" />
          </Reveal>
        </section>

        <section className={styles.optProcess} id="proses">
          <Reveal className={styles.optProcessHead}>
            <p className={styles.optLabel}>Cara pemesanan</p>
            <h2>Empat langkah.<br />Tanpa ribet.</h2>
          </Reveal>
          <div className={styles.optProcessGrid}>
            {[
              ["1", "Tentukan arah", "Pilih Balikpapan–Samarinda atau arah sebaliknya."],
              ["2", "Sampaikan jadwal", "Berikan tanggal, titik jemput, dan tujuan."],
              ["3", "Konfirmasi rincian", "Tim mengonfirmasi kendaraan dan detail perjalanan."],
              ["4", "Siap berangkat", "Ikuti kesepakatan perjalanan yang telah dikonfirmasi."],
            ].map(([number, title, text]) => (
              <Reveal className={styles.optProcessCard} key={number}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </Reveal>
            ))}
          </div>
          <Link className={styles.optTextLink} href="/balikpapan-samarinda/proses-pemesanan/">Lihat proses pemesanan <ChevronRight size={16} aria-hidden="true" /></Link>
        </section>

        <section className={styles.optFaq} id="faq">
          <Reveal className={styles.optFaqHead}>
            <p className={styles.optLabel}>Pertanyaan</p>
            <h2>Sebelum<br /><em>berangkat.</em></h2>
          </Reveal>
          <div className={styles.optFaqList}>
            {faqs.map(([question, answer]) => (
              <details key={question}>
                <summary>{question}<Plus size={18} aria-hidden="true" /></summary>
                <p>{answer}</p>
              </details>
            ))}
            <Link className={styles.optTextLink} href="/balikpapan-samarinda/faq/">Baca semua FAQ <ChevronRight size={16} aria-hidden="true" /></Link>
          </div>
        </section>

        <section className={styles.optClosing}>
          <Image src="/kalimantan/bukan-cuma-soal-sampai-tujuan.webp" alt="Perjalanan Vicky Rentcar melewati lanskap Kalimantan" fill sizes="100vw" />
          <div className={styles.optClosingShade} />
          <Reveal className={styles.optClosingCopy}>
            <p>Balikpapan ↔ Samarinda</p>
            <h2>Rencanakan perjalanan berikutnya.</h2>
            <a href={bookingUrl} target="_blank" rel="noopener noreferrer" className={styles.optLightCta}>Pesan via WhatsApp <ArrowRight size={17} aria-hidden="true" /></a>
          </Reveal>
        </section>
      </main>
    </div>
  );
}
