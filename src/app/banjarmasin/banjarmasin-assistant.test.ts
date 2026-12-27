import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  createBanjarmasinLeadMessage,
  getBanjarmasinAssistantReply,
  normalizeBanjarmasinMessage,
} from "./banjarmasin-assistant";
import { createBanjarmasinBookingUrl } from "./banjarmasin-links";

describe("Banjarmasin rental assistant", () => {
  it("recommends only suitable listed vehicles and keeps corrected passenger counts", () => {
    const firstReply = getBanjarmasinAssistantReply("Butuh mobil utk 6 orang");
    assert.equal(firstReply.slots.passengerCount, 6);
    assert.deepEqual(
      firstReply.recommendations.map((vehicle) => vehicle.name),
      ["Toyota Avanza", "Innova Reborn"],
    );

    const correctedReply = getBanjarmasinAssistantReply(
      "Eh ternyata 8 orang",
      firstReply.slots,
    );
    assert.equal(correctedReply.slots.passengerCount, 8);
    assert.deepEqual(
      correctedReply.recommendations.map((vehicle) => vehicle.name),
      ["Hiace Premio"],
    );
  });

  it("preserves service and date details across messages", () => {
    const firstReply = getBanjarmasinAssistantReply("Untuk 5 penumpang");
    const nextReply = getBanjarmasinAssistantReply(
      "Besok dengan sopir",
      firstReply.slots,
    );

    assert.equal(nextReply.slots.passengerCount, 5);
    assert.equal(nextReply.slots.rentalDate, "besok");
    assert.equal(nextReply.slots.serviceType, "dengan sopir");
  });

  it("normalizes common informal Indonesian without interpreting unvalidated Banjar terms", () => {
    assert.equal(
      normalizeBanjarmasinMessage("Pgn cari mbl utk 6 org?"),
      "ingin cari mobil untuk 6 org",
    );
    assert.equal(normalizeBanjarmasinMessage("kada jua"), "kada jua");
    const result = getBanjarmasinAssistantReply("Butuh mbl utk 6 org");
    assert.equal(result.slots.passengerCount, 6);
  });

  it("retrieves only verified knowledge and exposes source records for multi-intent queries", () => {
    const result = getBanjarmasinAssistantReply(
      "Cari kuliner dan restoran di Banjarmasin",
    );
    assert.ok(result.intents.includes("FOOD_SEARCH"));
    assert.ok(result.intents.includes("RESTAURANT_SEARCH"));
    assert.ok(result.knowledgeItems.length > 0);
    assert.ok(
      result.knowledgeItems.every(
        (item) => item.verification_status === "VERIFIED",
      ),
    );
    assert.ok(result.sources.length > 0);
    assert.match(result.response, /sumber yang tercatat/);
    assert.doesNotMatch(result.response, /VERIFIED|NEEDS_VERIFICATION|DRAFT/);
  });

  it("uses normalized informal text and typo-tolerant retrieval without changing stored names", () => {
    const result = getBanjarmasinAssistantReply(
      "Pgn info Soto Banajr di Banjarmasin",
    );
    assert.ok(result.intents.includes("FOOD_SEARCH"));
    assert.ok(result.knowledgeItems.some((item) => item.name === "Soto Banjar"));
  });

  it("resolves ordinal follow-ups against the previous verified result set", () => {
    const firstReply = getBanjarmasinAssistantReply(
      "Cari kuliner Banjar",
    );
    assert.ok(firstReply.knowledgeItems.length >= 2);

    const followUp = getBanjarmasinAssistantReply(
      "Yang nomor dua itu",
      {},
      { knowledgeItems: firstReply.knowledgeItems },
    );
    assert.deepEqual(followUp.knowledgeItems, [firstReply.knowledgeItems[1]]);
    assert.ok(followUp.response.includes(firstReply.knowledgeItems[1].name));
  });

  it("asks for clarification instead of presenting unverified hotel listings", () => {
    const result = getBanjarmasinAssistantReply("Rekomendasi hotel di Banjarmasin");
    assert.equal(result.needsClarification, true);
    assert.deepEqual(result.knowledgeItems, []);
    assert.deepEqual(result.sources, []);
    assert.match(result.response, /belum menemukan informasi terverifikasi/);
  });

  it("routes price questions to the admin without inventing a quote", () => {
    const result = getBanjarmasinAssistantReply("Berapa harga sewa untuk 6 orang?");
    assert.equal(result.intent, "PRICE_INQUIRY");
    assert.match(result.response, /admin melalui WhatsApp/);
    assert.doesNotMatch(result.response, /Rp\s?\d/i);
  });

  it("creates a click-to-chat summary using the configured Banjarmasin number", () => {
    const result = getBanjarmasinAssistantReply("Saya perlu mobil untuk 8 orang");
    const message = createBanjarmasinLeadMessage(
      result.slots,
      result.recommendations,
    );
    const url = createBanjarmasinBookingUrl(message);

    assert.match(url, /^https:\/\/wa\.me\/6282363389893\?text=/);
    assert.match(decodeURIComponent(url), /Jumlah penumpang: 8 orang/);
    assert.match(decodeURIComponent(url), /Hiace Premio/);
  });
});
