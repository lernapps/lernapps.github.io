#!/usr/bin/env python3
"""Nennt die ID des n-ten Ereignisses (nach Zeit) aus den gespeicherten Seiten einer Sitzung.

Aufruf: python3 -I nth_event.py <Seiten-Ordner> [n]     (Vorgabe n = 80)
Damit holst du eine kleine älteste Seite als große Seite nach: list_events mit before_id = dieser ID.
"""
import glob, json, os, sys

events = {}
for path in glob.glob(os.path.join(sys.argv[1], "page-*.json")):
    for e in json.load(open(path, encoding="utf-8")).get("data", []):
        body = next(v for k, v in e.items() if k != "created_at")
        if isinstance(body, dict) and body.get("uuid"):
            events[body["uuid"]] = e["created_at"]
ordered = sorted(events, key=events.get)
n = min(int(sys.argv[2]) if len(sys.argv) > 2 else 80, len(ordered) - 1)
print("events", len(ordered), "oldest", events[ordered[0]], "before_id =", ordered[n])
