#!/usr/bin/env python3
"""Prüft Notizen oder ein Protokoll gegen das Log (log2md.py), bevor du sie in den Hub schreibst.

Aufruf: python3 -I check_records.py notes <Log.md> <Notiz.md>...
        python3 -I check_records.py minutes <Log.md> <Protokoll.md> [höchste Zeichenzahl]
Endet mit 1, wenn etwas nicht stimmt. Die Prüfung ersetzt nicht das Lesen: sie findet keine falschen Aussagen.
"""
import re, sys

mode, log = sys.argv[1], open(sys.argv[2], encoding="utf-8").read()
ids = {int(x) for x in re.findall(r"^## \[(\d+)\]", log, re.M)}
BAD = re.compile(r"\[redacted\]|https?://\S*[?&](?:token|code)=|\bsk-[A-Za-z0-9_-]{16,}|gh[pousr]_[A-Za-z0-9]{20,}"
                 r"|\b(?:opl|ost|osc)_[A-Za-z0-9_-]{16,}|claude\.ai/(?:share|artifact)")
errors = []


def cited(text):
    return {int(n) for group in re.findall(r"\[([\d,\s]+)\]", text) for n in re.findall(r"\d+", group)}


if mode == "notes":
    titles = {}
    for path in sys.argv[3:]:
        text = open(path, encoding="utf-8").read().strip()
        lines = text.splitlines()
        if not lines[0].startswith("# "):
            errors.append("%s: erste Zeile ist keine Überschrift" % path)
        if titles.setdefault(lines[0], path) != path:
            errors.append("%s: Überschrift doppelt mit %s" % (path, titles[lines[0]]))
        if not re.fullmatch(r"Source: \[[\d,\s]+\]", lines[-1]):
            errors.append("%s: letzte Zeile ist nicht 'Source: [IDs]'" % path)
        for missing in sorted(cited(lines[-1]) - ids):
            errors.append("%s: ID %d steht nicht im Log" % (path, missing))
        if BAD.search(text):
            errors.append("%s: Geheimnis, Link mit Token oder [redacted]" % path)
else:
    text = open(sys.argv[3], encoding="utf-8").read()
    limit = int(sys.argv[4]) if len(sys.argv) > 4 else 0
    if limit and len(text) > limit:
        errors.append("Protokoll hat %d Zeichen, erlaubt sind %d" % (len(text), limit))
    for no, line in enumerate(text.splitlines(), 1):
        if line.startswith("- - "):
            errors.append("Zeile %d: doppelter Spiegelstrich" % no)
        if line.startswith("- ") and not re.search(r"\[[\d,\s]+\]$", line):
            errors.append("Zeile %d: Punkt ohne IDs am Ende" % no)
        elif line.startswith("- ") and not re.search(r"\b(Oliver|Claude|Orchestrator)\b", line):
            errors.append("Zeile %d: Punkt nennt keinen Sprecher" % no)
    for missing in sorted(cited(text) - ids):
        errors.append("ID %d steht nicht im Log" % missing)
    unused = sorted(ids - cited(text))
    print("nicht zitierte Äußerungen:", len(unused), "von", len(ids))
    for no, line in enumerate(text.splitlines(), 1):
        if line.startswith("- ") and len(cited(line)) > 12:
            errors.append("Zeile %d: mehr als 12 IDs an einem Punkt; nenne nur die Äußerungen, die ihn tragen" % no)
    if BAD.search(text) or "http" in text:
        errors.append("Link, Geheimnis oder [redacted] im Protokoll")
    print("Zeichen", len(text), "Punkte", sum(1 for l in text.splitlines() if l.startswith("- ")))
print("\n".join(errors) if errors else "ok")
sys.exit(1 if errors else 0)
