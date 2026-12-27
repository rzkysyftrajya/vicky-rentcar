import { readFile, writeFile } from "node:fs/promises";
import { createSafeAugmentations } from "./pipeline.mjs";

const [inputPath, outputPath] = process.argv.slice(2);
if (!inputPath || !outputPath) {
  throw new Error("Usage: node src/augment-train.mjs <train.jsonl> <augmented.jsonl>");
}

const input = await readFile(inputPath, "utf8");
const records = input
  .split(/\r?\n/)
  .filter((line) => line.trim())
  .map((line, index) => {
    try {
      return JSON.parse(line);
    } catch (error) {
      throw new Error(`Invalid JSON on line ${index + 1}: ${error.message}`);
    }
  });

if (records.some((record) => record.split !== "train")) {
  throw new Error("Augmentation accepts training rows only; split by source group first.");
}
const augmented = [
  ...records,
  ...records.flatMap((record) => createSafeAugmentations(record)),
];
await writeFile(
  outputPath,
  augmented.length
    ? `${augmented.map((record) => JSON.stringify(record)).join("\n")}\n`
    : "",
  "utf8",
);
console.log(`Wrote ${records.length} original training rows and ${augmented.length - records.length} safe variants.`);
