import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { splitBySourceGroup } from "./pipeline.mjs";

const [inputPath, outputDirectory] = process.argv.slice(2);
if (!inputPath || !outputDirectory) {
  throw new Error("Usage: node src/split-corpus.mjs <processed.jsonl> <output-directory>");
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
const splits = splitBySourceGroup(records);

for (const [split, rows] of Object.entries(splits)) {
  await mkdir(outputDirectory, { recursive: true });
  await writeFile(
    join(outputDirectory, `${split}.jsonl`),
    rows.length ? `${rows.map((row) => JSON.stringify(row)).join("\n")}\n` : "",
    "utf8",
  );
  console.log(`${split}: ${rows.length} rows`);
}
