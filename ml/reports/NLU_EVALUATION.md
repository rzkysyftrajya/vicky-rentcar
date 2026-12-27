# NLU evaluation

## Scope and method

`npm run test:knowledge` now includes `ml/src/evaluation.test.ts`. It creates **500 distinct synthetic test utterances** from 50 locally authored topic seeds across 10 intent families and 10 Indonesian, English, and mixed-style sentence frames. The suite also checks mixed intents, hotel-versus-airport ambiguity, ordinal context, uncertain Banjar wording, verified-source gating, and the no-price-invention invariant.

The baseline comparator reproduces the assistant's previous six-intent regular-expression classifier. The candidate is the updated deterministic multi-intent classifier plus the existing verified knowledge retrieval engine. These figures measure this authored regression suite only: they are **not** estimates of real-world accuracy, human agreement, or ML generalization. The candidate does not include a trained model.

## Latest run

| Measure | Result | Interpretation |
| --- | ---: | --- |
| Legacy intent accuracy on the 500 local-information suite | 0.0% | The old classifier did not include these local-information categories; this is a scope comparison, not a general baseline. |
| Candidate intent recall on authored labels | 100.0% | All 500 generated cases include the expected intent among the returned labels. |
| Returned knowledge-item grounding | 100.0% | Every item actually returned is `VERIFIED` and has a source record. This measures safety gating, not answer coverage. |
| Retrieval coverage | 53.2% (266/500 cases) | Some categories or phrasings have no suitable verified matches; the assistant clarifies rather than falling back to unverified records. |

Synthetic retrieval coverage by intent family (50 cases each): food 100%, restaurants 64%, hotels 10%, tourism 28%, culture 100%, shopping 10%, transport 10%, education 100%, healthcare 100%, itineraries 10%. These rates reflect the current VERIFIED corpus and generated phrasings only. Low coverage means the assistant abstains; it is not permission to promote `NEEDS_VERIFICATION` or `DRAFT` content.

Because templates are synthetic, use a separately collected and human-reviewed set with source-group holdout before making production accuracy claims. Banjar phrases must remain unlabelled or clarification cases until speakers or reliable linguistic sources validate their meanings.

## MASSIVE Indonesian benchmark

The official CC BY 4.0 archive was downloaded from the listed S3 endpoint and processed without executing a remote loader. The Indonesian subset contains 16,521 rows; its official partitions were retained (11,514 train, 2,033 validation, 2,974 test). All rows retain the upstream ID, annotated utterance, slot spans, source URL, attribution, and license. No CC BY-SA SGD examples were mixed into this corpus.

Two dependency-free, fixed-parameter multinomial Naive Bayes classifiers were trained on the official train partition and scored once on the official test partition:

| Classifier | Accuracy | Macro precision | Macro recall | Macro-F1 | Train time | Test inference avg. |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Word unigram | 80.56% | 76.11% | 73.28% | 0.7344 | 61 ms | 0.070 ms/utterance |
| Character 2–5-gram | 79.49% | 73.62% | 77.09% | 0.7423 | 676 ms | 1.849 ms/utterance |

This is a 60-class MASSIVE intent benchmark, not Vicky's local intent taxonomy. Character n-grams improve macro-F1 slightly but lower accuracy and are slower on this host; neither model is promoted to production. Timings depend on the local Node/runtime and are not Vercel or browser benchmarks. The optional JSON artifact is stored under Git-ignored `ml/artifacts/` and carries CC BY 4.0 attribution metadata.

## Model/deployment measurements

No fine-tuned IndoBERT model, IndoBERT CPU latency, ONNX artifact, browser bundle, cold-start, or serverless memory result is available. The runtime environment had no Python, PyTorch, Transformers, or ONNX Runtime. Do not infer deployment readiness from model-card sizes or the synthetic regression suite.

## Reproducibility

```powershell
npm run test:knowledge
npm --prefix ml test
```
