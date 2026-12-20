const whatsappNumber = "6282363389893";

export function getTravelWhatsAppUrl(message: string) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}
