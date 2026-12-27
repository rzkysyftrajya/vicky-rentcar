# Knowledge Schema and Taxonomy

## Record shape

`src/data/knowledge/types.ts` validates data with Zod. The base record includes:

| Field | Type | Use |
| --- | --- | --- |
| `id`, `name`, `slug` | non-empty strings | Stable identity and route/query key. |
| `category` | `KnowledgeCategory` | Controlled taxonomy value. |
| `description` | string | Sourced factual summary or explicit research gap. |
| `city`, `region`, `administrative_area` | nullable strings | Geographic attribution; never infer an area from proximity. |
| `address` | nullable string | Address only when present in a citation. |
| `coordinates` | `[number, number]` or `null` | Latitude/longitude only when sourced. |
| `facilities`, `recommended_for`, `highlights` | string arrays | Evidence-based features and use cases. |
| `image` | nullable string | Existing permitted asset path or `null`. |
| `details` | `{ label, value }[]` | Category-specific facts. |
| `status_note` | string | Limitations and required user confirmation. |
| `sources` | citation array | `title`, URL, verification date, and optional publication date. |
| `last_verified` | date string or `null` | Date the record itself was verified; not the source listing date. |
| `verification_status` | controlled status | Publication and retrieval gate. |

The vehicle specialization adds capacity, capacity label, usage, image alt text, and vehicle-specific highlights. Optional fields are not a license to invent missing values.

## Categories

The taxonomy is declared in `src/data/knowledge/taxonomy.ts`. Categories with no suitable sourced records remain empty.

| Category | Scope |
| --- | --- |
| `geography`, `local-area` | City, district, and geographic context. |
| `food`, `restaurant` | Culinary traditions and separately verified establishments. |
| `hotel` | Accommodation listings and facility facts. |
| `attraction`, `destination`, `cultural-site` | Places and cultural context, with administrative location retained. |
| `transportation` | Airport, land/river transport, access, and routes. |
| `shopping`, `business` | Markets, shopping, commerce, UMKM, and craft areas. |
| `education` | Schools and campuses. |
| `healthcare` | Public health facilities and access information only; no diagnosis. |
| `public-service` | Government and public services. |
| `local-condition` | Flood, road, traffic, weather, and event conditions. |
| `travel-guide`, `itinerary` | Travel planning and verified itineraries. |
| `vehicle` | Existing Banjarmasin fleet reference, not price or availability. |

## Verification states

- `VERIFIED`: source and relevant factual claims have been checked. The word does not mean real-time status.
- `NEEDS_VERIFICATION`: source/directory entry exists, but current operation, contact, access, or other claims are not confirmed.
- `DRAFT`: research gap or incomplete content; excluded by default.
- `OUTDATED`: previously sourced material requires refresh; excluded by default.
- `SOURCE_LISTED` and `NEEDS_CONTENT`: retained as accepted legacy schema values, but not used by current records.

Retrieval only includes `VERIFIED` entries unless a caller explicitly requests unverified data or a specific status. `getVerifiedRecommendations()` always forces verified-only results.

## Current data totals

| Category | Records |
| --- | ---: |
| `vehicle` | 3 |
| `food` | 8 |
| `restaurant` | 1 |
| `hotel` | 15 |
| `attraction` | 4 |
| `cultural-site` | 2 |
| `destination` | 3 |
| `shopping` | 1 |
| `local-area` | 11 |
| `itinerary` | 3 |
| **Total** | **51** |

No current records exist for the other taxonomy categories. Refer to `CONTENT_INVENTORY.md` for route-level publication status and known research gaps.
