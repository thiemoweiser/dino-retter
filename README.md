# 🦖 Die Dino-Retter – Tagesroutine (iPad PWA)

Interaktive Morgen- und Abendroutine für Kinder auf Deutsch mit 7 eigenen Dino-Helden (**Platschi**, **Flitzi**, **Mampfi**, **Funkel**, **Wuschel**, **Rexi** & **Schlummi**), KI-generierten deutschen Stimmen, Konfetti-Kanone, 2-Minuten-Zahnputz-Timer und Eltern-Trigger für den **„Es ist Zeit!“**-Dino-Ruf.

## Features
- **☀️ Morgen-Modus:** Aufs Klo gehen, Umziehen, Frühstücken, Zähne putzen (inkl. 2-Min-Timer), Haare kämmen, Anziehen für Kita.
- **🌙 Abend-Modus:** Aufs Klo gehen, Schlafanzug anziehen, Zähne putzen (gemütliches Nacht-Design mit Sternen).
- **🗣️ KI-generierte Dino-Stimmen:** 31 vorgenerierte deutsche MP3-Clips in [`audio/`](./audio/) – funktionieren 100 % offline ohne laufende API-Kosten.
- **🎺 „Es ist Zeit!“-Trigger:** Ein großer Dino-Ruf-Button für den nächsten offenen Schritt + ein kleiner 🎺-Button direkt auf jeder Aufgabenkarte + optionaler Kurz-Timer (10 Sek / 2 Min / 5 Min / 10 Min).
- **🎉 Konfetti & Dino-Sterne:** Konfetti-Explosion bei jedem „Gemacht!“ und großes Finale, wenn alle Aufgaben erledigt sind.
- **📱 iPad-optimiert & offlinefähig:** Als PWA über *„Zum Home-Bildschirm“* im Vollbild installierbar.

---

## Auf GitHub Pages veröffentlichen

1. Auf [github.com/new](https://github.com/new) ein neues Repository erstellen (z. B. `dino-retter`, Public).
2. Dieses lokale Projekt verbinden und pushen:
   ```bash
   git remote add origin https://github.com/<DEIN-USERNAME>/dino-retter.git
   git push -u origin main
   ```
3. Im GitHub-Repository unter **Settings → Pages → Source** auf **GitHub Actions** stellen.
4. Nach ~30 Sekunden ist die App erreichbar unter:
   `https://<DEIN-USERNAME>.github.io/dino-retter/`

## Auf dem iPad installieren
1. Die GitHub-Pages-URL in **Safari** auf dem iPad öffnen.
2. Auf das **Teilen**-Symbol (Quadrat mit Pfeil nach oben) tippen.
3. **„Zum Home-Bildschirm“** wählen → **Hinzufügen**.
4. Fertig! Jetzt startet **Dino-Retter** mit eigenem App-Icon im Vollbild und funktioniert sogar offline.

---

## Stimmen oder Sprüche später anpassen
Alle Texte und Stimmen liegen in [`scripts/generate_voices.py`](./scripts/generate_voices.py):
```bash
pip install edge-tts
python3 scripts/generate_voices.py
```
