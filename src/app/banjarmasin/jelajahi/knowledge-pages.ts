import type { KnowledgeCategory } from "@/data/knowledge/types";

export type KnowledgePageDefinition = {
  slug: string;
  title: string;
  description: string;
  eyebrow: string;
  introduction: string;
  category?: KnowledgeCategory;
  itemIds?: string[];
  indexable: boolean;
  draftNote?: string;
};

export const knowledgePages: Record<string, KnowledgePageDefinition> = {
  kuliner: {
    slug: "kuliner",
    title: "Kuliner Banjar dan Banjarmasin",
    description:
      "Kenali kuliner Banjarmasin dan Kalimantan Selatan melalui fakta budaya yang bersumber, dengan asal daerah dan status rekomendasi yang dijelaskan.",
    eyebrow: "Rasa dan tradisi",
    introduction:
      "Kumpulan ini membedakan hidangan yang dikaitkan dengan Banjarmasin dari kuliner regional yang berasal dari daerah lain. Informasi hidangan tidak otomatis berarti ada tempat makan tertentu yang buka atau menyajikannya.",
    category: "food",
    indexable: true,
  },
  "kuliner/makanan-khas": {
    slug: "kuliner/makanan-khas",
    title: "Makanan Khas Banjar dan Kalimantan Selatan",
    description:
      "Daftar makanan Banjar dengan catatan asal daerah, fakta bersumber, dan batas informasi yang belum terverifikasi.",
    eyebrow: "Panduan makanan",
    introduction:
      "Soto Banjar dan Mie Bancir dikaitkan dengan Banjarmasin dalam sumber pariwisata. Ketupat Kandangan berasal dari Kandangan di Hulu Sungai Selatan, sedangkan beberapa hidangan lain dicatat sebagai kuliner Kalimantan Selatan secara umum.",
    category: "food",
    indexable: true,
  },
  "kuliner/restoran": {
    slug: "kuliner/restoran",
    title: "Restoran dan Wisata Kuliner Banjarmasin",
    description:
      "Lihat catatan direktori wisata kuliner Banjarmasin beserta sumber, alamat tercatat, dan status yang perlu dikonfirmasi.",
    eyebrow: "Direktori kuliner",
    introduction:
      "Informasi berikut berasal dari direktori SI-KUNTAW Pemerintah Kota Banjarmasin. Pencantuman di direktori bukan konfirmasi bahwa usaha masih beroperasi; hubungi pengelola sebelum berkunjung.",
    category: "restaurant",
    indexable: false,
    draftNote:
      "Halaman ini belum menjadi rekomendasi restoran terverifikasi. Verifikasi operasional langsung dan tambahan tempat makan masih diperlukan.",
  },
  "kuliner/kopi": {
    slug: "kuliner/kopi",
    title: "Kedai Kopi di Banjarmasin",
    description:
      "Direktori kedai kopi Banjarmasin belum dipublikasikan karena informasi usaha dan jam buka belum diverifikasi.",
    eyebrow: "Direktori kopi",
    introduction:
      "Belum ada daftar kedai kopi yang telah diverifikasi langsung. Halaman ini disediakan sebagai kategori editorial, bukan rekomendasi tempat.",
    indexable: false,
    draftNote:
      "NEEDS_CONTENT: kumpulkan nama usaha, alamat, kontak, status aktif, jam, dan izin publikasi sebelum menambahkan rekomendasi.",
  },
  hotel: {
    slug: "hotel",
    title: "Hotel dan Penginapan Banjarmasin",
    description:
      "Referensi hotel Banjarmasin dari direktori pemerintah kota, dengan alamat dan kontak tercatat serta catatan verifikasi operasional.",
    eyebrow: "Akomodasi",
    introduction:
      "Nama, kategori, alamat, dan nomor telepon berikut merupakan salinan direktori SI-KUNTAW yang diperiksa pada 27 Desember 2026. Status hotel, kontak, fasilitas, harga, serta ketersediaan kamar tidak dikonfirmasi langsung.",
    category: "hotel",
    indexable: false,
    draftNote:
      "Jangan menganggap entri sebagai rekomendasi, endorsement, atau jaminan ketersediaan. Hubungi properti untuk informasi terbaru.",
  },
  destinasi: {
    slug: "destinasi",
    title: "Destinasi di Banjarmasin dan Sekitarnya",
    description:
      "Jelajahi catatan destinasi Banjarmasin dan Banjar Bakula dengan batas wilayah administratif dan status informasi yang transparan.",
    eyebrow: "Peta perjalanan",
    introduction:
      "Banjarmasin adalah kota tersendiri di Kalimantan Selatan. Beberapa tujuan yang sering dikaitkan dengan perjalanan dari kota ini berada di wilayah administratif lain, termasuk Pasar Terapung Lok Baintan di Kabupaten Banjar.",
    category: "destination",
    indexable: true,
  },
  "destinasi/banjarmasin": {
    slug: "destinasi/banjarmasin",
    title: "Destinasi Wisata Kota Banjarmasin",
    description:
      "Catatan destinasi wisata di Kota Banjarmasin, dengan informasi akses dan jadwal yang belum diklaim sebelum diverifikasi.",
    eyebrow: "Dalam kota",
    introduction:
      "Sumber pariwisata mengenalkan tradisi pasar terapung Muara Kuin sebagai bagian dari identitas Banjarmasin. Jadwal, titik akses, dan layanan perahu tidak disimpulkan dari deskripsi tersebut.",
    category: "destination",
    itemIds: ["banjarmasin-pasar-terapung-muara-kuin-destination"],
    indexable: false,
    draftNote:
      "Informasi operasional destinasi dan akses lokal masih perlu dikonfirmasi sebelum halaman ini layak menjadi rekomendasi perjalanan.",
  },
  "destinasi/banjar": {
    slug: "destinasi/banjar",
    title: "Destinasi Kabupaten Banjar",
    description:
      "Informasi geografis Pasar Terapung Lok Baintan di Kabupaten Banjar, terpisah dari wilayah Kota Banjarmasin.",
    eyebrow: "Kabupaten Banjar",
    introduction:
      "Pasar Terapung Lok Baintan berada di Kabupaten Banjar. Sumber pariwisata menyebut kegiatan jual-beli dari perahu, tetapi tidak memastikan jam operasi atau akses terkini.",
    category: "destination",
    itemIds: ["kabupaten-banjar-pasar-terapung-lok-baintan"],
    indexable: false,
    draftNote:
      "Lokasi administratif terverifikasi dari sumber pariwisata; jadwal, rute, dan kondisi operasional perlu dikonfirmasi.",
  },
  "destinasi/barito-kuala": {
    slug: "destinasi/barito-kuala",
    title: "Destinasi Kabupaten Barito Kuala",
    description:
      "Konteks wilayah Kabupaten Barito Kuala di sekitar Banjarmasin; daftar destinasi lokal menunggu verifikasi sumber.",
    eyebrow: "Kabupaten Barito Kuala",
    introduction:
      "Kabupaten Barito Kuala berbatasan dengan Kota Banjarmasin dan tercantum dalam kawasan Banjar Bakula. Belum ada daftar tempat yang dipublikasikan tanpa sumber lokal dan pengecekan status operasional.",
    category: "destination",
    itemIds: ["banjar-bakula-barito-kuala-destinations"],
    indexable: false,
    draftNote:
      "NEEDS_CONTENT: dokumentasikan destinasi tertentu dengan sumber primer, akses, dan konfirmasi operasional.",
  },
  "destinasi/banjarbaru": {
    slug: "destinasi/banjarbaru",
    title: "Destinasi Kota Banjarbaru",
    description:
      "Konteks Kota Banjarbaru sebagai bagian kawasan Banjar Bakula; daftar destinasi dan cakupan perjalanan belum diverifikasi.",
    eyebrow: "Kota Banjarbaru",
    introduction:
      "Banjarbaru tercantum dalam kawasan metropolitan Banjar Bakula. Halaman ini tidak mengasumsikan bahwa layanan rental menjangkau kota tersebut.",
    category: "local-area",
    itemIds: ["banjar-bakula-kota-banjarbaru"],
    indexable: false,
    draftNote:
      "NEEDS_CONTENT: verifikasi cakupan layanan, destinasi, dan informasi perjalanan Banjarbaru secara terpisah.",
  },
  atraksi: {
    slug: "atraksi",
    title: "Wisata Sungai dan Sejarah Banjarmasin",
    description:
      "Kenali kawasan sungai, museum, dan peninggalan sejarah Banjarmasin berdasarkan sumber pariwisata dengan catatan akses terkini.",
    eyebrow: "Sungai dan sejarah",
    introduction:
      "Banjarmasin tumbuh di sekitar Sungai Martapura dan Barito. Referensi berikut merangkum karakter sejarah dan ruang publik yang disebut sumber pariwisata; jam kunjungan, fasilitas, dan akses perlu dicek sebelum berangkat.",
    category: "attraction",
    indexable: true,
  },
  budaya: {
    slug: "budaya",
    title: "Budaya Banjar dan Sasirangan",
    description:
      "Pelajari Sasirangan dan tradisi ketupat melalui sumber budaya, dengan lokasi pengrajin dan status kawasan yang tetap dibedakan.",
    eyebrow: "Warisan lokal",
    introduction:
      "Sasirangan adalah kain tradisional Kalimantan Selatan yang dibuat dengan teknik jelujur dan pencelupan. Catatan budaya tidak menunjukkan toko atau pengrajin tertentu yang aktif.",
    category: "cultural-site",
    indexable: true,
  },
  belanja: {
    slug: "belanja",
    title: "Belanja Kain Sasirangan di Banjarmasin",
    description:
      "Panduan belanja Sasirangan Banjarmasin dengan status daftar toko yang belum tersedia dan informasi budaya yang bersumber.",
    eyebrow: "Kerajinan dan belanja",
    introduction:
      "Sasirangan merupakan kain tradisional Kalimantan Selatan. Daftar toko, pengrajin yang menerima kunjungan, jam, dan izin dokumentasi belum diverifikasi sehingga belum ada penjual yang direkomendasikan.",
    category: "shopping",
    indexable: false,
    draftNote:
      "NEEDS_CONTENT: konfirmasi penjual, lokasi, kontak, jam, praktik kunjungan, serta izin penggunaan foto.",
  },
  "pusat-perbelanjaan": {
    slug: "pusat-perbelanjaan",
    title: "Pusat Perbelanjaan Banjarmasin",
    description:
      "Direktori pusat perbelanjaan Banjarmasin belum dipublikasikan karena data lokasi dan status operasi belum diverifikasi.",
    eyebrow: "Belanja kota",
    introduction:
      "Belum ada direktori pusat perbelanjaan yang diverifikasi untuk halaman ini. Nama lokasi tidak akan ditambahkan hanya berdasarkan popularitas atau ingatan.",
    indexable: false,
    draftNote:
      "NEEDS_CONTENT: kumpulkan sumber alamat resmi, status operasional, kategori tenant, dan aksesibilitas.",
  },
  kawasan: {
    slug: "kawasan",
    title: "Kawasan Banjarmasin dan Banjar Bakula",
    description:
      "Pahami lima kecamatan Kota Banjarmasin serta wilayah Banjar Bakula tanpa mencampur batas administratif atau klaim cakupan rental.",
    eyebrow: "Wilayah",
    introduction:
      "Kota Banjarmasin terdiri atas lima kecamatan. Kawasan Banjar Bakula juga mencakup Banjarbaru, Kabupaten Banjar, Barito Kuala, Tanah Laut, dan Tapin; keanggotaan kawasan bukan jaminan cakupan layanan kendaraan.",
    category: "local-area",
    indexable: true,
  },
  "kawasan/pusat-kota": {
    slug: "kawasan/pusat-kota",
    title: "Pusat Kota Banjarmasin",
    description:
      "Panduan area pusat kota Banjarmasin menunggu verifikasi batas kawasan, landmark, dan informasi akses.",
    eyebrow: "Kawasan pusat kota",
    introduction:
      "Belum ada batas atau daftar landmark pusat kota yang disusun berdasarkan sumber yang memadai. Halaman ini tidak membuat klaim jarak atau waktu tempuh.",
    indexable: false,
    draftNote:
      "NEEDS_CONTENT: verifikasi batas kawasan, lokasi publik, akses kendaraan, dan sumber resmi sebelum publikasi.",
  },
  itinerary: {
    slug: "itinerary",
    title: "Rencana Perjalanan Banjarmasin",
    description:
      "Rencana perjalanan Banjarmasin belum ditampilkan sebagai itinerary siap pakai sebelum jadwal, operator, akses, dan urutan tujuan dikonfirmasi.",
    eyebrow: "Rencana perjalanan",
    introduction:
      "Referensi berikut adalah topik yang sedang disiapkan, bukan itinerary dengan urutan, durasi, atau jadwal yang telah diverifikasi.",
    category: "itinerary",
    indexable: false,
    draftNote:
      "NEEDS_CONTENT: verifikasi operator, titik mulai, jadwal, durasi, akses, dan status tempat sebelum menyarankan itinerary.",
  },
};

export function getKnowledgePageDefinition(
  slug: string[],
): KnowledgePageDefinition | undefined {
  return knowledgePages[slug.join("/")];
}
