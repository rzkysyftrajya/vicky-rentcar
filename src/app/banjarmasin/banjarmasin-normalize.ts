const informalReplacements: Array<[RegExp, string]> = [
  [/\b(gk|ga|gak|ngga|nggak|enggak)\b/g, "tidak"],
  [/\byg\b/g, "yang"],
  [/\b(utk|buat)\b/g, "untuk"],
  [/\bdgn\b/g, "dengan"],
  [/\b(mbl|mobilnya)\b/g, "mobil"],
  [/\bbdra\b/g, "bandara"],
  [/\b(pgn|pengen)\b/g, "ingin"],
  [/\bbsk\b/g, "besok"],
  [/\btgl\b/g, "tanggal"],
  [/\bkrn\b/g, "karena"],
  [/\bkalo\b/g, "kalau"],
  [/\btp\b/g, "tapi"],
  [/\bjln2\b/g, "jalan jalan"],
  [/\b(sopir|driver)\b/g, "sopir"],
  [/\bantar-jemput\b/g, "antar jemput"],
  [/\b(weekend)\b/g, "akhir pekan"],
];

export function normalizeBanjarmasinMessage(message: string) {
  return informalReplacements.reduce(
    (normalized, [pattern, replacement]) =>
      normalized.replace(pattern, replacement),
    message
      .normalize("NFC")
      .toLocaleLowerCase("id-ID")
      .replace(/([a-z])\1{2,}/g, "$1$1")
      .replace(/[^\p{L}\p{N}\s/-]/gu, " ")
      .replace(/\s+/g, " ")
      .trim(),
  );
}
