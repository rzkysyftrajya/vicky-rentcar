const bookingMessage =
  "Halo Vicky Rentcar Banjarmasin, saya ingin bertanya tentang sewa mobil.";

const banjarmasinWhatsAppNumber = "6282363389893";

export function createBanjarmasinBookingUrl(message: string) {
  return `https://wa.me/${banjarmasinWhatsAppNumber}?text=${encodeURIComponent(message)}`;
}

export const banjarmasinBookingUrl =
  createBanjarmasinBookingUrl(bookingMessage);
