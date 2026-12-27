import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  createSafeAugmentations,
  normalizeCorpusRecord,
  normalizeText,
  splitBySourceGroup,
} from "./pipeline.mjs";

describe("isolated NLU corpus pipeline", () => {
  it("preserves raw utterances and does not infer meanings for unvalidated Banjar words", () => {
    const record = normalizeCorpusRecord(
      {
        id: "local-1",
        source_group: "local-source-1",
        text: "Kada jua?",
        intents: ["UNKNOWN_INTENT"],
        source_url: "https://example.test/record",
        source_license: "project-authored",
      },
      1,
    );
    assert.equal(record.raw_text, "Kada jua?");
    assert.equal(record.normalized_text, "kada jua");
    assert.equal(normalizeText(record.raw_text), "kada jua");
  });

  it("assigns every row from a source group to one deterministic split", () => {
    const records = [
      { id: "a1", source_group: "source-a" },
      { id: "a2", source_group: "source-a" },
      { id: "b1", source_group: "source-b" },
      { id: "c1", source_group: "source-c" },
    ];
    const splits = splitBySourceGroup(records);
    const repeated = splitBySourceGroup(records);
    assert.deepEqual(splits, repeated);
    const splitFor = new Map(
      Object.entries(splits).flatMap(([split, rows]) =>
        rows.map((row) => [row.id, split]),
      ),
    );
    assert.equal(splitFor.get("a1"), splitFor.get("a2"));
  });

  it("respects an upstream train/dev/test partition when provided", () => {
    const splits = splitBySourceGroup([
      { id: "train-1", source_group: "source-a", source_partition: "train" },
      { id: "dev-1", source_group: "source-b", source_partition: "dev" },
      { id: "test-1", source_group: "source-c", source_partition: "test" },
    ]);
    assert.deepEqual(
      Object.fromEntries(
        Object.entries(splits).map(([name, rows]) => [name, rows.map(({ id }) => id)]),
      ),
      {
        train: ["train-1"],
        validation: ["dev-1"],
        test: ["test-1"],
      },
    );
  });

  it("augments only train rows and preserves their source group", () => {
    const trainRecord = {
      id: "train-1",
      source_group: "source-a",
      split: "train",
      raw_text: "Tolong cari tempat makan yang nyaman.",
      text: "Tolong cari tempat makan yang nyaman.",
    };
    const variants = createSafeAugmentations(trainRecord);
    assert.equal(variants.length, 2);
    assert.ok(variants.every((variant) => variant.source_group === "source-a"));
    assert.ok(variants.every((variant) => variant.split === "train"));
    assert.throws(
      () => createSafeAugmentations({ ...trainRecord, split: "test" }),
      /training row/,
    );
  });
});
