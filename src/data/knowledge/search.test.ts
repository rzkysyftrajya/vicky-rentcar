import assert from "node:assert/strict";
import { test } from "node:test";
import {
  getEntitiesByLocation,
  getEntityById,
  getRelatedEntities,
  getRentalKnowledge,
  getTravelGuide,
  getVerifiedRecommendations,
  searchLocalKnowledge,
} from "./query";

const verifiedSearchCases = [
  ["banjarmasin-kota-banjarmasin", "Kota Banjarmasin"],
  ["banjarmasin-banjarmasin-utara", "Banjarmasin Utara"],
  ["banjarmasin-banjarmasin-selatan", "Banjarmasin Selatan"],
  ["banjarmasin-banjarmasin-tengah", "Banjarmasin Tengah"],
  ["banjarmasin-banjarmasin-timur", "Banjarmasin Timur"],
  ["banjarmasin-banjarmasin-barat", "Banjarmasin Barat"],
  ["banjar-bakula-kota-banjarbaru", "Kota Banjarbaru"],
  ["banjar-bakula-kabupaten-banjar", "Kabupaten Banjar"],
  ["banjar-bakula-kabupaten-barito-kuala", "Kabupaten Barito Kuala"],
  ["banjar-bakula-kabupaten-tanah-laut", "Kabupaten Tanah Laut"],
  ["banjar-bakula-kabupaten-tapin", "Kabupaten Tapin"],
  ["banjarmasin-soto-banjar", "Soto Banjar"],
  ["kalimantan-selatan-bingka-banjar", "Bingka Banjar"],
  ["kalimantan-selatan-gangan-humbut", "Gangan Humbut"],
  ["banjar-mie-bancir", "Mie Bancir"],
  ["banjarmasin-uin-antasari", "UIN Antasari Banjarmasin"],
  ["banjarmasin-politeknik-negeri-banjarmasin", "Politeknik Negeri Banjarmasin"],
  ["banjarmasin-rsud-sultan-suriansyah", "RSUD Sultan Suriansyah"],
] as const;

const queryWrappers = [
  "cari",
  "info tentang",
  "jelaskan",
  "mau tahu",
  "ada informasi",
  "tolong carikan",
  "apa itu",
  "rekomendasi terkait",
  "detail",
  "ingin mengenal",
] as const;

let generatedCaseCount = 0;
for (const [id, name] of verifiedSearchCases) {
  for (const wrapper of queryWrappers) {
    generatedCaseCount += 1;
    test(`search case ${generatedCaseCount}: ${wrapper} ${name}`, () => {
      const results = searchLocalKnowledge({ query: `${wrapper} ${name}` });
      assert.ok(results.some((result) => result.item.id === id));
      assert.ok(results.every((result) => result.item.verification_status === "VERIFIED"));
    });
  }
}

test("generates at least 150 local search cases", () => {
  assert.ok(generatedCaseCount >= 150);
});

test("matches category synonyms and common typos without relaxing verification", () => {
  assert.equal(searchLocalKnowledge({ query: "makanan khas Banjar" })[0]?.item.category, "food");
  assert.equal(searchLocalKnowledge({ query: "hotle di Banjarmasin" }).length, 0);
  assert.equal(searchLocalKnowledge({ query: "sot banja" })[0]?.item.id, "banjarmasin-soto-banjar");
});

test("retrieves sourced healthcare information and excludes unrelated results", () => {
  assert.equal(
    searchLocalKnowledge({ query: "rumah sakit di Banjarmasin" })[0]?.item.id,
    "banjarmasin-rsud-sultan-suriansyah",
  );
  assert.deepEqual(searchLocalKnowledge({ query: "tempat menyelam di Mars" }), []);
});

test("supports multi-domain retrieval without losing source records", () => {
  const results = searchLocalKnowledge({ query: "Soto Banjar dan Sasirangan" });
  assert.ok(results.some((result) => result.item.id === "banjarmasin-soto-banjar"));
  assert.ok(
    results.some(
      (result) => result.item.id === "kalimantan-selatan-sasirangan",
    ),
  );
  assert.ok(results.every((result) => result.item.sources.length > 0));
});

test("keeps listings and draft records out of verified recommendations", () => {
  assert.deepEqual(getVerifiedRecommendations({ query: "hotel di Banjarmasin" }), []);
  assert.deepEqual(
    getVerifiedRecommendations({
      query: "hotel di Banjarmasin",
      status: "NEEDS_VERIFICATION",
    }),
    [],
  );
  assert.equal(
    searchLocalKnowledge({
      query: "hotel di Banjarmasin",
      includeUnverified: true,
      limit: 30,
    }).length,
    15,
  );
  assert.equal(
    searchLocalKnowledge({
      query: "hotle di Banjarmasin",
      includeUnverified: true,
      limit: 30,
    }).length,
    15,
  );
});

test("distinguishes Banjarmasin from surrounding administrative areas", () => {
  assert.ok(
    getEntitiesByLocation("Kabupaten Banjar", { includeUnverified: true }).some(
      (item) => item.administrative_area === "Kabupaten Banjar",
    ),
  );
  assert.ok(
    getEntitiesByLocation("Kota Banjarbaru").every(
      (item) => item.administrative_area === "Kota Banjarbaru",
    ),
  );
});

test("exposes typed entity, related content, travel, and rental query helpers", () => {
  assert.equal(getEntityById("banjarmasin-soto-banjar")?.name, "Soto Banjar");
  assert.equal(
    getRelatedEntities("banjarmasin-soto-banjar")[0]?.category,
    "food",
  );
  assert.equal(getTravelGuide("susur-sungai-martapura"), undefined);
  assert.equal(
    getTravelGuide("susur-sungai-martapura", { includeUnverified: true })?.verification_status,
    "DRAFT",
  );
  assert.equal(getRentalKnowledge({ query: "Toyota Avanza" })[0]?.item.category, "vehicle");
});
