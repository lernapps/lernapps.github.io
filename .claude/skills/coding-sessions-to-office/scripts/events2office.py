#!/usr/bin/env python3
"""Baut aus den gespeicherten Seiten von list_events (save_page.py) die Import-Datei für das Office.

Regel:
- Nachricht des Menschen: user-Ereignis mit Text als Zeichenkette, client_platform ios oder web_claude_ai,
  nicht synthetisch, ohne origin und ohne parent_tool_use_id. Sprecher "oliver".
- Auftrag eines Orchestrators: das ERSTE solche Ereignis mit client_platform claude_code_mcp_seed.
  Sprecher "orchestrator".
- Zu jeder dieser Nachrichten der letzte Text des Assistenten davor (nur text-Blöcke, nicht von Sub-Agenten),
  und der letzte Text am Ende. Sprecher "claude".
- Alles andere fällt weg: Werkzeugaufrufe und -ergebnisse, Rückmeldungen von Sub-Agenten, Task-Hinweise, Hooks.
Geheimnisse, Login-Links, Share-Links und private Artefakt-Links werden maskiert.

Aufruf: python3 -I events2office.py <Seiten-Ordner> <Sitzungs-ID> "<Titel>" > conversation.json
Die Zahlen und alle übrigen Links stehen auf stderr: prüfe sie, bevor du importierst.
"""
import glob, json, os, re, sys

SECRET = re.compile(
    r"(-----BEGIN [A-Z ]*PRIVATE KEY-----.*?-----END [A-Z ]*PRIVATE KEY-----"
    r"|\bsk-[A-Za-z0-9_-]{16,}|gh[pousr]_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}|AKIA[0-9A-Z]{16}"
    r"|\b(?:opl|ost|osc|cshk)_[A-Za-z0-9_-]{16,}|Bearer\s+[A-Za-z0-9._-]{16,}"
    r"|https?://claude\.ai/(?:share|artifact|public)\S*"
    r"|https?://[^\s/]+/(?:share|s)/[A-Za-z0-9_-]{8,}\S*"
    r"|https?://\S*[?&](?:token|code|sig|signature|key)=\S+"
    r"|[?&](?:token|code)=[A-Za-z0-9_-]{12,}"
    r"|(?i:(?:token|secret|password|passwort|api[_-]?key)\s*[=:]\s*)\S+)", re.S)
masked = [0]


def clean(text):
    def hit(_):
        masked[0] += 1
        return "[redacted]"
    return SECRET.sub(hit, text or "").strip()


def main(pages, session, title):
    events = {}
    for path in glob.glob(os.path.join(pages, "page-*.json")):
        for e in json.load(open(path, encoding="utf-8")).get("data", []):
            kind = next(k for k in e if k != "created_at")
            if kind in ("user", "assistant"):
                events[e[kind]["uuid"]] = (e["created_at"], kind, e[kind])
    utts, last, seen_first, orchestrator = [], None, False, False
    for time, kind, body in sorted(events.values(), key=lambda x: x[0]):
        c = body.get("internal_anthropic_catchall", body)
        content = c.get("message", {}).get("content")
        if kind == "assistant":
            if c.get("parent_tool_use_id") or not isinstance(content, list):
                continue
            text = clean("\n".join(b.get("text", "") for b in content
                                   if isinstance(b, dict) and b.get("type") == "text"))
            if text:
                last = {"speaker": "claude", "text": text, "time": time}
            continue
        if isinstance(content, list):
            # Nachricht mit Anhang: Text behalten, jedes Bild als Hinweis nennen. Werkzeug-Ergebnisse sind keine Äußerung.
            parts = [b for b in content if isinstance(b, dict)]
            if any(b.get("type") == "tool_result" for b in parts):
                continue
            content = "\n".join(["[Bild angehängt]" if b.get("type") == "image" else b.get("text", "")
                                 for b in parts if b.get("type") in ("image", "text")])
        if not isinstance(content, str) or c.get("isSynthetic") or c.get("parent_tool_use_id") or "origin" in c:
            continue
        platform = c.get("client_platform")
        if platform in ("ios", "web_claude_ai"):
            speaker = "oliver"
        elif platform == "claude_code_mcp_seed" and not seen_first:
            speaker, orchestrator = "orchestrator", True
        else:
            continue
        seen_first = True
        text = clean(content)
        if not text:
            continue
        if last:
            utts.append(last)
            last = None
        utts.append({"speaker": speaker, "text": text, "time": time})
    if last:
        utts.append(last)
    people = [{"id": "oliver", "name": "Oliver", "kind": "human"}, {"id": "claude", "name": "Claude", "kind": "agent"}]
    if orchestrator:
        people.append({"id": "orchestrator", "name": "Orchestrator", "kind": "agent"})
    json.dump({"source": "Claude Code Remote session " + session, "title": title,
               "participants": people, "utterances": utts}, sys.stdout, ensure_ascii=False)
    count = lambda s: sum(1 for u in utts if u["speaker"] == s)
    print("events", len(events), "utterances", len(utts), "oliver", count("oliver"), "claude", count("claude"),
          "orchestrator", count("orchestrator"), "chars", sum(len(u["text"]) for u in utts),
          "masked", masked[0], file=sys.stderr)
    for u in utts:
        for m in re.finditer(r"https?://\S+", u["text"]):
            print("LINK", m.group()[:120], file=sys.stderr)


main(sys.argv[1], sys.argv[2], sys.argv[3])
