# Audit dan Pengayaan Knowledge Base Banjarmasin

Tanggal pemeriksaan sumber: **28 Desember 2026**  
Cakupan: seluruh berkas `src/data/knowledge/*.json` dan seluruh record yang dimuat oleh `query.ts`.

## Ringkasan

- **58 entitas** dalam 13 dari 18 kategori.
- **24 VERIFIED**, **28 NEEDS_VERIFICATION**, **6 DRAFT**, **0 OUTDATED**.
- Target 150 entitas terverifikasi **belum tercapai**: masih kurang **126 entitas VERIFIED**. Tidak ada record yang ditambahkan hanya untuk mengejar jumlah.
- Satu duplikasi Pasar Terapung Muara Kuin di `attractions.json` dan `destinations.json` diselesaikan dengan mempertahankan record `destination` dan menghapus salinan `attraction`.
- Tidak ada nama entitas duplikat yang tersisa setelah perubahan.
- `NEEDS_VERIFICATION` dan `DRAFT` tetap dikecualikan dari pencarian/rekomendasi default oleh retrieval yang ada.

## Jumlah per kategori

| Kategori | Total | VERIFIED | NEEDS_VERIFICATION | DRAFT |
| --- | ---: | ---: | ---: | ---: |
| Atraksi | 6 | 0 | 6 | 0 |
| Situs budaya | 2 | 1 | 1 | 0 |
| Destinasi | 3 | 0 | 2 | 1 |
| Pendidikan | 2 | 2 | 0 | 0 |
| Kuliner | 8 | 6 | 1 | 1 |
| Kesehatan | 1 | 1 | 0 | 0 |
| Hotel | 15 | 0 | 15 | 0 |
| Itinerary | 3 | 0 | 0 | 3 |
| Wilayah lokal | 11 | 11 | 0 | 0 |
| Restoran | 1 | 0 | 1 | 0 |
| Belanja | 1 | 0 | 0 | 1 |
| Transportasi | 2 | 0 | 2 | 0 |
| Kendaraan rental | 3 | 3 | 0 | 0 |
| Geografi | 0 | 0 | 0 | 0 |
| Bisnis | 0 | 0 | 0 | 0 |
| Layanan publik | 0 | 0 | 0 | 0 |
| Kondisi lokal | 0 | 0 | 0 | 0 |
| Panduan perjalanan | 0 | 0 | 0 | 0 |
| **Total** | **58** | **24** | **28** | **6** |

## VERIFIED

Status ini hanya mencakup klaim faktual yang ditopang sumber yang diperiksa; bukan jaminan keadaan langsung.

- **Pendidikan (2):** UIN Antasari Banjarmasin; Politeknik Negeri Banjarmasin.
- **Kesehatan (1):** RSUD Sultan Suriansyah Kota Banjarmasin. Identitas dan pengumuman layanan bersumber dari kanal resmi; jadwal dan operasional saat ini bukan klaim record.
- **Kuliner (6):** Soto Banjar; Ketupat Kandangan; Bingka Banjar; Gangan Humbut; Haruan Masak Habang; Mie Bancir. Asal Kandangan dibedakan dari Kota Banjarmasin, dan hidangan regional tidak diklaim eksklusif berasal dari kota.
- **Situs budaya (1):** Sasirangan sebagai kain tradisional; record tidak menunjuk toko/pengrajin aktif.
- **Wilayah lokal (11):** Kota Banjarmasin; lima kecamatan Banjarmasin; Kota Banjarbaru; Kabupaten Banjar; Kabupaten Barito Kuala; Kabupaten Tanah Laut; Kabupaten Tapin.
- **Kendaraan rental (3):** Toyota Avanza; Innova Reborn; Hiace Premio. Model dan kapasitas berasal dari konfigurasi first-party yang ada; fasilitas, transmisi, ketersediaan, dan harga tidak diverifikasi.

## NEEDS_VERIFICATION

Semua record berikut memiliki sumber listing atau rujukan, tetapi masih menyimpan klaim tentang operasi, akses, jadwal, kontak, fasilitas, atau rincian yang belum dikonfirmasi langsung.

- **Atraksi (6):** Siring Sungai Martapura; Museum Wasaka; Masjid Sultan Suriansyah; Makam Sultan Suriansyah; Kubah Basirih; Kubah Surgi Mufti.
- **Destinasi (2):** Pasar Terapung Muara Kuin; Pasar Terapung Lok Baintan. Lok Baintan berada di Kabupaten Banjar, bukan Kota Banjarmasin.
- **Kuliner (1):** Patin Baubar. Sumber regional belum cukup menjelaskan rincian hidangan maupun lokasi penyajiannya.
- **Restoran (1):** Soto Bang Amat. Alamat, nomor, dan jam hanya tercatat di direktori, belum dikonfirmasi dengan pengelola.
- **Hotel/penginapan (15):** 49 Guest House; Golden Tulip Galaxy; Save Hotel; Wisata Hotel; Hotel Zuri Express; Rattan-Inn; Pyramid Suite Hotel BJM; Edotel SMKN 4 BJM; Hotel Permata; Hotel Alibaba; Fave Hotel A.Yani; Pop Hotel Banjarmasin; Karunia Syariah Guest House; Hotel Katamso; Gondola INN. Kategori, alamat, dan kontak mengikuti daftar SI-KUNTAW; operasi, fasilitas, dan ketersediaan kamar belum diperiksa langsung.
- **Situs budaya (1):** Kampung Ketupat. Direktori menyebut kegiatan, alamat, dan jam, tetapi aktivitas dan kondisi terkini belum dikonfirmasi.
- **Transportasi (2):** Taxi Kojatas; Banjar Taxi. Keduanya masih berupa listing situs bandara; layanan, rute, kontak, dan tarif perlu konfirmasi langsung.

### Konflik sumber yang perlu diselesaikan

- Halaman SI-KUNTAW untuk Kubah Surgi Mufti menyebut Kecamatan Banjarmasin Utara di deskripsi, tetapi Kecamatan Banjarmasin Tengah pada bagian alamat. Record hanya menyatakan Kota Banjarmasin dan mencatat konflik tersebut; alamat/kecamatan tidak ditebak.
- Record atraksi mencantumkan jam yang dipublikasikan direktori hanya sebagai **jam listing yang belum dikonfirmasi**, bukan jam buka yang dijamin.
- Halaman pengumuman RSUD menampilkan tanggal 23 September 2026, sementara path URL memuat `/2026/10`. Tidak ada `published_at` yang dinyatakan pada record sampai tanggal tersebut diklarifikasi.

## DRAFT

- **Kuliner:** Nasi Itik Gambut — belum memiliki sumber (`sources` kosong); jangan gunakan sebagai fakta atau rekomendasi.
- **Destinasi:** Destinasi Kabupaten Barito Kuala — sumber profil regional tidak mengidentifikasi destinasi individual.
- **Belanja:** Belanja kain Sasirangan dan kerajinan lokal — belum ada daftar penjual aktif atau lokasi kunjungan.
- **Itinerary:** Susur Sungai Martapura; Kunjungan Pasar Terapung; Jelajah kuliner dan budaya Banjar — belum ada rute, urutan, akses, operator, atau jadwal tervalidasi. Tidak dipromosikan sebagai itinerary siap pakai.

Tidak ada entitas yang diketahui sudah tidak relevan; karena operasi usaha dan akses lokasi belum diperiksa langsung, tidak ada dasar yang cukup untuk menetapkan `OUTDATED`.

## Konten yang berhasil diperkaya

- Menghapus duplikasi Pasar Terapung Muara Kuin sambil mempertahankan record destinasi yang memiliki konteks administratif.
- Menambahkan alamat dan jam listing yang diberi caveat ke Museum Wasaka dan Masjid Sultan Suriansyah; mencatat nama alternatif Museum Waja Sampai Kaputing.
- Menambahkan record Makam Sultan Suriansyah, Kubah Basirih, dan Kubah Surgi Mufti dari detail SI-KUNTAW; konflik kecamatan Kubah Surgi Mufti dipertahankan secara eksplisit, tidak ditebak.
- Memperjelas Kampung Ketupat sebagai kawasan budaya/kuliner, memperinci batas informasi jam dan kegiatan, dan memeriksa tautan detail yang tepat.
- Menambahkan dua entitas pendidikan, satu fasilitas kesehatan, dan dua listing taxi; semua detail yang belum diketahui ditandai.
- Menambahkan record baru ke daftar JSON yang diimpor query, tanpa mengubah perilaku retrieval, skema, atau alur assistant.
- Memperbarui tanggal pemeriksaan sumber yang diperiksa pada 28 Desember 2026 dan melengkapi source registry serta inventory.

## Sumber yang diperiksa dan digunakan

Tanggal `checked_at` pada record: **2026-12-28**.

- **Indonesia.travel:** [Profil Banjarmasin](https://www.indonesia.travel/id/id/destination/kalimantan/south-kalimantan/banjarmasin), [Soto Banjar](https://www.indonesia.travel/id/id/travel-ideas/gastronomy/soto-banjar), [Ketupat Kandangan](https://www.indonesia.travel/id/id/travel-ideas/gastronomy/ketupat-kandangan), [kuliner Kalimantan Selatan](https://www.indonesia.travel/id/id/travel-ideas/gastronomy/kuliner-khas-kalimantan-selatan-ini-pantang-dilewatkan), [Mie Bancir](https://www.indonesia.travel/id/id/travel-ideas/gastronomy/mie-bancir-agus-sasirangan), dan [Pasar Terapung Siring](https://www.indonesia.travel/id/id/destination/kalimantan/south-kalimantan/wisata-pasar-terapung-siring).
- **SI-KUNTAW / Pemerintah Kota Banjarmasin:** [hotel/penginapan](https://sikuntaw.banjarmasinkota.go.id/hotel-list), [Soto Bang Amat](https://sikuntaw.banjarmasinkota.go.id/tempat-waiata-list/show/9cfcf4d5-fd34-4900-9ab8-984f3bfa1ff2), [daftar wisata kuliner](https://sikuntaw.banjarmasinkota.go.id/tempat-waiata-list/jenis/9cef4798-cb6d-491b-82d6-f9f36697ee85), [Kampung Ketupat](https://sikuntaw.banjarmasinkota.go.id/tempat-waiata-list/show/01a0f0d7-9e61-7219-ba53-87e102d68d1e), [Masjid Sultan Suriansyah](https://sikuntaw.banjarmasinkota.go.id/tempat-waiata-list/show/9cfcf64a-b01d-494a-8e27-cc3879489f10), [Museum Waja Sampai Kaputing](https://sikuntaw.banjarmasinkota.go.id/tempat-waiata-list/show/9cfcf702-ad1d-4aa5-bb87-7e536bde7a9f), [Makam Sultan Suriansyah](https://sikuntaw.banjarmasinkota.go.id/tempat-waiata-list/show/01a13313-bae0-708d-a1f4-3982a512a469), [Kubah Basirih](https://sikuntaw.banjarmasinkota.go.id/tempat-waiata-list/show/01a13319-0af2-7372-96c3-b8e8649f30c7), dan [Kubah Surgi Mufti](https://sikuntaw.banjarmasinkota.go.id/tempat-waiata-list/show/01a0f0f5-defd-739d-b759-5fccf25f614e).
- **Pendidikan:** [situs resmi UIN Antasari](https://www.uin-antasari.ac.id/) dan [situs resmi Politeknik Negeri Banjarmasin](https://poliban.ac.id/).
- **Kesehatan:** [RSUD Sultan Suriansyah](https://rsudss.banjarmasinkota.go.id/2026/10/peresmian-laboratorium-patologi-anatomi.html).
- **Transportasi:** [transportasi publik Bandara Syamsudin Noor](https://syamsudinnoor-airport.co.id/id/transportasi-publik/index); halaman sumber secara eksplisit menyatakan tarif dapat berubah.
- **Armada:** [halaman first-party Vicky Rentcar Banjarmasin](https://www.vickyrentcarnusantara.com/banjarmasin/).

Metadata publikasi BPS Kota Banjarmasin sempat diperiksa, tetapi tabel/PDF tidak ditelaah sehingga tidak ada statistik BPS yang dimasukkan.

## Informasi yang belum ditemukan

- Konfirmasi langsung status operasi, alamat, kontak, jam, akses, fasilitas, dan reservasi untuk hotel, restoran, atraksi, serta operator taxi.
- Rincian alamat kampus dan akses pengunjung UIN Antasari/Poliban, dan alamat/jadwal/nomor layanan RSUD yang mutakhir.
- Penyelesaian konflik kecamatan pada Kubah Surgi Mufti dan tanggal artikel RSUD.
- Sumber primer yang memadai untuk Nasi Itik Gambut; deskripsi Patin Baubar; daftar toko/pengrajin Sasirangan; destinasi individual Barito Kuala; serta kategori bisnis, layanan publik, dan kondisi lokal.
- Operator, titik awal, jam, akses, dan urutan geografis berbasis peta untuk itinerary satu, dua, tiga hari, kuliner, keluarga, sejarah/budaya, dan bisnis. Tidak ada estimasi jarak atau waktu yang dibuat.

## Batasan verifikasi

Pemeriksaan halaman web membuktikan isi yang tampil di sumber pada saat diakses, bukan operasi langsung suatu usaha. Record direktori yang belum dikonfirmasi tetap `NEEDS_VERIFICATION`; pekerjaan riset atau konten tanpa bukti cukup tetap `DRAFT`. Hanya `VERIFIED` yang menjadi bagian hasil default retrieval. Status dan jumlah ini bukan klaim bahwa target 150 telah terpenuhi.
