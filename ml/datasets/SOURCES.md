# Dataset and model source register

No third-party training corpus or model weights are committed to the repository. Downloaded datasets and generated artifacts are Git-ignored.

| Source | Intended use | License | Handling |
| --- | --- | --- | --- |
| [MASSIVE dataset](https://github.com/alexa/massive) ([official archive](https://amazon-massive-nlu-dataset.s3.amazonaws.com/amazon-massive-dataset-1.1.tar.gz)) | Candidate Indonesian utterances and intent/slot taxonomy for a separate, labeled benchmark | CC BY 4.0 for the dataset, confirmed by its [NOTICE](https://raw.githubusercontent.com/alexa/massive/main/NOTICE.md); NOTICE states source SLURP text is also CC BY 4.0 | Official 40,251,390-byte archive was downloaded and inspected locally; 16,521 `id-ID` rows were imported with source attribution/license and upstream annotations. Local SHA-256: `4CBA5FAA11C71437928E17CB1B9B3D8B8E727E7EA363A3A9A8045E19C0491577`; no publisher checksum was found, so this is not an authenticity check. Raw and processed data are Git-ignored. Do not execute legacy remote dataset loader scripts. |
| [Schema-Guided Dialogue](https://github.com/google-research-datasets/dstc8-schema-guided-dialogue) | Dialogue-state/slot design reference, including `RentalCars_1` | CC BY-SA 4.0, confirmed from the upstream repository license | No dialogue examples are included in the production corpus. Any later derived examples must stay in a separate ShareAlike-labeled corpus and be reviewed for attribution/redistribution requirements. |
| [IndoBERT-Lite Base P1](https://huggingface.co/indobenchmark/indobert-lite-base-p1) and [P2](https://huggingface.co/indobenchmark/indobert-lite-base-p2) | Candidate encoder for an isolated fine-tuning experiment | MIT per the model cards | Model metadata and PyTorch weight sizes were inspected; no inference or export benchmark was run. |
| Locally authored evaluation templates | Regression tests for known intent routing and grounding invariants | Project-authored test material; no external dataset text is copied | Synthetic cases only; not a substitute for user-traffic or human-annotated evaluation. |

## Slot and safety mapping

`RentalCars_1` illustrates vehicle model, pickup location/time, city, return/drop-off timing, and a `total_price` field. Vicky's current assistant can retain its existing supported rental details, but no external price label or value may become a Vicky quote. Availability, price, requirements, and booking confirmation remain admin-confirmed. Any future slot addition needs its own user-facing validation and tests.

MASSIVE provides broad multilingual intent/slot examples, but it does not by itself establish local Banjarmasin facts or rental policies. Its labels must not be used as evidence for Vicky business facts.

The MASSIVE benchmark preserves its official train/dev/test partitions: 11,514 / 2,033 / 2,974 Indonesian rows. Character 2–5-gram Naive Bayes and word-unigram Naive Bayes were evaluated only as general intent classifiers on that benchmark. Their metrics and local-host inference timings are recorded in [the evaluation report](../reports/NLU_EVALUATION.md); neither model is deployed.
