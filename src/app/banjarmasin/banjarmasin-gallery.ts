const galleryFiles = [
  "WhatsApp Image 2026-12-31 at 01.37.16 (1).jpeg",
  "WhatsApp Image 2026-12-31 at 01.37.16 (2).jpeg",
  "WhatsApp Image 2026-12-31 at 01.37.16.jpeg",
  "WhatsApp Image 2026-12-31 at 01.37.17 (1).jpeg",
  "WhatsApp Image 2026-12-31 at 01.37.17 (2).jpeg",
  "WhatsApp Image 2026-12-31 at 01.37.17.jpeg",
  "WhatsApp Image 2026-12-31 at 01.37.18 (1).jpeg",
  "WhatsApp Image 2026-12-31 at 01.37.18.jpeg",
  "WhatsApp Image 2026-12-31 at 01.37.19.jpeg",
  "WhatsApp Image 2026-12-31 at 01.37.20 (1).jpeg",
  "WhatsApp Image 2026-12-31 at 01.37.20.jpeg",
  "WhatsApp Image 2026-12-31 at 01.37.21.jpeg",
  "WhatsApp Image 2026-12-31 at 01.37.22.jpeg",
  "WhatsApp Image 2026-12-31 at 01.37.23.jpeg",
  "WhatsApp Image 2026-12-31 at 01.37.24 (1).jpeg",
  "WhatsApp Image 2026-12-31 at 01.37.24 (2).jpeg",
  "WhatsApp Image 2026-12-31 at 01.37.24.jpeg",
  "WhatsApp Image 2026-12-31 at 01.37.25.jpeg",
  "WhatsApp Image 2026-12-31 at 01.37.27.jpeg",
];

export const banjarmasinGalleryImages = galleryFiles.map((filename, index) => ({
  image: `/banjarmasin/${filename}`,
  alt: `Dokumentasi armada Vicky Rentcar, foto ${index + 1}`,
  caption: `Dokumentasi armada / ${String(index + 1).padStart(2, "0")}`,
}));
