# Vicky Rentcar NLU research

This directory is an isolated, dependency-free workspace for corpus preparation and evaluation. It does not change the production retrieval architecture or add a model runtime to the website.

## Current production behavior

- The assistant keeps the original message and creates a conservative normalized form for matching common Indonesian chat abbreviations.
- Intent detection is deterministic and multi-label. Its confidence values are rule-strength hints, not calibrated probabilities.
- Explicit unrelated topics receive an `OUT_OF_SCOPE` label; unknown or ambiguous messages stay low-confidence and request clarification.
- Local facts come from the existing knowledge retrieval engine. Only `VERIFIED` records are eligible; responses carry source links and checked dates.
- Follow-up ordinal references resolve against the last verified result list. Rental slot corrections and the no-invented-price rule remain in place.
- Unvalidated Banjar terms such as `kada` and `jua` are not translated or assigned meaning.
- No learned model or model artifact is currently deployed.

## Corpus workflow

Input JSONL must contain `id`, `source_group`, `text`, `intents` (a non-empty string array), `source_url`, and `source_license`. Preserve attribution and license per row. Do not mix CC BY-SA-derived material with the other corpus.

```powershell
curl.exe -L --fail --output ml/datasets/raw/massive-1.1.tar.gz https://amazon-massive-nlu-dataset.s3.amazonaws.com/amazon-massive-dataset-1.1.tar.gz
tar -xzf ml/datasets/raw/massive-1.1.tar.gz -C ml/datasets/raw 1.1/data/id-ID.jsonl
node ml/src/import-massive.mjs ml/datasets/raw/1.1/data/id-ID.jsonl ml/datasets/processed/massive-id.jsonl
node ml/src/prepare-corpus.mjs ml/datasets/processed/massive-id.jsonl ml/datasets/processed/massive-id-prepared.jsonl
node ml/src/split-corpus.mjs ml/datasets/processed/massive-id-prepared.jsonl ml/datasets/splits/massive-id
node ml/src/augment-train.mjs ml/datasets/splits/massive-id/train.jsonl ml/datasets/augmented/massive-id-train.jsonl
node ml/src/evaluate-massive.mjs ml/datasets/splits/massive-id/train.jsonl ml/datasets/splits/massive-id/test.jsonl ml/reports/massive-id-evaluation.json ml/artifacts/char-ngram-massive-id.json
npm --prefix ml test
```

The MASSIVE importer retains upstream annotations, slot spans, attribution, license, and official `train`/`dev`/`test` partitions. Other corpora without official partitions are split deterministically by `source_group`; all variants of a source must remain in one split. Run the split before augmentation. Augmentation only accepts rows tagged `split: "train"` and is limited to casing/punctuation and the explicitly listed Indonesian abbreviations in `src/pipeline.mjs`. It does not paraphrase labels, create slot values, or normalize Banjar words.

The prepared corpus stores `raw_text` and `normalized_text` separately. Scripts fail on missing provenance or malformed JSON rather than silently dropping rows. Raw/processed data and model artifacts are ignored by Git; do not commit externally sourced corpora unless their license and redistribution terms permit it.

## Model and runtime decision

The production assistant currently uses deterministic intent rules plus verified retrieval instead of a generative or fine-tuned model. That is deliberate: this repository does not yet have a human-reviewed, source-grouped local training corpus, and an unmeasured model could introduce unsupported answers.

The dependency-free experimental word-unigram and character 2–5-gram Naive Bayes classifiers were evaluated on MASSIVE's official Indonesian split (11,514 train / 2,974 test, 60 intents). Character n-grams scored 79.5% accuracy and 0.742 macro-F1; word unigrams scored 80.6% accuracy and 0.734 macro-F1. Character inference averaged 1.849 ms/test utterance on this host versus 0.070 ms for word unigrams. This trade-off was not tested on Vicky's local intent taxonomy, so neither classifier is used by the website. An optional CC BY 4.0 candidate artifact is emitted to the Git-ignored `ml/artifacts/` directory with attribution metadata.

IndoBERT-Lite Base P1/P2 is another research candidate, not a production-ready classifier. Its published model card lists MIT licensing and an ALBERT encoder with about 11.7M parameters. The downloaded PyTorch weight file measured 46,739,879 bytes (~44.6 MiB) per checkpoint; the repository also stores TensorFlow weights, increasing total repository size. It is a feature-extraction/base encoder and needs a task head and fine-tuning. CPU inference, ONNX export, browser/serverless memory, cold start, and latency have not been measured here. No claim of production compatibility is made.

spaCy was not evaluated. See [the dataset and license register](./datasets/SOURCES.md) and [the evaluation report](./reports/NLU_EVALUATION.md).
