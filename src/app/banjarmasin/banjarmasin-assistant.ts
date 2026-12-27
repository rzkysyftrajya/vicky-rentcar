import { banjarmasinVehicles as vehicleKnowledge } from "@/data/knowledge/vehicles";
import { searchLocalKnowledge } from "@/data/knowledge/query";
import type { KnowledgeCategory, KnowledgeItem } from "@/data/knowledge/types";
import { normalizeBanjarmasinMessage } from "./banjarmasin-normalize";

export { normalizeBanjarmasinMessage } from "./banjarmasin-normalize";

export type BanjarmasinAssistantSlots = {
  passengerCount?: number;
  rentalDate?: string;
  pickupTime?: string;
  pickupLocation?: string;
  destination?: string;
  rentalDuration?: string;
  serviceType?: "dengan sopir" | "lepas kunci";
  vehicleModel?: string;
};

export type BanjarmasinVehicle = {
  name: string;
  capacity: number;
  capacityLabel: string;
};

export type BanjarmasinAssistantResult = {
  response: string;
  intent: string;
  intents: string[];
  confidence: number;
  slots: BanjarmasinAssistantSlots;
  recommendations: BanjarmasinVehicle[];
  knowledgeItems: KnowledgeItem[];
  sources: Array<{ title: string; url: string; checkedAt: string }>;
  needsClarification: boolean;
};

export type BanjarmasinConversationContext = {
  knowledgeItems?: KnowledgeItem[];
};

export const banjarmasinVehicles: BanjarmasinVehicle[] = vehicleKnowledge.map(
  (vehicle) => ({
    name: vehicle.name,
    capacity: vehicle.capacity,
    capacityLabel: vehicle.capacity_label,
  }),
);

const categoryIntents: Array<{
  category: KnowledgeCategory;
  intent: string;
  pattern: RegExp;
}> = [
  { category: "food", intent: "FOOD_SEARCH", pattern: /\b(kuliner|makanan|masakan|hidangan|makan|soto|kue)\b/ },
  { category: "restaurant", intent: "RESTAURANT_SEARCH", pattern: /\b(restoran|rumah makan|warung|tempat makan)\b/ },
  { category: "hotel", intent: "HOTEL_SEARCH", pattern: /\b(hotel|penginapan|akomodasi|guest house|homestay)\b/ },
  { category: "attraction", intent: "TOURISM_SEARCH", pattern: /\b(wisata|destinasi|objek wisata|tempat wisata)\b/ },
  { category: "destination", intent: "TOURISM_SEARCH", pattern: /\b(destinasi|tujuan wisata)\b/ },
  { category: "cultural-site", intent: "CULTURE_SEARCH", pattern: /\b(budaya|tradisi|sasirangan|kerajinan)\b/ },
  { category: "shopping", intent: "SHOPPING_SEARCH", pattern: /\b(belanja|mall|mal|pusat perbelanjaan|pasar)\b/ },
  { category: "business", intent: "BUSINESS_SEARCH", pattern: /\b(bisnis|usaha|perdagangan)\b/ },
  { category: "transportation", intent: "TRANSPORT_SEARCH", pattern: /\b(transportasi|terminal|angkutan|rute)\b/ },
  { category: "education", intent: "EDUCATION_SEARCH", pattern: /\b(pendidikan|universitas|kampus|sekolah)\b/ },
  { category: "healthcare", intent: "HEALTHCARE_SEARCH", pattern: /\b(kesehatan|rumah sakit|klinik|puskesmas|apotek)\b/ },
  { category: "public-service", intent: "PUBLIC_SERVICE_SEARCH", pattern: /\b(layanan publik|layanan pemerintah|kantor pemerintahan)\b/ },
  { category: "local-condition", intent: "LOCAL_CONDITION_SEARCH", pattern: /\b(banjir|kemacetan|cuaca|kondisi jalan|bencana)\b/ },
  { category: "itinerary", intent: "ITINERARY_SEARCH", pattern: /\b(itinerary|rencana perjalanan|panduan perjalanan|wisata keluarga)\b/ },
  { category: "travel-guide", intent: "ITINERARY_SEARCH", pattern: /\b(itinerary|rencana perjalanan|panduan perjalanan|wisata keluarga)\b/ },
  { category: "geography", intent: "GEOGRAPHY_SEARCH", pattern: /\b(geografi|wilayah|kecamatan|kelurahan|kawasan)\b/ },
  { category: "local-area", intent: "GEOGRAPHY_SEARCH", pattern: /\b(wilayah|kecamatan|kelurahan|kawasan)\b/ },
];

function extractSlots(
  message: string,
  previousSlots: BanjarmasinAssistantSlots,
): BanjarmasinAssistantSlots {
  const normalized = normalizeBanjarmasinMessage(message);
  const slots = { ...previousSlots };
  const passengerMatch = normalized.match(
    /(?:untuk\s+|ada\s+|jumlah(?:nya)?\s+)?(\d{1,2})\s*(?:orang|penumpang|org|pax)\b/,
  );
  if (passengerMatch) slots.passengerCount = Number(passengerMatch[1]);

  const dateMatch = normalized.match(
    /\b(?:tanggal\s+|tgl\s+)?(\d{1,2}\s+(?:januari|februari|maret|april|mei|juni|juli|agustus|september|oktober|november|desember)(?:\s+\d{4})?|\d{1,2}[/-]\d{1,2}(?:[/-]\d{2,4})?|hari ini|besok|lusa|akhir pekan)\b/,
  );
  if (dateMatch) slots.rentalDate = dateMatch[1];

  const timeMatch = normalized.match(/\b(?:jam\s*)?([01]?\d|2[0-3])(?:[.:]([0-5]\d))?\s*(?:pagi|siang|sore|malam)?\b/);
  if (timeMatch && /\b(jam|pukul|pagi|siang|sore|malam)\b/.test(normalized)) {
    slots.pickupTime = timeMatch[0].trim();
  }

  const durationMatch = normalized.match(
    /\b(\d{1,3})\s*(hari|minggu|bulan|jam)\b/,
  );
  if (durationMatch) slots.rentalDuration = durationMatch[0];
  else if (/\b(seharian|satu hari)\b/.test(normalized)) slots.rentalDuration = "1 hari";

  if (/\b(lepas kunci|tanpa sopir)\b/.test(normalized)) {
    slots.serviceType = "lepas kunci";
  } else if (/\b(dengan sopir|pakai sopir|ada sopir|butuh sopir)\b/.test(normalized)) {
    slots.serviceType = "dengan sopir";
  }

  if (/\b(avanza)\b/.test(normalized)) slots.vehicleModel = "Toyota Avanza";
  else if (/\b(innova|reborn)\b/.test(normalized)) slots.vehicleModel = "Innova Reborn";
  else if (/\b(hiace)\b/.test(normalized)) slots.vehicleModel = "Hiace Premio";

  const destinationMatch = normalized.match(
    /\b(?:ke|tujuan(?:nya)?|menuju)\s+(pasar terapung|bandara syamsudin noor|bandara|banjarmasin|banjarbaru|martapura|(?:[a-z]+(?:\s+[a-z]+){0,3}))\b/,
  );
  if (destinationMatch) slots.destination = destinationMatch[1];

  const pickupMatch = normalized.match(
    /\b(?:jemput di|dijemput di|penjemputan di|dari)\s+([a-z]+(?:\s+[a-z]+){0,3})\b/,
  );
  if (pickupMatch) slots.pickupLocation = pickupMatch[1];

  return slots;
}

function detectIntent(normalized: string) {
  const outOfScopePattern =
    /\b(coding|programming|javascript|typescript|python|debug(?:ging)?|matematika|sepak bola|politik)\b/;
  const patterns: Array<[string, RegExp, number]> = [
    ["PRICE_INQUIRY", /\b(harga|tarif|biaya|ongkos|berapa\s+(?:harga|tarif|biaya|ongkos))\b/, 1],
    ["VEHICLE_INFORMATION", /\b(armada|mobil|avanza|innova|reborn|hiace|kapasitas|muat)\b/, 0.9],
    ["AIRPORT_TRANSFER", /\b(airport transfer|antar jemput|jemput|transfer|penerbangan|pesawat)\b/, 0.9],
    ["RENTAL_SERVICE", /\b(sewa(?:an)?|rental|sopir|lepas kunci|antar jemput)\b/, 0.85],
    ["GREETING", /^(halo|hai|hi|pagi|siang|sore|malam|permisi)\b/, 0.9],
    ["THANK_YOU", /\b(terima kasih|makasih|thanks)\b/, 0.9],
  ];

  const matched = patterns
    .filter(([, pattern]) => pattern.test(normalized))
    .map(([intent, , confidence]) => ({ intent, confidence }));
  const matchedCategories = categoryIntents.filter(({ pattern }) =>
    pattern.test(normalized),
  );
  const intents = [
    ...new Set([
      ...matched.map(({ intent }) => intent),
      ...matchedCategories.map(({ intent }) => intent),
    ]),
  ];
  const ranked = matched.sort((left, right) => right.confidence - left.confidence);
  const isOutOfScope =
    ranked.length === 0 &&
    matchedCategories.length === 0 &&
    outOfScopePattern.test(normalized);
  const intent =
    ranked[0]?.intent ??
    matchedCategories[0]?.intent ??
    (isOutOfScope ? "OUT_OF_SCOPE" : "UNKNOWN_INTENT");
  if (isOutOfScope) intents.push("OUT_OF_SCOPE");

  return {
    intent,
    intents: intents.length ? intents : ["UNKNOWN_INTENT"],
    confidence:
      ranked[0]?.confidence ??
      (matchedCategories.length ? 0.82 : isOutOfScope ? 0.8 : 0.25),
    categories: [...new Set(matchedCategories.map(({ category }) => category))],
  };
}

function getContextSelection(
  normalized: string,
  previousItems: KnowledgeItem[],
) {
  if (!previousItems.length) return undefined;
  const ordinal = normalized.match(
    /\b(?:nomor|opsi|pilihan)\s*(pertama|kedua|ketiga|satu|dua|tiga|1|2|3)\b|\byang\s+(pertama|kedua|ketiga)\b/,
  );
  const ordinalText = ordinal?.[1] ?? ordinal?.[2];
  const indexByOrdinal: Record<string, number> = {
    pertama: 0,
    satu: 0,
    "1": 0,
    kedua: 1,
    dua: 1,
    "2": 1,
    ketiga: 2,
    tiga: 2,
    "3": 2,
  };
  if (ordinalText) return previousItems[indexByOrdinal[ordinalText]];
  if (
    previousItems.length === 1 &&
    /\b(yang itu|tempat itu|lokasi itu|alamatnya|detailnya)\b/.test(normalized)
  ) {
    return previousItems[0];
  }
  return undefined;
}

function knowledgeItemText(item: KnowledgeItem) {
  const location = [item.address, item.administrative_area, item.city]
    .filter(Boolean)
    .join(", ");
  const highlights = item.highlights.length
    ? ` Daya tarik: ${item.highlights.join(", ")}.`
    : "";
  const suitableFor = item.recommended_for.length
    ? ` Cocok untuk: ${item.recommended_for.join(", ")}.`
    : "";
  const details = item.details
    .slice(0, 3)
    .map(({ label, value }) => `${label}: ${value}`)
    .join("; ");
  const limitations = item.status_note.trim();

  return [
    `${item.name}${location ? ` (${location})` : ""}: ${item.description}`,
    highlights,
    suitableFor,
    details ? ` Informasi tercatat: ${details}.` : "",
    limitations ? ` Batas informasi: ${limitations}` : "",
  ].join("");
}

function getKnowledgeResponse(items: KnowledgeItem[]) {
  if (!items.length) {
    return "Saya belum menemukan informasi terverifikasi yang cukup untuk menjawab itu. Saya tidak akan mengisi kekosongan dengan data listing atau draf yang belum diverifikasi. Coba sebutkan kategori atau wilayah yang ingin dicari.";
  }
  return [
    "Berikut informasi yang dapat didukung oleh sumber yang tercatat:",
    ...items.map(
      (item, index) => `${index + 1}. ${knowledgeItemText(item)}`,
    ),
  ].join("\n");
}

function getKnowledgeSources(items: KnowledgeItem[]) {
  const sources = new Map<string, { title: string; url: string; checkedAt: string }>();
  for (const item of items) {
    for (const source of item.sources) {
      sources.set(source.url, {
        title: source.title,
        url: source.url,
        checkedAt: source.checked_at,
      });
    }
  }
  return [...sources.values()];
}

function getRecommendations(slots: BanjarmasinAssistantSlots) {
  const passengerCount = slots.passengerCount;
  if (!passengerCount) return [];
  const requestedVehicle = banjarmasinVehicles.find(
    (vehicle) => vehicle.name === slots.vehicleModel,
  );
  if (requestedVehicle) {
    if (requestedVehicle.capacity >= passengerCount) return [requestedVehicle];
  }

  const suitableVehicles = banjarmasinVehicles.filter(
    (vehicle) => vehicle.capacity >= passengerCount,
  );
  if (!suitableVehicles.length) return [];

  const smallestSuitableCapacity = Math.min(
    ...suitableVehicles.map((vehicle) => vehicle.capacity),
  );
  return suitableVehicles.filter(
    (vehicle) => vehicle.capacity === smallestSuitableCapacity,
  );
}

function recommendationText(
  passengerCount: number | undefined,
  recommendations: BanjarmasinVehicle[],
) {
  if (!passengerCount) return "";
  if (!recommendations.length) {
    return `Untuk ${passengerCount} penumpang, pilihan kapasitas yang tercantum di halaman ini belum mencukupi. Admin dapat membantu mengecek opsi lain. `;
  }
  const names = recommendations.map((vehicle) => vehicle.name).join(" atau ");
  return `Untuk ${passengerCount} penumpang, pilihan yang tercantum dan sesuai kapasitas adalah ${names}. Ini bukan konfirmasi ketersediaan; armada perlu dicek admin untuk tanggal perjalanan Anda. `;
}

export function getBanjarmasinAssistantReply(
  message: string,
  previousSlots: BanjarmasinAssistantSlots = {},
  context: BanjarmasinConversationContext = {},
): BanjarmasinAssistantResult {
  const normalized = normalizeBanjarmasinMessage(message);
  const { intent, intents, confidence, categories } = detectIntent(normalized);
  const slots = extractSlots(message, previousSlots);
  const recommendations = getRecommendations(slots);
  const previousItems = context.knowledgeItems ?? [];
  const isRentalIntent = intents.some((item) =>
    ["PRICE_INQUIRY", "VEHICLE_INFORMATION", "AIRPORT_TRANSFER", "RENTAL_SERVICE"].includes(item),
  );
  const selectedContextItem =
    categories.length || isRentalIntent
      ? undefined
      : getContextSelection(normalized, previousItems);
  const retrievalQuery = normalized.replace(
    /\b(harga|tarif|biaya|ongkos|sewa|rental|mobil|kendaraan|armada|sopir|driver|lepas kunci|antar jemput)\b/gi,
    " ",
  );
  const knowledgeItems = selectedContextItem
    ? [selectedContextItem]
    : categories.length
      ? categories
          .flatMap((category) =>
            searchLocalKnowledge({
              category,
              query: retrievalQuery,
              limit: 3,
            }),
          )
          .sort((left, right) => right.score - left.score)
          .filter(
            ({ item }, index, results) =>
              results.findIndex((result) => result.item.id === item.id) === index,
          )
          .slice(0, 3)
          .map(({ item }) => item)
      : [];
  const sources = getKnowledgeSources(knowledgeItems);
  let response: string;
  let needsClarification = false;

  if (selectedContextItem) {
    response = getKnowledgeResponse(knowledgeItems);
  } else if (categories.length && !isRentalIntent) {
    response = getKnowledgeResponse(knowledgeItems);
    needsClarification = knowledgeItems.length === 0;
  } else if (intent === "PRICE_INQUIRY") {
    response =
      "Informasi harga hanya dapat dikonfirmasi oleh admin melalui WhatsApp, jadi saya tidak akan menebak tarif. " +
      recommendationText(slots.passengerCount, recommendations) +
      "Tanggal, durasi, titik jemput, dan pilihan layanan akan membantu admin menyiapkan penawaran.";
  } else if (intent === "VEHICLE_INFORMATION" || slots.passengerCount) {
    response = recommendationText(slots.passengerCount, recommendations);
    if (!response) {
      response =
        "Armada yang tercantum untuk Banjarmasin adalah Toyota Avanza dan Innova Reborn (hingga 7 penumpang), serta Hiace Premio (14–16 penumpang).";
    }
    if (slots.vehicleModel) {
      const requestedVehicle = banjarmasinVehicles.find(
        (vehicle) => vehicle.name === slots.vehicleModel,
      );
      if (
        requestedVehicle &&
        slots.passengerCount &&
        requestedVehicle.capacity < slots.passengerCount
      ) {
        response += `${slots.vehicleModel} tercantum sebagai pilihan, tetapi kapasitas yang dicantumkan tidak mencukupi ${slots.passengerCount} penumpang. `;
      } else {
        response += `${slots.vehicleModel} tercantum sebagai salah satu pilihan armada. `;
      }
    }
    if (slots.serviceType === "lepas kunci") {
      response +=
        "Layanan lepas kunci bisa ditanyakan; persyaratan dan ketersediaannya perlu dikonfirmasi admin. ";
    } else if (slots.serviceType === "dengan sopir") {
      response += "Pilihan dengan sopir dapat dikonsultasikan dengan admin. ";
    }
    response += "Tanggal berapa rencana perjalanannya?";
  } else if (intent === "AIRPORT_TRANSFER") {
    response =
      "Halaman Banjarmasin mencantumkan layanan antar jemput 24 jam ke atau dari Bandara Syamsudin Noor. Jadwal dan ketersediaan tetap perlu dikonfirmasi admin. Kapan jadwal penerbangan dan berapa jumlah penumpangnya?";
  } else if (intent === "RENTAL_SERVICE") {
    response =
      "Saya bisa bantu merangkum kebutuhan rental Banjarmasin. Untuk berapa orang dan apakah membutuhkan sopir?";
  } else if (intent === "GREETING") {
    response =
      "Halo! Saya asisten rental Banjarmasin. Ceritakan jumlah penumpang, tanggal, tujuan, atau jenis layanan yang Anda butuhkan.";
  } else if (intent === "THANK_YOU") {
    response =
      "Sama-sama! Kalau ingin melanjutkan, saya bisa rangkum kebutuhan perjalanan untuk diteruskan ke admin WhatsApp.";
  } else if (intent === "OUT_OF_SCOPE") {
    response =
      "Topik itu di luar cakupan saya. Saya fokus pada informasi lokal Banjarmasin yang memiliki sumber dan kebutuhan rental Vicky Rentcar. Saya bisa membantu mencari kuliner, penginapan, fasilitas, atau merangkum kebutuhan kendaraan.";
    needsClarification = true;
  } else {
    response =
      "Maaf, saya belum memahami kebutuhan itu. Saya bisa membantu mencari informasi lokal yang sudah terverifikasi atau merangkum kebutuhan rental untuk admin. Sebutkan kategori, wilayah, atau kebutuhan kendaraan yang Anda maksud.";
    needsClarification = true;
  }

  if (categories.length && isRentalIntent && !selectedContextItem) {
    response += `\n\n${getKnowledgeResponse(knowledgeItems)}`;
  }

  return {
    response,
    intent,
    intents,
    confidence,
    slots,
    recommendations,
    knowledgeItems,
    sources,
    needsClarification,
  };
}

export function createBanjarmasinLeadMessage(
  slots: BanjarmasinAssistantSlots,
  recommendations: BanjarmasinVehicle[],
) {
  const detail = (label: string, value?: string | number) =>
    `- ${label}: ${value || "Belum ditentukan"}`;
  const vehicles = recommendations.map((vehicle) => vehicle.name).join(", ");

  return [
    "Halo Admin Vicky Rentcar Banjarmasin,",
    "",
    "Saya ingin konsultasi penyewaan kendaraan.",
    "",
    "Detail kebutuhan:",
    detail("Jumlah penumpang", slots.passengerCount && `${slots.passengerCount} orang`),
    detail("Kendaraan yang sesuai kapasitas", vehicles),
    detail("Layanan", slots.serviceType),
    detail("Tanggal", slots.rentalDate),
    detail("Jam penjemputan", slots.pickupTime),
    detail("Durasi", slots.rentalDuration),
    detail("Titik jemput", slots.pickupLocation),
    detail("Tujuan", slots.destination),
    "",
    "Mohon informasi ketersediaan armada dan penawaran harga.",
    "",
    "Terima kasih.",
  ].join("\n");
}
