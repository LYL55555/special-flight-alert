"""Refresh the in-browser rules from the Python defaults and local livery list."""
from pathlib import Path
import csv,sys,json,re
root=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(root/'alert_engine'))
from config import DEFAULT_CONFIG as c
with (root/'alert_engine/db/special_liveries.csv').open(encoding="utf-8-sig") as f:
    tails={re.sub('[ -]','',row['tail_number'].upper()):[row['livery_name'],row['airline']] for row in csv.DictReader(f)}
rules=dict(tails=tails,types=sorted(c.rare_aircraft_codes),military=sorted(c.military_operator_icao))
file=root/'web/online.js'
src=file.read_text()
new,n=re.subn('^  const rules = .*?;$',lambda _: '  const rules = '+json.dumps(rules,ensure_ascii=False)+';',src,flags=re.M)
assert n==1
file.write_text(new)
