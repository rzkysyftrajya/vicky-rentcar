import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  MapPin,
  Plane,
  Users,
} from "lucide-react";
import { banjarmasinVehicles } from "@/data/knowledge/vehicles";
import { banjarmasinBookingUrl } from "./banjarmasin-links";
import styles from "./banjarmasin.module.css";

const services = [
  {
    index: "01",
    title: "Dengan sopir",
    description:
      "Cocok untuk Anda yang ingin fokus pada agenda tanpa harus menyetir sendiri. Ceritakan tujuan, lama pemakaian, dan titik jemput agar tim dapat membantu mengatur perjalanan bersama sopir.",
    icon: BriefcaseBusiness,
  },
  {
    index: "02",
    title: "Lepas kunci",
    description:
      "Atur waktu dan rute perjalanan Anda dengan lebih leluasa. Pilihan kendaraan serta persyaratan sewa lepas kunci dikonfirmasi terlebih dahulu sebelum pemesanan.",
    icon: ArrowUpRight,
  },
  {
    index: "03",
    title: "Antar jemput bandara",
    description:
      "Perjalanan tersedia ke atau dari Bandara Syamsudin Noor, termasuk layanan 24 jam. Bagikan jadwal penerbangan, jumlah penumpang, dan tujuan akhir untuk mengonfirmasi penjemputan.",
    icon: Plane,
  },
  {
    index: "04",
    title: "Wisata & keluarga",
    description:
      "Susun perjalanan wisata ke Pasar Terapung atau agenda keluarga di Banjarmasin. Sampaikan daftar tujuan dan rencana waktunya agar rute dapat dibicarakan bersama tim.",
    icon: Users,
  },
];

const tripIdeas = [
  {
    number: "01",
    title: "Antar jemput bandara",
    description:
      "Mulai perjalanan dari Bandara Syamsudin Noor menuju hotel, rumah, atau lokasi kegiatan. Untuk penjemputan, sampaikan informasi penerbangan agar jadwal dan titik temu bisa dikonfirmasi.",
    details: ["Nomor dan jadwal penerbangan", "Jumlah penumpang", "Alamat atau titik tujuan"],
  },
  {
    number: "02",
    title: "Wisata Pasar Terapung",
    description:
      "Rencanakan perjalanan wisata bersama keluarga dengan sopir lokal. Bicarakan waktu berangkat, titik jemput, serta tempat lain yang ingin dikunjungi dalam perjalanan.",
    details: ["Titik penjemputan", "Daftar tujuan wisata", "Perkiraan durasi perjalanan"],
  },
  {
    number: "03",
    title: "Agenda kerja & perjalanan rombongan",
    description:
      "Atur kunjungan kerja atau perjalanan bersama rombongan dengan menyampaikan susunan agenda sejak awal. Informasi ini membantu tim mencocokkan kebutuhan kendaraan dan rute.",
    details: ["Jadwal dan urutan lokasi", "Jumlah peserta dan bagasi", "Kebutuhan sopir atau lepas kunci"],
  },
];

const discoveryPages = [
  {
    number: "01",
    category: "Pilihan kendaraan",
    title: "Armada Banjarmasin",
    description:
      "Kenali model kendaraan yang tercantum dan tanyakan ketersediaannya untuk tanggal perjalanan Anda.",
    href: "/banjarmasin/armada/",
    image: "/armada/innova-reborn.webp",
    imageAlt: "Innova Reborn dari daftar armada Banjarmasin",
  },
  {
    number: "02",
    category: "Dokumentasi visual",
    title: "Galeri kendaraan & perjalanan",
    description:
      "Jelajahi koleksi visual kendaraan dan perjalanan regional dengan keterangan yang transparan.",
    href: "/banjarmasin/galeri/",
    image: "/kalimantan/kalimantan-road.webp",
    imageAlt: "Visual perjalanan darat dari koleksi regional Kalimantan",
  },
  {
    number: "03",
    category: "Layanan perjalanan",
    title: "Semua layanan",
    description:
      "Temukan layanan yang tersedia dan buka detail untuk kebutuhan perjalanan Anda.",
    href: "/banjarmasin/layanan/",
    image: "/kalimantan/hero-section.webp",
    imageAlt: "Visual perjalanan regional Kalimantan",
  },
  {
    number: "04",
    category: "Sebelum berangkat",
    title: "FAQ rental mobil",
    description:
      "Baca jawaban seputar pemesanan, layanan, dan informasi yang perlu dikonfirmasi.",
    href: "/banjarmasin/faq/",
    image: "/kalimantan/buka-laptop.webp",
    imageAlt: "Visual laptop dari koleksi regional VRN",
  },
  {
    number: "05",
    category: "Panduan lokal",
    title: "Jelajahi Banjarmasin",
    description:
      "Kenali kuliner, destinasi, budaya, dan wilayah lewat panduan dengan sumber yang jelas.",
    href: "/banjarmasin/jelajahi/",
    image: "/kalimantan/bukan-cuma-soal-sampai-tujuan.webp",
    imageAlt: "Visual perjalanan Kalimantan dari koleksi regional VRN",
  },
  {
    number: "06",
    category: "Perjalanan rombongan",
    title: "Sewa Hiace",
    description:
      "Lihat informasi Hiace Premio untuk rombongan dan konsultasikan tanggal serta ketersediaannya.",
    href: "/banjarmasin/layanan/sewa-hiace-banjarmasin/",
    image: "/kalimantan/armada/hiace-premio.webp",
    imageAlt: "Hiace Premio dari aset armada regional VRN",
  },
  {
    number: "07",
    category: "Konsultasi kendaraan premium",
    title: "Sewa Alphard",
    description:
      "Buka halaman konsultasi Alphard. Ketersediaan unit di Banjarmasin perlu dikonfirmasi.",
    href: "/banjarmasin/layanan/sewa-alphard-banjarmasin/",
    image: "/kalimantan/armada/Alphard.webp",
    imageAlt: "Alphard dari aset armada regional VRN",
  },
  {
    number: "08",
    category: "Perjalanan bandara",
    title: "Antar jemput bandara",
    description:
      "Pelajari informasi layanan Bandara Syamsudin Noor dan detail yang perlu disiapkan.",
    href: "/banjarmasin/layanan/antar-jemput-bandara/",
    image: "/kalimantan/kalimantan-hero.webp",
    imageAlt: "Visual perjalanan Kalimantan dari koleksi regional VRN",
  },
];

const homeGuideLinks = [
  {
    number: "01",
    title: "Kuliner dan makanan khas",
    description:
      "Kenali hidangan Banjar dan asal daerahnya, dengan catatan yang membedakan fakta kuliner dari rekomendasi tempat makan.",
    href: "/banjarmasin/jelajahi/kuliner/",
    label: "Baca panduan kuliner",
  },
  {
    number: "02",
    title: "Hotel dan penginapan",
    description:
      "Lihat referensi akomodasi dari direktori pemerintah kota; status operasional dan ketersediaan perlu dikonfirmasi.",
    href: "/banjarmasin/jelajahi/hotel/",
    label: "Lihat referensi hotel",
  },
  {
    number: "03",
    title: "Destinasi dan wilayah sekitar",
    description:
      "Jelajahi catatan destinasi dengan batas wilayah administratif yang jelas antara Banjarmasin dan daerah sekitarnya.",
    href: "/banjarmasin/jelajahi/destinasi/",
    label: "Jelajahi destinasi",
  },
  {
    number: "04",
    title: "Budaya Banjar dan Sasirangan",
    description:
      "Kenali budaya dan kain tradisional Kalimantan Selatan melalui informasi yang bersumber.",
    href: "/banjarmasin/jelajahi/budaya/",
    label: "Kenali budaya lokal",
  },
];

const questions = [
  {
    question: "Apakah bisa sewa mobil untuk wisata Pasar Terapung?",
    answer:
      "Ya, perjalanan ke Pasar Terapung tersedia dengan sopir lokal berpengalaman. Sampaikan titik jemput, tanggal, jumlah penumpang, dan tujuan lain yang ingin dikunjungi. Tim akan membantu mengonfirmasi rencana perjalanan serta ketersediaannya.",
  },
  {
    question: "Apakah tersedia antar jemput bandara?",
    answer:
      "Tersedia antar jemput 24 jam ke atau dari Bandara Syamsudin Noor. Untuk membantu mengatur penjemputan, kirim jadwal atau nomor penerbangan, jumlah penumpang, banyaknya bagasi, serta alamat tujuan.",
  },
  {
    question: "Mobil apa saja yang tersedia?",
    answer:
      "Pilihan armada yang tercantum meliputi Avanza, Innova Reborn, dan Hiace Premio. Ketersediaan dapat berbeda sesuai tanggal perjalanan. Sampaikan jumlah penumpang dan bagasi agar tim dapat membantu memilih kendaraan yang sesuai.",
  },
  {
    question: "Apa yang perlu disiapkan saat meminta pemesanan?",
    answer:
      "Siapkan tanggal dan jam perjalanan, titik penjemputan, tujuan, jumlah penumpang, serta jenis layanan yang diinginkan. Untuk perjalanan dari bandara, sertakan juga jadwal penerbangan dan alamat tujuan.",
  },
  {
    question: "Apakah tersedia sewa mobil lepas kunci?",
    answer:
      "Layanan lepas kunci dapat ditanyakan. Persyaratan dan ketersediaan kendaraan perlu dikonfirmasi langsung kepada tim sebelum pemesanan, sehingga Anda dapat mengetahui ketentuan yang berlaku untuk rencana perjalanan Anda.",
  },
  {
    question: "Bisakah kendaraan digunakan untuk beberapa tujuan?",
    answer:
      "Anda dapat menyampaikan beberapa tujuan sekaligus saat berkonsultasi. Berikan urutan lokasi dan perkiraan jadwal agar tim bisa membicarakan rute, durasi, serta ketersediaan layanan yang sesuai.",
  },
];

function Content({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`${styles.scrollReveal}${className ? ` ${className}` : ""}`}>
      {children}
    </div>
  );
}

export default function BanjarmasinExperience() {
  return (
    <main className={styles.content}>
      <section className={styles.hero} aria-labelledby="banjarmasin-title">
        <Image
          className={styles.heroImage}
          src="/kalimantan/kalimantan-hero.webp"
          alt="Mobil keluarga melintasi jalan di lanskap Kalimantan"
          fill
          priority
          sizes="100vw"
        />
        <div className={styles.heroShade} />
        <div className={styles.heroGrid} aria-hidden="true" />
        <div className={styles.heroContent}>
          <p className={styles.heroEyebrow}>
            <span /> Rental mobil <i>·</i> Kalimantan Selatan
          </p>
          <h1 id="banjarmasin-title">
            Berangkat dengan nyaman.
            <em>Banjarmasin, kami siap.</em>
          </h1>
          <div className={styles.heroBottom}>
            <p>
              Rental mobil untuk agenda bisnis, perjalanan keluarga, wisata,
              dan antar jemput Bandara Syamsudin Noor.
            </p>
            <a className={styles.primaryButton} href={banjarmasinBookingUrl} target="_blank" rel="noopener noreferrer">
              Tanya ketersediaan <ArrowRight size={17} aria-hidden="true" />
            </a>
          </div>
          <a className={styles.scrollCue} href="#layanan" aria-label="Lihat layanan">
            <ArrowDown size={17} aria-hidden="true" />
          </a>
        </div>
        <div className={styles.heroStamp}>
          <MapPin size={15} aria-hidden="true" />
          <span>BANJARMASIN</span>
          <i />
          <span>KALSEL</span>
        </div>
      </section>

      <div className={styles.marquee} aria-label="Layanan Vicky Rentcar Banjarmasin">
        <div className={styles.marqueeTrack}>
          {[0, 1].map((copy) => (
            <div className={styles.marqueeSet} key={copy} aria-hidden={copy === 1}>
              <span>Dengan sopir</span><b>✳</b><span>Lepas kunci</span><b>✳</b>
              <span>Antar jemput bandara</span><b>✳</b><span>Wisata & keluarga</span><b>✳</b>
            </div>
          ))}
        </div>
      </div>

      <section className={`${styles.editorialSection} ${styles.homeDiscovery}`} aria-labelledby="discovery-title">
        <div className={styles.homeDiscoveryHeading}>
          <div>
            <p className={styles.subpageKicker}>Jelajahi / Banjarmasin</p>
            <h2 id="discovery-title">Semua yang Anda cari, lebih mudah ditemukan.</h2>
          </div>
          <p>
            Pilih halaman untuk mengenal armada, melihat galeri, membaca panduan
            lokal, atau menemukan layanan yang sesuai dengan rencana perjalanan.
          </p>
        </div>
        <nav className={styles.homeDiscoveryGrid} aria-label="Jelajahi halaman Banjarmasin">
          {discoveryPages.map(({ number, category, title, description, href, image, imageAlt }) => (
            <Link className={styles.homeDiscoveryCard} href={href} key={href}>
              <div className={styles.homeDiscoveryImage}>
                <Image src={image} alt={imageAlt} fill sizes="(max-width: 700px) 50vw, (max-width: 1100px) 33vw, 25vw" />
                <span>{number}</span>
              </div>
              <div className={styles.homeDiscoveryCopy}>
                <p>{category}</p>
                <h3>{title}</h3>
                <span>{description}</span>
                <span className={styles.homeDiscoveryAction}>
                  Buka halaman <ArrowUpRight size={15} aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </nav>
        <div className={styles.knowledgeSectionHeading}>
          <div>
            <p className={styles.subpageKicker}>Panduan lokal</p>
            <h2>Panduan Banjarmasin, mulai dari yang ingin Anda tahu.</h2>
          </div>
          <Link href="/banjarmasin/jelajahi/">
            Semua panduan <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
        <nav className={styles.knowledgeLinkGrid} aria-label="Panduan lokal Banjarmasin">
          {homeGuideLinks.map(({ number, title, description, href, label }) => (
            <Link className={styles.knowledgeLinkCard} href={href} key={href}>
              <span>{number} / PANDUAN LOKAL</span>
              <h2>{title}</h2>
              <p>{description}</p>
              <strong>
                {label} <ArrowRight size={15} aria-hidden="true" />
              </strong>
            </Link>
          ))}
        </nav>
      </section>

      <section className={styles.intro}>
        <Content className={styles.sectionIndex}>
          <span>01</span><small>LAYANAN</small>
        </Content>
        <Content className={styles.introTitle}>
          <p className={styles.sectionLabel}>VICKY RENTCAR BANJARMASIN</p>
          <h2>
            Perjalanan Anda.
            <br />
            <em>Ritme Anda.</em>
          </h2>
        </Content>
        <Content className={styles.introCopy}>
          <p>
            Banjarmasin menjadi titik awal untuk berbagai agenda: menjemput
            keluarga dari bandara, bertemu klien, mengunjungi Pasar Terapung,
            atau melanjutkan perjalanan ke beberapa lokasi dalam satu hari.
            Setiap rencana membutuhkan kendaraan dan pengaturan yang berbeda.
          </p>
          <p>
            Vicky Rentcar Banjarmasin membantu Anda membicarakan pilihan mobil,
            layanan dengan sopir atau lepas kunci, serta rincian perjalanan
            sebelum pemesanan dikonfirmasi.
          </p>
          <a className={styles.textLink} href="#armada">
            Temukan kendaraan <ArrowRight size={16} aria-hidden="true" />
          </a>
        </Content>
      </section>

      <section
        className={styles.services}
        id="layanan"
        aria-label="Pilihan layanan rental mobil"
      >
        <div className={styles.servicesHeading}>
          <Content>
            <p className={styles.sectionLabel}>Satu kota, banyak kemungkinan</p>
            <h2>
              Dibuat untuk
              <br />
              <span>cara Anda bepergian.</span>
            </h2>
            <p className={styles.servicesLead}>
              Tidak semua perjalanan membutuhkan pengaturan yang sama. Pilih
              layanan berdasarkan agenda, jumlah orang yang ikut, dan seberapa
              fleksibel Anda ingin mengatur perjalanan.
            </p>
          </Content>
        </div>
        <div className={styles.serviceGrid}>
          {services.map(({ index, title, description, icon: Icon }) => (
            <Content className={styles.serviceCard} key={index}>
              <div className={styles.serviceMeta}>
                <span>{index}</span>
                <Icon size={20} strokeWidth={1.6} aria-hidden="true" />
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
              <a href={banjarmasinBookingUrl} target="_blank" rel="noopener noreferrer" aria-label={`Tanya layanan ${title}`}>
                <ArrowUpRight size={19} aria-hidden="true" />
              </a>
            </Content>
          ))}
        </div>
      </section>

      <section className={styles.fleet} id="armada">
        <Content className={styles.fleetHeading}>
          <div>
            <p className={styles.sectionLabel}>Kenali pilihan kendaraan</p>
            <h2>
              Pilih yang pas.
              <br />
              <span>Berangkat lebih lega.</span>
            </h2>
          </div>
          <p>
            Pilihan untuk perjalanan pribadi hingga rombongan. Kapasitas yang
            tercantum merupakan gambaran umum; kenyamanan juga dipengaruhi
            jumlah barang bawaan dan kebutuhan perjalanan. Tanyakan ketersediaan
            armada untuk tanggal Anda sebelum menentukan pilihan.
          </p>
        </Content>
        <div className={styles.vehicleGrid}>
          {banjarmasinVehicles.map((vehicle, i) => (
            <Content className={styles.vehicleCard} key={vehicle.name}>
              <div className={styles.vehicleImage}>
                <Image src={vehicle.image} alt={vehicle.alt} fill sizes="(max-width: 760px) 100vw, 33vw" />
                <span>0{i + 1}</span>
              </div>
              <div className={styles.vehicleInfo}>
                <div>
                  <h3>{vehicle.name}</h3>
                  <p>{vehicle.highlights[0]} · {vehicle.capacity_label}</p>
                  <p className={styles.vehicleFit}>{vehicle.usage}</p>
                </div>
                <a href={banjarmasinBookingUrl} target="_blank" rel="noopener noreferrer" aria-label={`Tanya ketersediaan ${vehicle.name}`}>
                  <ArrowUpRight size={18} aria-hidden="true" />
                </a>
              </div>
            </Content>
          ))}
        </div>
      </section>

      <section className={styles.editorialSection} aria-labelledby="home-gallery-title">
        <div className={styles.editorialHeading}>
          <div>
            <p className={styles.subpageKicker}>Arsip visual / Banjarmasin</p>
            <h2 id="home-gallery-title">Kenali kendaraan sebelum memilih.</h2>
          </div>
          <div>
            <p>
              Jelajahi aset kendaraan dan visual regional yang tersedia. Foto
              interior serta dokumentasi perjalanan khusus Banjarmasin belum
              tersedia.
            </p>
            <Link className={styles.subpageTextLink} href="/banjarmasin/galeri/">
              Buka galeri <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className={styles.editorialGallery}>
          <figure className={styles.galleryFigure}>
            <Image
              src="/kalimantan/armada/hiace-premio.webp"
              alt="Hiace Premio dari aset armada VRN"
              fill
              sizes="(max-width: 700px) 100vw, 60vw"
            />
            <figcaption>Hiace Premio / armada rombongan</figcaption>
          </figure>
          <figure className={styles.galleryFigure}>
            <Image
              src="/armada/toyota-all-new-avanza.webp"
              alt="Toyota Avanza dari daftar armada Banjarmasin"
              fill
              sizes="(max-width: 700px) 100vw, 40vw"
            />
            <figcaption>Toyota Avanza / pilihan kendaraan</figcaption>
          </figure>
          <figure className={styles.galleryFigure}>
            <Image
              src="/kalimantan/kalimantan-road.webp"
              alt="Visual jalan di Kalimantan dari koleksi regional VRN"
              fill
              sizes="(max-width: 700px) 100vw, 40vw"
            />
            <figcaption>Visual perjalanan / Kalimantan</figcaption>
          </figure>
        </div>
        <p className={styles.configurationNote}>
          Foto interior, dokumentasi perjalanan Banjarmasin, dan foto pelanggan
          berizin: NEEDS_CONFIGURATION.
        </p>
      </section>

      <section className={styles.area} id="area">
        <Content className={styles.areaVisual}>
          <Image
            src="/kalimantan/bukan-cuma-soal-sampai-tujuan.webp"
            alt="Perjalanan dengan mobil dan pemandangan alam Kalimantan"
            fill
            sizes="(max-width: 900px) 100vw, 50vw"
          />
          <div className={styles.areaOverlay}>
            <span>01 / BANJARMASIN</span>
            <strong>Kota tujuan,<br />perjalanan nyaman.</strong>
          </div>
        </Content>
        <Content className={styles.areaCopy}>
          <p className={styles.sectionLabel}>Dari bandara sampai tujuan</p>
          <h2>
            Banjarmasin,
            <br />
            <em>lebih mudah dijelajahi.</em>
          </h2>
          <p>
            Atur perjalanan ke pusat kota, Bandara Syamsudin Noor, Pasar
            Terapung, atau tujuan lain di sekitar Banjarmasin. Untuk perjalanan
            bandara, sampaikan jadwal penerbangan dan alamat tujuan. Untuk
            wisata atau agenda kerja, berikan urutan lokasi serta perkiraan
            waktunya.
          </p>
          <p>
            Rencana perjalanan dapat dibicarakan sejak awal, termasuk titik
            penjemputan, jumlah penumpang, dan pilihan kendaraan. Rincian rute,
            durasi, serta ketersediaan layanan dikonfirmasi sebelum Anda
            melanjutkan pemesanan.
          </p>
          <a className={styles.outlineButton} href={banjarmasinBookingUrl} target="_blank" rel="noopener noreferrer">
            Ceritakan tujuan Anda <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <Link className={styles.subpageTextLink} href="/banjarmasin/jelajahi/">
            Baca panduan lokal Banjarmasin <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </Content>
      </section>

      <section className={styles.tripPlanning} aria-labelledby="trip-planning-title">
        <Content className={styles.tripPlanningHeading}>
          <div>
            <p className={styles.sectionLabel}>Rencana perjalanan</p>
            <h2 id="trip-planning-title">
              Mulai dari tujuan.
              <br />
              <span>Kami bantu siapkan perjalanannya.</span>
            </h2>
          </div>
          <p>
            Detail yang Anda bagikan membantu tim memahami kebutuhan dengan
            lebih tepat. Berikut beberapa jenis perjalanan yang bisa
            dikonsultasikan bersama Vicky Rentcar Banjarmasin.
          </p>
        </Content>
        <div className={styles.tripGrid}>
          {tripIdeas.map(({ number, title, description, details }) => (
            <Content className={styles.tripCard} key={number}>
              <span className={styles.tripNumber}>{number} / PERJALANAN</span>
              <h3>{title}</h3>
              <p>{description}</p>
              <ul>
                {details.map((detail) => <li key={detail}>{detail}</li>)}
              </ul>
            </Content>
          ))}
        </div>
      </section>

      <section className={styles.process}>
        <Content className={styles.processHeading}>
          <p className={styles.sectionLabel}>Mudah dimulai</p>
          <h2>
            Rencana jelas.
            <br />
            <em>Perjalanan tenang.</em>
          </h2>
        </Content>
        <div className={styles.processGrid}>
          {[
            ["01", "Ceritakan rencana", "Bagikan tanggal, jam, titik jemput, tujuan, dan jumlah orang yang ikut."],
            ["02", "Pilih layanan", "Tentukan apakah Anda membutuhkan sopir atau ingin menanyakan layanan lepas kunci."],
            ["03", "Cocokkan kendaraan", "Pilih armada berdasarkan jumlah penumpang, bagasi, dan rencana perjalanan."],
            ["04", "Konfirmasi pemesanan", "Pastikan jadwal, rute, dan ketentuan layanan bersama tim."],
          ].map(([number, title, description]) => (
            <Content className={styles.processCard} key={number}>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </Content>
          ))}
        </div>
        <div className={styles.bookingNote}>
          <div>
            <p className={styles.sectionLabel}>Agar konsultasi lebih cepat</p>
            <h3>Siapkan detail perjalanan Anda.</h3>
            <p>
              Kirim informasi dasar ini melalui WhatsApp. Tim dapat
              menindaklanjuti kebutuhan Anda dan memberi tahu detail lain yang
              perlu dilengkapi.
            </p>
          </div>
          <ul>
            <li>Tanggal dan waktu mulai perjalanan</li>
            <li>Titik jemput dan semua tujuan</li>
            <li>Jumlah penumpang serta barang bawaan</li>
            <li>Pilihan layanan dan jenis kendaraan</li>
          </ul>
          <a className={styles.outlineButton} href={banjarmasinBookingUrl} target="_blank" rel="noopener noreferrer">
            Kirim rencana perjalanan <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </section>

      <section className={styles.faq} id="faq">
        <Content className={styles.faqHeading}>
          <p className={styles.sectionLabel}>Ada yang ingin ditanyakan?</p>
          <h2>
            Sebelum
            <br />
            <em>berangkat.</em>
          </h2>
          <a className={styles.textLink} href={banjarmasinBookingUrl} target="_blank" rel="noopener noreferrer">
            Hubungi tim kami <ArrowRight size={16} aria-hidden="true" />
          </a>
        </Content>
        <div className={styles.faqList}>
          {questions.map(({ question, answer }) => (
            <details key={question}>
              <summary>{question}<span aria-hidden="true">+</span></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className={styles.closing}>
        <Image
          src="/kalimantan/kalimantan-hero.webp"
          alt=""
          fill
          sizes="100vw"
          aria-hidden="true"
        />
        <div className={styles.closingShade} />
        <Content className={styles.closingContent}>
          <p>VICKY RENTCAR BANJARMASIN</p>
          <h2>
            Kota berikutnya,
            <br />
            <em>dimulai di sini.</em>
          </h2>
          <a className={styles.primaryButton} href={banjarmasinBookingUrl} target="_blank" rel="noopener noreferrer">
            Pesan via WhatsApp <ArrowRight size={17} aria-hidden="true" />
          </a>
        </Content>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerAbout}>
          <a className={styles.footerBrand} href="/banjarmasin/">
            VICKY RENTCAR <strong>BANJARMASIN</strong>
          </a>
          <p>
            Rental mobil untuk agenda bisnis, perjalanan keluarga, wisata, dan
            antar jemput Bandara Syamsudin Noor. Hubungi tim untuk
            mendiskusikan kebutuhan perjalanan Anda.
          </p>
        </div>
        <div className={styles.footerLinks}>
          <h2>Informasi</h2>
          <Link href="/banjarmasin/layanan/">Layanan rental</Link>
          <Link href="/banjarmasin/armada/">Pilihan armada</Link>
          <Link href="/banjarmasin/galeri/">Galeri kendaraan</Link>
          <Link href="/banjarmasin/faq/">Pertanyaan umum</Link>
          <Link href="/banjarmasin/jelajahi/">Panduan lokal Banjarmasin</Link>
        </div>
        <div className={styles.footerContact}>
          <h2>Hubungi kami</h2>
          <p>Konfirmasikan jadwal, rute, ketentuan layanan, dan ketersediaan armada.</p>
          <a href={banjarmasinBookingUrl} target="_blank" rel="noopener noreferrer">
            WhatsApp · +62 823-6338-9893 <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
        <div className={styles.footerBottom}>
          <span>© {new Date().getFullYear()} PT. Vicky Rentcar Nusantara</span>
          <span>VICKY RENTCAR BANJARMASIN</span>
        </div>
      </footer>
    </main>
  );
}
