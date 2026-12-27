import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { getBanjarmasinAssistantReply } from "../../src/app/banjarmasin/banjarmasin-assistant";

type EvaluationCase = {
  id: string;
  sourceGroup: string;
  text: string;
  expectedIntent: string;
  source: "locally-authored-evaluation-template";
};

const intentSeeds: Array<{ intent: string; subjects: string[] }> = [
  {
    intent: "FOOD_SEARCH",
    subjects: [
      "kuliner Banjar",
      "makanan khas Banjar",
      "Soto Banjar",
      "kue tradisional Banjar",
      "hidangan lokal",
    ],
  },
  {
    intent: "RESTAURANT_SEARCH",
    subjects: [
      "restoran di pusat kota",
      "rumah makan lokal",
      "warung makan",
      "tempat makan keluarga",
      "daftar restoran",
    ],
  },
  {
    intent: "HOTEL_SEARCH",
    subjects: [
      "hotel di Banjarmasin",
      "penginapan keluarga",
      "akomodasi di pusat kota",
      "guest house lokal",
      "homestay di Banjarmasin",
    ],
  },
  {
    intent: "TOURISM_SEARCH",
    subjects: [
      "wisata Banjarmasin",
      "objek wisata lokal",
      "tempat wisata keluarga",
      "destinasi di Banjarmasin",
      "tujuan wisata budaya",
    ],
  },
  {
    intent: "CULTURE_SEARCH",
    subjects: [
      "budaya Banjar",
      "tradisi Banjar",
      "sasirangan",
      "kerajinan lokal",
      "situs budaya",
    ],
  },
  {
    intent: "SHOPPING_SEARCH",
    subjects: [
      "belanja di Banjarmasin",
      "pusat perbelanjaan lokal",
      "mall di kota",
      "pasar tradisional",
      "tempat belanja keluarga",
    ],
  },
  {
    intent: "TRANSPORT_SEARCH",
    subjects: [
      "transportasi umum",
      "terminal di Banjarmasin",
      "angkutan lokal",
      "rute transportasi",
      "transportasi menuju bandara",
    ],
  },
  {
    intent: "EDUCATION_SEARCH",
    subjects: [
      "pendidikan di Banjarmasin",
      "universitas lokal",
      "kampus negeri",
      "sekolah di kota",
      "informasi perguruan tinggi dan kampus",
    ],
  },
  {
    intent: "HEALTHCARE_SEARCH",
    subjects: [
      "layanan kesehatan",
      "rumah sakit di Banjarmasin",
      "klinik lokal",
      "puskesmas di kota",
      "apotek di Banjarmasin",
    ],
  },
  {
    intent: "ITINERARY_SEARCH",
    subjects: [
      "itinerary Banjarmasin",
      "rencana perjalanan keluarga",
      "panduan perjalanan lokal",
      "itinerary tiga hari",
      "rencana perjalanan wisata",
    ],
  },
];

const sentenceFrames: Array<(subject: string) => string> = [
  (subject) => `Tolong carikan ${subject} di Banjarmasin.`,
  (subject) => `Boleh jelaskan apa yang tersedia terkait ${subject} sekitar Banjarmasin?`,
  (subject) => `Saya sedang menyusun kunjungan; ada informasi ${subject} untuk dipertimbangkan?`,
  (subject) => `Could you help me find verified information about ${subject} in Banjarmasin?`,
  (subject) => `Mau tahu ${subject} yang ada di Banjarmasin, kalau bisa jelaskan ringkas.`,
  (subject) => `Dari sumber yang tersedia, apa yang diketahui tentang ${subject} di wilayah Banjarmasin?`,
  (subject) => `Please help me understand where to find ${subject} around Banjarmasin and what is known.`,
  (subject) => `Saya butuh panduan: bagaimana menemukan ${subject}, dan apa catatan pentingnya?`,
  (subject) => `Kalau berkunjung ke Banjarmasin, apa yang bisa diketahui tentang ${subject}?`,
  (subject) => `Tolong rangkum lokasi administratif, karakteristik, dan hal yang belum diketahui tentang ${subject}.`,
];

function createEvaluationCases(): EvaluationCase[] {
  return intentSeeds.flatMap(({ intent, subjects }) =>
    subjects.flatMap((subject, subjectIndex) =>
      sentenceFrames.map((frame, frameIndex) => ({
        id: `${intent.toLowerCase()}-${subjectIndex + 1}-${frameIndex + 1}`,
        sourceGroup: `${intent.toLowerCase()}-seed-${subjectIndex + 1}`,
        text: frame(subject),
        expectedIntent: intent,
        source: "locally-authored-evaluation-template" as const,
      })),
    ),
  );
}

function legacyIntent(text: string) {
  const normalized = text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s/-]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
  const patterns: Array<[string, RegExp, number]> = [
    ["PRICE_INQUIRY", /\b(harga|tarif|biaya|berapa(?:\s+harga)?|ongkos)\b/, 1],
    ["VEHICLE_INFORMATION", /\b(armada|mobil|avanza|innova|reborn|hiace|kapasitas|muat)\b/, 0.9],
    ["AIRPORT_TRANSFER", /\b(bandara|airport|penerbangan|pesawat)\b/, 0.9],
    ["RENTAL_SERVICE", /\b(sewa|rental|sopir|lepas kunci|antar jemput)\b/, 0.85],
    ["GREETING", /^(halo|hai|hi|pagi|siang|sore|malam|permisi)\b/, 0.9],
    ["THANK_YOU", /\b(terima kasih|makasih|thanks)\b/, 0.9],
  ];
  return patterns
    .filter(([, pattern]) => pattern.test(normalized))
    .sort((left, right) => right[2] - left[2])[0]?.[0] ?? "UNKNOWN_INTENT";
}

describe("Banjarmasin assistant NLU evaluation", () => {
  it("measures 500 distinct, locally-authored multi-form intent cases against the legacy classifier", () => {
    const cases = createEvaluationCases();
    assert.equal(cases.length, 500);
    assert.equal(new Set(cases.map(({ text }) => text)).size, cases.length);
    assert.ok(cases.every(({ sourceGroup, source }) => sourceGroup && source));

    let legacyCorrect = 0;
    let candidateCorrect = 0;
    let groundedItems = 0;
    let returnedItems = 0;
    let repliesWithEvidence = 0;
    const coverageByIntent = new Map<string, { cases: number; retrieved: number }>();

    for (const testCase of cases) {
      if (legacyIntent(testCase.text) === testCase.expectedIntent) legacyCorrect += 1;
      const result = getBanjarmasinAssistantReply(testCase.text);
      if (result.intents.includes(testCase.expectedIntent)) candidateCorrect += 1;
      if (result.knowledgeItems.length > 0) repliesWithEvidence += 1;
      const coverage = coverageByIntent.get(testCase.expectedIntent) ?? {
        cases: 0,
        retrieved: 0,
      };
      coverage.cases += 1;
      if (result.knowledgeItems.length > 0) coverage.retrieved += 1;
      coverageByIntent.set(testCase.expectedIntent, coverage);
      if (!result.knowledgeItems.length) {
        assert.equal(result.needsClarification, true, testCase.id);
      }
      returnedItems += result.knowledgeItems.length;
      groundedItems += result.knowledgeItems.filter(
        (item) => item.verification_status === "VERIFIED" && item.sources.length > 0,
      ).length;
    }

    const legacyAccuracy = legacyCorrect / cases.length;
    const candidateIntentRecall = candidateCorrect / cases.length;
    const groundingRate = returnedItems ? groundedItems / returnedItems : 1;
    const retrievalCoverage = repliesWithEvidence / cases.length;
    const intentCoverage = Object.fromEntries(
      [...coverageByIntent].map(([intent, coverage]) => [
        intent,
        `${((coverage.retrieved / coverage.cases) * 100).toFixed(1)}%`,
      ]),
    );
    console.info(
      `NLU eval (${cases.length} synthetic cases): legacy=${(legacyAccuracy * 100).toFixed(1)}%, candidate intent recall=${(candidateIntentRecall * 100).toFixed(1)}%, verified-only grounding=${(groundingRate * 100).toFixed(1)}%, retrieval coverage=${(retrievalCoverage * 100).toFixed(1)}%, by intent=${JSON.stringify(intentCoverage)}`,
    );
    assert.ok(candidateIntentRecall >= 0.98);
    assert.equal(groundingRate, 1);
  });

  it("handles mixed intents and adversarial retrieval cases without weakening grounding", () => {
    const mixed = getBanjarmasinAssistantReply(
      "Saya butuh mobil sewaan dan info hotel di Banjarmasin",
    );
    assert.ok(mixed.intents.includes("RENTAL_SERVICE"));
    assert.ok(mixed.intents.includes("HOTEL_SEARCH"));
    assert.ok(
      mixed.knowledgeItems.every((item) => item.verification_status === "VERIFIED"),
    );

    const airportHotel = getBanjarmasinAssistantReply("Hotel dekat bandara di Banjarmasin");
    assert.ok(airportHotel.intents.includes("HOTEL_SEARCH"));
    assert.ok(!airportHotel.intents.includes("AIRPORT_TRANSFER"));

    const ambiguousBanjar = getBanjarmasinAssistantReply("kada jua");
    assert.equal(ambiguousBanjar.needsClarification, true);
    assert.deepEqual(ambiguousBanjar.knowledgeItems, []);

    const outOfScope = getBanjarmasinAssistantReply("Can you debug Python code?");
    assert.equal(outOfScope.intent, "OUT_OF_SCOPE");
    assert.equal(outOfScope.needsClarification, true);
    assert.ok(outOfScope.confidence >= 0.8);

    const price = getBanjarmasinAssistantReply("Berapa harga sewa mobil untuk 6 orang?");
    assert.equal(price.intent, "PRICE_INQUIRY");
    assert.doesNotMatch(price.response, /Rp\s?\d/i);
  });
});
