import { createHash } from "node:crypto";

const abbreviations = [
  [/\byang\b/gi, "yg"],
  [/\buntuk\b/gi, "utk"],
  [/\bdengan\b/gi, "dgn"],
];

export function normalizeText(text) {
  return text
    .normalize("NFC")
    .toLocaleLowerCase("id-ID")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function normalizeCorpusRecord(record, lineNumber) {
  const required = [
    "id",
    "source_group",
    "text",
    "source_url",
    "source_license",
  ];
  const missing = required.filter(
    (field) => typeof record[field] !== "string" || !record[field].trim(),
  );
  if (
    !Array.isArray(record.intents) ||
    record.intents.length === 0 ||
    record.intents.some((intent) => typeof intent !== "string")
  ) {
    missing.push("intents");
  }
  if (missing.length) {
    throw new Error(
      `Corpus row ${lineNumber} is missing required fields: ${missing.join(", ")}`,
    );
  }

  return {
    ...record,
    raw_text: record.text,
    normalized_text: normalizeText(record.text),
    preprocessing_version: "1.0.0",
  };
}

export function splitBySourceGroup(records) {
  const splits = { train: [], validation: [], test: [] };
  const sourceGroupSplits = new Map();
  for (const record of records) {
    if (!record.source_group) {
      throw new Error(`Corpus row ${record.id ?? "(unknown)"} has no source_group`);
    }
    let split;
    if (record.source_partition !== undefined) {
      const officialPartitions = {
        train: "train",
        dev: "validation",
        validation: "validation",
        test: "test",
      };
      split = officialPartitions[record.source_partition];
      if (!split) {
        throw new Error(
          `Unknown source partition "${record.source_partition}" for row ${record.id}`,
        );
      }
    } else {
      const bucket = createHash("sha256")
        .update(record.source_group)
        .digest()
        .readUInt32BE(0) % 100;
      split = bucket < 80 ? "train" : bucket < 90 ? "validation" : "test";
    }

    const assignedSplit = sourceGroupSplits.get(record.source_group);
    if (assignedSplit && assignedSplit !== split) {
      throw new Error(
        `Source group ${record.source_group} crosses ${assignedSplit} and ${split}`,
      );
    }
    sourceGroupSplits.set(record.source_group, split);
    splits[split].push({ ...record, split });
  }
  return splits;
}

export function createSafeAugmentations(record) {
  if (record.split !== "train") {
    throw new Error(`Refusing to augment non-training row ${record.id}`);
  }
  const baseText = record.raw_text ?? record.text;
  const variants = [
    {
      name: "case-and-punctuation",
      text: baseText.toLocaleLowerCase("id-ID").replace(/[.!?]+/g, ""),
    },
    {
      name: "approved-abbreviations",
      text: abbreviations.reduce(
        (text, [pattern, replacement]) => text.replace(pattern, replacement),
        baseText,
      ),
    },
  ];

  return variants.map(({ name, text }) => ({
    ...record,
    id: `${record.id}#${name}`,
    text,
    normalized_text: normalizeText(text),
    augmentation: name,
    source_group: record.source_group,
  }));
}
