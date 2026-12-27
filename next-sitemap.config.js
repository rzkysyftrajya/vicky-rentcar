const siteUrl = "https://www.vickyrentcarnusantara.com"; // Ganti dengan URL produksi Anda

module.exports = {
  siteUrl,
  generateRobotsTxt: true,
  autoLastmod: false,
  changefreq: "monthly",
  robotsTxtOptions: {
    policies: [
      { userAgent: "*", allow: "/" },
      // Anda bisa menambahkan aturan disallow di sini jika perlu
      // { userAgent: 'Googlebot', disallow: ['/private'] },
    ],
  },
  // Opsi untuk mengecualikan halaman tertentu
  exclude: [
    "/server-sitemap.xml", // Sitemap server-side dikecualikan agar tidak diduplikasi
    "/privacy",
    "/privacy/",
    "/kebijakan-privasi",
    "/kebijakan-privasi/",
    "/404",
    "/[city]", // Mengecualikan halaman dinamis generik jika tidak ingin diindeks
    "/bandung",
    "/bandung/",
    "/banjarmasin/jelajahi/kuliner/restoran",
    "/banjarmasin/jelajahi/kuliner/restoran/",
    "/banjarmasin/jelajahi/kuliner/kopi",
    "/banjarmasin/jelajahi/kuliner/kopi/",
    "/banjarmasin/jelajahi/hotel",
    "/banjarmasin/jelajahi/hotel/",
    "/banjarmasin/jelajahi/destinasi/banjarmasin",
    "/banjarmasin/jelajahi/destinasi/banjarmasin/",
    "/banjarmasin/jelajahi/destinasi/banjar",
    "/banjarmasin/jelajahi/destinasi/banjar/",
    "/banjarmasin/jelajahi/destinasi/barito-kuala",
    "/banjarmasin/jelajahi/destinasi/barito-kuala/",
    "/banjarmasin/jelajahi/destinasi/banjarbaru",
    "/banjarmasin/jelajahi/destinasi/banjarbaru/",
    "/banjarmasin/jelajahi/belanja",
    "/banjarmasin/jelajahi/belanja/",
    "/banjarmasin/jelajahi/pusat-perbelanjaan",
    "/banjarmasin/jelajahi/pusat-perbelanjaan/",
    "/banjarmasin/jelajahi/kawasan/pusat-kota",
    "/banjarmasin/jelajahi/kawasan/pusat-kota/",
    "/banjarmasin/jelajahi/itinerary",
    "/banjarmasin/jelajahi/itinerary/",
  ],
  // Fungsi untuk menghasilkan URL dinamis, contohnya dari folder 'pages'
  // Jika menggunakan App Router (Next.js 13+), konfigurasinya sedikit berbeda
  // dan mungkin perlu penyesuaian.
  // Untuk App Router, seringkali lebih baik mengandalkan generateStaticParams
  // dan sitemap server-side.

  // Contoh jika Anda masih ingin menambahkan URL secara manual:
  // pages: [
  //   '/about',
  //   '/contact',
  //   // ...halaman statis lainnya
  // ],

  // Jika Anda memiliki halaman dinamis yang TIDAK dibuat dengan getStaticPaths
  // Anda mungkin perlu menambahkannya secara manual atau menggunakan
  // sumber data eksternal.
};
