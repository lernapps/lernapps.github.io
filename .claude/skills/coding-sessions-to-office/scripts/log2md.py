#!/usr/bin/env python3
"""Holt das Log einer Sitzung aus dem Hub und schreibt es lesbar mit Ereignis-IDs.

Aufruf: python3 log2md.py <Sitzung> <Ausgabe.md> [Ausgabe.json]
Braucht office-web auf dem Pfad. Mandant: OFFICE_WEB_TENANT (Vorgabe lernapps).
Jede Äußerung beginnt mit "## [Ereignis-ID] Sprecher, ursprüngliche Zeit". Nur diese IDs sind Quellen.
"""
import json, os, subprocess, sys

env = dict(os.environ, OFFICE_WEB_TENANT=os.environ.get("OFFICE_WEB_TENANT", "lernapps"))
session, events, after = sys.argv[1], [], 0
while True:
    out = subprocess.run(["office-web", "meeting", "events", "--session", session, "--json", "--after", str(after)],
                         capture_output=True, text=True, env=env, check=True).stdout
    page = json.loads(out)
    if not page["events"]:
        break
    events += page["events"]
    after = events[-1]["id"]
    if not page.get("more"):
        break
if len(sys.argv) > 3:
    json.dump(events, open(sys.argv[3], "w", encoding="utf-8"), ensure_ascii=False)
with open(sys.argv[2], "w", encoding="utf-8") as f:
    f.write("# Log der Sitzung %s\n\nJede Äußerung: [Ereignis-ID] Sprecher, ursprüngliche Zeit, dann der Text.\n\n" % session)
    n = 0
    for e in events:
        if e["type"] != "utterance.final":
            continue
        u = e["utteranceFinal"]
        f.write("## [%d] %s, %s\n\n%s\n\n" % (e["id"], u["participantId"].replace("imported:", "").capitalize(),
                                               u.get("originalTime") or e["time"], u["text"]))
        n += 1
print("events", len(events), "utterances", n)
