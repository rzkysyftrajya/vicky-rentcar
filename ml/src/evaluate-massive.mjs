import { readFile, writeFile } from "node:fs/promises";
import { performance } from "node:perf_hooks";

function extractFeatures(text, mode) {
  const features = new Map();
  const add = (feature) => features.set(feature, (features.get(feature) ?? 0) + 1);
  const words = text.split(/\s+/).filter(Boolean);

  if (mode === "word-unigram") {
    for (const word of words) add(`w:${word}`);
    return features;
  }

  for (const word of words) {
    const padded = `^${word}$`;
    for (let size = 2; size <= 5; size += 1) {
      for (let start = 0; start + size <= padded.length; start += 1) {
        add(`c${size}:${padded.slice(start, start + size)}`);
      }
    }
  }
  return features;
}

function trainNaiveBayes(records, mode, alpha = 0.1) {
  const classCounts = new Map();
  const featureCounts = new Map();
  const classFeatureTotals = new Map();
  const vocabulary = new Set();
  let totalRecords = 0;

  for (const record of records) {
    const label = record.intents[0];
    const features = extractFeatures(record.normalized_text, mode);
    classCounts.set(label, (classCounts.get(label) ?? 0) + 1);
    const counts = featureCounts.get(label) ?? new Map();
    let total = classFeatureTotals.get(label) ?? 0;
    for (const [feature, count] of features) {
      counts.set(feature, (counts.get(feature) ?? 0) + count);
      vocabulary.add(feature);
      total += count;
    }
    featureCounts.set(label, counts);
    classFeatureTotals.set(label, total);
    totalRecords += 1;
  }

  return {
    predict(text) {
      const features = extractFeatures(text, mode);
      let bestLabel;
      let bestScore = Number.NEGATIVE_INFINITY;
      for (const [label, classCount] of classCounts) {
        const counts = featureCounts.get(label);
        const denominator =
          classFeatureTotals.get(label) + alpha * vocabulary.size;
        let score = Math.log(classCount / totalRecords);
        for (const [feature, count] of features) {
          score +=
            count *
            Math.log(((counts.get(feature) ?? 0) + alpha) / denominator);
        }
        if (score > bestScore) {
          bestLabel = label;
          bestScore = score;
        }
      }
      return bestLabel;
    },
    labels: [...classCounts.keys()],
    vocabularySize: vocabulary.size,
    toArtifact() {
      return {
        format: "multinomial-naive-bayes-char-ngram-v1",
        dataset: "MASSIVE 1.1 Indonesian id-ID",
        datasetLicense: "CC BY 4.0",
        sourceAttribution: "Amazon MASSIVE dataset; https://github.com/alexa/massive",
        preprocessing: "ml/src/pipeline.mjs normalizeText",
        ngramLengths: [2, 3, 4, 5],
        alpha,
        trainingRows: totalRecords,
        vocabularySize: vocabulary.size,
        classes: Object.fromEntries(
          [...classCounts].map(([label, count]) => [
            label,
            {
              exampleCount: count,
              featureTotal: classFeatureTotals.get(label),
              featureCounts: Object.fromEntries(featureCounts.get(label)),
            },
          ]),
        ),
      };
    },
  };
}

function scorePredictions(records, predictions, labels) {
  let correct = 0;
  const counts = new Map(
    labels.map((label) => [label, { truePositive: 0, falsePositive: 0, falseNegative: 0 }]),
  );
  records.forEach((record, index) => {
    const expected = record.intents[0];
    const predicted = predictions[index];
    if (expected === predicted) correct += 1;
    if (expected === predicted) counts.get(expected).truePositive += 1;
    else {
      counts.get(predicted).falsePositive += 1;
      counts.get(expected).falseNegative += 1;
    }
  });

  const classScores = [...counts.values()].map(({ truePositive, falsePositive, falseNegative }) => {
    const precision =
      truePositive + falsePositive
        ? truePositive / (truePositive + falsePositive)
        : 0;
    const recall =
      truePositive + falseNegative
        ? truePositive / (truePositive + falseNegative)
        : 0;
    return {
      precision,
      recall,
      f1: precision + recall ? (2 * precision * recall) / (precision + recall) : 0,
    };
  });

  return {
    accuracy: correct / records.length,
    macroPrecision:
      classScores.reduce((sum, score) => sum + score.precision, 0) /
      classScores.length,
    macroRecall:
      classScores.reduce((sum, score) => sum + score.recall, 0) /
      classScores.length,
    macroF1:
      classScores.reduce((sum, score) => sum + score.f1, 0) /
      classScores.length,
  };
}

async function readJsonl(path) {
  const content = await readFile(path, "utf8");
  return content
    .split(/\r?\n/)
    .filter((line) => line.trim())
    .map((line, index) => {
      try {
        const record = JSON.parse(line);
        if (
          !record.normalized_text ||
          !Array.isArray(record.intents) ||
          !record.intents.length
        ) {
          throw new Error("Missing normalized_text or intents");
        }
        return record;
      } catch (error) {
        throw new Error(`Invalid row ${index + 1} in ${path}: ${error.message}`);
      }
    });
}

const [trainPath, testPath, reportPath, artifactPath] = process.argv.slice(2);
if (!trainPath || !testPath) {
  throw new Error(
    "Usage: node src/evaluate-massive.mjs <train.jsonl> <test.jsonl> [report.json] [char-model.json]",
  );
}

const [trainRecords, testRecords] = await Promise.all([
  readJsonl(trainPath),
  readJsonl(testPath),
]);
if (
  trainRecords.some((record) => record.split !== "train") ||
  testRecords.some((record) => record.split !== "test")
) {
  throw new Error("Expected source-group train and test splits; validation rows are not accepted.");
}

const labels = new Set(trainRecords.map((record) => record.intents[0]));
const unseenTestLabels = [
  ...new Set(testRecords.map((record) => record.intents[0])),
].filter((label) => !labels.has(label));
if (unseenTestLabels.length) {
  throw new Error(`Test split contains labels absent from train: ${unseenTestLabels.join(", ")}`);
}

const results = {};
let characterModelArtifact;
for (const mode of ["word-unigram", "character-2-to-5-gram"]) {
  const trainStarted = performance.now();
  const classifier = trainNaiveBayes(trainRecords, mode);
  const trainingMs = performance.now() - trainStarted;
  const inferenceStarted = performance.now();
  const predictions = testRecords.map((record) =>
    classifier.predict(record.normalized_text),
  );
  const inferenceMs = performance.now() - inferenceStarted;
  results[mode] = {
    ...scorePredictions(testRecords, predictions, classifier.labels),
    vocabularySize: classifier.vocabularySize,
    trainingMs: Math.round(trainingMs),
    testInferenceMs: Math.round(inferenceMs),
    averageInferenceMs: Math.round((inferenceMs / testRecords.length) * 1000) / 1000,
  };
  if (mode === "character-2-to-5-gram") {
    characterModelArtifact = classifier.toArtifact();
  }
}

const report = {
  dataset: "MASSIVE 1.1 Indonesian id-ID",
  datasetLicense: "CC BY 4.0",
  trainingRows: trainRecords.length,
  testRows: testRecords.length,
  labels: labels.size,
  sourcePartition: "official dataset train/test partitions; source_group checked",
  models: results,
};
const json = JSON.stringify(report, null, 2);
console.log(json);
if (reportPath) await writeFile(reportPath, `${json}\n`, "utf8");
if (artifactPath) {
  await writeFile(artifactPath, `${JSON.stringify(characterModelArtifact)}\n`, "utf8");
  console.log(`Saved CC BY 4.0 candidate artifact to ${artifactPath}`);
}
