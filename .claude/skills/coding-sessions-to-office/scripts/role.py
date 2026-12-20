#!/usr/bin/env python3
"""Gibt die Definition einer Rolle aus, so wie der Hub sie gerade ausliefert.

Aufruf: python3 -I role.py <note-taker|curator|archivist> [Abschnitt]
Mit Abschnitt (zum Beispiel notes, minutes, example, ingest) gibt das Skript nur den Text zwischen
<Abschnitt> und </Abschnitt> aus. Die Rollen pflegt das Agentic Office (hub/tenant/templates in
mrsimpson/agentic-office); dieser Skill hält keine Kopie. Braucht office-web auf dem Pfad.
"""
import json, os, re, subprocess, sys

env = dict(os.environ, OFFICE_WEB_TENANT=os.environ.get("OFFICE_WEB_TENANT", "lernapps"))
out = subprocess.run(["office-web", "team-agent", "templates", "--json"], capture_output=True, text=True, env=env)
if out.returncode:
    sys.exit(out.stderr.strip() or "office-web team-agent templates ist fehlgeschlagen")
roles = {t["name"]: t["definition"] for t in json.loads(out.stdout)}
if len(sys.argv) < 2 or sys.argv[1] not in roles:
    sys.exit("Rolle fehlt oder ist unbekannt. Der Hub liefert: " + ", ".join(sorted(roles)))
text = roles[sys.argv[1]]
if len(sys.argv) > 2:
    part = re.search(r"<%s>\n(.*?)\n\s*</%s>" % (sys.argv[2], sys.argv[2]), text, re.S)
    if not part:
        sys.exit("Die Rolle %s hat keinen Abschnitt <%s>." % (sys.argv[1], sys.argv[2]))
    text = part.group(1)
print(text)
