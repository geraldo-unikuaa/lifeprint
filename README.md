# LifePrint 🌱
Every product has a footprint. Its story should be measurable.

LifePrint is an independent, noncommercial open-science starter project investigating consumer product longevity, repair, reuse and waste. LifePrint is a **provisional name**; trademarks and domains have not been cleared. No affiliation with Tokens4Humanity is implied.

## Status
Prototype v0.1. All included product records are **synthetic**, with fictional brands. No real company rankings, production collection, authentication, database, barcode recognition or hosted deployment exists. The demo keeps events in memory and makes no network submissions; refresh clears them.

## Run in two minutes
Requires Python 3.11+ for serving and Node 20+ for tests; no package installation.

```sh
python3 -m http.server 8000 --directory web --bind 127.0.0.1
# Open http://localhost:8000
node --test tests/*.test.mjs
python3 scripts/validate.py
```

Register a fictional product, record maintenance, continued use, transfer or disposal, and export synthetic canonical events. Demo contribution points are capped and are not evidence validation or environmental impact credits.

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
This dependency-free HTML/CSS/JavaScript demo establishes a portable starting point. The earlier Next.js/PostgreSQL stack remains a future option after collection, consent and hosting requirements are agreed. The schema is Draft 2020-12 JSON Schema; the lightweight Python validator checks project-specific fixture invariants, not the entire JSON Schema specification.

## Licensing and governance
Original code and documentation: Apache-2.0, see LICENSE. Synthetic fixtures: Apache-2.0. No third-party dataset is relicensed here. CC BY 4.0 is a proposed license for future original public research datasets, pending consent and compatibility review. Contributions are reviewed by repository maintainers; methodology decisions, conflicts and corrections must be public. No pay-to-rank sponsorship. See GOVERNANCE.md.
