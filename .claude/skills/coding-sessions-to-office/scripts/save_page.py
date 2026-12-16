#!/usr/bin/env python3
"""Legt eine Seite von list_events, die der Harness als Datei gespeichert hat, im Seiten-Ordner ab.

Aufruf: python3 -I save_page.py <gespeicherte Ergebnisdatei> <Seiten-Ordner>
Gibt aus, ob es weitere Seiten gibt, und den Cursor (before_id) für den nächsten Aufruf.
Die Datei darf vor dem JSON einen Rahmen des Harness enthalten; das Skript sucht das Objekt {"ccr": ...}.
"""
import json, os, sys

text = open(sys.argv[1], encoding="utf-8").read()
try:  # persisted-output als JSON mit Textfeld
    wrapped = json.loads(text)
    if isinstance(wrapped, list):
        text = "".join(b.get("text", "") for b in wrapped if isinstance(b, dict))
    elif isinstance(wrapped, dict) and "ccr" not in wrapped:
        text = wrapped.get("text", text)
except ValueError:
    pass
page = json.JSONDecoder().raw_decode(text[text.index('{"ccr"'):])[0]["ccr"]
events = page.get("data", [])
os.makedirs(sys.argv[2], exist_ok=True)
out = os.path.join(sys.argv[2], "page-%s.json" % page.get("first_id", "none"))
known = os.path.exists(out)
json.dump(page, open(out, "w", encoding="utf-8"), ensure_ascii=False)
total = len([f for f in os.listdir(sys.argv[2]) if f.startswith("page-")])
print("events", len(events), "oldest", events[0].get("created_at") if events else None,
      "DUPLICATE" if known else "new", "pages_total", total)
print("has_more", bool(page.get("has_more")), "NEXT before_id =", page.get("first_id"))
