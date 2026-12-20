#!/usr/bin/env python3
"""Datiert vorgemerkte Notizen importierter Sitzungen auf die Äußerungen, die sie zitieren.

Jede Notiz endet mit "Source: [IDs]". Das Skript setzt originalTime der Notiz auf die
ursprüngliche Zeit der spätesten zitierten Äußerung (note change --original-time, ab Office
v0.4.15). Text und Tags bleiben gleich. Eine Notiz ohne Zitat, oder deren Zitate keine Zeit
haben, bekommt das Ende der Sitzung; das setzt der Hub selbst. Notizen, die schon richtig
datiert sind, lässt das Skript aus; ein zweiter Lauf ändert also nichts.

Aufruf: python3 -I original_time.py [--dry-run] [--limit N] [Sitzung ...]
Ohne Sitzung: alle laufenden importierten Sitzungen des Mandanten lernapps.
OFFICE_CLI nennt das Programm (Vorgabe: office-web). Es muss --original-time kennen.
"""
import json
import os
import re
import subprocess
import sys
import tempfile

CLI = os.environ.get("OFFICE_CLI", "office-web")
TENANT = "lernapps"


def run(*args):
    p = subprocess.run([CLI, *args, "--tenant", TENANT], capture_output=True, text=True)
    return p.returncode, p.stdout, p.stderr


def original_times(sid):
    """Ereignis-ID -> ursprüngliche Zeit der Äußerung."""
    times, after = {}, 0
    while True:
        code, out, err = run("meeting", "events", "--session", sid, "--json", "--after", str(after))
        if code:
            raise RuntimeError(err.strip()[:200])
        page = json.loads(out)
        for e in page["events"]:
            t = (e.get("utteranceFinal") or {}).get("originalTime")
            if t:
                times[e["id"]] = t
        if not page["events"] or not page.get("more"):
            return times
        after = page["events"][-1]["id"]


def cited(text):
    lines = text.strip().splitlines()
    m = re.fullmatch(r"Source: \[([\d,\s]+)\]", lines[-1]) if lines else None
    return [int(n) for n in re.findall(r"\d+", m.group(1))] if m else []


def same_time(a, b):
    # Der Hub schreibt Zeiten ohne Nullen am Ende; vergleiche auf Mikrosekunden.
    norm = lambda t: re.sub(r"(\.\d*?)0*Z$", r"\1Z", t).replace(".Z", "Z")
    return norm(a) == norm(b)


def main():
    args = sys.argv[1:]
    dry = "--dry-run" in args
    args = [a for a in args if a != "--dry-run"]
    limit = None
    if args[:1] == ["--limit"]:
        limit, args = int(args[1]), args[2:]
    sessions = args
    if not sessions:
        code, out, err = run("session", "list", "--json")
        if code:
            sys.exit(err)
        sessions = [s["sessionId"] for s in json.loads(out)["sessions"]
                    if s.get("imported") and not s.get("endedAt") and s.get("originalEndedAt")]
    done = right = uncited = failed = 0
    for sid in sorted(sessions):
        code, out, err = run("note", "list", "--session", sid, "--json", "--limit", "1000")
        if code:
            print("FEHLER Liste", sid, err.strip()[:200])
            failed += 1
            continue
        notes = [n for n in json.loads(out).get("notes") or [] if n.get("staged") and not n.get("stub")]
        if not notes:
            continue
        try:
            times = original_times(sid)
        except RuntimeError as e:
            print("FEHLER Log", sid, e)
            failed += 1
            continue
        for n in notes:
            found = [times[i] for i in cited(n["text"]) if i in times]
            if not found:
                uncited += 1
                continue
            want = max(found)
            if n.get("originalTime") and same_time(n["originalTime"], want):
                right += 1
                continue
            if limit is not None and done >= limit:
                print(f"Grenze erreicht: datiert {done}, schon richtig {right}, ohne Zitat {uncited}, fehlgeschlagen {failed}")
                return
            if dry:
                print(sid, n["id"], n.get("originalTime"), "->", want)
                done += 1
                continue
            with tempfile.NamedTemporaryFile("w", suffix=".md", delete=False, encoding="utf-8") as f:
                f.write(n["text"])
            cmd = ["note", "change", str(n["id"]), "--session", sid, "--file", f.name, "--original-time", want, "--json"]
            for t in n.get("tags") or []:
                cmd += ["--tag", t]
            code, out, err = run(*cmd)
            os.unlink(f.name)
            got = json.loads(out).get("note", {}) if code == 0 else {}
            if (code or not same_time(got.get("originalTime", ""), want) or got.get("text") != n["text"]
                    or (got.get("tags") or []) != (n.get("tags") or [])):
                print("FEHLER Notiz", n["id"], sid, (err or out).strip()[:200])
                failed += 1
            else:
                done += 1
    print(f"datiert {done}, schon richtig {right}, ohne Zitat {uncited}, fehlgeschlagen {failed}")
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main()
