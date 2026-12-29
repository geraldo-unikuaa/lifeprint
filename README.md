# Lifecycle 🌱
Every product has a footprint. Its story should be measurable.

Lifecycle is an independent, noncommercial open-science starter project investigating consumer product longevity, repair, reuse and waste. Lifecycle is a **provisional name**; trademarks and domains have not been cleared. No affiliation with Tokens4Humanity is implied.

## Status
Private Firebase test workspace v0.2: **https://lifeprint-unikuaa.web.app/**. The public app shell is hosted on Firebase; records are accessible only to the verified owner account. Firebase email-link sign-in is enabled; Google OAuth provider setup is not complete.

Add products, append repair/continued-use/transfer/disposal events, search/filter, export JSON, and archive/restore records. Choose **real self-report** or **synthetic test** explicitly. No company rankings, validated lifespan statistics, public participant collection, or photo/barcode uploads exist. Real entries are private unreviewed test observations, not research findings. The project uses the no-cost Spark plan; quotas apply.

## Run and test
Requires Node 20+, Python 3.11+, and Java for Firestore emulator tests.

```sh
npm ci
npm test
npm run test:rules
python3 scripts/validate.py
python3 -m http.server 8000 --directory web --bind 127.0.0.1
```

The browser app imports the official pinned Firebase SDK. Local preview connects to the same test Firebase project; sign-in callback URLs should use the deployed host. [Firebase setup, access rules and limits](docs/FIREBASE.md).

## Research questions
* How long do products remain functional, supported and actively used?
* How do repair access, consumer behavior and manufacturer decisions relate to those outcomes?
* Which products appear in sampled waste streams, and what denominators support comparison?

A commercial release cadence is not designed lifespan. Keeping a phone for six years does not establish six years of avoided purchases or a causal emissions reduction. Ownership transfer is not physical product death. Packaging and durable goods need separate protocols and functional units.

## Start here
* [Manifesto](MANIFESTO.md) and [research charter](docs/RESEARCH_CHARTER.md)
* [Methodology](docs/METHODOLOGY.md), [canonical schema](schema/lifecycle.schema.json) and [data dictionary](docs/DATA_MODEL.md)
* [Source registry](data/sources.json): candidate sources only, not imported or cleared for redistribution
* [Privacy](docs/PRIVACY.md), [anti-gaming](docs/ANTI_GAMING.md), [contributing](CONTRIBUTING.md)
* [Twenty actionable starter tasks](docs/ROADMAP.md)

## Architecture and scope
The app uses HTML/CSS/JavaScript with Firebase Hosting, Authentication and Firestore. The earlier Next.js/PostgreSQL stack remains a future option. The schema is Draft 2020-12 JSON Schema; the lightweight Python validator checks project-specific fixture invariants, not the entire JSON Schema specification.

## Licensing and governance
Original code and documentation: Apache-2.0, see LICENSE. Synthetic fixtures: Apache-2.0. No third-party dataset is relicensed here. CC BY 4.0 is a proposed license for future original public research datasets, pending consent and compatibility review. Contributions are reviewed by repository maintainers; methodology decisions, conflicts and corrections must be public. No pay-to-rank sponsorship. See GOVERNANCE.md.
