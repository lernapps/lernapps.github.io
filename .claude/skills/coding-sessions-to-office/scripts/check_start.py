#!/usr/bin/env python3
"""Prüft, ob die gespeicherten Seiten bis zum Anfang der Sitzung reichen.

Aufruf: python3 -I check_start.py <Seiten-Ordner> <created_at der Sitzung, z. B. 2026-10-12T12:58:17Z>
Meldet "OK", wenn das älteste gespeicherte Ereignis höchstens zwei Minuten nach dem Anlegen der Sitzung
liegt. Sonst "ANFANG FEHLT" und den Cursor, mit dem list_events die fehlenden Ereignisse als große Seite
liefert (limit 100, ohne kinds, before_id = der genannte Cursor). Endet dann mit 1.
"""
import datetime, glob, json, os, sys

events = {}
for path in glob.glob(os.path.join(sys.argv[1], "page-*.json")):
    for e in json.load(open(path, encoding="utf-8")).get("data", []):
        body = next(v for k, v in e.items() if k != "created_at")
        if isinstance(body, dict) and body.get("uuid"):
            events[body["uuid"]] = e["created_at"]
if not events:
    print("ANFANG FEHLT: keine gespeicherten Seiten")
    sys.exit(1)
ordered = sorted(events, key=events.get)
parse = lambda s: datetime.datetime.fromisoformat(s[:19] + "+00:00")
gap = (parse(events[ordered[0]]) - parse(sys.argv[2])).total_seconds()
if gap <= 120:
    print("OK: ältestes Ereignis", events[ordered[0]], "Ereignisse", len(ordered))
    sys.exit(0)
print("ANFANG FEHLT: ältestes Ereignis %s liegt %d Sekunden nach dem Anlegen. Hole nach mit before_id = %s"
      % (events[ordered[0]], gap, ordered[min(80, len(ordered) - 1)]))
sys.exit(1)
