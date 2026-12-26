#!/usr/bin/env python3
"""
Generiert alle 38 deutschen Kinder-Comic-Dino-Stimmen als verspielte,
natürlich klingende M4A/AAC-Clips:
  1. Erzeugt natürliche Hochdeutsch-Stimmen (de-DE, pitch=+0Hz -> kein künstlicher Roboter-Effekt)
  2. Hebt Tonhöhe & Formanten sauber per CoreAudio-Resampling an (Disney/Comic-Effekt)

Nutzung:
  python3 scripts/generate_voices.py [--stage fetch|cartoon|all]
"""
import argparse
import asyncio
import struct
import subprocess
from pathlib import Path
import edge_tts

AUDIO_DIR = Path(__file__).resolve().parent.parent / "audio"
RAW_DIR = Path("/Users/tmo/.gemini/antigravity/brain/9f46993d-e80c-45d7-ad8c-1dc87f34668e/scratch/raw_comic_mp3")

# Natürliche, besonders lebendige Hochdeutsch-Stimmen (pitch=+0Hz!) + sauberer Comic-Lift
VOICES = {
    "platschi": {"voice": "de-DE-AmalaNeural",               "rate": "-10%", "lift": 1.25},
    "flitzi":   {"voice": "de-DE-FlorianMultilingualNeural",  "rate": "-6%",  "lift": 1.24},
    "mampfi":   {"voice": "de-DE-KillianNeural",              "rate": "-12%", "lift": 1.14},
    "funkel":   {"voice": "de-DE-SeraphinaMultilingualNeural","rate": "-10%", "lift": 1.22},
    "wuschel":  {"voice": "de-DE-AmalaNeural",                "rate": "-8%",  "lift": 1.28},
    "rexi":     {"voice": "de-DE-FlorianMultilingualNeural",  "rate": "-10%", "lift": 1.17},
    "schlummi": {"voice": "de-DE-SeraphinaMultilingualNeural","rate": "-16%", "lift": 1.12},
    "rumpel":   {"voice": "de-DE-KillianNeural",              "rate": "-9%",  "lift": 1.21},
}

CLIPS = [
    # Morgen: Aufs Klo gehen (Platschi)
    ("m-klo-prompt", "platschi", "Huiii, Platsch-Alarm! Schnell aufs Klo, dann bist du turbo-bereit!"),
    ("m-klo-alert", "platschi", "Huhu, Dino-Ruf! Hier ist Platschi! Es ist Zeit, aufs Klo zu gehen! Auf geht's!"),
    ("m-klo-done", "platschi", "Jippieee! Platsch-fantastisch gemacht, du kleiner Dino-Held!"),

    # Morgen: Umziehen (Flitzi)
    ("m-umziehen-prompt", "flitzi", "Wuuusch, Turbo-Flitz! Rein in deine coolen Klamotten – zack, zack!"),
    ("m-umziehen-alert", "flitzi", "Huiii, Dino-Ruf! Hier ist Flitzi! Es ist Zeit zum Umziehen! Wer ist schneller als ein Blitz-Dino?"),
    ("m-umziehen-done", "flitzi", "Boah, wuuusch! So schnell wie ein Blitz-Dino! Mega stark!"),

    # Morgen: Frühstücken (Mampfi)
    ("m-fruehstueck-prompt", "mampfi", "Hihi, Mampf-Power! Ein voller Dino-Bauch gibt dir heute Riesen-Kraft!"),
    ("m-fruehstueck-alert", "mampfi", "Huhu, Dino-Ruf! Hier ist Mampfi! Es ist Zeit zum Frühstücken! Laden wir deine Dino-Energie auf!"),
    ("m-fruehstueck-done", "mampfi", "Mmmh, lecker! Deine Dino-Energie ist auf hundert Prozent aufgeladen!"),

    # Morgen: Zähne putzen (Funkel)
    ("m-zaehne-prompt", "funkel", "Huiii, Glitzer-Alarm! Bürsten wir zusammen alle Karius-Monster weg!"),
    ("m-zaehne-alert", "funkel", "Huhu, Dino-Ruf! Hier ist Funkel! Es ist Zeit zum Zähne putzen! Schnapp dir deine Zahnbürste!"),
    ("m-zaehne-done", "funkel", "Bling, bling, jippie! Deine Zähne funkeln heller als eine Sternschnuppe!"),

    # Morgen: Haare kämmen (Wuschel)
    ("m-haare-prompt", "wuschel", "Hihi, Kamm-Check! Einmal schick machen für deine coole Dino-Frisur!"),
    ("m-haare-alert", "wuschel", "Huhu, Dino-Ruf! Hier ist Wuschel! Es ist Zeit zum Haare kämmen! Machen wir dich super schick!"),
    ("m-haare-done", "wuschel", "Boah, wow! Mega coole Dino-Frisur! Du siehst richtig spitze aus!"),

    # Morgen: Anziehen für Kita (Rexi)
    ("m-kita-prompt", "rexi", "Roaaar, Einsatz für die Kita! Jacke, Schuhe, Rucksack – los geht das Abenteuer!"),
    ("m-kita-alert", "rexi", "Achtung, Dino-Ruf! Hier ist Rexi! Es ist Zeit, dich für die Kita anzuziehen! Jacke und Schuhe warten schon!"),
    ("m-kita-done", "rexi", "Jippie, roaaar! Bereit für die Kita! Du bist der mutigste Dino-Anführer!"),

    # Abend: Aufräumen (Rumpel)
    ("e-aufraeumen-prompt", "rumpel", "Huiii, Räum-Einsatz! Schnell alle Spielsachen in die Kiste – zack, zack!"),
    ("e-aufraeumen-alert", "rumpel", "Huhu, Abend-Dino-Ruf! Hier ist Rumpel! Es ist Zeit zum Aufräumen! Alle Spielsachen ab in die Kiste!"),
    ("e-aufraeumen-done", "rumpel", "Boah, jippie! Alles blitzeblank aufgeräumt! Du bist ein echter Aufräum-Profi!"),

    # Abend: Aufs Klo gehen (Platschi)
    ("e-klo-prompt", "platschi", "Huiii, Abend-Platsch! Noch einmal schnell aufs Klo vor dem Schlafengehen!"),
    ("e-klo-alert", "platschi", "Huhu, Abend-Dino-Ruf! Hier ist Platschi! Es ist Zeit, noch einmal aufs Klo zu gehen!"),
    ("e-klo-done", "platschi", "Jippieee! Super gemacht! Platschi gibt dir ein riesiges Abend-High-Five!"),

    # Abend: Schlafanzug anziehen (Schlummi)
    ("e-schlafanzug-prompt", "schlummi", "Huhu, Kuschel-Einsatz! Rein in deinen super gemütlichen Schlafanzug!"),
    ("e-schlafanzug-alert", "schlummi", "Psst, Kuschel-Dino-Ruf! Hier ist Schlummi! Es ist Zeit, den Schlafanzug anzuziehen!"),
    ("e-schlafanzug-done", "schlummi", "Hihi, wie gemütlich! Jetzt bist du ein echter Kuschel-Dino!"),

    # Abend: Zähne putzen (Funkel)
    ("e-zaehne-prompt", "funkel", "Huiii, Abend-Glitzer! Putzen wir die Zähne blitzeblank für die ganze Nacht!"),
    ("e-zaehne-alert", "funkel", "Huhu, Abend-Dino-Ruf! Hier ist Funkel! Es ist Zeit zum Zähne putzen vor dem Schlafen!"),
    ("e-zaehne-done", "funkel", "Bling, bling, jippie! Blitzeblanke Schlaf-Zähne! Funkel ist mega stolz auf dich!"),

    # Zahnputz-Timer & Finale
    ("brush-start", "funkel", "Huiii, Zahnputz-Timer läuft! Zwei Minuten blitzeblank schrubben – los geht's!"),
    ("brush-half", "funkel", "Jippie, Halbzeit! Schon eine Minute geputzt! Jetzt noch die Backenzähne!"),
    ("morning-finale", "rexi", "Jippieee, roaaar! Super gemacht! Alle Morgen-Aufgaben sind fertig! Du bist ein echter Dino-Superheld! Ab in die Kita!"),
    ("evening-finale", "schlummi", "Wunderbar gemacht! Alle Abend-Aufgaben sind fertig! Kuschel dich ein und träum süß von den Dinos. Gute Nacht!"),

    # Sanfte Dino-Reminder
    ("rem-platschi", "platschi", "Hallooo, hihi, hier ist nochmal Platschi! Bist du schon auf dem Klo gewesen? Platsch-platsch, ich warte auf dich!"),
    ("rem-flitzi", "flitzi", "Huhu, Flitzi ruft! Hast du deine coolen Klamotten schon an? Zack, zack, Turbo-Dino!"),
    ("rem-mampfi", "mampfi", "Mampf, mampf, hier ist Mampfi! Schmeckt das Frühstück? Sag Bescheid, wenn dein Dino-Bauch voll ist!"),
    ("rem-funkel", "funkel", "Bling, bling, hier ist nochmal Funkel! Funkeln deine Zähne schon? Schnapp dir die Zahnbürste!"),
    ("rem-wuschel", "wuschel", "Huhu, hihi, hier ist Wuschel! Sind deine Haare schon schick gekämmt? Ich bin so gespannt auf deine Dino-Frisur!"),
    ("rem-rexi", "rexi", "Roaaar, hier ist nochmal Rexi! Jacke und Schuhe schon an? Die Kita wartet auf unseren Dino-Anführer!"),
    ("rem-schlummi", "schlummi", "Psst, hier ist nochmal Schlummi! Hast du deinen kuscheligen Schlafanzug schon an? Danach können wir schön träumen!"),
    ("rem-rumpel", "rumpel", "Huhu, hihi, hier ist nochmal Rumpel! Sind schon alle Spielsachen in der Kiste? Los, den Rest schaffst du turbo-schnell!"),
]


async def fetch_one(sem: asyncio.Semaphore, clip_id: str, dino: str, text: str):
    cfg = VOICES[dino]
    out_path = RAW_DIR / f"{clip_id}.mp3"
    tmp_path = RAW_DIR / f".{clip_id}.mp3.tmp"
    async with sem:
        last_err = None
        for attempt in range(4):
            try:
                comm = edge_tts.Communicate(
                    text=text,
                    voice=cfg["voice"],
                    rate=cfg["rate"],
                    pitch="+0Hz",
                )
                await comm.save(str(tmp_path))
                if tmp_path.stat().st_size < 10000:
                    raise RuntimeError("Raw MP3 too small")
                tmp_path.replace(out_path)
                print(f"RAW {clip_id}.mp3 ({dino} / {cfg['voice']}) - {out_path.stat().st_size / 1024:.1f} KB")
                return
            except Exception as exc:
                last_err = exc
                if tmp_path.exists():
                    tmp_path.unlink(missing_ok=True)
                await asyncio.sleep(1.2 + attempt)
        raise last_err


def apply_cartoon_lift(only_ids=None):
    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    target = [c for c in CLIPS if not only_ids or c[0] in only_ids]
    for clip_id, dino, _ in target:
        raw_mp3 = RAW_DIR / f"{clip_id}.mp3"
        wav_path = RAW_DIR / f"{clip_id}.wav"
        lifted_wav = RAW_DIR / f"{clip_id}_lifted.wav"
        out_m4a = AUDIO_DIR / f"{clip_id}.m4a"
        lift = VOICES[dino]["lift"]

        subprocess.run(
            ["afconvert", "-f", "WAVE", "-d", "LEI16@24000", str(raw_mp3), str(wav_path)],
            check=True,
        )
        data = bytearray(wav_path.read_bytes())
        sr = struct.unpack_from("<I", data, 24)[0]
        ch = struct.unpack_from("<H", data, 22)[0]
        bps = struct.unpack_from("<H", data, 34)[0]
        new_sr = int(round(sr * lift))
        new_br = new_sr * ch * (bps // 8)
        struct.pack_into("<I", data, 24, new_sr)
        struct.pack_into("<I", data, 28, new_br)
        lifted_wav.write_bytes(data)

        subprocess.run(
            ["afconvert", "-f", "m4af", "-d", "aac@44100", "-b", "64000", str(lifted_wav), str(out_m4a)],
            check=True,
        )
        wav_path.unlink(missing_ok=True)
        lifted_wav.unlink(missing_ok=True)
        print(f"M4A {clip_id}.m4a ({dino} lift={lift:.2f}x) - {out_m4a.stat().st_size / 1024:.1f} KB")


async def run_fetch(only_ids=None):
    RAW_DIR.mkdir(parents=True, exist_ok=True)
    sem = asyncio.Semaphore(3)
    target = [c for c in CLIPS if not only_ids or c[0] in only_ids]
    await asyncio.gather(*(fetch_one(sem, cid, dino, text) for cid, dino, text in target))
    print(f"\n{len(target)} Roh-Clips geladen.")


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--stage", choices=["fetch", "cartoon", "all"], default="all")
    parser.add_argument("--only", nargs="*", help="Only process specific clip IDs")
    args = parser.parse_args()
    only_set = set(args.only) if args.only else None
    if args.stage in ("fetch", "all"):
        asyncio.run(run_fetch(only_set))
    if args.stage in ("cartoon", "all"):
        apply_cartoon_lift(only_set)


if __name__ == "__main__":
    main()
