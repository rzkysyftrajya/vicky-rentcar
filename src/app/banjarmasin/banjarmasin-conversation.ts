import { getEntityById, searchLocalKnowledge } from "@/data/knowledge/query";
import type { KnowledgeCategory, KnowledgeItem } from "@/data/knowledge/types";
import {
  banjarmasinVehicles,
  getBanjarmasinAssistantReply,
  normalizeBanjarmasinMessage,
  type BanjarmasinAssistantSlots,
  type BanjarmasinVehicle,
} from "./banjarmasin-assistant";
import {
  formatRentalDate,
  parseIndonesianRentalDate,
  revalidateRentalDate,
  type RentalDateValue,
} from "./banjarmasin-date";
import {
  type ConversationResultRef,
  type ConversationState,
  type PendingSlot,
  type RentalSlots,
  type VehicleModel,
} from "./banjarmasin-conversation-state";

type Source = { title: string; url: string; checkedAt: string };

export type BanjarmasinConversationReply = {
  text: string;
  intent: string;
  intents: string[];
  confidence: number;
  needsClarification: boolean;
  recommendations: BanjarmasinVehicle[];
  knowledgeItems: KnowledgeItem[];
  sources: Source[];
};

export type BanjarmasinConversationTurn = {
  state: ConversationState;
  reply: BanjarmasinConversationReply;
};

const vehicleModels: Array<{
  code: VehicleModel;
  id: string;
  name: string;
  capacity: number;
}> = [
  {
    code: "TOYOTA_AVANZA",
    id: "vrn-banjarmasin-avanza",
    name: "Toyota Avanza",
    capacity: 7,
  },
  {
    code: "INNOVA_REBORN",
    id: "vrn-banjarmasin-innova-reborn",
    name: "Innova Reborn",
    capacity: 7,
  },
  {
    code: "HIACE_PREMIO",
    id: "vrn-banjarmasin-hiace-premio",
    name: "Hiace Premio",
    capacity: 16,
  },
];

const categoryByIntent: Record<string, KnowledgeCategory> = {
  FOOD_SEARCH: "food",
  RESTAURANT_SEARCH: "restaurant",
  HOTEL_SEARCH: "hotel",
  TOURISM_SEARCH: "attraction",
  CULTURE_SEARCH: "cultural-site",
  SHOPPING_SEARCH: "shopping",
  BUSINESS_SEARCH: "business",
  TRANSPORT_SEARCH: "transportation",
  EDUCATION_SEARCH: "education",
  HEALTHCARE_SEARCH: "healthcare",
  PUBLIC_SERVICE_SEARCH: "public-service",
  LOCAL_CONDITION_SEARCH: "local-condition",
  ITINERARY_SEARCH: "itinerary",
  GEOGRAPHY_SEARCH: "geography",
};

const localIntents = new Set(Object.keys(categoryByIntent));

function getVehicle(code: VehicleModel | null) {
  return vehicleModels.find((vehicle) => vehicle.code === code);
}

function getVehicleById(id: string) {
  return vehicleModels.find((vehicle) => vehicle.id === id);
}

function getKnowledgeResults(state: ConversationState) {
  return state.lastResults.flatMap((result) => {
    if (result.type !== "knowledge") return [];
    const item = getEntityById(result.id);
    return item ? [item] : [];
  });
}

function toLegacySlots(slots: RentalSlots): BanjarmasinAssistantSlots {
  return {
    passengerCount: slots.passengerCount ?? undefined,
    rentalDate: slots.rentalDate
      ? formatRentalDate(slots.rentalDate)
      : undefined,
    pickupTime: slots.pickupTime ?? undefined,
    pickupLocation: slots.pickupLocation ?? undefined,
    destination: slots.destination ?? undefined,
    rentalDuration: slots.rentalDuration ?? undefined,
    serviceType: slots.serviceType ?? undefined,
    vehicleModel: getVehicle(slots.vehicleModel)?.name,
  };
}

function fromLegacySlots(
  slots: RentalSlots,
  extracted: BanjarmasinAssistantSlots,
): RentalSlots {
  const mentionedVehicle = vehicleModels.find(
    (vehicle) => vehicle.name === extracted.vehicleModel,
  );
  return {
    ...slots,
    passengerCount: extracted.passengerCount ?? slots.passengerCount,
    pickupTime: extracted.pickupTime ?? slots.pickupTime,
    pickupLocation: extracted.pickupLocation ?? slots.pickupLocation,
    destination: extracted.destination ?? slots.destination,
    rentalDuration: extracted.rentalDuration ?? slots.rentalDuration,
    serviceType: extracted.serviceType ?? slots.serviceType,
    vehicleModel: mentionedVehicle?.code ?? slots.vehicleModel,
  };
}

function getVehicleMention(normalized: string) {
  const matches = [
    { code: "TOYOTA_AVANZA" as const, pattern: /\bavanza\b/g },
    { code: "INNOVA_REBORN" as const, pattern: /\b(innova|reborn)\b/g },
    { code: "HIACE_PREMIO" as const, pattern: /\bhiace(?:\s+premio)?\b/g },
  ]
    .flatMap(({ code, pattern }) =>
      [...normalized.matchAll(pattern)].map((match) => ({
        code,
        index: match.index ?? 0,
      })),
    )
    .sort((left, right) => left.index - right.index);
  return matches.at(-1)?.code;
}

function getOrdinalIndex(normalized: string) {
  const match = normalized.match(
    /\b(?:nomor|opsi|pilihan)\s*(pertama|kedua|ketiga|satu|dua|tiga|1|2|3)\b|\byang\s+(pertama|kedua|ketiga|satu|dua|tiga|1|2|3)\b/,
  );
  const ordinal = match?.[1] ?? match?.[2];
  if (!ordinal) return undefined;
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
  return indexByOrdinal[ordinal];
}

function getSources(items: KnowledgeItem[]): Source[] {
  const sources = new Map<string, Source>();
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

function formatKnowledgeItem(item: KnowledgeItem) {
  const location = [item.administrative_area, item.city]
    .filter(Boolean)
    .join(", ");
  const highlights = item.highlights.length
    ? ` Daya tarik: ${item.highlights.join(", ")}.`
    : "";
  const fit = item.recommended_for.length
    ? ` Cocok untuk ${item.recommended_for.join(", ")}.`
    : "";
  return `${item.name}${location ? ` (${location})` : ""}: ${item.description}${highlights}${fit}`;
}

function formatKnowledgeResponse(items: KnowledgeItem[]) {
  if (!items.length) {
    return "Saya belum menemukan informasi lokal yang cukup didukung sumber untuk menjawabnya. Jika Anda menyebutkan kategori atau kawasan tertentu, saya bisa mempersempit pencarian.";
  }
  return items
    .map((item, index) => `${index + 1}. ${formatKnowledgeItem(item)}`)
    .join("\n");
}

function listFoodAndAskPreference(items: KnowledgeItem[]) {
  const intro =
    "Kalau yang dicari hidangan khas Banjar, beberapa pilihan yang tercatat adalah:";
  return `${intro}\n${formatKnowledgeResponse(items)}\n\nAnda ingin mencari hidangan khas atau tempat makan/restoran?`;
}

function getDateQuestion(date: RentalDateValue) {
  if (date.status === "invalid") {
    return "Tanggal itu belum valid. Bisa kirim tanggal dan bulan yang benar?";
  }
  if (date.status === "past") {
    return "Tanggal tersebut sudah lewat. Tanggal lain atau tahun berapa yang Anda maksud?";
  }
  if (date.status === "needs_confirmation") {
    if (date.suggestedYear) {
      return `Saya catat ${formatRentalDate(date)}. Apakah maksud Anda tahun ${date.suggestedYear}?`;
    }
    return `Saya catat ${date.raw}. Tahun berapa yang Anda maksud?`;
  }
  if (date.kind === "day_only") {
    return `Saya catat tanggal ${date.day}. Bulan apa?`;
  }
  if (date.kind === "month_only") {
    return `Saya catat bulan ${formatRentalDate(date).replace(/^bulan /, "")}. Tanggal berapa?`;
  }
  if (date.kind === "relative" && date.status === "incomplete") {
    return `Untuk "${date.raw}", hari dan tanggal tepatnya kapan?`;
  }
  return "";
}

function getNextPendingSlot(slots: RentalSlots): PendingSlot | null {
  if (!slots.vehicleModel) return "vehicleModel";
  if (!slots.rentalDate || slots.rentalDate.status !== "valid") {
    return "rentalDate";
  }
  if (!slots.rentalDuration) return "rentalDuration";
  if (!slots.pickupLocation) return "pickupLocation";
  if (!slots.destination) return "destination";
  if (!slots.passengerCount) return "passengerCount";
  if (!slots.serviceType) return "serviceType";
  return null;
}

function getPendingQuestion(slot: PendingSlot, slots: RentalSlots) {
  if (slot === "vehicleModel") {
    if (slots.passengerCount) {
      const choices = vehicleModels
        .filter((vehicle) => vehicle.capacity >= slots.passengerCount!)
        .map((vehicle) => vehicle.name)
        .join(", ");
      return choices
        ? `Untuk ${slots.passengerCount} penumpang, pilih armada yang tercantum dan sesuai kapasitas: ${choices}. Mana yang Anda inginkan?`
        : `Armada yang tercantum belum menunjukkan kapasitas cukup untuk ${slots.passengerCount} penumpang. Apakah Anda ingin saya catat kebutuhan itu untuk admin?`;
    }
    return "Armada Banjarmasin yang tercantum adalah Toyota Avanza dan Innova Reborn (hingga 7 penumpang), serta Hiace Premio (14–16 penumpang). Anda tertarik yang mana?";
  }
  if (slot === "rentalDate") return "Tanggal berapa rencana sewanya?";
  if (slot === "rentalDuration") return "Berapa lama durasi sewanya?";
  if (slot === "pickupLocation") return "Di mana titik penjemputannya?";
  if (slot === "destination") return "Ke mana tujuan perjalanannya?";
  if (slot === "passengerCount") return "Berapa jumlah penumpangnya?";
  return "Anda ingin layanan dengan sopir atau lepas kunci?";
}

function getRecommendations(slots: RentalSlots): BanjarmasinVehicle[] {
  if (!slots.passengerCount) return [];
  const requested = getVehicle(slots.vehicleModel);
  if (requested) {
    const knowledge = banjarmasinVehicles.find(
      (vehicle) => vehicle.name === requested.name,
    );
    return requested.capacity >= slots.passengerCount && knowledge
      ? [knowledge]
      : [];
  }
  const suitable = vehicleModels.filter(
    (vehicle) => vehicle.capacity >= slots.passengerCount!,
  );
  const smallestCapacity = Math.min(...suitable.map((vehicle) => vehicle.capacity));
  return suitable
    .filter((vehicle) => vehicle.capacity === smallestCapacity)
    .flatMap((vehicle) => {
      const listed = banjarmasinVehicles.find(
        (candidate) => candidate.name === vehicle.name,
      );
      return listed ? [listed] : [];
    });
}

function vehicleRefs(vehicles: typeof vehicleModels): ConversationResultRef[] {
  return vehicles.map((vehicle) => ({ type: "vehicle", id: vehicle.id }));
}

function knowledgeRefs(items: KnowledgeItem[]): ConversationResultRef[] {
  return items.map((item) => ({ type: "knowledge", id: item.id }));
}

function getAllVehicleChoices(passengerCount: number | null) {
  return passengerCount
    ? vehicleModels.filter((vehicle) => vehicle.capacity >= passengerCount)
    : vehicleModels;
}

function normalizeState(
  state: ConversationState,
  updates: Partial<ConversationState>,
): ConversationState {
  return { ...state, ...updates };
}

function createReply(
  text: string,
  state: ConversationState,
  options: {
    intent?: string;
    intents?: string[];
    confidence?: number;
    needsClarification?: boolean;
    recommendations?: BanjarmasinVehicle[];
    knowledgeItems?: KnowledgeItem[];
  } = {},
): BanjarmasinConversationTurn {
  const knowledgeItems = options.knowledgeItems ?? [];
  return {
    state,
    reply: {
      text,
      intent: options.intent ?? state.activeIntent ?? "UNKNOWN_INTENT",
      intents: options.intents ?? [options.intent ?? state.activeIntent ?? "UNKNOWN_INTENT"],
      confidence: options.confidence ?? 0.9,
      needsClarification: options.needsClarification ?? false,
      recommendations: options.recommendations ?? [],
      knowledgeItems,
      sources: getSources(knowledgeItems),
    },
  };
}

function isCapabilityQuestion(normalized: string) {
  return /\b(apa saja yang bisa kamu bantu|bisa bantu apa|kamu bisa apa|kemampuanmu|kemampuan kamu|bisa ngapain|fitur apa)\b/.test(
    normalized,
  );
}

function isCancellation(normalized: string, state: ConversationState) {
  const rentalContext =
    state.currentTopic === "rental" ||
    (state.rentalFlowActive &&
      /\b(rental|sewa|booking|mobil)\b/.test(normalized));
  return (
    /\b(batal|cancel|tidak jadi|stop)\b/.test(normalized) &&
    rentalContext
  );
}

function isHumanContactRequest(normalized: string) {
  return (
    /\b(hubungi|hubungkan|sambungkan|chat|bicara|kontak|teruskan|minta)\b.{0,35}\b(admin|cs|customer service|manusia|whatsapp)\b/.test(
      normalized,
    ) || /\b(whatsapp admin|kontak admin|nomor whatsapp)\b/.test(normalized)
  );
}

function isRentalRequest(
  normalized: string,
  intent: string,
  intents: string[],
) {
  return (
    [
      "PRICE_INQUIRY",
      "VEHICLE_INFORMATION",
      "AIRPORT_TRANSFER",
      "RENTAL_SERVICE",
    ].some((candidate) => intents.includes(candidate)) ||
    /\b(butuh mobil|sewa mobil|rental mobil|booking mobil|antar jemput bandara)\b/.test(
      normalized,
    ) ||
    intent === "PRICE_INQUIRY"
  );
}

function isVehicleListRequest(normalized: string) {
  return /\b(mobil apa saja|armada apa saja|pilihan (?:mobil|armada)|daftar armada|semua armada|jenis mobil)\b/.test(
    normalized,
  );
}

function getLocalTopic(intents: string[]): ConversationState["currentTopic"] {
  const found = intents.filter((intent) => localIntents.has(intent));
  if (found.length !== 1) return found.length ? "local" : null;
  const category = categoryByIntent[found[0]];
  if (category === "food") return "food";
  if (category === "restaurant") return "restaurant";
  if (category === "hotel") return "hotel";
  if (["attraction", "destination", "itinerary", "travel-guide"].includes(category)) {
    return "tourism";
  }
  return "local";
}

function parsePickupTime(normalized: string) {
  const time = normalized.match(/\b(?:jam\s*)?([01]?\d|2[0-3])(?:[:.]([0-5]\d))?\s*(pagi|siang|sore|malam)\b/);
  if (time) return time[0].trim();
  const partOfDay = normalized.match(/\b(pagi|siang|sore|malam)\b/);
  return partOfDay?.[1] ?? null;
}

function withDate(slots: RentalSlots, date: RentalDateValue) {
  return { ...slots, rentalDate: date };
}

function clearRentalSlots(slots: RentalSlots): RentalSlots {
  return {
    ...slots,
    vehicleModel: null,
    passengerCount: null,
    rentalDate: null,
    rentalDuration: null,
    pickupTime: null,
    pickupLocation: null,
    destination: null,
    serviceType: null,
  };
}

function getBookingResponse(
  state: ConversationState,
  preface?: string,
): BanjarmasinConversationTurn {
  const pendingSlot = getNextPendingSlot(state.slots);
  const nextState = normalizeState(state, {
    currentTopic: "rental",
    activeIntent: "RENTAL_BOOKING",
    pendingSlot,
    lastAssistantQuestion: pendingSlot
      ? getPendingQuestion(pendingSlot, state.slots)
      : null,
    rentalFlowActive: true,
  });
  const recommendations = getRecommendations(state.slots);
  const question = pendingSlot
    ? getPendingQuestion(pendingSlot, state.slots)
    : "Detail kebutuhan sudah tercatat. Ketersediaan dan harga tetap perlu dikonfirmasi oleh admin.";
  const vehicleName = getVehicle(state.slots.vehicleModel)?.name;
  const prefix = preface ? `${preface} ` : "";
  const context =
    vehicleName && state.slots.passengerCount
      ? `${vehicleName} tercatat berkapasitas hingga ${getVehicle(state.slots.vehicleModel)?.capacity} penumpang. `
      : "";
  return createReply(`${prefix}${context}${question}`, nextState, {
    intent: "RENTAL_BOOKING",
    intents: ["RENTAL_BOOKING"],
    recommendations,
  });
}

function getLocalSearchReply(
  message: string,
  classifier: ReturnType<typeof getBanjarmasinAssistantReply>,
  state: ConversationState,
): BanjarmasinConversationTurn {
  const normalized = normalizeBanjarmasinMessage(message);
  const restaurantRequested =
    classifier.intents.includes("RESTAURANT_SEARCH") ||
    /\b(restoran|rumah makan|warung|tempat makan)\b/.test(normalized);
  const foodRequested =
    classifier.intents.includes("FOOD_SEARCH") ||
    /\b(kuliner|makanan|masakan|hidangan|makan|soto|kue)\b/.test(normalized);
  let items = classifier.knowledgeItems;
  let text: string;
  if (restaurantRequested && !foodRequested && !items.length) {
    text =
      "Saya belum menemukan tempat makan yang informasinya cukup didukung sumber untuk direkomendasikan. Saya tidak akan menambahkan tempat yang detailnya belum dapat dipastikan.";
  } else if (foodRequested && !restaurantRequested) {
    if (!items.length) {
      items = searchLocalKnowledge({
        category: "food",
        query: "kuliner khas Banjar",
        limit: 3,
      }).map(({ item }) => item);
    }
    text = listFoodAndAskPreference(items);
  } else if (restaurantRequested && foodRequested) {
    const foodItems = items.filter((item) => item.category === "food");
    const restaurantItems = items.filter((item) => item.category === "restaurant");
    const sections = [];
    if (foodItems.length) {
      sections.push(`Hidangan:\n${formatKnowledgeResponse(foodItems)}`);
    }
    if (restaurantItems.length) {
      sections.push(`Tempat makan:\n${formatKnowledgeResponse(restaurantItems)}`);
    }
    if (!restaurantItems.length) {
      sections.push(
        "Saya belum menemukan tempat makan yang informasinya cukup didukung sumber untuk direkomendasikan.",
      );
    }
    text = sections.join("\n\n");
  } else {
    text = formatKnowledgeResponse(items);
  }

  const nextState = normalizeState(state, {
    currentTopic: getLocalTopic(classifier.intents),
    activeIntent: classifier.intent,
    pendingSlot: null,
    lastAssistantQuestion:
      foodRequested && !restaurantRequested
        ? "Anda ingin mencari hidangan khas atau tempat makan/restoran?"
        : null,
    lastResults: knowledgeRefs(items),
  });
  return createReply(text, nextState, {
    intent: classifier.intent,
    intents: classifier.intents,
    confidence: classifier.confidence,
    needsClarification: items.length === 0,
    knowledgeItems: items,
  });
}

function getContextReply(
  message: string,
  state: ConversationState,
): BanjarmasinConversationTurn | undefined {
  if (!state.lastResults.length) return undefined;
  const normalized = normalizeBanjarmasinMessage(message);
  if (!/\b(yang|itu|tadi|sebelumnya|nomor|opsi|pilihan|lebih|gede|besar|dekat)\b/.test(normalized)) {
    return undefined;
  }
  const index = getOrdinalIndex(normalized);
  if (state.lastResults.some((result) => result.type === "vehicle")) {
    if (index !== undefined) {
      const result = state.lastResults[index];
      const selected = result?.type === "vehicle" ? getVehicleById(result.id) : undefined;
      if (selected) {
        const slots = { ...state.slots, vehicleModel: selected.code };
        return getBookingResponse(
          normalizeState(state, { slots, lastResults: vehicleRefs([selected]) }),
          `Baik, pilihan nomor ${index + 1} adalah ${selected.name}.`,
        );
      }
    }
    if (/\b(lebih besar|gede dikit|lebih gede|kapasitas lebih besar)\b/.test(normalized)) {
      const current = getVehicle(state.slots.vehicleModel);
      if (!current) {
        return createReply(
          "Lebih besar dibandingkan armada yang mana? Toyota Avanza dan Innova Reborn tercatat hingga 7 penumpang, sedangkan Hiace Premio 14–16 penumpang.",
          state,
          { intent: "VEHICLE_INFORMATION", needsClarification: true },
        );
      }
      const larger = vehicleModels
        .filter((vehicle) => vehicle.capacity > current.capacity)
        .sort((left, right) => left.capacity - right.capacity)[0];
      if (larger) {
        const slots = { ...state.slots, vehicleModel: larger.code };
        return getBookingResponse(
          normalizeState(state, { slots, lastResults: vehicleRefs([larger]) }),
          `Pilihan dengan kapasitas lebih besar dari ${current.name} adalah ${larger.name}.`,
        );
      }
      return createReply(
        `${current.name} sudah merupakan pilihan berkapasitas terbesar dalam daftar yang ada. Jika jumlah penumpang berubah, beri tahu saya agar pilihan dapat disesuaikan.`,
        state,
        { intent: "VEHICLE_INFORMATION" },
      );
    }
    if (/\b(yang tadi|yang itu|pilih yang itu)\b/.test(normalized)) {
      return createReply(
        "Saya menampilkan beberapa armada. Pilih nomor 1, 2, atau 3 agar saya tidak salah memilih.",
        state,
        { intent: "VEHICLE_INFORMATION", needsClarification: true },
      );
    }
  }

  const previousKnowledge = getKnowledgeResults(state);
  if (previousKnowledge.length && state.currentTopic === "food" && /\b(gede|besar|porsi)\b/.test(normalized)) {
    return createReply(
      "Maksudnya porsi hidangan yang lebih besar, atau Anda ingin pilihan makanan yang lebih mengenyangkan?",
      state,
      { intent: state.activeIntent ?? "FOOD_SEARCH", needsClarification: true },
    );
  }
  if (/\b(lebih dekat|terdekat|dekat)\b/.test(normalized)) {
    return createReply(
      "Lebih dekat dari kawasan mana? Saya perlu titik awalnya agar tidak menebak jarak.",
      state,
      { intent: state.activeIntent ?? "LOCAL_SEARCH", needsClarification: true },
    );
  }
  if (index !== undefined) {
    const selected = previousKnowledge[index];
    if (selected) {
      const selectedState = normalizeState(state, {
        lastResults: knowledgeRefs([selected]),
      });
      return createReply(
        formatKnowledgeResponse([selected]),
        selectedState,
        {
          intent: state.activeIntent ?? "LOCAL_SEARCH",
          knowledgeItems: [selected],
        },
      );
    }
  }
  if (previousKnowledge.length === 1 && /\b(yang tadi|yang itu|tempat itu|lokasi itu|alamatnya|detailnya)\b/.test(normalized)) {
    return createReply(
      formatKnowledgeResponse(previousKnowledge),
      state,
      {
        intent: state.activeIntent ?? "LOCAL_SEARCH",
        knowledgeItems: previousKnowledge,
      },
    );
  }
  if (/\b(yang tadi|yang itu|sebelumnya)\b/.test(normalized)) {
    return createReply(
      "Ada beberapa hasil sebelumnya. Yang Anda maksud nomor berapa?",
      state,
      { intent: state.activeIntent ?? "LOCAL_SEARCH", needsClarification: true },
    );
  }
  return undefined;
}

function getExplicitContactReply(state: ConversationState) {
  const nextState = normalizeState(state, {
    humanRequested: true,
    lastAssistantQuestion: null,
  });
  return createReply(
    "Baik, saya siapkan tautan untuk menghubungi admin. Informasi ketersediaan dan harga akan dikonfirmasi langsung oleh admin.",
    nextState,
    { intent: "HUMAN_CONTACT" },
  );
}

function updateRentalSlots(
  message: string,
  state: ConversationState,
  now: Date,
) {
  const classifier = getBanjarmasinAssistantReply(message, toLegacySlots(state.slots), {
    knowledgeItems: getKnowledgeResults(state),
  });
  let slots = fromLegacySlots(state.slots, classifier.slots);
  const vehicleMention = getVehicleMention(normalizeBanjarmasinMessage(message));
  if (vehicleMention) slots = { ...slots, vehicleModel: vehicleMention };
  const parsedDate = parseIndonesianRentalDate(
    message,
    now,
    state.slots.rentalDate,
  );
  if (parsedDate) slots = withDate(slots, parsedDate);
  const pickupTime = parsePickupTime(normalizeBanjarmasinMessage(message));
  if (pickupTime) slots = { ...slots, pickupTime };
  return { classifier, slots, parsedDate, vehicleMention };
}

export function processBanjarmasinMessage(
  message: string,
  inputState: ConversationState,
  now: Date = new Date(),
): BanjarmasinConversationTurn {
  const normalized = normalizeBanjarmasinMessage(message);
  const revalidatedDate = inputState.slots.rentalDate
    ? revalidateRentalDate(inputState.slots.rentalDate, now)
    : null;
  const dateExpired =
    inputState.slots.rentalDate?.status !== "past" &&
    revalidatedDate?.status === "past";
  const state: ConversationState = {
    ...inputState,
    slots: { ...inputState.slots, rentalDate: revalidatedDate },
    ...(dateExpired && inputState.rentalFlowActive
      ? {
          pendingSlot: "rentalDate" as const,
          lastAssistantQuestion: getDateQuestion(revalidatedDate),
        }
      : {}),
  };
  const classifier = getBanjarmasinAssistantReply(message, toLegacySlots(state.slots), {
    knowledgeItems: getKnowledgeResults(state),
  });

  if (isCapabilityQuestion(normalized)) {
    const response =
      "Saya bisa membantu memilih kendaraan dari armada yang tercantum, mencatat tanggal dan kebutuhan perjalanan, serta mencari informasi lokal Banjarmasin yang bersumber—seperti kuliner, penginapan, wisata, fasilitas, dan transportasi. Harga, ketersediaan unit, dan persyaratan layanan perlu dikonfirmasi admin.";
    return createReply(response, state, {
      intent: "ASK_CAPABILITIES",
      intents: ["ASK_CAPABILITIES"],
      confidence: 1,
    });
  }

  if (isCancellation(normalized, state)) {
    const nextState = normalizeState(state, {
      currentTopic: null,
      activeIntent: null,
      pendingSlot: null,
      lastAssistantQuestion: null,
      lastResults: [],
      rentalFlowActive: false,
      humanRequested: false,
      slots: clearRentalSlots(state.slots),
    });
    return createReply(
      "Baik, rencana rental dibatalkan dan detail sewa yang tadi dicatat sudah dihapus. Saya tetap bisa membantu mencari informasi lokal Banjarmasin.",
      nextState,
      { intent: "CANCEL_RENTAL", intents: ["CANCEL_RENTAL"] },
    );
  }

  if (isHumanContactRequest(normalized)) {
    return getExplicitContactReply(state);
  }

  if (/\b(lanjut|teruskan)\s+(rental|sewa|booking)\b/.test(normalized)) {
    if (state.rentalFlowActive) {
      return getBookingResponse(state, "Baik, kita lanjutkan kebutuhan rental sebelumnya.");
    }
    return createReply(
      "Belum ada detail rental yang tersimpan. Ceritakan kebutuhan kendaraan atau jumlah penumpangnya untuk memulai.",
      state,
      { intent: "RENTAL_BOOKING", needsClarification: true },
    );
  }

  const classifierIsRental = isRentalRequest(
    normalized,
    classifier.intent,
    classifier.intents,
  );
  const localRequested = classifier.intents.some((intent) =>
    localIntents.has(intent),
  );
  if (localRequested && !classifierIsRental) {
    let localState = state;
    if (state.rentalFlowActive && state.currentTopic === "rental") {
      localState = normalizeState(state, {
        pendingSlot: null,
        lastAssistantQuestion: null,
      });
    }
    return getLocalSearchReply(message, classifier, localState);
  }

  const explicitDate = parseIndonesianRentalDate(
    message,
    now,
    state.slots.rentalDate,
  );
  const mentionedVehicle = getVehicleMention(normalized);
  if (
    mentionedVehicle &&
    /\b(kapasitas|muat|berapa penumpang|jumlah penumpang)\b/.test(normalized)
  ) {
    const vehicle = getVehicle(mentionedVehicle);
    if (vehicle) {
      const listedVehicle = banjarmasinVehicles.find(
        (candidate) => candidate.name === vehicle.name,
      );
      const question =
        state.rentalFlowActive && state.pendingSlot === "vehicleModel"
          ? `Apakah Anda ingin memilih ${vehicle.name}?`
          : null;
      const vehicleRef = vehicleModels.find(
        (candidate) => candidate.code === mentionedVehicle,
      );
      const nextState = question && vehicleRef
        ? normalizeState(state, {
            lastResults: vehicleRefs([vehicleRef]),
            lastAssistantQuestion: question,
          })
        : state;
      return createReply(
        `${vehicle.name} tercatat dengan kapasitas ${listedVehicle?.capacityLabel ?? `hingga ${vehicle.capacity} penumpang`}.${question ? ` ${question}` : ""}`,
        nextState,
        { intent: "VEHICLE_INFORMATION" },
      );
    }
  }
  if (!explicitDate && !mentionedVehicle) {
    const contextualReply = getContextReply(message, state);
    if (contextualReply) return contextualReply;
  }
  const isContextualFoodElaboration =
    state.currentTopic === "food" &&
    state.lastResults.some((result) => result.type === "knowledge") &&
    /\b(gede|besar|porsi|lebih enak)\b/.test(normalized);
  if (isContextualFoodElaboration) {
    return (
      getContextReply(message, state) ??
      createReply(
        "Maksudnya porsi hidangan yang lebih besar, atau Anda ingin pilihan makanan yang lebih mengenyangkan?",
        state,
        { intent: state.activeIntent ?? "FOOD_SEARCH", needsClarification: true },
      )
    );
  }

  const rentalTopicIsActive =
    state.rentalFlowActive && state.currentTopic === "rental";
  if (classifierIsRental || rentalTopicIsActive || explicitDate || mentionedVehicle) {
    const { classifier: parsed, slots, parsedDate, vehicleMention } =
      updateRentalSlots(message, state, now);
    const isStartingRental = classifierIsRental || Boolean(vehicleMention || explicitDate);
    const rentalState = normalizeState(state, {
      currentTopic: "rental",
      activeIntent: "RENTAL_BOOKING",
      rentalFlowActive: state.rentalFlowActive || isStartingRental,
      slots,
      lastResults: vehicleMention
        ? vehicleRefs(
            vehicleModels.filter((vehicle) => vehicle.code === vehicleMention),
          )
        : state.lastResults.filter((result) => result.type === "vehicle"),
      humanRequested: state.humanRequested,
    });
    if (isStartingRental || state.rentalFlowActive) {
      const nextSlot = getNextPendingSlot(slots);
      if (parsedDate && parsedDate.status !== "valid") {
        const dateQuestion = getDateQuestion(parsedDate);
        const withPendingDate = normalizeState(rentalState, {
          pendingSlot: "rentalDate",
          lastAssistantQuestion: dateQuestion,
        });
        return createReply(dateQuestion, withPendingDate, {
          intent: "RENTAL_BOOKING",
          intents: [...new Set(["RENTAL_BOOKING", ...parsed.intents])],
          recommendations: getRecommendations(slots),
          needsClarification: true,
        });
      }
      if (!parsedDate && slots.rentalDate?.status === "past") {
        const dateQuestion = getDateQuestion(slots.rentalDate);
        return createReply(
          dateQuestion,
          normalizeState(rentalState, {
            pendingSlot: "rentalDate",
            lastAssistantQuestion: dateQuestion,
          }),
          { intent: "RENTAL_BOOKING", needsClarification: true },
        );
      }
      if (parsed.intent === "PRICE_INQUIRY") {
        const pending = getNextPendingSlot(slots);
        const nextState = normalizeState(rentalState, {
          pendingSlot: pending,
          lastAssistantQuestion: pending
            ? getPendingQuestion(pending, slots)
            : null,
        });
        const followUp = pending
          ? ` Jika Anda ingin melanjutkan, ${getPendingQuestion(pending, slots)}`
          : "";
        return createReply(
          `Harga perlu dikonfirmasi oleh admin; saya tidak akan menebak tarif.${followUp}`,
          nextState,
          {
            intent: "PRICE_INQUIRY",
            recommendations: getRecommendations(slots),
          },
        );
      }
      if (parsedDate?.status === "valid" && slots.rentalDate) {
        const dateText = `Tanggal ${formatRentalDate(slots.rentalDate)} sudah dicatat.`;
        return getBookingResponse(rentalState, dateText);
      }
      if (mentionedVehicle || vehicleMention) {
        const selected = getVehicle(slots.vehicleModel);
        const preface =
          state.slots.vehicleModel && state.slots.vehicleModel !== slots.vehicleModel
            ? `Siap, saya ganti pilihan ke ${selected?.name}.`
            : selected
              ? `Baik, saya catat pilihan ${selected.name}.`
              : undefined;
        return getBookingResponse(rentalState, preface);
      }
      if (isVehicleListRequest(normalized) || classifier.intent === "VEHICLE_INFORMATION") {
        const choices = getAllVehicleChoices(slots.passengerCount);
        const nextState = normalizeState(rentalState, {
          pendingSlot: "vehicleModel",
          lastResults: vehicleRefs(choices),
          lastAssistantQuestion: getPendingQuestion("vehicleModel", slots),
        });
        const recommendations = getRecommendations(slots);
        const question = getPendingQuestion("vehicleModel", slots);
        const prefix =
          slots.passengerCount && recommendations.length
            ? `Untuk ${slots.passengerCount} penumpang, pilihan yang paling sesuai dari kapasitas tercatat adalah ${recommendations.map((vehicle) => vehicle.name).join(" atau ")}. `
            : "";
        return createReply(`${prefix}${question}`, nextState, {
          intent: "VEHICLE_INFORMATION",
          intents: parsed.intents,
          recommendations,
        });
      }
      if (
        state.pendingSlot === "rentalDate" &&
        !parsedDate &&
        /\b(pagi|siang|sore|malam)\b/.test(normalized)
      ) {
        const question =
          "Saya catat waktu penjemputan. Tanggal dan bulannya kapan?";
        return createReply(question, normalizeState(rentalState, {
          pendingSlot: "rentalDate",
          lastAssistantQuestion: question,
        }), {
          intent: "RENTAL_BOOKING",
          needsClarification: true,
        });
      }
      if (nextSlot) {
        const preface =
          parsed.intent === "AIRPORT_TRANSFER"
            ? "Antar jemput Bandara Syamsudin Noor dapat dikonsultasikan; jadwal dan ketersediaan tetap perlu dikonfirmasi admin."
            : undefined;
        return getBookingResponse(rentalState, preface);
      }
      return getBookingResponse(
        rentalState,
        parsed.intent === "AIRPORT_TRANSFER"
          ? "Antar jemput bandara dapat dikonsultasikan; jadwal dan ketersediaan tetap perlu dikonfirmasi admin."
          : undefined,
      );
    }
  }

  if (classifier.intent === "GREETING") {
    return createReply(
      "Halo! Saya bisa membantu informasi lokal Banjarmasin atau mencatat kebutuhan rental. Apa yang ingin Anda cari?",
      state,
      { intent: "GREETING", intents: classifier.intents },
    );
  }
  if (classifier.intent === "THANK_YOU") {
    return createReply(
      "Sama-sama! Saya siap membantu jika Anda ingin melanjutkan.",
      state,
      { intent: "THANK_YOU", intents: classifier.intents },
    );
  }
  if (classifier.intent === "OUT_OF_SCOPE") {
    return createReply(
      "Topik itu di luar cakupan saya. Saya fokus pada informasi lokal Banjarmasin yang bersumber dan kebutuhan rental Vicky Rentcar.",
      state,
      { intent: "OUT_OF_SCOPE", intents: classifier.intents, needsClarification: true },
    );
  }
  return createReply(
    state.pendingSlot
      ? `Saya belum menangkap jawaban untuk ${getPendingQuestion(state.pendingSlot, state.slots)}`
      : "Saya belum memahami maksudnya. Saya bisa membantu informasi lokal Banjarmasin atau kebutuhan rental; boleh diperjelas?",
    state,
    {
      intent: "UNKNOWN_INTENT",
      intents: classifier.intents,
      confidence: classifier.confidence,
      needsClarification: true,
    },
  );
}

