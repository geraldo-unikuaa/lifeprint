# Canonical event model v0.2.0
schema/lifecycle.schema.json is the canonical event envelope. Events are append-only observations, not verified facts. Corrections in production will require superseding-event references and an audit trail before collection launches.

| Field | Meaning |
|---|---|
| schema_version | Fixed 0.2.0; breaking changes require a migration |
| event_id | Unique opaque event identifier |
| product_id | Opaque physical item identifier across ownership spells; never a serial number |
| brand, model | Reported product identity, not verified manufacturer attribution |
| category | Smartphone, packaging, appliance, computer, clothing, furniture or other; broader categories are private test scope |
| event_type | register, maintain, continued_use, transfer or dispose |
| occurred_on | ISO date of observation/event |
| acquired_on | Acquisition date for this demo ownership spell; not necessarily manufacture date |
| synthetic | True for every bundled/demo event |
| review_status | Unreviewed, corroborated, independently_reviewed or rejected |
| destination | Disposal route; recycling_collection does not mean recycled; otherwise null |
| evidence | Kind, source registry ID, precise locator, retrieval date, narrative uncertainty |

Application invariants: events cannot predate acquisition or lie in the future, IDs are unique, registration occurs first, dates are nondecreasing, transfer/dispose close the demo ownership spell. Ownership history, date intervals, measured packaging mass, claim-level evidence and benchmark tables are planned extensions in the roadmap; do not force them into free-text fields. JSON Schema format validation requires a validator configured to assert date formats. Cross-event invariants require application validation.

Firebase storage uses a separate v0.2 product document with a bounded event array. See FIREBASE.md. Canonical exports omit private Firebase account IDs and preserve synthetic versus self-report provenance. The legacy v0.1 schema remains in lifecycle-v0.1.schema.json.
