import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { KnowledgePageDefinition } from "./knowledge-pages";
import { queryKnowledgeBase } from "@/data/knowledge/query";
import { knowledgePages } from "./knowledge-pages";
import { banjarmasinBookingUrl } from "../banjarmasin-links";
import styles from "../banjarmasin.module.css";

const hubLinks = [
  {
    number: "01",
    title: "Kuliner dan makanan khas",
    description:
      "Kenali hidangan Banjar dan bedakan asal kuliner Banjarmasin dari daerah lain di Kalimantan Selatan.",
    href: "/banjarmasin/jelajahi/kuliner/",
    label: "Baca panduan kuliner",
  },
  {
    number: "02",
    title: "Restoran dan wisata kuliner",
    description:
      "Lihat entri direktori pemerintah kota dengan alamat tercatat serta peringatan untuk mengonfirmasi status buka.",
    href: "/banjarmasin/jelajahi/kuliner/restoran/",
    label: "Lihat catatan direktori",
  },
  {
    number: "03",
    title: "Hotel dan penginapan",
    description:
      "Referensi SI-KUNTAW dengan kategori dan kontak yang tercantum; fasilitas dan kamar tidak diasumsikan.",
    href: "/banjarmasin/jelajahi/hotel/",
    label: "Lihat referensi akomodasi",
  },
  {
    number: "04",
    title: "Destinasi dan wilayah sekitar",
    description:
      "Bedakan lokasi di Kota Banjarmasin dari tujuan di Kabupaten Banjar dan wilayah Banjar Bakula.",
    href: "/banjarmasin/jelajahi/destinasi/",
    label: "Jelajahi destinasi",
  },
  {
    number: "05",
    title: "Sungai dan sejarah kota",
    description:
      "Catatan tentang ruang sungai, museum, dan warisan sejarah berdasarkan sumber pariwisata.",
    href: "/banjarmasin/jelajahi/atraksi/",
    label: "Baca catatan atraksi",
  },
  {
    number: "06",
    title: "Budaya dan Sasirangan",
    description:
      "Mengenal teknik kain tradisional dan kawasan budaya tanpa mengarang daftar toko atau pengrajin.",
    href: "/banjarmasin/jelajahi/budaya/",
    label: "Kenali budaya lokal",
  },
  {
    number: "07",
    title: "Kawasan dan kecamatan",
    description:
      "Lima kecamatan Banjarmasin dan wilayah Banjar Bakula dalam konteks administratif yang tepat.",
    href: "/banjarmasin/jelajahi/kawasan/",
    label: "Lihat panduan wilayah",
  },
  {
    number: "08",
    title: "Belanja kain lokal",
    description:
      "Kenali Sasirangan dan lihat status direktori toko yang masih menunggu verifikasi.",
    href: "/banjarmasin/jelajahi/belanja/",
    label: "Lihat status belanja",
  },
  {
    number: "09",
    title: "Itinerary dan kedai kopi",
    description:
      "Topik rencana perjalanan dan kedai kopi menunggu pemeriksaan jadwal, akses, dan status usaha.",
    href: "/banjarmasin/jelajahi/itinerary/",
    label: "Lihat status konten",
  },
  {
    number: "10",
    title: "Pusat perbelanjaan",
    description:
      "Direktori pusat belanja belum disusun sebelum lokasi dan status operasional terverifikasi.",
    href: "/banjarmasin/jelajahi/pusat-perbelanjaan/",
    label: "Lihat status direktori",
  },
];

function Breadcrumb({ current }: { current: string }) {
  return (
    <nav className={styles.knowledgeBreadcrumb} aria-label="Breadcrumb">
      <Link href="/banjarmasin/">Banjarmasin</Link>
      <span aria-hidden="true">/</span>
      <Link href="/banjarmasin/jelajahi/">Jelajahi</Link>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{current}</span>
    </nav>
  );
}

function KnowledgeHero({
  eyebrow,
  title,
  description,
  current,
}: {
  eyebrow: string;
  title: string;
  description: string;
  current?: string;
}) {
  return (
    <header className={styles.knowledgeHero}>
      <div className={styles.knowledgeHeroCopy}>
        <Breadcrumb current={current ?? "Panduan lokal"} />
        <p className={styles.subpageKicker}>Vicky Rentcar / Banjarmasin / {eyebrow}</p>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      <div className={styles.knowledgeHeroMark} aria-hidden="true">
        <span>LOKAL</span>
        <strong>01</strong>
        <i>SUMBER · KONTEKS · PERJALANAN</i>
      </div>
    </header>
  );
}

function KnowledgeCard({
  item,
}: {
  item: ReturnType<typeof queryKnowledgeBase>[number];
}) {
  const statusLabel =
    item.verification_status === "VERIFIED"
      ? "Fakta bersumber"
      : item.verification_status === "SOURCE_LISTED"
        ? "Tercantum di sumber"
        : item.verification_status === "NEEDS_CONTENT" ||
            item.verification_status === "DRAFT"
          ? "Konten belum tersedia"
          : "Perlu konfirmasi";

  return (
    <article className={styles.knowledgeItem}>
      <div className={styles.knowledgeItemHeader}>
        <span>{item.category.replace("-", " ")}</span>
        <span className={styles.knowledgeStatus}>{statusLabel}</span>
      </div>
      <h2>{item.name}</h2>
      <p>{item.description}</p>
      {item.address && (
        <p className={styles.knowledgeAddress}>
          <strong>Alamat pada sumber:</strong> {item.address}
        </p>
      )}
      {item.details.length > 0 && (
        <dl className={styles.knowledgeDetails}>
          {item.details.map(({ label, value }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      )}
      <p className={styles.knowledgeStatusNote}>{item.status_note}</p>
      {item.sources.length > 0 && (
        <ul className={styles.knowledgeSources} aria-label={`Sumber ${item.name}`}>
          {item.sources.map((source) => (
            <li key={source.url}>
              <a href={source.url} target="_blank" rel="noopener noreferrer">
                {source.title} <ArrowUpRight size={13} aria-hidden="true" />
              </a>
              <span>Diperiksa {source.checked_at}</span>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}

export function KnowledgeHub() {
  const featuredIds = [
    "banjarmasin-soto-banjar",
    "banjar-mie-bancir",
    "kalimantan-selatan-sasirangan",
    "banjarmasin-kota-banjarmasin",
  ];
  const verifiedItems = queryKnowledgeBase();
  const verifiedFacts = featuredIds
    .map((id) => verifiedItems.find((item) => item.id === id))
    .filter((item) => item !== undefined);

  return (
    <main className={styles.knowledgePage}>
      <KnowledgeHero
        eyebrow="Panduan lokal"
        title="Banjarmasin, dibaca lebih dekat."
        description="Panduan perjalanan, kuliner, budaya, dan wilayah sekitar dengan sumber yang dapat diperiksa. Informasi yang belum dikonfirmasi ditandai secara terbuka."
      />
      <section className={styles.knowledgeIntro}>
        <p className={styles.subpageKicker}>Referensi perjalanan / Kalimantan Selatan</p>
        <h2>Temukan konteks sebelum menentukan tujuan.</h2>
        <p>
          Banjarmasin berada di tepian Sungai Martapura dan Barito. Di sini,
          catatan tentang makanan, tempat, dan wilayah disatukan dari sumber
          pariwisata serta direktori pemerintah. Daftar direktori bukan jaminan
          tempat masih buka; cek informasi terbaru sebelum berkunjung.
        </p>
      </section>
      <section className={styles.knowledgeLinkGrid} aria-label="Kategori panduan lokal">
        {hubLinks.map((link) => (
          <Link className={styles.knowledgeLinkCard} href={link.href} key={link.number}>
            <span>{link.number} / PANDUAN</span>
            <h2>{link.title}</h2>
            <p>{link.description}</p>
            <strong>
              {link.label} <ArrowRight size={15} aria-hidden="true" />
            </strong>
          </Link>
        ))}
      </section>
      <section className={styles.knowledgeSection}>
        <div className={styles.knowledgeSectionHeading}>
          <div>
            <p className={styles.subpageKicker}>Fakta yang sudah dirujuk</p>
            <h2>Mulai dari hal yang terverifikasi.</h2>
          </div>
          <Link href="/banjarmasin/jelajahi/kuliner/">
            Baca sumber <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
        <div className={styles.knowledgeList}>
          {verifiedFacts.map((item) => (
            <KnowledgeCard item={item} key={item.id} />
          ))}
        </div>
      </section>
      <section className={styles.knowledgeCta}>
        <div>
          <p className={styles.subpageKicker}>Merencanakan perjalanan?</p>
          <h2>Tujuan lokal, konsultasi perjalanan.</h2>
          <p>
            Diskusikan titik jemput, jumlah penumpang, dan rencana perjalanan
            dengan tim. Cakupan layanan dan rute perlu dikonfirmasi langsung.
          </p>
        </div>
        <a href={banjarmasinBookingUrl} target="_blank" rel="noopener noreferrer">
          Konsultasi WhatsApp <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </section>
    </main>
  );
}

export function KnowledgeCategoryPage({
  page,
}: {
  page: KnowledgePageDefinition;
}) {
  const allItems = queryKnowledgeBase({ includeUnverified: true });
  const items = page.itemIds
    ? allItems.filter((item) => page.itemIds?.includes(item.id))
    : page.category
      ? allItems.filter((item) => item.category === page.category)
      : [];
  const childPages = Object.values(knowledgePages).filter((child) =>
    child.slug.startsWith(`${page.slug}/`),
  );

  return (
    <main className={styles.knowledgePage}>
      <KnowledgeHero
        eyebrow={page.eyebrow}
        title={page.title}
        description={page.description}
        current={page.title}
      />
      <section className={styles.knowledgeIntro}>
        <p className={styles.subpageKicker}>Rujukan lokal / {page.eyebrow}</p>
        <h2>{page.eyebrow} dengan batas informasi yang jelas.</h2>
        <p>{page.introduction}</p>
      </section>
      {page.draftNote && (
        <aside className={styles.knowledgeNote}>
          <strong>Status publikasi: NEEDS_CONFIGURATION</strong>
          <p>{page.draftNote}</p>
        </aside>
      )}
      {items.length > 0 ? (
        <section className={styles.knowledgeSection} aria-label={page.title}>
          <div className={styles.knowledgeSectionHeading}>
            <div>
              <p className={styles.subpageKicker}>
                {items.length} catatan / sumber dicantumkan per entri
              </p>
              <h2>Informasi dan sumber.</h2>
            </div>
          </div>
          <div className={styles.knowledgeList}>
            {items.map((item) => (
              <KnowledgeCard item={item} key={item.id} />
            ))}
          </div>
        </section>
      ) : (
        <section className={styles.knowledgeNote}>
          <strong>Belum ada entri yang layak dipublikasikan.</strong>
          <p>{page.draftNote ?? "Konten menunggu sumber dan verifikasi."}</p>
        </section>
      )}
      {childPages.length > 0 && (
        <nav className={styles.knowledgeSubtopics} aria-label="Topik terkait">
          <p className={styles.subpageKicker}>Topik dalam kategori ini</p>
          <div>
            {childPages.map((child) => (
              <Link
                href={`/banjarmasin/jelajahi/${child.slug}/`}
                key={child.slug}
              >
                {child.title} <ArrowRight size={14} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </nav>
      )}
      <nav className={styles.knowledgeRelated} aria-label="Panduan terkait">
        <Link href="/banjarmasin/jelajahi/">
          Semua panduan lokal <ArrowRight size={15} aria-hidden="true" />
        </Link>
        <Link href="/banjarmasin/armada/">
          Lihat armada Banjarmasin <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </nav>
    </main>
  );
}
