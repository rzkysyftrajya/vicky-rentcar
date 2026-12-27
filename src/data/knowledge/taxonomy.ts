import type { KnowledgeCategory } from "./types";

export type KnowledgeTaxonomyEntry = {
  category: KnowledgeCategory;
  label: string;
  description: string;
};

export const knowledgeTaxonomy: KnowledgeTaxonomyEntry[] = [
  { category: "geography", label: "Kota dan geografi", description: "Profil kota, sejarah, kecamatan, kelurahan, kawasan, sungai, batas, dan lingkungan." },
  { category: "local-area", label: "Wilayah administratif", description: "Kota, kecamatan, kabupaten, kota sekitar, dan cakupan administratif yang terpisah." },
  { category: "food", label: "Kuliner", description: "Makanan khas, sarapan, kuliner malam, hidangan keluarga, oleh-oleh, dan minuman lokal." },
  { category: "restaurant", label: "Restoran", description: "Restoran, rumah makan, kedai, alamat, layanan, dan status operasional." },
  { category: "hotel", label: "Hotel dan akomodasi", description: "Hotel, guest house, homestay, penginapan, lokasi, dan fasilitas yang bersumber." },
  { category: "attraction", label: "Atraksi", description: "Wisata sungai, budaya, sejarah, religi, keluarga, alam, rekreasi, dan landmark." },
  { category: "destination", label: "Destinasi", description: "Tujuan di Banjarmasin dan wilayah Kalimantan Selatan yang dibedakan secara administratif." },
  { category: "transportation", label: "Transportasi", description: "Bandara, akses darat dan sungai, terminal, rute, penjemputan, dan transportasi rental." },
  { category: "shopping", label: "Belanja dan budaya", description: "Pasar, pusat belanja, Sasirangan, kerajinan, oleh-oleh, tradisi, dan seni lokal." },
  { category: "business", label: "Perdagangan dan bisnis", description: "Kawasan bisnis, perdagangan, grosir, UMKM, dan sentra kerajinan." },
  { category: "cultural-site", label: "Situs budaya", description: "Warisan budaya, tradisi, ruang budaya, dan karakteristik budaya lokal." },
  { category: "education", label: "Pendidikan", description: "Perguruan tinggi, sekolah, lembaga pendidikan, dan lokasi kampus." },
  { category: "healthcare", label: "Fasilitas kesehatan", description: "Rumah sakit, klinik, puskesmas, apotek, dan akses layanan kesehatan." },
  { category: "public-service", label: "Layanan publik", description: "Kantor pemerintah, administrasi, instansi, dan fasilitas masyarakat." },
  { category: "local-condition", label: "Kondisi lokal", description: "Banjir, jalan, kemacetan, cuaca, kejadian lokal, dan peringatan bencana." },
  { category: "travel-guide", label: "Panduan perjalanan", description: "Perjalanan keluarga atau bisnis, kuliner, transportasi, dan panduan wilayah." },
  { category: "itinerary", label: "Itinerary", description: "Rencana perjalanan satu hingga tiga hari yang hanya diterbitkan setelah akses dan jadwal diverifikasi." },
  { category: "vehicle", label: "Kendaraan rental", description: "Informasi armada Banjarmasin; harga dan ketersediaan tetap dikonfirmasi melalui admin." },
];
