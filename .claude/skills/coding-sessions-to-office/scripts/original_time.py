#!/usr/bin/env python3
"""Trägt bei vorgemerkten Notizen importierter Sitzungen die ursprüngliche Zeit nach.

Der Hub setzt original_time bei jeder Änderung einer vorgemerkten Notiz (ab Office v0.4.14).
Das Skript ändert jede Notiz ohne das Feld einmal, mit gleichem Text und gleichen Tags.
Notizen, die das Feld schon haben, lässt es aus; ein zweiter Lauf ändert also nichts.

Aufruf: python3 -I original_time.py [--limit N] [Sitzung ...]
Ohne Sitzung: alle laufenden importierten Sitzungen des Mandanten lernapps.
OFFICE_CLI nennt das Programm (Vorgabe: office-web). Es muss das Feld kennen (v0.4.14 oder neuer).
"""
import json
import os
import subprocess
import sys
import tempfile

CLI = os.environ.get("OFFICE_CLI", "office-web")
TENANT = "lernapps"


def run(*args):
    p = subprocess.run([CLI, *args, "--tenant", TENANT], capture_output=True, text=True)
    return p.returncode, p.stdout, p.stderr


def main():
    args = sys.argv[1:]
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
    done = skipped = failed = 0
    for sid in sorted(sessions):
        code, out, err = run("note", "list", "--session", sid, "--json", "--limit", "1000")
        if code:
            print("FAIL list", sid, err.strip()[:200])
            failed += 1
            continue
        for n in json.loads(out).get("notes") or []:
            if n.get("originalTime") or n.get("stub") or not n.get("staged"):
                skipped += 1
                continue
            if limit is not None and done >= limit:
                print(f"Grenze erreicht: geändert {done}, ausgelassen {skipped}, fehlgeschlagen {failed}")
                return
            with tempfile.NamedTemporaryFile("w", suffix=".md", delete=False) as f:
                f.write(n["text"])
            cmd = ["note", "change", str(n["id"]), "--session", sid, "--file", f.name, "--json"]
            for t in n.get("tags") or []:
                cmd += ["--tag", t]
            code, out, err = run(*cmd)
            os.unlink(f.name)
            got = json.loads(out).get("note", {}) if code == 0 else {}
            if code or not got.get("originalTime") or got.get("text") != n["text"] or (got.get("tags") or []) != (n.get("tags") or []):
                print("FAIL note", n["id"], sid, (err or out).strip()[:200])
                failed += 1
            else:
                done += 1
    print(f"geändert {done}, ausgelassen {skipped}, fehlgeschlagen {failed}")
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main()
