#!/usr/bin/env python3
"""
Generiert alle 38 deutschen KI-Dino-Stimmen für 'Die Dino-Retter' in reinem
Hochdeutsch (ausschließlich de-DE Neural Voices, kein de-CH / de-AT).

Nutzung:
  python3 scripts/generate_voices.py
"""
import asyncio
import sys
from pathlib import Path
import edge_tts

AUDIO_DIR = Path(__file__).resolve().parent.parent / "audio"

# Ausschließlich Hochdeutsch (de-DE) – jede Figur mit eigenem Charakter (Stimme, Pitch, Tempo)
VOICES = {
    "platschi": {
        "candidates": ["de-DE-GiselaNeural", "de-DE-AmalaNeural", "de-DE-TanjaNeural"],
        "rate": "+6%",
        "pitch": "+12Hz",
    },
    "flitzi": {
        "candidates": ["de-DE-KillianNeural", "de-DE-ChristophNeural"],
        "rate": "+10%",
        "pitch": "+10Hz",
    },
    "mampfi": {
        "candidates": ["de-DE-ConradNeural", "de-DE-ChristophNeural"],
        "rate": "-3%",
        "pitch": "-8Hz",
    },
    "funkel": {
        "candidates": ["de-DE-TanjaNeural", "de-DE-KatjaNeural"],
        "rate": "+4%",
        "pitch": "+6Hz",
    },
    "wuschel": {
        "candidates": ["de-DE-KatjaNeural", "de-DE-TanjaNeural"],
        "rate": "+7%",
        "pitch": "+14Hz",
    },
    "rexi": {
        "candidates": ["de-DE-FlorianMultilingualNeural", "de-DE-ChristophNeural"],
        "rate": "+2%",
        "pitch": "+2Hz",
    },
    "schlummi": {
        "candidates": ["de-DE-SeraphinaMultilingualNeural", "de-DE-TanjaNeural"],
        "rate": "-9%",
        "pitch": "-6Hz",
    },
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


async def probe_voice(voice_name: str) -> bool:
    try:
        comm = edge_tts.Communicate(text="Hallo!", voice=voice_name)
        async for chunk in comm.stream():
            if chunk["type"] == "audio":
                return True
    except Exception:
        return False
    return False


async def generate_one(sem: asyncio.Semaphore, chosen_voices: dict, clip_id: str, dino: str, text: str):
    cfg = VOICES[dino]
    voice = chosen_voices[dino]
    out_path = AUDIO_DIR / f"{clip_id}.mp3"
    tmp_path = AUDIO_DIR / f".{clip_id}.mp3.tmp"
    async with sem:
        last_err = None
        for attempt in range(4):
            try:
                communicate = edge_tts.Communicate(
                    text=text,
                    voice=voice,
                    rate=cfg["rate"],
                    pitch=cfg["pitch"],
                )
                await communicate.save(str(tmp_path))
                if tmp_path.stat().st_size < 10000:
                    raise RuntimeError("Audio file unexpectedly small")
                tmp_path.replace(out_path)
                size_kb = out_path.stat().st_size / 1024
                print(f"OK  {clip_id}.mp3 ({dino} / {voice}) - {size_kb:.1f} KB")
                return
            except Exception as exc:
                last_err = exc
                if tmp_path.exists():
                    tmp_path.unlink(missing_ok=True)
                await asyncio.sleep(1.2 + attempt)
        raise last_err


async def main():
    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    # Probe all candidate de-DE voices directly so we use ONLY verified Hochdeutsch voices!
    all_candidates = sorted({v for cfg in VOICES.values() for v in cfg["candidates"]})
    results = await asyncio.gather(*(probe_voice(v) for v in all_candidates))
    working = {v for v, ok in zip(all_candidates, results) if ok}
    print("Funktionierende Hochdeutsch-Stimmen (de-DE):", sorted(working))
    if not working:
        raise RuntimeError("Keine de-DE Stimme erreichbar!")

    chosen = {}
    for dino, cfg in VOICES.items():
        chosen[dino] = next((v for v in cfg["candidates"] if v in working), sorted(working)[0])
        print(f"  {dino:10s} -> {chosen[dino]} (rate={cfg['rate']}, pitch={cfg['pitch']})")

    sem = asyncio.Semaphore(3)
    await asyncio.gather(*(generate_one(sem, chosen, cid, dino, text) for cid, dino, text in CLIPS))
    print(f"\nAlle {len(CLIPS)} Hochdeutsch-Dino-Sprachclips neu generiert in {AUDIO_DIR}")


if __name__ == "__main__":
    asyncio.run(main())
