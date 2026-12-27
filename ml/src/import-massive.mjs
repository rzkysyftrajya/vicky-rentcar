import { readFile, writeFile } from "node:fs/promises";

const [inputPath, outputPath] = process.argv.slice(2);
if (!inputPath || !outputPath) {
  throw new Error("Usage: node src/import-massive.mjs <id-ID.jsonl> <massive-id.jsonl>");
}

const input = await readFile(inputPath, "utf8");
const rows = input.split(/\r?\n/).filter((line) => line.trim());
const imported = rows.map((line, index) => {
  let record;
  try {
    record = JSON.parse(line);
  } catch (error) {
    throw new Error(`Invalid MASSIVE JSON on line ${index + 1}: ${error.message}`);
  }
  if (
    record.locale !== "id-ID" ||
    record.id === undefined ||
    typeof record.intent !== "string" ||
    typeof record.utt !== "string" ||
    typeof record.annot_utt !== "string"
  ) {
    throw new Error(`Unexpected MASSIVE Indonesian record on line ${index + 1}`);
  }

  const externalSlots = Array.from(
    record.annot_utt.matchAll(/\[([^\]]+?)\s*:\s*([^\]]+?)\]/g),
    ([, slot, value]) => ({ slot, value }),
  );

  return {
    id: `massive-id-${record.id}`,
    source_group: `massive-1.1-id-ID-${record.id}`,
    text: record.utt,
    intents: [`MASSIVE::${record.intent}`],
    annotated_text: record.annot_utt,
    external_slots: externalSlots,
    slot_method: record.slot_method,
    source_partition: record.partition,
    scenario: record.scenario,
    source_dataset: "MASSIVE 1.1 id-ID",
    source_attribution: "Amazon MASSIVE dataset; see upstream NOTICE.md",
    source_url: "https://github.com/alexa/massive",
    source_license: "CC BY 4.0",
    locale: record.locale,
  };
});

await writeFile(
  outputPath,
  imported.length
    ? `${imported.map((record) => JSON.stringify(record)).join("\n")}\n`
    : "",
  "utf8",
);
console.log(`Imported ${imported.length} Indonesian MASSIVE rows with source metadata.`);
