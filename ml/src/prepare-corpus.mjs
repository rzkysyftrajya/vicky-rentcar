import { readFile, writeFile } from "node:fs/promises";
import { normalizeCorpusRecord } from "./pipeline.mjs";

const [inputPath, outputPath] = process.argv.slice(2);
if (!inputPath || !outputPath) {
  throw new Error("Usage: node src/prepare-corpus.mjs <input.jsonl> <output.jsonl>");
}

const input = await readFile(inputPath, "utf8");
const rows = input.split(/\r?\n/).filter((line) => line.trim());
const prepared = rows.map((line, index) => {
  let record;
  try {
    record = JSON.parse(line);
  } catch (error) {
    throw new Error(`Invalid JSON on line ${index + 1}: ${error.message}`);
  }
  return normalizeCorpusRecord(record, index + 1);
});

await writeFile(
  outputPath,
  `${prepared.map((record) => JSON.stringify(record)).join("\n")}\n`,
  "utf8",
);
console.log(`Prepared ${prepared.length} rows with raw text and source metadata.`);
