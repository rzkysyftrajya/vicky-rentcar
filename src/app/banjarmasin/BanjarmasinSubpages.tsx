import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  banjarmasinBookingUrl,
  createBanjarmasinBookingUrl,
} from "./banjarmasin-links";
import { banjarmasinFleet } from "./banjarmasin-fleet";
import { banjarmasinGalleryImages } from "./banjarmasin-gallery";
import styles from "./banjarmasin.module.css";

const servicePaths = {
  hiace: "/banjarmasin/layanan/sewa-hiace-banjarmasin/",
  alphard: "/banjarmasin/layanan/sewa-alphard-banjarmasin/",
  airport: "/banjarmasin/layanan/antar-jemput-bandara/",
};

const generalQuestions = [
  {
    question: "Bagaimana cara mulai memesan kendaraan?",
    answer:
      "Hubungi tim melalui WhatsApp dan sampaikan tanggal, jam, titik jemput, tujuan, jumlah penumpang, serta kendaraan atau jenis layanan yang Anda butuhkan. Tim akan membantu mengonfirmasi pilihan dan ketentuannya.",
  },
  {
    question: "Apa saja yang perlu disiapkan untuk konsultasi?",
    answer:
      "Siapkan jadwal perjalanan, titik jemput, tujuan, jumlah penumpang, dan perkiraan barang bawaan. Untuk perjalanan bandara, sertakan jadwal penerbangan dan alamat tujuan.",
  },
  {
    question: "Apakah tersedia layanan dengan sopir?",
    answer:
      "Layanan dengan sopir dapat dikonsultasikan. Jadwal, rute, dan ketersediaan untuk kebutuhan Anda perlu dikonfirmasi langsung kepada tim.",
  },
  {
    question: "Apakah bisa menyewa mobil lepas kunci?",
    answer:
      "Layanan lepas kunci dapat ditanyakan. Persyaratan, pilihan kendaraan, dan ketersediaan perlu dikonfirmasi sebelum pemesanan.",
  },
  {
    question: "Bagaimana ketentuan pembayaran dan durasi sewa?",
    answer:
      "Ketentuan pembayaran, durasi, dan hal yang termasuk dalam layanan belum dirinci pada informasi Banjarmasin yang tersedia. Konfirmasikan semua ketentuan tersebut kepada tim sebelum menyetujui pemesanan.",
  },
  {
    question: "Apakah kendaraan dapat digunakan ke beberapa tujuan?",
    answer:
      "Sampaikan urutan tujuan dan perkiraan waktunya saat konsultasi. Cakupan rute, durasi perjalanan, dan ketersediaan akan dikonfirmasi berdasarkan rencana Anda.",
  },
  {
    question: "Apakah tersedia antar jemput Bandara Syamsudin Noor?",
    answer:
      "Informasi layanan mencantumkan antar jemput 24 jam ke dan dari Bandara Syamsudin Noor. Jadwal, titik temu, tujuan akhir, dan ketersediaan tetap perlu dikonfirmasi oleh tim.",
  },
];

function PageMasthead({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  caption,
  ctaLabel = "Konsultasi via WhatsApp",
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  caption: string;
  ctaLabel?: string;
  children?: ReactNode;
}) {
  return (
    <header className={styles.subpageMasthead}>
      <div className={styles.subpageCopy}>
        <p className={styles.subpageKicker}>Vicky Rentcar Banjarmasin / {eyebrow}</p>
        <h1>{title}</h1>
        <p className={styles.subpageLead}>{description}</p>
        <div className={styles.subpageActions}>
          <a
            className={styles.primaryButton}
            href={banjarmasinBookingUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {ctaLabel} <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          {children}
        </div>
      </div>
      <div className={styles.subpageVisual}>
        <Image src={image} alt={imageAlt} fill priority sizes="(max-width: 700px) 100vw, 46vw" />
        <span className={styles.subpageVisualCaption}>{caption}</span>
      </div>
    </header>
  );
}

function PageCta({
  title,
  description,
  message,
}: {
  title: string;
  description: string;
  message: string;
}) {
  const href = createBanjarmasinBookingUrl(message);
  return (
    <section className={styles.subpageCta} aria-label="Konsultasi perjalanan">
      <div>
        <p className={styles.subpageKicker}>Rencanakan bersama tim</p>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
      <a className={styles.primaryButton} href={href} target="_blank" rel="noopener noreferrer">
        Konsultasi WhatsApp <ArrowRight size={16} aria-hidden="true" />
      </a>
    </section>
  );
}

function FAQList({
  questions,
}: {
  questions: Array<{ question: string; answer: string }>;
}) {
  return (
    <div className={styles.faqEditorial}>
      {questions.map(({ question, answer }) => (
        <details key={question}>
          <summary>{question}</summary>
          <p>{answer}</p>
        </details>
      ))}
    </div>
  );
}

export function BanjarmasinFooter({ className = "" }: { className?: string }) {
  return (
    <footer className={`${styles.footer} ${styles.subpageFooter} ${className}`}>
      <div className={styles.footerAbout}>
        <Link className={styles.footerBrand} href="/banjarmasin/">
          VICKY RENTCAR <strong>BANJARMASIN</strong>
        </Link>
        <p>
          Konsultasikan kebutuhan kendaraan, rute, dan jadwal perjalanan
          Banjarmasin dengan tim Vicky Rentcar.
        </p>
      </div>
      <nav className={styles.footerLinks} aria-label="Tautan informasi">
        <h2>Jelajahi</h2>
        <Link href="/banjarmasin/armada/">Armada</Link>
        <Link href="/banjarmasin/galeri/">Galeri</Link>
        <Link href="/banjarmasin/faq/">FAQ</Link>
        <Link href="/banjarmasin/layanan/">Layanan</Link>
        <Link href="/banjarmasin/jelajahi/">Panduan lokal</Link>
      </nav>
      <div className={styles.footerContact}>
        <h2>Hubungi kami</h2>
        <p>Konfirmasikan rencana perjalanan langsung dengan tim.</p>
        <a href={banjarmasinBookingUrl} target="_blank" rel="noopener noreferrer">
          WhatsApp · +62 823-6338-9893 <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </div>
      <div className={styles.footerBottom}>
        <span>© {new Date().getFullYear()} PT. Vicky Rentcar Nusantara</span>
        <span>VICKY RENTCAR BANJARMASIN</span>
      </div>
    </footer>
  );
}

export function BanjarmasinFleetPage() {
  return (
    <main className={styles.subpage}>
      <PageMasthead
        eyebrow="Pilihan kendaraan"
        title="Armada untuk rencana perjalanan Anda."
        description="Jelajahi model kendaraan untuk kebutuhan perjalanan Anda. Konfirmasikan kapasitas, fasilitas, dan ketersediaan unit kepada tim sebelum pemesanan."
        image="/armada/innova-reborn.webp"
        imageAlt="Innova Reborn dari daftar armada Banjarmasin"
        caption="Pilihan kendaraan / Banjarmasin"
      >
        <Link className={styles.subpageTextLink} href="/banjarmasin/layanan/">
          Lihat layanan <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </PageMasthead>

      <section className={styles.editorialSection} aria-labelledby="fleet-title">
        <div className={styles.editorialHeading}>
          <div>
            <p className={styles.subpageKicker}>Daftar armada / 01</p>
            <h2 id="fleet-title">Pilih berdasarkan kebutuhan.</h2>
          </div>
          <p>
            Pilih kendaraan berdasarkan jumlah penumpang, bagasi, dan rencana
            perjalanan. Kapasitas serta layanan untuk setiap model perlu
            dikonfirmasi kepada tim.
          </p>
        </div>
        <div className={styles.fleetCardGrid}>
          {banjarmasinFleet.map((vehicle, index) => (
            <article className={styles.fleetCard} key={vehicle.name}>
              {vehicle.image && (
                <div className={styles.fleetCardPhoto}>
                  <Image
                    src={vehicle.image}
                    alt={`Foto ${vehicle.name}`}
                    fill
                    sizes="(max-width: 480px) 90vw, (max-width: 700px) 44vw, (max-width: 980px) 30vw, 22vw"
                  />
                  <span className={styles.fleetCardNumber}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
              )}
              <div className={styles.fleetCardBody}>
                <h3>{vehicle.name}</h3>
                <p className={styles.fleetCardLabel}>HARGA SEWA</p>
                <p className={styles.fleetCardPrice}>Hubungi admin untuk tarif</p>
                <div className={styles.fleetCardDetails}>
                  <div>
                    <span>SPESIFIKASI</span>
                    <strong>Konfirmasi</strong>
                  </div>
                  <div>
                    <span>KETERSEDIAAN</span>
                    <strong>Cek tanggal</strong>
                  </div>
                </div>
                <p className={styles.fleetCardNote}>
                  Detail unit dan layanan dikonfirmasi sebelum pemesanan.
                </p>
                <a
                  className={styles.fleetCardButton}
                  href={banjarmasinBookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Tanyakan harga dan ketersediaan ${vehicle.name} melalui WhatsApp`}
                >
                  Pesan via WhatsApp <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
        <p className={styles.configurationNote}>
          Ketersediaan armada dapat berbeda menurut tanggal dan jenis layanan.
          Konfirmasikan detail unit kepada tim sebelum pemesanan.
        </p>
      </section>

      <PageCta
        title="Ceritakan siapa saja yang ikut."
        description="Sertakan tanggal, tujuan, jumlah penumpang, dan barang bawaan agar tim dapat membantu mencocokkan kendaraan."
        message="Halo Vicky Rentcar Banjarmasin, saya ingin konsultasi pilihan armada. Tanggal: __. Tujuan: __. Jumlah penumpang: __."
      />
    </main>
  );
}

export function BanjarmasinGalleryPage() {
  return (
    <main className={styles.subpage}>
      <PageMasthead
        eyebrow="Dokumentasi visual"
        title="Galeri armada Banjarmasin."
        description="Lihat dokumentasi kendaraan Vicky Rentcar. Foto menjadi referensi visual; model dan ketersediaan unit untuk tanggal perjalanan perlu dikonfirmasi kepada tim."
        image="/kalimantan/kalimantan-hero.webp"
        imageAlt="Lanskap perjalanan Kalimantan dari koleksi visual VRN"
        caption="Dokumentasi armada Vicky Rentcar"
      />
      <section className={styles.editorialSection} aria-labelledby="gallery-title">
        <div className={styles.editorialHeading}>
          <div>
            <p className={styles.subpageKicker}>Arsip terbuka / 01</p>
            <h2 id="gallery-title">Dokumentasi kendaraan.</h2>
          </div>
          <p>
            Pilih foto untuk melihat koleksi kendaraan. Pastikan model dan
            ketersediaan unit Banjarmasin kepada tim sebelum pemesanan.
          </p>
        </div>
        <div className={styles.fleetPhotoGallery}>
          {banjarmasinGalleryImages.map(({ image, alt, caption }) => (
            <figure className={styles.galleryFigure} key={image}>
              <Image
                src={image}
                alt={alt}
                fill
                sizes="(max-width: 700px) 50vw, (max-width: 980px) 33vw, 25vw"
              />
              <figcaption>{caption}</figcaption>
            </figure>
          ))}
        </div>
        <Link className={styles.subpageTextLink} href="/banjarmasin/armada/">
          Lihat data armada Banjarmasin <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </section>
      <PageCta
        title="Punya pertanyaan tentang armada?"
        description="Ceritakan kebutuhan dan tanggal perjalanan untuk mengonfirmasi pilihan yang tersedia."
        message="Halo Vicky Rentcar Banjarmasin, saya ingin bertanya tentang dokumentasi dan ketersediaan armada."
      />
    </main>
  );
}

export function BanjarmasinFaqPage() {
  return (
    <main className={styles.subpage}>
      <PageMasthead
        eyebrow="Informasi sebelum berangkat"
        title="Pertanyaan penting, dijawab dengan jelas."
        description="Ringkasan informasi pemesanan, persyaratan, pilihan layanan, dan perjalanan bandara. Ketentuan yang belum tercantum perlu dikonfirmasi kepada tim."
        image="/kalimantan/bukan-cuma-soal-sampai-tujuan.webp"
        imageAlt="Visual perjalanan darat dari koleksi regional Vicky Rentcar"
        caption="Setiap perjalanan dimulai dengan rencana yang jelas"
      />
      <section className={styles.editorialSection} aria-labelledby="faq-title">
        <div className={styles.editorialHeading}>
          <div>
            <p className={styles.subpageKicker}>Panduan perjalanan / 01</p>
            <h2 id="faq-title">Sebelum menghubungi tim.</h2>
          </div>
          <p>
            Informasi operasional dapat berubah menurut tanggal dan kebutuhan.
            Konfirmasikan detail pemesanan sebelum perjalanan.
          </p>
        </div>
        <FAQList questions={generalQuestions} />
      </section>
      <PageCta
        title="Belum menemukan jawabannya?"
        description="Kirim pertanyaan dan detail perjalanan Anda. Tim akan membantu menjelaskan informasi yang belum tercantum."
        message="Halo Vicky Rentcar Banjarmasin, saya ingin bertanya tentang layanan. Pertanyaan saya: __."
      />
    </main>
  );
}

export function BanjarmasinServicesPage() {
  const services = [
    {
      number: "01",
      title: "Sewa Hiace Banjarmasin",
      description:
        "Pilihan kendaraan rombongan yang tercantum pada daftar armada lokal: Hiace Premio, 14–16 penumpang. Tanggal dan ketersediaan perlu dikonfirmasi.",
      href: servicePaths.hiace,
    },
    {
      number: "02",
      title: "Sewa Alphard Banjarmasin",
      description:
        "Halaman konsultasi kendaraan premium. Alphard belum tercantum pada daftar armada Banjarmasin sehingga ketersediaan unit lokal perlu dikonfigurasi dan dikonfirmasi.",
      href: servicePaths.alphard,
    },
    {
      number: "03",
      title: "Antar Jemput Bandara",
      description:
        "Informasi layanan menyebut antar jemput 24 jam ke dan dari Bandara Syamsudin Noor. Titik temu, tujuan, jadwal, serta cakupan di luar bandara dikonfirmasi.",
      href: servicePaths.airport,
    },
  ];
  return (
    <main className={styles.subpage}>
      <PageMasthead
        eyebrow="Layanan perjalanan"
        title="Perjalanan berbeda, perlu pengaturan berbeda."
        description="Pilih layanan yang paling dekat dengan agenda Anda. Tim akan membantu memeriksa detail rute, tanggal, persyaratan, dan ketersediaan sebelum pemesanan."
        image="/kalimantan/hero-section.webp"
        imageAlt="Visual perjalanan darat Kalimantan untuk pengenalan layanan"
        caption="Layanan Vicky Rentcar / Banjarmasin"
      />
      <section className={styles.editorialSection} aria-labelledby="services-title">
        <div className={styles.editorialHeading}>
          <div>
            <p className={styles.subpageKicker}>Pilih kebutuhan / 01</p>
            <h2 id="services-title">Mulai dari perjalanan Anda.</h2>
          </div>
          <p>
            Layanan dan cakupan spesifik mengikuti konfirmasi operasional.
            Detail yang belum tersedia ditandai agar tidak ada asumsi.
          </p>
        </div>
        <div className={styles.serviceEditorialGrid}>
          {services.map((service) => (
            <article className={styles.serviceEditorialItem} key={service.number}>
              <span>{service.number} / LAYANAN</span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <Link href={service.href}>
                Baca detail <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </section>
      <PageCta
        title="Bicarakan detail perjalanan."
        description="Kirim tanggal, lokasi penjemputan, tujuan, jumlah penumpang, serta jenis layanan yang Anda butuhkan."
        message="Halo Vicky Rentcar Banjarmasin, saya ingin berkonsultasi tentang layanan perjalanan."
      />
    </main>
  );
}

export function BanjarmasinHiacePage() {
  const questions = [
    {
      question: "Berapa kapasitas Hiace Premio yang tercantum?",
      answer:
        "Informasi armada Banjarmasin mencantumkan kapasitas 14–16 penumpang. Jumlah aktual yang nyaman dapat dipengaruhi bagasi; konfirmasikan konfigurasi kendaraan kepada tim.",
    },
    {
      question: "Apakah layanan ini termasuk sopir?",
      answer:
        "Jenis layanan dan ketentuan sopir untuk tanggal perjalanan Anda perlu dikonfirmasi langsung kepada tim.",
    },
    {
      question: "Bisakah Hiace digunakan untuk perjalanan ke luar Banjarmasin?",
      answer:
        "Cakupan rute di luar area yang telah dikonfirmasi: NEEDS_CONFIGURATION. Kirim titik jemput, seluruh tujuan, tanggal, dan perkiraan durasi untuk pemeriksaan tim.",
    },
  ];
  return (
    <main className={styles.subpage}>
      <PageMasthead
        eyebrow="Kendaraan rombongan"
        title="Sewa Hiace Banjarmasin, mulai dari rencana bersama."
        description="Hiace Premio tercantum pada daftar armada Banjarmasin dengan kapasitas 14–16 penumpang. Sampaikan jumlah peserta, barang bawaan, tujuan, dan tanggal untuk memeriksa pilihan serta ketersediaan."
        image="/kalimantan/armada/hiace-premio.webp"
        imageAlt="Hiace Premio, kendaraan rombongan yang tercantum untuk Banjarmasin"
        caption="Hiace Premio / aset kendaraan VRN"
      />
      <section className={styles.editorialSection} aria-labelledby="hiace-details">
        <div className={styles.editorialHeading}>
          <div>
            <p className={styles.subpageKicker}>Untuk perjalanan berkelompok / 01</p>
            <h2 id="hiace-details">Satu kendaraan untuk perjalanan bersama.</h2>
          </div>
          <p>
            Informasi armada lokal mencantumkan Hiace Premio untuk kebutuhan
            rombongan. Rute, layanan sopir, dan ketersediaan sesuai tanggal
            perjalanan harus dikonfirmasi terlebih dahulu.
          </p>
        </div>
        <div className={styles.serviceFacts}>
          <div className={styles.serviceFact}>
            <span>Model tercantum</span>
            <strong>Hiace Premio</strong>
          </div>
          <div className={styles.serviceFact}>
            <span>Kapasitas tercantum</span>
            <strong>14–16 penumpang</strong>
          </div>
          <div className={styles.serviceFact}>
            <span>Transmisi & fasilitas</span>
            <strong>NEEDS_CONFIGURATION</strong>
          </div>
        </div>
      </section>
      <section className={styles.editorialSection} aria-labelledby="hiace-faq">
        <div className={styles.editorialHeading}>
          <div>
            <p className={styles.subpageKicker}>Pertanyaan Hiace / 02</p>
            <h2 id="hiace-faq">Sebelum berangkat rombongan.</h2>
          </div>
          <p>Pastikan detail kendaraan dan perjalanan sesuai dengan kebutuhan kelompok Anda.</p>
        </div>
        <FAQList questions={questions} />
      </section>
      <PageCta
        title="Cek kebutuhan rombongan Anda."
        description="Sertakan tanggal, jumlah penumpang, barang bawaan, titik jemput, dan seluruh tujuan."
        message="Halo Vicky Rentcar Banjarmasin, saya ingin konsultasi sewa Hiace Premio. Tanggal: __. Jumlah penumpang: __. Bagasi: __. Titik jemput dan tujuan: __."
      />
    </main>
  );
}

export function BanjarmasinAlphardPage() {
  const questions = [
    {
      question: "Apakah unit Alphard tersedia di Banjarmasin?",
      answer:
        "Alphard belum tercantum pada daftar armada Banjarmasin yang tersedia di repository. Ketersediaan unit lokal: NEEDS_CONFIGURATION. Hubungi tim untuk konfirmasi sebelum membuat rencana pemesanan.",
    },
    {
      question: "Apakah foto di halaman ini menunjukkan unit Banjarmasin?",
      answer:
        "Tidak. Foto merupakan aset armada regional VRN dan hanya menjadi referensi visual model, bukan bukti unit Alphard tersedia di Banjarmasin.",
    },
    {
      question: "Apakah detail fasilitas dan transmisi tersedia?",
      answer:
        "Rincian fasilitas, transmisi, kapasitas aktual, dan ketentuan layanan Alphard Banjarmasin: NEEDS_CONFIGURATION. Minta konfirmasi tim untuk informasi yang sesuai dengan unit aktual.",
    },
  ];
  return (
    <main className={styles.subpage}>
      <PageMasthead
        eyebrow="Konsultasi kendaraan premium"
        title="Sewa Alphard Banjarmasin, konfirmasi unit lebih dahulu."
        description="Halaman khusus untuk konsultasi kebutuhan perjalanan dengan Alphard. Kendaraan ini belum tercantum pada daftar armada lokal Banjarmasin; foto yang digunakan adalah aset regional, bukan konfirmasi ketersediaan unit."
        image="/kalimantan/armada/Alphard.webp"
        imageAlt="Toyota Alphard dari aset armada regional VRN, bukan konfirmasi ketersediaan unit Banjarmasin"
        caption="Aset armada regional / unit Banjarmasin belum dikonfirmasi"
      />
      <section className={styles.editorialSection} aria-labelledby="alphard-details">
        <div className={styles.editorialHeading}>
          <div>
            <p className={styles.subpageKicker}>Kebutuhan premium / 01</p>
            <h2 id="alphard-details">Awali dengan konfirmasi operasional.</h2>
          </div>
          <p>
            Sampaikan agenda, tanggal, jumlah penumpang, dan tujuan. Tim dapat
            mengonfirmasi apakah unit serta layanan yang dibutuhkan tersedia
            untuk perjalanan Anda.
          </p>
        </div>
        <div className={styles.serviceFacts}>
          <div className={styles.serviceFact}>
            <span>Ketersediaan Banjarmasin</span>
            <strong>NEEDS_CONFIGURATION</strong>
          </div>
          <div className={styles.serviceFact}>
            <span>Kapasitas & transmisi</span>
            <strong>NEEDS_CONFIGURATION</strong>
          </div>
          <div className={styles.serviceFact}>
            <span>Fasilitas & layanan</span>
            <strong>NEEDS_CONFIGURATION</strong>
          </div>
        </div>
      </section>
      <section className={styles.editorialSection} aria-labelledby="alphard-faq">
        <div className={styles.editorialHeading}>
          <div>
            <p className={styles.subpageKicker}>Pertanyaan Alphard / 02</p>
            <h2 id="alphard-faq">Informasi yang perlu dipastikan.</h2>
          </div>
          <p>
            Informasi spesifik unit Banjarmasin belum tersedia. Jangan
            menganggap gambar regional sebagai bukti pemesanan.
          </p>
        </div>
        <FAQList questions={questions} />
      </section>
      <PageCta
        title="Tanyakan ketersediaan unit."
        description="Jelaskan agenda dan jadwal Anda agar tim dapat memeriksa apakah Alphard tersedia di Banjarmasin."
        message="Halo Vicky Rentcar Banjarmasin, saya ingin menanyakan ketersediaan sewa Alphard untuk tanggal __. Agenda dan tujuan: __."
      />
    </main>
  );
}

export function BanjarmasinAirportPage() {
  const questions = [
    {
      question: "Bandara mana yang dilayani?",
      answer:
        "Informasi layanan Banjarmasin menyebut antar jemput ke dan dari Bandara Syamsudin Noor.",
    },
    {
      question: "Apakah layanannya beroperasi 24 jam?",
      answer:
        "Data layanan Banjarmasin mencantumkan antar jemput 24 jam. Jadwal perjalanan dan ketersediaan kendaraan tetap dikonfirmasi oleh tim.",
    },
    {
      question: "Apakah semua wilayah setelah bandara termasuk cakupan?",
      answer:
        "Cakupan operasional dan tujuan di luar informasi yang tercantum: NEEDS_CONFIGURATION. Sampaikan alamat tujuan untuk diperiksa sebelum perjalanan.",
    },
    {
      question: "Informasi apa yang perlu dikirim untuk penjemputan?",
      answer:
        "Kirim nomor dan jadwal penerbangan, waktu kedatangan, jumlah penumpang, perkiraan bagasi, titik temu yang diinginkan, serta alamat tujuan.",
    },
  ];
  return (
    <main className={styles.subpage}>
      <PageMasthead
        eyebrow="Perjalanan bandara"
        title="Antar jemput Bandara Syamsudin Noor."
        description="Informasi layanan mencantumkan antar jemput 24 jam ke dan dari Bandara Syamsudin Noor. Konfirmasikan jadwal penerbangan, titik temu, tujuan akhir, serta ketersediaan sebelum perjalanan."
        image="/kalimantan/kalimantan-hero.webp"
        imageAlt="Pemandangan jalan Kalimantan untuk pengenalan layanan antar jemput bandara"
        caption="Cakupan yang tercantum / Bandara Syamsudin Noor"
      />
      <section className={styles.editorialSection} aria-labelledby="airport-details">
        <div className={styles.editorialHeading}>
          <div>
            <p className={styles.subpageKicker}>Sebelum dijemput / 01</p>
            <h2 id="airport-details">Bagikan detail penerbangan dan tujuan.</h2>
          </div>
          <p>
            Informasi ini membantu tim mengoordinasikan jadwal perjalanan.
            Layanan beroperasi sesuai ketersediaan yang dikonfirmasi.
          </p>
        </div>
        <div className={styles.serviceFacts}>
          <div className={styles.serviceFact}>
            <span>Titik layanan tercantum</span>
            <strong>Ke dan dari Bandara Syamsudin Noor</strong>
          </div>
          <div className={styles.serviceFact}>
            <span>Jam operasional tercantum</span>
            <strong>24 jam</strong>
          </div>
          <div className={styles.serviceFact}>
            <span>Cakupan di luar bandara</span>
            <strong>NEEDS_CONFIGURATION</strong>
          </div>
        </div>
      </section>
      <section className={styles.editorialSection} aria-labelledby="airport-faq">
        <div className={styles.editorialHeading}>
          <div>
            <p className={styles.subpageKicker}>FAQ bandara / 02</p>
            <h2 id="airport-faq">Atur titik temu sejak awal.</h2>
          </div>
          <p>
            Rute selain ke dan dari Bandara Syamsudin Noor tidak diasumsikan
            termasuk layanan sebelum dikonfirmasi.
          </p>
        </div>
        <FAQList questions={questions} />
      </section>
      <PageCta
        title="Bagikan jadwal penerbangan Anda."
        description="Sertakan nomor penerbangan, waktu tiba atau berangkat, jumlah penumpang, bagasi, serta alamat tujuan."
        message="Halo Vicky Rentcar Banjarmasin, saya ingin konsultasi antar jemput Bandara Syamsudin Noor. Jadwal/nomor penerbangan: __. Penumpang dan bagasi: __. Alamat tujuan: __."
      />
    </main>
  );
}
