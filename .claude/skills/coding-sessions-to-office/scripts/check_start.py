#!/usr/bin/env python3
"""Prüft, ob die gespeicherten Seiten bis zum Anfang der Sitzung reichen.

Aufruf: python3 -I check_start.py <Seiten-Ordner>
Der Anfang ist da, wenn die Seite mit dem ältesten gespeicherten Ereignis keine ältere Seite mehr ankündigt
(has_more fehlt oder ist False). Meldet dann "OK". Sonst "ANFANG FEHLT" und den Cursor, mit dem list_events die
fehlenden Ereignisse als große Seite liefert (limit 100, ohne kinds, before_id = der genannte Cursor), und endet
mit 1. Die erste Nachricht des Menschen steht fast immer in diesen ersten Ereignissen.
"""
import glob, json, os, sys

events, more = {}, {}
for path in glob.glob(os.path.join(sys.argv[1], "page-*.json")):
    page = json.load(open(path, encoding="utf-8"))
    for e in page.get("data", []):
        body = next(v for k, v in e.items() if k != "created_at")
        if isinstance(body, dict) and body.get("uuid"):
            uid = body["uuid"]
            events[uid] = e["created_at"]
            more[uid] = more.get(uid, True) and bool(page.get("has_more"))
if not events:
    print("ANFANG FEHLT: keine gespeicherten Seiten")
    sys.exit(1)
ordered = sorted(events, key=events.get)
if not more[ordered[0]]:
    print("OK: ältestes Ereignis", events[ordered[0]], "Ereignisse", len(ordered))
    sys.exit(0)
print("ANFANG FEHLT: vor dem ältesten gespeicherten Ereignis (%s) gibt es weitere. Hole nach mit before_id = %s"
      % (events[ordered[0]], ordered[min(80, len(ordered) - 1)]))
sys.exit(1)
