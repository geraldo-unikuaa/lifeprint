"""Project fixture invariants; not a general JSON Schema validator."""
import json
from pathlib import Path
from datetime import date
root=Path(__file__).resolve().parents[1]
schema=json.loads((root/'schema/lifecycle.schema.json').read_text())
events=json.loads((root/'data/synthetic-events.json').read_text())
seen=set()
for e in events:
 assert set(e)==set(schema['required'])
 assert e['event_id'] not in seen
 seen.add(e['event_id'])
 assert e['synthetic'] is True and e['evidence']['kind']=='synthetic'
 assert e['schema_version']=='0.1.0'
 assert e['event_type'] in schema['properties']['event_type']['enum']
 assert date.fromisoformat(e['acquired_on'])<=date.fromisoformat(e['occurred_on'])<=date.today()
for source in json.loads((root/'data/sources.json').read_text()):
 assert source['status']=='candidate-not-ingested' and source['license']=='unreviewed'
print(f'Validated {len(events)} synthetic fixture(s) and source registry invariants.')
