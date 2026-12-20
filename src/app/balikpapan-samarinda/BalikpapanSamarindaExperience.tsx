"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, Plus } from "lucide-react";
import Link from "next/link";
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
    <div className={styles.page}>
      <main>
        <section className={styles.hero} aria-labelledby="hero-title">
          <motion.div className={styles.heroPlaceholder} role="img" aria-label="Placeholder visual hero kendaraan" initial={reduceMotion ? false : { scale: 1.02 }} animate={{ scale: 1 }} transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}>
            <div className={styles.heroVehicle} aria-hidden="true">
              <span className={styles.vehicleRoof} />
              <span className={styles.vehicleBody} />
              <span className={styles.vehicleWheelLeft} />
              <span className={styles.vehicleWheelRight} />
            </div>
            <span className={styles.heroPlaceholderLabel}>Visual utama kendaraan / 16:9</span>
          </motion.div>
          <div className={styles.heroRail}>
            <span>BDP</span><i /><span>SMR</span>
          </div>
          <div className={styles.heroContent}>
            <motion.p className={styles.eyebrow} initial={reduceMotion ? false : { opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25, duration: 0.7 }}>
              Perjalanan antarkota · Kalimantan Timur
            </motion.p>
            <motion.h1 id="hero-title" initial={reduceMotion ? false : { opacity: 0, y: 50, filter: "blur(12px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ delay: 0.12, duration: 1, ease: [0.22, 1, 0.36, 1] }}>
              Perjalanan yang <em>penuh arah.</em>
            </motion.h1>
            <motion.div className={styles.heroBottom} initial={reduceMotion ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.75, duration: 0.7 }}>
              <p>Balikpapan ↔ Samarinda.<br />Dua arah, satu perjalanan.</p>
              <a href={bookingUrl} target="_blank" rel="noopener noreferrer" className={styles.heroCta}>
                Pesan via WA
              </a>
            </motion.div>
          </div>
          <a className={styles.scrollCue} href="#manifesto" aria-label="Gulir ke berikutnya">
            <ArrowDown size={15} aria-hidden="true" />
          </a>
        </section>

        <section className={styles.manifesto} id="manifesto">
          <Reveal className={styles.manifestoIndex}>
            <span>01</span><small>PERJALANAN</small>
          </Reveal>
          <Reveal className={styles.manifestoCopy}>
            <p className={styles.overline}>Standar yang berbeda</p>
            <h2>Jarak seharusnya tidak pernah terasa <em>biasa.</em></h2>
          </Reveal>
          <Reveal className={styles.manifestoAside} delay={0.12}>
            <p>Perjalanan antarkota antara Balikpapan dan Samarinda. Sampaikan tanggal serta titik jemput dan tujuan untuk mengonfirmasi rincian perjalanan.</p>
            <a className={styles.waTextCta} href={bookingUrl} target="_blank" rel="noopener noreferrer">Pesan via WA</a>
          </Reveal>
        </section>

        <section className={styles.services} id="services">
          <Reveal className={styles.servicesImage}>
            <div className={styles.splitPlaceholder} role="img" aria-label="Placeholder visual split layanan">
              <span className={styles.placeholderFrame} />
              <small>Komposisi layanan / 58:42</small>
            </div>
          </Reveal>
          <div className={styles.servicesPanel}>
            <Reveal>
              <p className={styles.overline}>Layanan</p>
              <h2>Satu rute.<br />Dua arah.</h2>
            </Reveal>
            <div className={styles.serviceList}>
              {[
                ["01", "Balikpapan → Samarinda", "Perjalanan antarkota dari Balikpapan menuju Samarinda."],
                ["02", "Samarinda → Balikpapan", "Perjalanan antarkota dari Samarinda menuju Balikpapan."],
                ["03", "Titik penjemputan", "Titik penjemputan disampaikan saat menghubungi tim."],
                ["04", "Konfirmasi rincian", "Tanggal dan tujuan dibicarakan sebelum pemesanan."],
              ].map(([number, title, text]) => (
                <Reveal key={number}>
                  <article>
                    <span>{number}</span>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
            <div className={styles.infoLinkRow}>
              <Link className={styles.infoSecondaryLink} href="/balikpapan-samarinda/layanan/">
                Detail layanan
              </Link>
              <Link className={styles.infoSecondaryLink} href="/balikpapan-samarinda/rute-perjalanan/">
                Lihat rute
              </Link>
            </div>
          </div>
        </section>

        <section className={styles.destinations} id="destinations">
          <div className={styles.destinationMap}>
            <div className={styles.routeStage}>
              <div className={styles.routeCities} aria-label="Rute transportasi Balikpapan dan Samarinda">
                <div className={styles.cityEndpoint}>
                  <span>Keberangkatan</span>
                  <strong>Balikpapan</strong>
                </div>
                <div className={styles.routeArrow} aria-hidden="true">
                  <i />
                  <b>↔</b>
                  <i />
                </div>
                <div className={styles.cityEndpoint}>
                  <span>Tujuan</span>
                  <strong>Samarinda</strong>
                </div>
              </div>
              <div className={styles.routeDirections}>
                <p><strong>Balikpapan → Samarinda</strong><span>Rute perjalanan menuju Samarinda</span></p>
                <p><strong>Samarinda → Balikpapan</strong><span>Rute perjalanan menuju Balikpapan</span></p>
              </div>
            </div>
            <span className={styles.mapLabel}>Placeholder visual rute antarkota</span>
          </div>
          <Reveal className={styles.destinationCopy}>
            <p className={styles.overline}>Balikpapan ↔ Samarinda</p>
            <h2>Dua kota.<br /><em>Dua arah.</em></h2>
            <p>Perjalanan antarkota Balikpapan–Samarinda dan Samarinda–Balikpapan. Tanggal, titik penjemputan, dan tujuan dikonfirmasi saat menghubungi tim.</p>
            <ul className={styles.routeFeatures}>
              <li>Pilih arah perjalanan yang direncanakan</li>
              <li>Sampaikan tanggal dan titik penjemputan</li>
              <li>Konfirmasi tujuan dan rincian sebelum pemesanan</li>
            </ul>
            <a className={styles.waTextCta} href={intercityBookingUrl} target="_blank" rel="noopener noreferrer">Pesan Perjalanan Balikpapan – Samarinda</a>
            <div className={styles.infoLinkRow}>
              <Link className={styles.infoSecondaryLink} href="/balikpapan-samarinda/rute-perjalanan/">
                Rincian rute perjalanan
              </Link>
            </div>
          </Reveal>
        </section>

        <section className={styles.fleet} id="fleet">
          <Reveal className={styles.fleetCopy}>
            <p className={styles.overline}>Armada</p>
            <h2>Rincian kendaraan<br /><em>saat konsultasi.</em></h2>
            <p>Informasi kendaraan dan ketersediaan dikonfirmasi untuk tanggal serta arah perjalanan yang dipilih.</p>
            <a className={styles.waTextCta} href={bookingUrl} target="_blank" rel="noopener noreferrer">
              Hubungi Kami
            </a>
            <div className={styles.infoLinkRow}>
              <Link className={styles.infoSecondaryLink} href="/balikpapan-samarinda/armada/">
                Informasi armada
              </Link>
            </div>
          </Reveal>
          <div className={styles.fleetPlaceholder} role="img" aria-label="Placeholder visual kendaraan">
            <span className={styles.fleetPlaceholderLabel}>Placeholder visual kendaraan</span>
          </div>
        </section>

        <section className={styles.process} id="process">
          <Reveal className={styles.processTitle}>
            <p className={styles.overline}>Pemesanan</p>
            <h2>Praktis dari<br />awal.</h2>
          </Reveal>
          <div className={styles.processSteps}>
            {[
              ["1", "Tentukan", "Pilih arah perjalanan."],
              ["2", "Hubungi", "Sampaikan tanggal dan titik jemput."],
              ["3", "Konfirmasi", "Bicarakan rincian perjalanan."],
              ["4", "Berangkat", "Ikuti kesepakatan perjalanan."],
            ].map(([number, title, text]) => (
              <Reveal key={number}>
                <article>
                  <span>{number}</span><h3>{title}</h3><p>{text}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <div className={styles.infoLinkRow}>
            <Link className={styles.infoSecondaryLink} href="/balikpapan-samarinda/proses-pemesanan/">
              Lihat proses pemesanan
            </Link>
          </div>
        </section>

        <section className={styles.faq} id="faq">
          <Reveal className={styles.faqTitle}>
            <p className={styles.overline}>Pertanyaan</p>
            <h2>Sebelum<br />berangkat.</h2>
          </Reveal>
          <div className={styles.faqList}>
            {faqs.map(([question, answer]) => (
              <details key={question}>
                <summary>{question}<Plus size={18} aria-hidden="true" /></summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
          <div className={styles.infoLinkRow}>
            <Link className={styles.infoSecondaryLink} href="/balikpapan-samarinda/faq/">
              Baca FAQ perjalanan
            </Link>
          </div>
        </section>

        <section className={styles.closing}>
          <div className={styles.closingPlaceholder} role="img" aria-label="Placeholder visual penutup perjalanan">
            <span className={styles.closingHorizon} aria-hidden="true" />
            <small>Visual penutup kendaraan / 16:7</small>
          </div>
          <Reveal className={styles.closingCopy}>
            <p>Balikpapan ↔ Samarinda</p>
            <h2>Rencanakan<br />perjalanan berikutnya.</h2>
            <a className={styles.closingWaCta} href={bookingUrl} target="_blank" rel="noopener noreferrer">Pesan via WA</a>
          </Reveal>
        </section>
      </main>
    </div>
  );
}
