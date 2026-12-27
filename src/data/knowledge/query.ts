import attractionData from "./attractions.json";
import culturalSiteData from "./cultural-sites.json";
import destinationData from "./destinations.json";
import educationData from "./education.json";
import foodData from "./foods.json";
import healthcareData from "./healthcare.json";
import hotelData from "./hotels.json";
import itineraryData from "./itineraries.json";
import localAreaData from "./local-areas.json";
import restaurantData from "./restaurants.json";
import shoppingData from "./shopping.json";
import transportationData from "./transportation.json";
import vehicleData from "./vehicles.json";
import {
  KnowledgeItemSchema,
  type KnowledgeCategory,
  type KnowledgeItem,
  type VerificationStatus,
} from "./types";
import {
  getKnowledgeLocationTerms,
  inferKnowledgeLocation,
  knowledgeItemMatchesLocation,
} from "./geography";

export type KnowledgeQuery = {
  category?: KnowledgeCategory;
  city?: string;
  query?: string;
  status?: VerificationStatus;
  includeUnverified?: boolean;
};

export type KnowledgeSearchOptions = KnowledgeQuery & {
  location?: string;
  limit?: number;
};

export type KnowledgeSearchResult = {
  item: KnowledgeItem;
  score: number;
  matchedTerms: string[];
};

const allKnowledge = KnowledgeItemSchema.array().parse([
  ...vehicleData,
  ...foodData,
  ...educationData,
  ...healthcareData,
  ...restaurantData,
  ...hotelData,
  ...attractionData,
  ...culturalSiteData,
  ...shoppingData,
  ...destinationData,
  ...transportationData,
  ...localAreaData,
  ...itineraryData,
]);

const categoryHints: Array<{
  categories: KnowledgeCategory[];
  terms: string[];
}> = [
  { categories: ["food", "restaurant"], terms: ["kuliner", "makanan", "masakan", "hidangan"] },
  { categories: ["food"], terms: ["soto", "kue", "kue tradisional"] },
  { categories: ["restaurant"], terms: ["restoran", "rumah makan", "warung", "tempat makan"] },
  { categories: ["hotel"], terms: ["hotel", "penginapan", "akomodasi", "guest house", "homestay"] },
  { categories: ["attraction", "destination"], terms: ["wisata", "destinasi", "objek wisata", "tempat wisata"] },
  { categories: ["cultural-site"], terms: ["budaya", "tradisi", "sasirangan", "kerajinan"] },
  { categories: ["shopping", "business"], terms: ["belanja", "pusat perbelanjaan", "pasar", "bisnis", "perdagangan"] },
  { categories: ["transportation"], terms: ["transportasi", "bandara", "terminal", "angkutan", "rute"] },
  { categories: ["education"], terms: ["pendidikan", "universitas", "kampus", "sekolah"] },
  { categories: ["healthcare"], terms: ["kesehatan", "rumah sakit", "klinik", "puskesmas", "apotek"] },
  { categories: ["public-service"], terms: ["layanan publik", "layanan pemerintah", "kantor pemerintahan"] },
  { categories: ["local-condition"], terms: ["banjir", "kemacetan", "cuaca", "kondisi jalan", "bencana"] },
  { categories: ["travel-guide", "itinerary"], terms: ["itinerary", "rencana perjalanan", "panduan perjalanan", "perjalanan keluarga"] },
  { categories: ["geography", "local-area"], terms: ["geografi", "wilayah", "kecamatan", "kelurahan", "kawasan"] },
  { categories: ["vehicle"], terms: ["kendaraan", "armada", "mobil", "rental", "sewa mobil"] },
];

const fuzzyCategoryTerms = new Set([
  "kuliner", "makanan", "masakan", "hidangan", "restoran", "hotel",
  "penginapan", "akomodasi", "wisata", "destinasi", "transportasi",
  "pendidikan", "kesehatan", "itinerary", "geografi", "kendaraan",
  "armada", "rental",
]);

const stopWords = new Set([
  "ada", "apa", "bagaimana", "bagus", "cari", "carikan", "dan", "dekat",
  "di", "dengan", "ini", "itu", "jelaskan", "mana", "mau", "mengenai",
  "untuk", "tolong", "yang", "tentang", "seputar", "informasi", "info",
  "rekomendasi", "terbaik", "saya", "ingin", "dong", "kah", "tahu",
  "terkait", "detail", "mengenal", "khas",
]);

function normalizeText(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("id-ID")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function editDistance(left: string, right: string) {
  const row = Array.from({ length: right.length + 1 }, (_, index) => index);
  for (let leftIndex = 1; leftIndex <= left.length; leftIndex += 1) {
    let previous = row[0];
    row[0] = leftIndex;
    for (let rightIndex = 1; rightIndex <= right.length; rightIndex += 1) {
      const current = row[rightIndex];
      row[rightIndex] = Math.min(
        row[rightIndex] + 1,
        row[rightIndex - 1] + 1,
        previous + (left[leftIndex - 1] === right[rightIndex - 1] ? 0 : 1),
      );
      previous = current;
    }
  }
  return row[right.length];
}

function isAdjacentTransposition(left: string, right: string) {
  if (left.length !== right.length) return false;
  const mismatches: number[] = [];
  for (let index = 0; index < left.length; index += 1) {
    if (left[index] !== right[index]) mismatches.push(index);
  }
  return (
    mismatches.length === 2 &&
    mismatches[1] === mismatches[0] + 1 &&
    left[mismatches[0]] === right[mismatches[1]] &&
    left[mismatches[1]] === right[mismatches[0]]
  );
}

function tokenSimilarity(queryToken: string, candidateToken: string) {
  if (queryToken === candidateToken) return 1;
  if (isAdjacentTransposition(queryToken, candidateToken)) return 0.7;
  if (
    queryToken.length >= 4 &&
    candidateToken.startsWith(queryToken) &&
    candidateToken.length - queryToken.length <= 3
  ) {
    return 0.85;
  }
  const distance = editDistance(queryToken, candidateToken);
  const allowance = queryToken.length >= 8 ? 2 : queryToken.length >= 3 ? 1 : 0;
  return distance <= allowance ? 0.7 : 0;
}

function inferCategories(query: string) {
  return categoryHints
    .filter(({ terms }) =>
      terms.some((term) => {
        const normalizedTerm = normalizeText(term);
        if (` ${query} `.includes(` ${normalizedTerm} `)) return true;
        if (
          normalizedTerm.includes(" ") ||
          !fuzzyCategoryTerms.has(normalizedTerm)
        ) {
          return false;
        }
        return query.split(" ").some(
          (token) => tokenSimilarity(token, normalizedTerm) >= 0.7,
        );
      }),
    )
    .flatMap(({ categories }) => categories);
}

function getSearchableText(item: KnowledgeItem) {
  return normalizeText(
    [
      item.name,
      item.slug,
      item.description,
      item.city ?? "",
      item.region ?? "",
      item.administrative_area ?? "",
      item.address ?? "",
      ...item.facilities,
      ...item.recommended_for,
      ...item.highlights,
      ...item.details.flatMap(({ label, value }) => [label, value]),
      ...item.sources.map(({ title }) => title),
    ].join(" "),
  );
}

function getRelatedText(item: KnowledgeItem) {
  return normalizeText(
    [
      item.name,
      item.description,
      item.administrative_area ?? "",
      ...item.highlights,
      ...item.recommended_for,
    ].join(" "),
  );
}

export function queryKnowledgeBase(
  options: KnowledgeQuery = {},
): KnowledgeItem[] {
  const normalizedQuery = options.query && normalizeText(options.query);
  const normalizedCity = options.city && normalizeText(options.city);

  return allKnowledge.filter((item) => {
    if (options.category && item.category !== options.category) return false;
    if (options.status) {
      if (item.verification_status !== options.status) return false;
    } else if (
      !options.includeUnverified &&
      item.verification_status !== "VERIFIED"
    ) {
      return false;
    }

    if (
      normalizedCity &&
      normalizeText(item.city ?? "") !== normalizedCity
    ) {
      return false;
    }

    if (normalizedQuery) {
      const searchableText = getSearchableText(item);
      const matches = normalizedQuery
        .split(/\s+/)
        .every((word) => searchableText.includes(word));
      if (!matches) return false;
    }

    return true;
  });
}

export function searchLocalKnowledge(
  options: KnowledgeSearchOptions = {},
): KnowledgeSearchResult[] {
  const normalizedQuery = normalizeText(options.query ?? "");
  const inferredCategories = options.category
    ? [options.category]
    : inferCategories(normalizedQuery);
  const location = options.location ?? inferKnowledgeLocation(normalizedQuery);
  const locationTerms = location
    ? getKnowledgeLocationTerms(location)
    : [];
  const categoryTerms = new Set(
    [
      "kuliner", "makanan", "masakan", "hidangan", "restoran", "rumah makan",
      "warung", "tempat makan", "hotel", "penginapan", "akomodasi", "guest house",
      "homestay", "wisata", "destinasi", "objek wisata", "tempat wisata",
      "budaya", "tradisi", "kerajinan", "belanja", "pusat perbelanjaan",
      "bisnis", "perdagangan", "transportasi", "terminal", "angkutan", "rute",
      "pendidikan", "universitas", "kampus", "sekolah", "kesehatan",
      "rumah sakit", "klinik", "puskesmas", "apotek", "layanan publik",
      "layanan pemerintah", "kantor pemerintahan", "banjir", "kemacetan", "cuaca",
      "kondisi jalan", "bencana", "itinerary", "rencana perjalanan",
      "panduan perjalanan", "perjalanan keluarga", "geografi", "wilayah",
      "kecamatan", "kelurahan", "kawasan", "kendaraan", "armada", "mobil",
      "rental", "sewa mobil",
    ]
      .map(normalizeText)
      .flatMap((term) => term.split(" ")),
  );
  const queryTerms = normalizedQuery
    .split(" ")
    .filter(
      (term) =>
        term.length > 1 &&
        !stopWords.has(term) &&
        !categoryTerms.has(term) &&
        !locationTerms.some((locationTerm) =>
          normalizeText(locationTerm).split(" ").includes(term),
        ),
    );
  const entries = queryKnowledgeBase({
    includeUnverified: options.includeUnverified,
    status: options.status,
  });

  return entries
    .filter((item) => {
      if (inferredCategories.length && !inferredCategories.includes(item.category)) {
        return false;
      }
      if (options.city && normalizeText(item.city ?? "") !== normalizeText(options.city)) {
        return false;
      }
      return !location || knowledgeItemMatchesLocation(item, location);
    })
    .map((item) => {
      const searchableText = getSearchableText(item);
      const nameText = normalizeText(item.name);
      const candidateTokens = [...new Set(searchableText.split(" "))];
      const matchedTerms = queryTerms.filter((term) =>
        candidateTokens.some((candidate) => tokenSimilarity(term, candidate) > 0),
      );
      const nameMatches = queryTerms.filter((term) =>
        nameText.split(" ").some((candidate) => tokenSimilarity(term, candidate) > 0),
      );
      const score =
        (nameMatches.length ? 35 + nameMatches.length * 22 : 0) +
        matchedTerms.reduce((total, term) => {
          const bestSimilarity = Math.max(
            ...candidateTokens.map((candidate) => tokenSimilarity(term, candidate)),
          );
          return total + Math.round(bestSimilarity * 12);
        }, 0) +
        (inferredCategories.includes(item.category) ? 18 : 0) +
        (location && knowledgeItemMatchesLocation(item, location) ? 15 : 0) +
        (options.category === item.category ? 18 : 0);

      return { item, score, matchedTerms };
    })
    .filter(
      ({ score, matchedTerms }) =>
        queryTerms.length === 0 ||
        (matchedTerms.length > 0 && score >= 20) ||
        score >= 35,
    )
    .sort(
      (left, right) =>
        right.score - left.score ||
        left.item.name.localeCompare(right.item.name, "id-ID"),
    )
    .slice(0, Math.max(0, options.limit ?? 10));
}

export function getKnowledgeItemBySlug(
  category: KnowledgeCategory,
  slug: string,
  options: Pick<KnowledgeQuery, "includeUnverified"> = {},
): KnowledgeItem | undefined {
  return queryKnowledgeBase({
    category,
    includeUnverified: options.includeUnverified,
  }).find((item) => item.slug === slug);
}

export function getEntityById(
  id: string,
  options: Pick<KnowledgeQuery, "includeUnverified"> = {},
) {
  return queryKnowledgeBase(options).find((item) => item.id === id);
}

export function getEntitiesByCategory(
  category: KnowledgeCategory,
  options: Pick<KnowledgeQuery, "includeUnverified" | "status"> = {},
) {
  return queryKnowledgeBase({ ...options, category });
}

export function getEntitiesByLocation(
  location: string,
  options: Pick<KnowledgeQuery, "includeUnverified" | "status"> = {},
) {
  return queryKnowledgeBase(options).filter((item) =>
    knowledgeItemMatchesLocation(item, location),
  );
}

export function getRelatedEntities(
  id: string,
  options: Pick<KnowledgeQuery, "includeUnverified"> & { limit?: number } = {},
) {
  const source = getEntityById(id, options);
  if (!source) return [];
  const sourceTerms = new Set(
    getRelatedText(source).split(" ").filter((term) => term.length > 3),
  );
  return queryKnowledgeBase(options)
    .filter((item) => item.id !== id)
    .map((item) => ({
      item,
      score: getRelatedText(item)
        .split(" ")
        .filter((term) => term.length > 3 && sourceTerms.has(term)).length * 10 +
        (item.category === source.category ? 5 : 0),
    }))
    .filter(({ score }) => score > 0)
    .sort(
      (left, right) =>
        right.score - left.score ||
        left.item.name.localeCompare(right.item.name, "id-ID"),
    )
    .slice(0, Math.max(0, options.limit ?? 5))
    .map(({ item }) => item);
}

export function getVerifiedRecommendations(options: KnowledgeSearchOptions) {
  return searchLocalKnowledge({
    ...options,
    status: "VERIFIED",
    includeUnverified: false,
  });
}

export function getTravelGuide(
  slug: string,
  options: Pick<KnowledgeQuery, "includeUnverified"> = {},
) {
  return getKnowledgeItemBySlug("itinerary", slug, options);
}

export function getRentalKnowledge(
  options: Omit<KnowledgeSearchOptions, "category"> = {},
) {
  return searchLocalKnowledge({ ...options, category: "vehicle" });
}
