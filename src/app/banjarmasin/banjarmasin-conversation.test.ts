import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { parseIndonesianRentalDate } from "./banjarmasin-date";
import {
  processBanjarmasinMessage,
} from "./banjarmasin-conversation";
import {
  conversationRequestSchema,
  conversationTurnSchema,
  createInitialConversationState,
} from "./banjarmasin-conversation-state";
import { POST as assistantPost } from "../api/banjarmasin-assistant/route";

const now = new Date("2026-12-27T18:30:00.000Z");
const conversationId = "8c2c32f4-6116-4e27-8b78-2587f0387e53";

function initialState() {
  return createInitialConversationState(conversationId);
}

describe("Banjarmasin conversation orchestrator", () => {
  it("uses explicit state and asks only for the next missing rental slot", () => {
    let turn = processBanjarmasinMessage("Mobil apa saja?", initialState(), now);
    assert.equal(turn.state.pendingSlot, "vehicleModel");
    assert.equal(turn.state.lastResults.length, 3);

    turn = processBanjarmasinMessage("Hiace", turn.state, now);
    assert.equal(turn.state.slots.vehicleModel, "HIACE_PREMIO");
    assert.equal(turn.state.pendingSlot, "rentalDate");
    assert.match(turn.reply.text, /Tanggal berapa/);
    assert.doesNotMatch(turn.reply.text, /Toyota Avanza dan Innova Reborn/);

    turn = processBanjarmasinMessage("Besok pagi", turn.state, now);
    assert.equal(turn.state.slots.rentalDate?.isoDate, "2026-12-29");
    assert.equal(turn.state.slots.pickupTime, "pagi");
    assert.equal(turn.state.pendingSlot, "rentalDuration");

    turn = processBanjarmasinMessage("3 hari", turn.state, now);
    assert.equal(turn.state.slots.rentalDuration, "3 hari");
    assert.equal(turn.state.pendingSlot, "pickupLocation");
    turn = processBanjarmasinMessage(
      "Jemput di Bandara Syamsudin Noor",
      turn.state,
      now,
    );
    assert.equal(turn.state.pendingSlot, "destination");
    turn = processBanjarmasinMessage("Ke Banjarbaru", turn.state, now);
    assert.equal(turn.state.pendingSlot, "passengerCount");
    turn = processBanjarmasinMessage("6 orang", turn.state, now);
    assert.equal(turn.state.slots.passengerCount, 6);
    assert.equal(turn.state.pendingSlot, "serviceType");
    turn = processBanjarmasinMessage("Dengan sopir", turn.state, now);
    assert.equal(turn.state.slots.serviceType, "dengan sopir");
    assert.equal(turn.state.pendingSlot, null);
  });

  it("keeps partial Indonesian dates and combines follow-up month/year answers", () => {
    let turn = processBanjarmasinMessage("Tanggal 15", initialState(), now);
    assert.equal(turn.state.slots.rentalDate?.kind, "day_only");
    assert.equal(turn.state.pendingSlot, "rentalDate");
    assert.match(turn.reply.text, /Bulan apa/);

    turn = processBanjarmasinMessage("Desember", turn.state, now);
    assert.equal(turn.state.slots.rentalDate?.status, "needs_confirmation");
    assert.equal(turn.state.slots.rentalDate?.suggestedYear, 2027);
    assert.match(turn.reply.text, /2027/);

    turn = processBanjarmasinMessage("2027", turn.state, now);
    assert.equal(turn.state.slots.rentalDate?.isoDate, "2027-12-15");
    assert.equal(turn.state.slots.rentalDate?.status, "valid");
    assert.equal(turn.state.pendingSlot, "vehicleModel");
  });

  it("parses dates relative to Asia/Jakarta and rejects invalid or past dates", () => {
    const tomorrow = parseIndonesianRentalDate("Besok", now);
    assert.equal(tomorrow?.isoDate, "2026-12-29");
    assert.equal(tomorrow?.status, "valid");

    const explicit = parseIndonesianRentalDate("15 Desember 2027", now);
    assert.equal(explicit?.isoDate, "2027-12-15");
    assert.equal(explicit?.status, "valid");

    const past = parseIndonesianRentalDate("15 Desember 2026", now);
    assert.equal(past?.status, "past");

    const invalid = parseIndonesianRentalDate("31 Februari 2027", now);
    assert.equal(invalid?.status, "invalid");
  });

  it("rechecks a previously valid date when the conversation resumes later", () => {
    let turn = processBanjarmasinMessage("Hiace", initialState(), now);
    turn = processBanjarmasinMessage("Besok", turn.state, now);
    assert.equal(turn.state.slots.rentalDate?.status, "valid");

    turn = processBanjarmasinMessage(
      "3 hari",
      turn.state,
      new Date("2026-12-30T01:00:00.000Z"),
    );
    assert.equal(turn.state.slots.rentalDate?.status, "past");
    assert.equal(turn.state.pendingSlot, "rentalDate");
    assert.match(turn.reply.text, /sudah lewat/);
  });

  it("supports selecting and correcting vehicles without repeating the fleet list", () => {
    let turn = processBanjarmasinMessage("Mobil apa saja?", initialState(), now);
    turn = processBanjarmasinMessage("Yang nomor dua", turn.state, now);
    assert.equal(turn.state.slots.vehicleModel, "INNOVA_REBORN");
    assert.equal(turn.state.pendingSlot, "rentalDate");

    turn = processBanjarmasinMessage("Avanza aja deh", turn.state, now);
    assert.equal(turn.state.slots.vehicleModel, "TOYOTA_AVANZA");
    assert.equal(turn.state.pendingSlot, "rentalDate");
    assert.doesNotMatch(turn.reply.text, /Armada Banjarmasin yang tercantum/);

    turn = processBanjarmasinMessage("Yang lebih besar", turn.state, now);
    assert.equal(turn.state.slots.vehicleModel, "HIACE_PREMIO");
    assert.equal(turn.state.pendingSlot, "rentalDate");
  });

  it("answers vehicle capacity questions without treating them as a selection", () => {
    const turn = processBanjarmasinMessage(
      "Kapasitas Hiace berapa?",
      initialState(),
      now,
    );
    assert.match(turn.reply.text, /14-16 penumpang/);
    assert.equal(turn.state.slots.vehicleModel, null);
    assert.equal(turn.state.rentalFlowActive, false);
  });

  it("does not invent rental prices or open contact before a useful summary exists", () => {
    const turn = processBanjarmasinMessage(
      "Berapa harga sewa mobil?",
      initialState(),
      now,
    );
    assert.match(turn.reply.text, /dikonfirmasi oleh admin/);
    assert.doesNotMatch(turn.reply.text, /Rp\s?\d/i);
    assert.equal(turn.state.humanRequested, false);
    assert.equal(turn.state.slots.vehicleModel, null);
    assert.equal(turn.state.pendingSlot, "vehicleModel");
  });

  it("preserves rental context through capabilities, local-topic interruptions, and resume", () => {
    let turn = processBanjarmasinMessage("Hiace", initialState(), now);
    const beforeCapabilities = turn.state;
    turn = processBanjarmasinMessage(
      "Apa saja yang bisa kamu bantu?",
      turn.state,
      now,
    );
    assert.deepEqual(turn.state, beforeCapabilities);
    assert.equal(turn.reply.intent, "ASK_CAPABILITIES");

    turn = processBanjarmasinMessage(
      "Cari hotel dan wisata juga",
      turn.state,
      now,
    );
    assert.equal(turn.state.currentTopic, "local");
    assert.equal(turn.state.rentalFlowActive, true);
    assert.equal(turn.state.slots.vehicleModel, "HIACE_PREMIO");

    turn = processBanjarmasinMessage("kada jua", turn.state, now);
    assert.equal(turn.state.currentTopic, "local");
    assert.equal(turn.state.slots.vehicleModel, "HIACE_PREMIO");

    turn = processBanjarmasinMessage("Lanjut rental", turn.state, now);
    assert.equal(turn.state.currentTopic, "rental");
    assert.equal(turn.state.pendingSlot, "rentalDate");
  });

  it("handles ambiguous food follow-ups naturally instead of changing vehicle state", () => {
    let turn = processBanjarmasinMessage(
      "Cari makan enak dong",
      initialState(),
      now,
    );
    assert.equal(turn.state.currentTopic, "food");
    assert.ok(turn.state.lastResults.length > 0);
    assert.match(turn.reply.text, /hidangan khas atau tempat makan\/restoran/);
    assert.doesNotMatch(turn.reply.text, /VERIFIED|NEEDS_VERIFICATION|DRAFT/);

    turn = processBanjarmasinMessage("Yang tadilah, gede dikit", turn.state, now);
    assert.match(turn.reply.text, /porsi hidangan|lebih mengenyangkan/);
    assert.equal(turn.state.slots.vehicleModel, null);
  });

  it("clears rental details on cancellation and keeps unrelated unknown turns intact", () => {
    let turn = processBanjarmasinMessage(
      "Butuh mobil untuk 6 orang",
      initialState(),
      now,
    );
    const pending = processBanjarmasinMessage("kada jua", turn.state, now);
    assert.equal(pending.state.slots.passengerCount, 6);
    assert.equal(pending.state.rentalFlowActive, true);

    turn = processBanjarmasinMessage(
      "Saya tidak jadi rental",
      pending.state,
      now,
    );
    assert.equal(turn.state.rentalFlowActive, false);
    assert.equal(turn.state.slots.passengerCount, null);
    assert.equal(turn.state.pendingSlot, null);
  });

  it("validates the same versioned state shape sent to the production API", () => {
    const state = initialState();
    assert.equal(
      conversationRequestSchema.safeParse({ message: "Hiace", state }).success,
      true,
    );
    assert.equal(
      conversationRequestSchema.safeParse({
        message: "Hiace",
        state: { ...state, slots: { ...state.slots, vehicleModel: "UNKNOWN" } },
      }).success,
      false,
    );
  });

  it("runs a validated stateless turn through the production API route", async () => {
      const response = await assistantPost(
        new Request("http://localhost/api/banjarmasin-assistant", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: "Hiace", state: initialState() }),
        }),
      );
      assert.equal(response.status, 200);
      const turn = conversationTurnSchema.parse(await response.json());
      assert.equal(turn.state.slots.vehicleModel, "HIACE_PREMIO");
      assert.equal(turn.state.pendingSlot, "rentalDate");
  });
});
