import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { getKnowledgeItemBySlug, queryKnowledgeBase } from "./query";
import { knowledgeTaxonomy } from "./taxonomy";
import { knowledgeCategories } from "./types";

describe("Banjarmasin knowledge base", () => {
  it("defines every schema category in the master taxonomy", () => {
    assert.deepEqual(
      knowledgeTaxonomy.map(({ category }) => category).sort(),
      [...knowledgeCategories].sort(),
    );
  });

  it("returns only verified entries by default", () => {
    const items = queryKnowledgeBase();
    assert.ok(items.length > 0);
    assert.ok(items.every((item) => item.verification_status === "VERIFIED"));
  });

  it("requires an explicit request to include directory-only hotel listings", () => {
    assert.equal(queryKnowledgeBase({ category: "hotel" }).length, 0);
    assert.equal(
      queryKnowledgeBase({
        category: "hotel",
        status: "NEEDS_VERIFICATION",
      }).length,
      15,
    );
  });

  it("loads sourced education, healthcare, and transportation records with their verification gates", () => {
    assert.ok(
      queryKnowledgeBase({ category: "education" }).some(
        (item) => item.id === "banjarmasin-uin-antasari",
      ),
    );
    assert.ok(
      queryKnowledgeBase({ category: "healthcare" }).some(
        (item) => item.id === "banjarmasin-rsud-sultan-suriansyah",
      ),
    );
    assert.equal(queryKnowledgeBase({ category: "transportation" }).length, 0);
    assert.equal(
      queryKnowledgeBase({
        category: "transportation",
        status: "NEEDS_VERIFICATION",
      }).length,
      2,
    );
  });

  it("matches searchable text while respecting category and city filters", () => {
    const results = queryKnowledgeBase({
      category: "food",
      city: "Banjarmasin",
      query: "soto banjar",
    });
    assert.deepEqual(
      results.map((item) => item.id),
      ["banjarmasin-soto-banjar"],
    );
  });

  it("does not return unverified items by slug unless explicitly included", () => {
    assert.equal(
      getKnowledgeItemBySlug("destination", "pasar-terapung-lok-baintan"),
      undefined,
    );
    assert.equal(
      getKnowledgeItemBySlug("destination", "pasar-terapung-lok-baintan", {
        includeUnverified: true,
      })?.administrative_area,
      "Kabupaten Banjar",
    );
  });
});
