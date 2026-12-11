#!/usr/bin/env python3
"""Prüft, ob die gespeicherten Seiten bis zum Anfang der Sitzung reichen.

Aufruf: python3 -I check_start.py <Seiten-Ordner>
Der Anfang ist da, wenn die Seite mit dem ältesten gespeicherten Ereignis keine ältere Seite mehr ankündigt
(has_more fehlt oder ist False). Meldet dann "OK". Sonst "ANFANG FEHLT" und den Cursor, mit dem list_events die
fehlenden Ereignisse als große Seite liefert (limit 100, ohne kinds, before_id = der genannte Cursor), und endet
mit 1. Die erste Nachricht des Menschen steht fast immer in diesen ersten Ereignissen.
"""
import glob, json, os, sys

events, more, size = {}, {}, {}
for path in glob.glob(os.path.join(sys.argv[1], "page-*.json")):
    page = json.load(open(path, encoding="utf-8"))
    for e in page.get("data", []):
        body = next(v for k, v in e.items() if k != "created_at")
        if isinstance(body, dict) and body.get("uuid"):
            uid = body["uuid"]
            events[uid] = e["created_at"]
            size[uid] = len(json.dumps(e))
            more[uid] = more.get(uid, True) and bool(page.get("has_more"))
if not events:
    print("ANFANG FEHLT: keine gespeicherten Seiten")
    sys.exit(1)
ordered = sorted(events, key=events.get)
if not more[ordered[0]]:
    print("OK: ältestes Ereignis", events[ordered[0]], "Ereignisse", len(ordered))
    sys.exit(0)
# Cursor so wählen, dass die Seite davor groß genug für eine Datei ist (rund 105 000 Zeichen schon gespeicherter
# Ereignisse), aber klein genug, dass sie bis zum Anfang reicht (eine Seite fasst rund 120 000 Zeichen).
total, pick = 0, ordered[-1]
for uid in ordered:
    total += size[uid]
    if total >= 105000:
        pick = uid
        break
print("ANFANG FEHLT: vor dem ältesten gespeicherten Ereignis (%s) gibt es weitere. Hole nach mit before_id = %s"
      % (events[ordered[0]], pick))
print("Kommt diese Seite als Datei, speichere sie mit save_page.py und prüfe erneut; das darf mehrmals nötig sein.")
sys.exit(1)
