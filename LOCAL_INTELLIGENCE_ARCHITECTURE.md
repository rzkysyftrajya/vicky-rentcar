# Local Intelligence Architecture

## Repository audit

Audited before extending the local knowledge feature:

- The application uses Next.js `^15.5.7`, React `^18.3.1`, TypeScript `^5`, and the App Router under `src/app/`. TypeScript is strict and imports use the `@/*` alias for `src/*`.
- Banjarmasin already has a dedicated route, layout, rental experience, FAQ, fleet, services, gallery, assistant, and a `/banjarmasin/jelajahi/` guide. The guide and shared knowledge files were present in the worktree and have been preserved and extended rather than recreated.
- The Banjarmasin assistant is a deterministic rental-intake flow with vehicle capacity matching and WhatsApp handoff. Knowledge retrieval is exposed separately; rental pricing, availability, and booking rules are not moved into the local directory.
- Shared local data is JSON under `src/data/knowledge/`, validated with Zod. The repo already uses `node:test` tests for the guide and assistant. No knowledge-specific API is needed for the current internal TypeScript query interface.
- `apphosting.yaml` configures Firebase App Hosting; `next.config.ts` also has host routing and redirects. Existing layout analytics and route chrome are outside this feature and remain unchanged.

## Design

1. `taxonomy.ts` defines the complete category set; it does not imply that every category has records.
2. Category JSON files hold records using the common Zod schema in `types.ts`. Each record keeps its own citations and verification state.
3. `geography.ts` maps Banjarmasin, its five districts, surrounding administrative regions, and Kalimantan Selatan. It deliberately distinguishes Kota Banjarmasin, Kota Banjarbaru, Kabupaten Banjar, and Kabupaten Barito Kuala.
4. `query.ts` provides filters, ranked search, entity lookup, location/category retrieval, related records, verified recommendations, and narrow travel/rental helpers. Ranking uses normalized Indonesian text, category synonyms, token similarity, location matching, and name/category/location weighting. Search defaults to `VERIFIED`.
5. `dynamic-source.ts` defines the asynchronous provider/result contract. No live provider is configured, so dynamic data such as weather, floods, traffic, operating hours, availability, and events must not be presented as current.
6. `/jelajahi-banjarmasin` permanently redirects to the canonical `/banjarmasin/jelajahi/` hub. Existing category detail pages remain in the Banjarmasin route tree.

The knowledge engine has no paid AI API or runtime service dependency. It returns source-bearing data for a later assistant/API adapter; the rental assistant is intentionally not wired to unrelated local-information rules.

## Current coverage

Inventory at implementation time: **51 records** across the Banjarmasin experience and nearby administrative areas.

| Status | Records | Meaning |
| --- | ---: | --- |
| `VERIFIED` | 21 | Fact is supported by a recorded source or existing first-party fleet configuration. |
| `NEEDS_VERIFICATION` | 24 | Source listing exists, but operational or other important details need confirmation. |
| `OUTDATED` | 0 | No record is currently marked outdated. |
| `DRAFT` | 6 | Incomplete record retained as an explicit research/content gap, excluded from default results. |

No records currently use the legacy-compatible `SOURCE_LISTED` or `NEEDS_CONTENT` statuses. Coverage is partial: there are no verified records yet for education, health facilities, public services, local conditions, most transport, or several shopping/business topics. These empty categories are not represented as recommendations.

## Tests and extension points

- `src/data/knowledge/knowledge-base.test.ts` checks default verification and geographic separation.
- `src/data/knowledge/search.test.ts` runs at least 150 generated Indonesian query variations, plus focused fuzzy-match, category, location, draft-exclusion, and no-result checks.
- `src/app/banjarmasin/banjarmasin-assistant.test.ts` protects existing rental-intake and WhatsApp behavior.
- Add dynamic providers only when a reliable source and retrieval timestamp can be returned. Keep provider failures explicit and never fall back to fabricated or stale real-time claims.
