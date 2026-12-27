# Data Verification Guide

## Before adding or changing a record

1. Define the exact claim and the correct administrative area. Keep Kota Banjarmasin, Kota Banjarbaru, Kabupaten Banjar, Barito Kuala, and other regencies distinct.
2. Prefer the responsible government agency, destination/operator, facility, BPS, BMKG, BNPB/BPBD, or first-party business source. Use secondary sources only when an appropriate primary source is unavailable and mark the limitation.
3. Record each source title and URL in `sources[]`, `checked_at` as `YYYY-MM-DD`, and `published_at` only if a publication date is available.
4. Set `last_verified` only after checking the actual record claims. A directory inclusion alone does not confirm the business is active.
5. Validate the JSON through `KnowledgeItemSchema` and review the record's geographic attribution, limitations, and status before publication.
6. Do not copy articles, add unlicensed photography, infer distance/travel time, or fill missing data to make a category appear complete.

## Status decision

| Status | Use when | Search and publication behavior |
| --- | --- | --- |
| `VERIFIED` | Sourced factual content was checked, with time-sensitive claims excluded or separately current-checked. | Eligible for default search; still not a real-time guarantee. |
| `NEEDS_VERIFICATION` | A source or directory entry exists, but key details such as current operation, contact, access, or facilities remain unchecked. | Hidden from default recommendations; show with explicit caveat only when requested. |
| `DRAFT` | Research or content is incomplete; the record is a work item, not advice. | Excluded from default search and public recommendations. |
| `OUTDATED` | A previously valid record is known to need refreshing. | Excluded until rechecked and status is changed with evidence. |

`SOURCE_LISTED` and `NEEDS_CONTENT` are accepted only for compatibility; use `NEEDS_VERIFICATION` or `DRAFT` for new records according to the table above.

## Dynamic information

Weather, flood status, traffic, road access, operating hours, availability, and events require a source that can return a retrieval time and source URL. The `DynamicKnowledgeProvider` contract in `dynamic-source.ts` is an integration boundary only; there is no provider connected today.

- If no current source result is available, say that current conditions could not be checked.
- Never present a static profile or historical event as current status.
- Retain retrieval timestamps and source URLs when a provider is added; surface provider errors rather than substituting stale values.
- Health records may describe facilities and service access only; do not generate diagnoses or replace professional advice.
- Rental prices and date-specific vehicle availability are confirmed by the admin, not inferred from the knowledge directory.

## Recheck cadence and open work

There is no automated refresh schedule yet. Directories, business contacts, hours, and access need manual confirmation before they become verified or indexable. At this inventory snapshot there are 24 `VERIFIED`, 28 `NEEDS_VERIFICATION`, 6 `DRAFT`, and 0 `OUTDATED` records. Education, healthcare, and transportation now have sourced entries, but campus/hospital addresses and current transport operators still need confirmation. Geography, business, public-service, local-condition, and travel-guide categories remain empty until claims can be sourced. Itineraries remain drafts because no verified routes, access, or schedules are available; do not infer visit order, distance, or duration.
