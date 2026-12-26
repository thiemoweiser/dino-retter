#!/usr/bin/env python3
"""
Generiert alle deutschen KI-Dino-Stimmen für 'Die Dino-Retter' als MP3-Dateien
mit Microsoft Edge Neural Voices (edge-tts, kostenlos & ohne API-Key).

Nutzung:
  python3 scripts/generate_voices.py
"""
import asyncio
import os
from pathlib import Path
import edge_tts

AUDIO_DIR = Path(__file__).resolve().parent.parent / "audio"

VOICES = {
    "platschi": {"candidates": ["de-DE-AmalaNeural", "de-AT-IngridNeural", "de-DE-KatjaNeural"], "rate": "+6%", "pitch": "+12Hz"},
    "flitzi": {"candidates": ["de-DE-KillianNeural", "de-AT-JonasNeural", "de-DE-ConradNeural"], "rate": "+10%", "pitch": "+10Hz"},
    "mampfi": {"candidates": ["de-DE-ConradNeural", "de-CH-JanNeural", "de-DE-KillianNeural"], "rate": "-2%", "pitch": "-6Hz"},
    "funkel": {"candidates": ["de-DE-KatjaNeural", "de-CH-LeniNeural", "de-DE-AmalaNeural"], "rate": "+4%", "pitch": "+6Hz"},
    "wuschel": {"candidates": ["de-AT-IngridNeural", "de-CH-LeniNeural", "de-DE-AmalaNeural"], "rate": "+5%", "pitch": "+8Hz"},
    "rexi": {"candidates": ["de-DE-FlorianMultilingualNeural", "de-AT-JonasNeural", "de-DE-ConradNeural"], "rate": "+2%", "pitch": "+2Hz"},
    "schlummi": {"candidates": ["de-DE-SeraphinaMultilingualNeural", "de-CH-LeniNeural", "de-DE-KatjaNeural"], "rate": "-8%", "pitch": "-2Hz"},
}

CLIPS = [
    # Morgen: Aufs Klo gehen (Platschi)
    ("m-klo-prompt", "platschi", "Platsch-Alarm! Schnell aufs Klo, dann bist du turbo-bereit für den Tag!"),
    ("m-klo-alert", "platschi", "Dino-Ruf! Hallo, hier ist Platschi! Es ist Zeit, aufs Klo zu gehen! Auf geht's!"),
    ("m-klo-done", "platschi", "Juhuu! Platsch-fantastisch gemacht, du kleiner Dino-Held!"),

    # Morgen: Umziehen (Flitzi)
    ("m-umziehen-prompt", "flitzi", "Turbo-Flitz! Rein in deine coolen Klamotten – zack, zack!"),
    ("m-umziehen-alert", "flitzi", "Dino-Ruf! Hier ist Flitzi! Es ist Zeit zum Umziehen! Wer ist schneller als ein Blitz-Dino?"),
    ("m-umziehen-done", "flitzi", "Wuuusch! So schnell wie ein Blitz-Dino! Mega stark!"),

    # Morgen: Frühstücken (Mampfi)
    ("m-fruehstueck-prompt", "mampfi", "Mampf-Power! Ein voller Dino-Bauch gibt dir heute Riesen-Kraft!"),
    ("m-fruehstueck-alert", "mampfi", "Dino-Ruf! Hier ist Mampfi! Es ist Zeit zum Frühstücken! Laden wir deine Dino-Energie auf!"),
    ("m-fruehstueck-done", "mampfi", "Mjam mjam! Deine Dino-Energie ist auf hundert Prozent aufgeladen!"),

    # Morgen: Zähne putzen (Funkel)
    ("m-zaehne-prompt", "funkel", "Glitzer-Alarm! Bürsten wir zusammen alle Karius-Monster weg!"),
    ("m-zaehne-alert", "funkel", "Dino-Ruf! Hier ist Funkel! Es ist Zeit zum Zähne putzen! Schnapp dir deine Zahnbürste!"),
    ("m-zaehne-done", "funkel", "Bling-bling! Deine Zähne funkeln heller als eine Sternschnuppe!"),

    # Morgen: Haare kämmen (Wuschel)
    ("m-haare-prompt", "wuschel", "Kamm-Check! Einmal schick machen für deine coole Dino-Frisur!"),
    ("m-haare-alert", "wuschel", "Dino-Ruf! Hier ist Wuschel! Es ist Zeit zum Haare kämmen! Machen wir dich super schick!"),
    ("m-haare-done", "wuschel", "Woah! Mega coole Dino-Frisur! Du siehst richtig spitze aus!"),

    # Morgen: Anziehen für Kita (Rexi)
    ("m-kita-prompt", "rexi", "Einsatz für die Kita! Jacke, Schuhe, Rucksack – los geht das Abenteuer!"),
    ("m-kita-alert", "rexi", "Dino-Ruf! Hier ist Rexi! Es ist Zeit, dich für die Kita anzuziehen! Jacke und Schuhe warten schon!"),
    ("m-kita-done", "rexi", "Roaaar! Bereit für die Kita! Du bist der mutigste Dino-Anführer!"),

    # Abend: Aufs Klo gehen (Platschi)
    ("e-klo-prompt", "platschi", "Abend-Platsch! Noch einmal schnell aufs Klo vor dem Schlafengehen!"),
    ("e-klo-alert", "platschi", "Abend-Dino-Ruf! Hier ist Platschi! Es ist Zeit, noch einmal aufs Klo zu gehen!"),
    ("e-klo-done", "platschi", "Super gemacht! Platschi gibt dir ein riesiges Abend-High-Five!"),

    # Abend: Schlafanzug anziehen (Schlummi)
    ("e-schlafanzug-prompt", "schlummi", "Kuschel-Einsatz! Rein in deinen super gemütlichen Schlafanzug!"),
    ("e-schlafanzug-alert", "schlummi", "Kuschel-Dino-Ruf! Hier ist Schlummi! Es ist Zeit, den Schlafanzug anzuziehen!"),
    ("e-schlafanzug-done", "schlummi", "Wie gemütlich! Jetzt bist du ein echter Kuschel-Dino!"),

    # Abend: Zähne putzen (Funkel)
    ("e-zaehne-prompt", "funkel", "Abend-Glitzer! Putzen wir die Zähne blitzeblank für die ganze Nacht!"),
    ("e-zaehne-alert", "funkel", "Abend-Dino-Ruf! Hier ist Funkel! Es ist Zeit zum Zähne putzen vor dem Schlafen!"),
    ("e-zaehne-done", "funkel", "Bling-bling! Blitzeblanke Schlaf-Zähne! Funkel ist mega stolz auf dich!"),

    # Zahnputz-Timer & Finale
    ("brush-start", "funkel", "Zahnputz-Timer läuft! Zwei Minuten blitzeblank schrubben – los geht's!"),
    ("brush-half", "funkel", "Halbzeit! Schon eine Minute geputzt! Jetzt noch die Backenzähne!"),
    ("morning-finale", "rexi", "Roaaar! Super gemacht! Alle Morgen-Aufgaben sind fertig! Du bist ein echter Dino-Superheld! Ab in die Kita!"),
    ("evening-finale", "schlummi", "Wunderbar gemacht! Alle Abend-Aufgaben sind fertig! Kuschel dich ein und träum süß von den Dinos. Gute Nacht!"),

    # Sanfte Dino-Reminder (wenn noch kein Feedback kam)
    ("rem-platschi", "platschi", "Hallooo, hier ist nochmal Platschi! Bist du schon auf dem Klo gewesen? Platsch-platsch, ich warte auf dich!"),
    ("rem-flitzi", "flitzi", "Huhu, Flitzi ruft! Hast du deine coolen Klamotten schon an? Zack, zack, Turbo-Dino!"),
    ("rem-mampfi", "mampfi", "Mampf-mampf, hier ist Mampfi! Schmeckt das Frühstück? Sag Bescheid, wenn dein Dino-Bauch voll ist!"),
    ("rem-funkel", "funkel", "Bling-bling, hier ist nochmal Funkel! Funkeln deine Zähne schon? Schnapp dir die Zahnbürste!"),
    ("rem-wuschel", "wuschel", "Huhu, hier ist Wuschel! Sind deine Haare schon schick gekämmt? Ich bin so gespannt auf deine Dino-Frisur!"),
    ("rem-rexi", "rexi", "Roaaar, hier ist nochmal Rexi! Jacke und Schuhe schon an? Die Kita wartet auf unseren Dino-Anführer!"),
    ("rem-schlummi", "schlummi", "Psst, hier ist nochmal Schlummi! Hast du deinen kuscheligen Schlafanzug schon an? Danach können wir schön träumen!"),
]


async def generate_one(sem: asyncio.Semaphore, available: set, clip_id: str, dino: str, text: str):
    cfg = VOICES[dino]
    voice = next((v for v in cfg["candidates"] if v in available), "de-DE-KatjaNeural")
    out_path = AUDIO_DIR / f"{clip_id}.mp3"
    if out_path.exists() and out_path.stat().st_size > 1000:
        print(f"SKIP {clip_id}.mp3 (already exists)")
        return
    async with sem:
        last_err = None
        for attempt in range(3):
            try:
                communicate = edge_tts.Communicate(
                    text=text,
                    voice=voice,
                    rate=cfg["rate"],
                    pitch=cfg["pitch"],
                )
                await communicate.save(str(out_path))
                size_kb = out_path.stat().st_size / 1024
                print(f"OK  {clip_id}.mp3 ({dino} / {voice}) - {size_kb:.1f} KB")
                return
            except Exception as exc:
                last_err = exc
                await asyncio.sleep(1.0 + attempt)
        raise last_err


async def main():
    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    all_voices = await edge_tts.list_voices()
    available = {v["ShortName"] for v in all_voices if v.get("Locale", "").startswith("de-")}
    print("Verfügbare deutsche Stimmen:", sorted(available))
    sem = asyncio.Semaphore(2)
    await asyncio.gather(*(generate_one(sem, available, cid, dino, text) for cid, dino, text in CLIPS))
    print(f"\nAlle {len(CLIPS)} Dino-Sprachclips generiert in {AUDIO_DIR}")


if __name__ == "__main__":
    asyncio.run(main())
