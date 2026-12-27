# Banjarmasin content inventory and verification register

Last source review: 2026-12-28. This inventory covers the Banjarmasin experience under `/banjarmasin/`; it does not replace the multi-city homepage or its deployment, analytics, or assistant configuration.

## Existing experience

| Area | Existing content and source | Publication notes |
| --- | --- | --- |
| Rental homepage | `src/app/banjarmasin/BanjarmasinExperience.tsx` | Existing brand experience, service descriptions, fleet summary, FAQ, gallery preview, and WhatsApp CTA are retained. A link to the local guide was added. |
| Fleet, gallery, FAQ, and services | `src/app/banjarmasin/` route pages and `BanjarmasinSubpages.tsx` | Existing rental subpages remain in place. Vehicle facts now come from `src/data/knowledge/vehicles.json`. |
| Assistant | `BanjarmasinAssistant.tsx` and `banjarmasin-assistant.ts` | Existing conversation flow and WhatsApp handoff remain. Fleet recommendations read the shared vehicle dataset and continue to avoid quotes and availability claims. |
| Legacy multi-city data | `src/data/cities.json` and `src/app/[city]/page.tsx` | The duplicate Banjarmasin entry was removed; `/banjarmasin/` is served by its dedicated App Router page. Other cities remain unchanged. |
| Images | `public/armada/` and `public/kalimantan/` | Vehicle assets can illustrate the fleet. Regional Kalimantan assets are not labeled as photographs of individual Banjarmasin attractions. No local attraction, hotel, customer, or interior photo is published without a verified asset and usage permission. |
| Shared site behavior | Root layout, route chrome, analytics, assistant, and deployment configuration | Not rebuilt as part of the local guide. Existing tracking and deployment configuration remain outside this content change. |

## New route inventory

The travel hub and its indexable category pages have unique title, description, canonical URL, Open Graph title/description/URL, and breadcrumb/internal links. Pages marked `noindex,follow` remain useful as transparent working directories, but are not submitted as SEO landing pages until enough content has been verified.

| Route | Purpose | Indexing |
| --- | --- | --- |
| `/banjarmasin/jelajahi/` | Local travel and information hub | Index |
| `/jelajahi-banjarmasin` | Permanent shortcut to the canonical local hub | Redirect |
| `/banjarmasin/jelajahi/kuliner/` | Sourced food overview | Index |
| `/banjarmasin/jelajahi/kuliner/makanan-khas/` | Food records with regional-origin distinctions | Index |
| `/banjarmasin/jelajahi/kuliner/restoran/` | SI-KUNTAW food directory entry | Noindex until current operation is checked |
| `/banjarmasin/jelajahi/kuliner/kopi/` | Category placeholder | Noindex; content and current businesses need research |
| `/banjarmasin/jelajahi/hotel/` | SI-KUNTAW hotel directory records | Noindex until operation and contact details are checked |
| `/banjarmasin/jelajahi/destinasi/` | City and surrounding-region context | Index |
| `/banjarmasin/jelajahi/destinasi/banjarmasin/` | Destinations within Banjarmasin | Noindex until access and operation are checked |
| `/banjarmasin/jelajahi/destinasi/banjar/` | Lok Baintan and Kabupaten Banjar context | Noindex until access and operation are checked |
| `/banjarmasin/jelajahi/destinasi/barito-kuala/` | Regional context | Noindex; destination research needed |
| `/banjarmasin/jelajahi/destinasi/banjarbaru/` | Regional context | Noindex; local destination and service scope needed |
| `/banjarmasin/jelajahi/atraksi/` | River and history references | Index, with operational caveats |
| `/banjarmasin/jelajahi/budaya/` | Sasirangan and Kampung Ketupat | Index, with venue caveats |
| `/banjarmasin/jelajahi/belanja/` | Sasirangan retail category | Noindex; seller directory needed |
| `/banjarmasin/jelajahi/pusat-perbelanjaan/` | Shopping-center category | Noindex; content and operation need research |
| `/banjarmasin/jelajahi/kawasan/` | Five city districts and Banjar Bakula context | Index |
| `/banjarmasin/jelajahi/kawasan/pusat-kota/` | City-center guide | Noindex; boundaries and landmarks need research |
| `/banjarmasin/jelajahi/itinerary/` | Travel-plan topics | Noindex; routes and schedules need confirmation |

## Shared knowledge data

Records live in `src/data/knowledge/` and use a common schema: identity, category, city/region/administrative area, address and coordinates when sourced, facilities, highlights, image, details, status note, sources, `last_verified`, and `verification_status`.

| Dataset | Records | Current status and notes |
| --- | ---: | --- |
| `vehicles.json` | 3 | Existing Avanza, Innova Reborn, and Hiace Premio facts. Model and capacity come from the existing Banjarmasin assistant configuration; transmission, amenities, and date-specific availability remain `NEEDS_CONFIGURATION`. |
| `foods.json` | 8 | Six sourced Banjar/regional food facts, one dish needing stronger detail, and one unsourced draft. Ketupat Kandangan is explicitly attributed to Kandangan, Hulu Sungai Selatan. |
| `restaurants.json` | 1 | Soto Bang Amat from the city tourism directory. Address, listed phone, and listed hours remain explicitly unconfirmed with the operator. |
| `hotels.json` | 15 | SI-KUNTAW directory names, classifications, addresses, and listed contacts. Facilities, current operation, and room availability are not asserted. |
| `attractions.json` | 6 | Siring, Museum Wasaka, Masjid Sultan Suriansyah, Makam Sultan Suriansyah, Kubah Basirih, and Kubah Surgi Mufti. Directory hours are labeled unconfirmed; one source has conflicting district labels. |
| `cultural-sites.json` | 2 | Sasirangan cultural facts and a caveated Kampung Ketupat directory record. |
| `shopping.json` | 1 | Sasirangan retail category placeholder; no seller is recommended. |
| `destinations.json` | 3 | Muara Kuin and Lok Baintan references plus a Barito Kuala research placeholder. Lok Baintan is identified as Kabupaten Banjar, not Banjarmasin. The duplicate Muara Kuin attraction record was removed. |
| `local-areas.json` | 11 | Banjarmasin, its five districts, and the five surrounding Banjar Bakula administrative areas covered by the cited source. |
| `itineraries.json` | 3 | Research placeholders only; no schedules, distances, durations, or ready-to-book itineraries. |
| `education.json` | 2 | UIN Antasari and Politeknik Negeri Banjarmasin; campus addresses, program availability, admissions, and visitor access remain open questions. |
| `healthcare.json` | 1 | RSUD Sultan Suriansyah with a cited official service announcement; current schedules, address, and access are not included. The article date metadata is inconsistent. |
| `transportation.json` | 2 | Taxi Kojatas and Banjar Taxi from the airport's official public-transport directory; services, contacts, and variable tariffs need direct confirmation. |

`src/data/knowledge/types.ts` validates the shared record shape with Zod. `taxonomy.ts` defines categories even when no records exist, and `geography.ts` separates Banjarmasin districts and adjacent administrative regions. `query.ts` provides normalized keyword search, category synonyms, fuzzy matching, ranking, category/location/status filters, entity lookup, related records, verified recommendations, and travel/rental helpers. Verified entries are the default; unverified records require an explicit status or `includeUnverified` request. `dynamic-source.ts` is an adapter contract only; no live data integration is configured. `vehicles.ts` is the narrow client-safe import used by the existing assistant and rental pages, avoiding bundling the entire travel directory into the assistant.

Current status totals: **58 records** — 24 `VERIFIED`, 28 `NEEDS_VERIFICATION`, 6 `DRAFT`, 0 `OUTDATED`. The legacy-compatible `SOURCE_LISTED` and `NEEDS_CONTENT` statuses are not currently used. No exact duplicate entity names remain. The 150-verified-entity target is not met; only sourced facts are included. Categories still empty are geography, business, public-service, local-condition, and travel-guide. Search regression tests cover at least 180 generated Indonesian query variations; see [KNOWLEDGE_DATA_AUDIT.md](./KNOWLEDGE_DATA_AUDIT.md), [LOCAL_INTELLIGENCE_ARCHITECTURE.md](./LOCAL_INTELLIGENCE_ARCHITECTURE.md), and [KNOWLEDGE_SCHEMA.md](./KNOWLEDGE_SCHEMA.md).

## Sources checked on 2026-12-28

- [Indonesia.travel — Banjarmasin destination profile](https://www.indonesia.travel/id/id/destination/kalimantan/south-kalimantan/banjarmasin): city/district context, regional foods, Sasirangan, river and historical references, and the distinction between Lok Baintan and Banjarmasin.
- [Indonesia.travel — Soto Banjar](https://www.indonesia.travel/id/id/travel-ideas/gastronomy/soto-banjar): food description.
- [Indonesia.travel — Ketupat Kandangan](https://www.indonesia.travel/id/id/travel-ideas/gastronomy/ketupat-kandangan): regional origin and food description.
- [Indonesia.travel — South Kalimantan cuisine](https://www.indonesia.travel/id/id/travel-ideas/gastronomy/kuliner-khas-kalimantan-selatan-ini-pantang-dilewatkan): regional dish references.
- [Indonesia.travel — Mie Bancir](https://www.indonesia.travel/id/id/travel-ideas/gastronomy/mie-bancir-agus-sasirangan): food description.
- [SI-KUNTAW — Soto Bang Amat](https://sikuntaw.banjarmasinkota.go.id/tempat-waiata-list/show/9cfcf4d5-fd34-4900-9ab8-984f3bfa1ff2): directory address and listed opening hours; current operation is not independently confirmed.
- [SI-KUNTAW — food directory](https://sikuntaw.banjarmasinkota.go.id/tempat-waiata-list/jenis/9cef4798-cb6d-491b-82d6-f9f36697ee85): Soto Bang Amat and Kampung Ketupat listings.
- [SI-KUNTAW — hotel and lodging directory](https://sikuntaw.banjarmasinkota.go.id/hotel-list): listed properties, addresses, categories, and available contacts; current operation and amenities are not independently confirmed.
- [SI-KUNTAW — Masjid Sultan Suriansyah](https://sikuntaw.banjarmasinkota.go.id/tempat-waiata-list/show/9cfcf64a-b01d-494a-8e27-cc3879489f10), [Museum Waja Sampai Kaputing](https://sikuntaw.banjarmasinkota.go.id/tempat-waiata-list/show/9cfcf702-ad1d-4aa5-bb87-7e536bde7a9f), [Makam Sultan Suriansyah](https://sikuntaw.banjarmasinkota.go.id/tempat-waiata-list/show/01a13313-bae0-708d-a1f4-3982a512a469), [Kubah Basirih](https://sikuntaw.banjarmasinkota.go.id/tempat-waiata-list/show/01a13319-0af2-7372-96c3-b8e8649f30c7), and [Kubah Surgi Mufti](https://sikuntaw.banjarmasinkota.go.id/tempat-waiata-list/show/01a0f0f5-defd-739d-b759-5fccf25f614e): city tourism listings. Listed access and operating times are not direct confirmation.
- [SI-KUNTAW — Kampung Ketupat](https://sikuntaw.banjarmasinkota.go.id/tempat-waiata-list/show/01a0f0d7-9e61-7219-ba53-87e102d68d1e): the exact linked detail page is reachable and was rechecked.
- [UIN Antasari official site](https://www.uin-antasari.ac.id/) and [Poliban official site](https://poliban.ac.id/): institution identity and education context.
- [Syamsudin Noor Airport public transport](https://syamsudinnoor-airport.co.id/id/transportasi-publik/index): listed taxi operators and contacts; the page warns fares may change.
- [RSUD Sultan Suriansyah announcement](https://rsudss.banjarmasinkota.go.id/2026/10/peresmian-laboratorium-patologi-anatomi.html): official service information; the displayed date and URL month conflict.

Source checks are recorded as `2026-12-28`. A source listing date is not a claim that a business or attraction was open on that date; directory-only records keep `last_verified: null`.

## Required business/content configuration

- Directly confirm hotel and restaurant operation, contact numbers, address details, and hours before indexing those directories or using them as AI recommendations.
- Confirm attraction access, current schedules, operators, and starting points before publishing directions, itineraries, operating hours, distances, or travel durations.
- Confirm Vicky Rentcar's actual service boundaries and airport-transfer arrangements; administrative proximity does not establish service coverage.
- Configure missing vehicle transmission, amenities, current unit availability, and permitted customer-facing service details.
- Confirm whether Alphard is available for Banjarmasin before presenting it as an available vehicle; existing service-page caveats remain.
- Obtain locally relevant images and documented permission for attraction, hotel, customer, and interior photography.
- Verify Sasirangan retailers/craft visits, shopping centers, coffee venues, and any Barito Kuala or Banjarbaru destination list before publication.
- Add operator-reviewed itineraries only after routes, schedules, access, and destination status are confirmed.
- Resolve the conflicting district labels on the SI-KUNTAW Kubah Surgi Mufti page and the date metadata mismatch on the RSUD announcement.
- Confirm complete campus/hospital addresses and visitor/access guidance from their official contacts before publishing directions.

No prices, invented testimonials, ratings, facilities, vehicle counts, live availability, or unverified itinerary durations are included.
