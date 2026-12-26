// =============================================================================
// DIE DINO-RETTER – iPad-First Kids Daily Routine PWA
// =============================================================================

const DINOS = {
  platschi: {
    name: "Platschi",
    role: "Wasser-Dino",
    color: "#0ea5e9",
    softBg: "rgba(14, 165, 233, 0.16)",
    svg: `
      <svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <path d="M18 36 C18 30 24 26 24 36 C24 40 18 40 18 36 Z" fill="#38bdf8"/>
        <path d="M98 28 C98 22 104 18 104 28 C104 32 98 32 98 28 Z" fill="#7dd3fc"/>
        <path d="M26 88 Q10 82 14 70 Q24 76 34 78 Z" fill="#0284c7"/>
        <ellipse cx="38" cy="96" rx="14" ry="8" transform="rotate(-15 38 96)" fill="#0284c7"/>
        <ellipse cx="82" cy="96" rx="14" ry="8" transform="rotate(15 82 96)" fill="#0284c7"/>
        <ellipse cx="60" cy="84" rx="28" ry="20" fill="#0ea5e9"/>
        <ellipse cx="60" cy="87" rx="18" ry="13" fill="#bae6fd"/>
        <path d="M46 72 Q42 42 54 30 Q66 20 80 28 Q92 36 86 50 Q80 60 66 56 Q62 64 68 74 Z" fill="#0ea5e9"/>
        <path d="M52 28 Q44 16 58 20 Q62 10 70 22" fill="#fbbf24" stroke="#f59e0b" stroke-width="2" stroke-linejoin="round"/>
        <circle cx="72" cy="37" r="6" fill="#ffffff"/>
        <circle cx="74" cy="37" r="3.4" fill="#0f172a"/>
        <circle cx="75.5" cy="35.5" r="1.3" fill="#ffffff"/>
        <ellipse cx="65" cy="45" rx="4.5" ry="2.5" fill="#fb7185" opacity="0.65"/>
        <path d="M72 47 Q79 52 85 45" fill="none" stroke="#0f172a" stroke-width="2.6" stroke-linecap="round"/>
        <circle cx="60" cy="86" r="9" fill="#facc15" stroke="#ffffff" stroke-width="2"/>
        <polygon points="60,80 62,84 66,84.5 63,87.5 63.8,91.5 60,89.5 56.2,91.5 57,87.5 54,84.5 58,84" fill="#ea580c"/>
      </svg>`
  },
  flitzi: {
    name: "Flitzi",
    role: "Turbo-Raptor",
    color: "#22c55e",
    softBg: "rgba(34, 197, 94, 0.16)",
    svg: `
      <svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <path d="M46 62 Q16 66 12 88 Q32 88 52 80 Z" fill="#ef4444"/>
        <path d="M44 65 Q24 72 20 84" stroke="#fca5a5" stroke-width="2" fill="none" stroke-linecap="round"/>
        <path d="M38 82 Q16 74 14 60 Q28 66 44 74 Z" fill="#16a34a"/>
        <rect x="48" y="88" width="9" height="18" rx="4.5" fill="#16a34a"/>
        <rect x="65" y="88" width="9" height="18" rx="4.5" fill="#22c55e"/>
        <ellipse cx="60" cy="78" rx="22" ry="18" fill="#22c55e"/>
        <ellipse cx="66" cy="80" rx="13" ry="12" fill="#dcfce7"/>
        <path d="M48 64 Q44 36 62 28 Q84 22 96 36 Q102 48 88 56 L68 58 Z" fill="#22c55e"/>
        <path d="M51 35 Q70 27 89 35" stroke="#facc15" stroke-width="7" stroke-linecap="round" fill="none"/>
        <path d="M48 36 L34 30 L38 41 Z" fill="#facc15"/>
        <polygon points="70,25 65,34 71,34 68,42 77,31 71,31" fill="#ea580c"/>
        <circle cx="77" cy="41" r="6" fill="#ffffff"/>
        <circle cx="79" cy="41" r="3.4" fill="#0f172a"/>
        <circle cx="80.5" cy="39.5" r="1.3" fill="#ffffff"/>
        <ellipse cx="72" cy="49" rx="4" ry="2.4" fill="#fb7185" opacity="0.65"/>
        <path d="M78 50 Q86 55 94 47" fill="none" stroke="#0f172a" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M74 72 Q86 70 88 76" stroke="#16a34a" stroke-width="6" stroke-linecap="round" fill="none"/>
      </svg>`
  },
  mampfi: {
    name: "Mampfi",
    role: "Power-Triceratops",
    color: "#f97316",
    softBg: "rgba(249, 115, 22, 0.16)",
    svg: `
      <svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <rect x="34" y="88" width="12" height="18" rx="6" fill="#ea580c"/>
        <rect x="70" y="88" width="12" height="18" rx="6" fill="#ea580c"/>
        <ellipse cx="56" cy="78" rx="28" ry="20" fill="#f97316"/>
        <ellipse cx="56" cy="83" rx="18" ry="12" fill="#ffedd5"/>
        <circle cx="64" cy="44" r="24" fill="#fb923c" stroke="#c2410c" stroke-width="2.5"/>
        <circle cx="48" cy="28" r="5" fill="#fed7aa"/>
        <circle cx="62" cy="22" r="5" fill="#fed7aa"/>
        <circle cx="77" cy="26" r="5" fill="#fed7aa"/>
        <ellipse cx="72" cy="52" rx="22" ry="18" fill="#f97316"/>
        <path d="M62 36 Q58 22 68 30 Z" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
        <path d="M77 35 Q83 21 86 33 Z" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
        <path d="M90 48 Q100 42 96 52 Z" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
        <circle cx="72" cy="49" r="5.5" fill="#ffffff"/>
        <circle cx="74" cy="49" r="3.2" fill="#0f172a"/>
        <circle cx="75.2" cy="47.5" r="1.2" fill="#ffffff"/>
        <ellipse cx="66" cy="57" rx="4.5" ry="2.6" fill="#fb7185" opacity="0.7"/>
        <path d="M74 58 Q82 65 90 57" fill="none" stroke="#0f172a" stroke-width="2.6" stroke-linecap="round"/>
        <circle cx="52" cy="82" r="8" fill="#ef4444" stroke="#ffffff" stroke-width="1.5"/>
        <path d="M52 74 Q55 69 58 72" stroke="#22c55e" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      </svg>`
  },
  funkel: {
    name: "Funkel",
    role: "Glitzer-Stego",
    color: "#8b5cf6",
    softBg: "rgba(139, 92, 246, 0.16)",
    svg: `
      <svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <path d="M22 28 L25 35 L32 38 L25 41 L22 48 L19 41 L12 38 L19 35 Z" fill="#facc15"/>
        <path d="M98 22 L100 27 L105 29 L100 31 L98 36 L96 31 L91 29 L96 27 Z" fill="#38bdf8"/>
        <polygon points="34,54 44,36 52,54" fill="#38bdf8" stroke="#0284c7" stroke-width="2" stroke-linejoin="round"/>
        <polygon points="48,48 60,28 70,48" fill="#facc15" stroke="#ca8a04" stroke-width="2" stroke-linejoin="round"/>
        <polygon points="65,50 76,34 84,52" fill="#38bdf8" stroke="#0284c7" stroke-width="2" stroke-linejoin="round"/>
        <path d="M30 80 Q12 78 14 66 Q24 70 36 74 Z" fill="#7c3aed"/>
        <rect x="38" y="88" width="11" height="18" rx="5.5" fill="#6d28d9"/>
        <rect x="66" y="88" width="11" height="18" rx="5.5" fill="#7c3aed"/>
        <ellipse cx="56" cy="76" rx="28" ry="20" fill="#8b5cf6"/>
        <ellipse cx="56" cy="82" rx="18" ry="12" fill="#ede9fe"/>
        <ellipse cx="86" cy="60" rx="18" ry="15" fill="#8b5cf6"/>
        <circle cx="88" cy="56" r="5.5" fill="#ffffff"/>
        <circle cx="90" cy="56" r="3.2" fill="#0f172a"/>
        <circle cx="91.2" cy="54.5" r="1.2" fill="#ffffff"/>
        <path d="M84 65 Q93 73 101 64 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"/>
        <ellipse cx="81" cy="63" rx="4" ry="2.2" fill="#f472b6" opacity="0.7"/>
      </svg>`
  },
  wuschel: {
    name: "Wuschel",
    role: "Kamm-Dino",
    color: "#eab308",
    softBg: "rgba(234, 179, 8, 0.2)",
    svg: `
      <svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <path d="M36 86 Q14 82 16 68 Q28 74 42 78 Z" fill="#ca8a04"/>
        <rect x="46" y="88" width="10" height="18" rx="5" fill="#ca8a04"/>
        <rect x="64" y="88" width="10" height="18" rx="5" fill="#eab308"/>
        <ellipse cx="58" cy="78" rx="23" ry="19" fill="#facc15"/>
        <ellipse cx="62" cy="82" rx="14" ry="12" fill="#fef9c3"/>
        <path d="M62 34 Q36 10 26 24 Q34 38 56 44 Z" fill="#fb7185" stroke="#e11d48" stroke-width="2"/>
        <path d="M52 34 Q38 22 33 25" stroke="#fef08a" stroke-width="3" stroke-linecap="round" fill="none"/>
        <path d="M50 66 Q48 44 62 34 Q82 28 92 42 Q96 54 80 58 L68 68 Z" fill="#facc15"/>
        <circle cx="76" cy="43" r="5.8" fill="#ffffff"/>
        <circle cx="78" cy="43" r="3.3" fill="#0f172a"/>
        <circle cx="79.2" cy="41.5" r="1.2" fill="#ffffff"/>
        <ellipse cx="71" cy="51" rx="4.2" ry="2.4" fill="#fb7185" opacity="0.7"/>
        <path d="M77 52 Q84 56 91 49" fill="none" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round"/>
        <polygon points="50,24 52,29 57,29 53,32 54.5,37 50,34 45.5,37 47,32 43,29 48,29" fill="#38bdf8"/>
      </svg>`
  },
  rexi: {
    name: "Rexi",
    role: "Kita-Anführer",
    color: "#ef4444",
    softBg: "rgba(239, 68, 68, 0.16)",
    svg: `
      <svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <rect x="26" y="56" width="22" height="28" rx="8" fill="#3b82f6" stroke="#1d4ed8" stroke-width="2"/>
        <rect x="30" y="68" width="14" height="10" rx="4" fill="#93c5fd"/>
        <path d="M40 88 Q16 90 12 78 Q28 76 44 80 Z" fill="#dc2626"/>
        <rect x="46" y="88" width="12" height="18" rx="6" fill="#dc2626"/>
        <rect x="65" y="88" width="12" height="18" rx="6" fill="#ef4444"/>
        <ellipse cx="60" cy="78" rx="24" ry="20" fill="#ef4444"/>
        <ellipse cx="66" cy="80" rx="14" ry="13" fill="#fee2e2"/>
        <path d="M48 64 Q56 76 50 88" stroke="#1d4ed8" stroke-width="4" fill="none" stroke-linecap="round"/>
        <path d="M46 60 Q44 26 70 24 Q98 22 100 42 Q100 58 76 58 L64 64 Z" fill="#ef4444"/>
        <path d="M74 74 Q84 72 86 78" stroke="#dc2626" stroke-width="6" stroke-linecap="round" fill="none"/>
        <circle cx="76" cy="37" r="6.2" fill="#ffffff"/>
        <circle cx="78" cy="37" r="3.5" fill="#0f172a"/>
        <circle cx="79.5" cy="35.5" r="1.4" fill="#ffffff"/>
        <path d="M76 49 Q88 56 97 46" fill="none" stroke="#0f172a" stroke-width="2.8" stroke-linecap="round"/>
        <path d="M84 51 L87 56 L90 50" fill="#ffffff"/>
        <circle cx="66" cy="79" r="8" fill="#facc15" stroke="#ffffff" stroke-width="1.8"/>
        <polygon points="66,73 67.8,77 72,77.5 68.8,80.2 69.6,84.2 66,82.2 62.4,84.2 63.2,80.2 60,77.5 64.2,77" fill="#dc2626"/>
      </svg>`
  },
  schlummi: {
    name: "Schlummi",
    role: "Kuschel-Dino",
    color: "#818cf8",
    softBg: "rgba(129, 140, 248, 0.2)",
    svg: `
      <svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <path d="M22 24 A9 9 0 1 0 32 36 A7 7 0 1 1 22 24 Z" fill="#fde047"/>
        <text x="90" y="30" font-size="14" font-weight="800" fill="#c7d2fe">Z</text>
        <text x="100" y="20" font-size="12" font-weight="800" fill="#e0e7ff">z</text>
        <rect x="34" y="88" width="12" height="16" rx="6" fill="#4f46e5"/>
        <rect x="68" y="88" width="12" height="16" rx="6" fill="#6366f1"/>
        <ellipse cx="56" cy="78" rx="29" ry="20" fill="#818cf8"/>
        <circle cx="44" cy="76" r="3" fill="#fef08a"/>
        <circle cx="58" cy="84" r="2.5" fill="#fef08a"/>
        <circle cx="68" cy="74" r="3" fill="#fef08a"/>
        <ellipse cx="82" cy="60" rx="19" ry="16" fill="#818cf8"/>
        <path d="M64 50 Q78 18 102 36 Q92 42 96 48 Z" fill="#312e81"/>
        <ellipse cx="80" cy="48" rx="18" ry="5" transform="rotate(-12 80 48)" fill="#e0e7ff"/>
        <circle cx="103" cy="37" r="5.5" fill="#fde047"/>
        <path d="M77 58 Q81 54 85 58" fill="none" stroke="#0f172a" stroke-width="2.8" stroke-linecap="round"/>
        <path d="M90 58 Q94 54 98 58" fill="none" stroke="#0f172a" stroke-width="2.8" stroke-linecap="round"/>
        <ellipse cx="77" cy="64" rx="4" ry="2.2" fill="#f472b6" opacity="0.65"/>
        <path d="M84 65 Q89 69 94 64" fill="none" stroke="#0f172a" stroke-width="2.4" stroke-linecap="round"/>
      </svg>`
  }
};

const ROUTINES = {
  morning: {
    subtitle: "Morgen-Einsatz: Schritt für Schritt bereit für die Kita!",
    themeColor: "#0ea5e9",
    celebrationTitle: "Morgen-Einsatz komplett geschafft!",
    celebrationText: "Roooaaar! Alle Morgen-Dinos jubeln dir zu! Jetzt ab in die Kita zum großen Abenteuer!",
    celebrationSpeech: "Roaaar! Super gemacht! Alle Morgen-Aufgaben sind fertig! Du bist ein echter Dino-Superheld! Ab in die Kita!",
    celebrationAudio: "./audio/morning-finale.mp3",
    tasks: [
      {
        id: "m-klo",
        title: "Aufs Klo gehen",
        icon: "🚽",
        dino: "platschi",
        prompt: "Platsch-Alarm! Schnell aufs Klo, dann bist du turbo-bereit für den Tag!",
        alertText: "Dino-Ruf! Hallo, hier ist Platschi! Es ist Zeit, aufs Klo zu gehen! Auf geht's!",
        doneSpeech: "Juhuu! Platsch-fantastisch gemacht, du kleiner Dino-Held!"
      },
      {
        id: "m-umziehen",
        title: "Umziehen",
        icon: "👕",
        dino: "flitzi",
        prompt: "Turbo-Flitz! Rein in deine coolen Klamotten – zack, zack!",
        alertText: "Dino-Ruf! Hier ist Flitzi! Es ist Zeit zum Umziehen! Wer ist schneller als ein Blitz-Dino?",
        doneSpeech: "Wuuusch! So schnell wie ein Blitz-Dino! Mega stark!"
      },
      {
        id: "m-fruehstueck",
        title: "Frühstücken",
        icon: "🥣",
        dino: "mampfi",
        prompt: "Mampf-Power! Ein voller Dino-Bauch gibt dir heute Riesen-Kraft!",
        alertText: "Dino-Ruf! Hier ist Mampfi! Es ist Zeit zum Frühstücken! Laden wir deine Dino-Energie auf!",
        doneSpeech: "Mjam mjam! Deine Dino-Energie ist auf hundert Prozent aufgeladen!"
      },
      {
        id: "m-zaehne",
        title: "Zähne putzen",
        icon: "🪥",
        dino: "funkel",
        hasBrushTimer: true,
        prompt: "Glitzer-Alarm! Bürsten wir zusammen alle Karius-Monster weg!",
        alertText: "Dino-Ruf! Hier ist Funkel! Es ist Zeit zum Zähne putzen! Schnapp dir deine Zahnbürste!",
        doneSpeech: "Bling-bling! Deine Zähne funkeln heller als eine Sternschnuppe!"
      },
      {
        id: "m-haare",
        title: "Haare kämmen",
        icon: "🪮",
        dino: "wuschel",
        prompt: "Kamm-Check! Einmal schick machen für deine coole Dino-Frisur!",
        alertText: "Dino-Ruf! Hier ist Wuschel! Es ist Zeit zum Haare kämmen! Machen wir dich super schick!",
        doneSpeech: "Woah! Mega coole Dino-Frisur! Du siehst richtig spitze aus!"
      },
      {
        id: "m-kita",
        title: "Anziehen für Kita",
        icon: "🎒",
        dino: "rexi",
        prompt: "Einsatz für die Kita! Jacke, Schuhe, Rucksack – los geht das Abenteuer!",
        alertText: "Dino-Ruf! Hier ist Rexi! Es ist Zeit, dich für die Kita anzuziehen! Jacke und Schuhe warten schon!",
        doneSpeech: "Roaaar! Bereit für die Kita! Du bist der mutigste Dino-Anführer!"
      }
    ]
  },
  evening: {
    subtitle: "Abend-Einsatz: Gemütlich fertig machen fürs Bett!",
    themeColor: "#1e1b4b",
    celebrationTitle: "Abend-Einsatz geschafft – Gute Nacht!",
    celebrationText: "Schlummi und das ganze Dino-Team wünschen dir wunderschöne Dino-Träume!",
    celebrationSpeech: "Wunderbar gemacht! Alle Abend-Aufgaben sind fertig! Kuschel dich ein und träum süß von den Dinos. Gute Nacht!",
    celebrationAudio: "./audio/evening-finale.mp3",
    tasks: [
      {
        id: "e-klo",
        title: "Aufs Klo gehen",
        icon: "🚽",
        dino: "platschi",
        prompt: "Abend-Platsch! Noch einmal schnell aufs Klo vor dem Schlafengehen!",
        alertText: "Abend-Dino-Ruf! Hier ist Platschi! Es ist Zeit, noch einmal aufs Klo zu gehen!",
        doneSpeech: "Super gemacht! Platschi gibt dir ein riesiges Abend-High-Five!"
      },
      {
        id: "e-schlafanzug",
        title: "Schlafanzug anziehen",
        icon: "🛌",
        dino: "schlummi",
        prompt: "Kuschel-Einsatz! Rein in deinen super gemütlichen Schlafanzug!",
        alertText: "Kuschel-Dino-Ruf! Hier ist Schlummi! Es ist Zeit, den Schlafanzug anzuziehen!",
        doneSpeech: "Wie gemütlich! Jetzt bist du ein echter Kuschel-Dino!"
      },
      {
        id: "e-zaehne",
        title: "Zähne putzen",
        icon: "🪥",
        dino: "funkel",
        hasBrushTimer: true,
        prompt: "Abend-Glitzer! Putzen wir die Zähne blitzeblank für die ganze Nacht!",
        alertText: "Abend-Dino-Ruf! Hier ist Funkel! Es ist Zeit zum Zähne putzen vor dem Schlafen!",
        doneSpeech: "Bling-bling! Blitzeblanke Schlaf-Zähne! Funkel ist mega stolz auf dich!"
      }
    ]
  }
};

// =============================================================================
// STATE & LOCAL STORAGE
// =============================================================================
const STORAGE_KEY = "dino_retter_pwa_v1";

function getTodayKey() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

let state = {
  date: getTodayKey(),
  mode: new Date().getHours() >= 16 ? "evening" : "morning",
  completed: {},
  soundEnabled: true
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (typeof saved.soundEnabled === "boolean") state.soundEnabled = saved.soundEnabled;
    if (saved.date === getTodayKey() && saved.completed) {
      state.completed = saved.completed;
    }
  } catch (e) {}
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      date: getTodayKey(),
      completed: state.completed,
      soundEnabled: state.soundEnabled
    }));
  } catch (e) {}
}

let activeSpotlightTaskId = null;
let customSpeechOverride = null;
let pendingVoiceTimer = null;

// Timers
let brushTimerInterval = null;
let brushSecondsLeft = 0;
let brushTaskId = null;
let reminderInterval = null;
let reminderSecondsLeft = 0;

// =============================================================================
// AUDIO ENGINE (iPadOS-Safe AI MP3 Player + Web Audio Sound Effects)
// =============================================================================
let audioCtx = null;
const voicePlayer = new Audio();
voicePlayer.preload = "auto";
voicePlayer.playsInline = true;

function unlockAudio() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (AC) {
    if (!audioCtx) audioCtx = new AC();
    if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
  }
}

document.addEventListener("pointerdown", unlockAudio, { passive: true });
document.addEventListener("touchstart", unlockAudio, { passive: true });

function playTone(ctx, freq, startOffset, duration, type = "triangle", gainPeak = 0.22) {
  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

function playPop() {
  if (!state.soundEnabled) return;
  unlockAudio();
  if (!audioCtx) return;
  playTone(audioCtx, 520, 0, 0.08, "sine", 0.16);
  playTone(audioCtx, 780, 0.05, 0.1, "sine", 0.12);
}

function playSuccessChime() {
  if (!state.soundEnabled) return;
  unlockAudio();
  if (!audioCtx) return;
  [523.25, 659.25, 783.99, 1046.5].forEach((n, i) => playTone(audioCtx, n, i * 0.085, 0.28, "triangle", 0.22));
  playTone(audioCtx, 1318.5, 0.36, 0.34, "sine", 0.18);
}

function playDinoAlertFanfare() {
  if (!state.soundEnabled) return;
  unlockAudio();
  if (!audioCtx) return;
  const melody = [
    [392.0, 0.00, 0.14],
    [523.25, 0.14, 0.14],
    [659.25, 0.28, 0.14],
    [783.99, 0.42, 0.26],
    [659.25, 0.70, 0.13],
    [1046.5, 0.84, 0.42]
  ];
  melody.forEach(([f, t, d]) => {
    playTone(audioCtx, f, t, d, "triangle", 0.24);
    playTone(audioCtx, f * 0.5, t, d, "sine", 0.12);
  });
  // Playful cartoon dino roar
  const now = audioCtx.currentTime + 1.02;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = "sawtooth";
  osc.frequency.setValueAtTime(195, now);
  osc.frequency.exponentialRampToValueAtTime(112, now + 0.34);
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.08, now + 0.05);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start(now);
  osc.stop(now + 0.38);
}

function playGrandFinale() {
  if (!state.soundEnabled) return;
  unlockAudio();
  if (!audioCtx) return;
  const notes = [
    [523.25, 0.00, 0.15],
    [523.25, 0.15, 0.15],
    [659.25, 0.30, 0.18],
    [783.99, 0.48, 0.22],
    [659.25, 0.70, 0.15],
    [783.99, 0.86, 0.20],
    [1046.5, 1.08, 0.55]
  ];
  notes.forEach(([f, t, d]) => {
    playTone(audioCtx, f, t, d, "triangle", 0.24);
    playTone(audioCtx, f * 1.5, t + 0.02, d * 0.7, "sine", 0.08);
  });
}

function stopVoice() {
  if (pendingVoiceTimer) {
    clearTimeout(pendingVoiceTimer);
    pendingVoiceTimer = null;
  }
  try {
    voicePlayer.pause();
    voicePlayer.currentTime = 0;
  } catch (e) {}
  if ("speechSynthesis" in window) {
    try { window.speechSynthesis.cancel(); } catch (e) {}
  }
}

function speakFallbackTTS(text) {
  if (!state.soundEnabled || !("speechSynthesis" in window)) return;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "de-DE";
    window.speechSynthesis.speak(u);
  } catch (e) {}
}

function playVoiceClip(mp3Url, fallbackText, delayMs = 0) {
  if (!state.soundEnabled) return;
  stopVoice();

  const run = () => {
    voicePlayer.src = mp3Url;
    const promise = voicePlayer.play();
    if (promise && typeof promise.catch === "function") {
      promise.catch(() => speakFallbackTTS(fallbackText));
    }
  };

  if (delayMs > 0) {
    pendingVoiceTimer = setTimeout(run, delayMs);
  } else {
    run();
  }
}

// =============================================================================
// CONFETTI CANNON
// =============================================================================
const confettiCanvas = document.getElementById("confetti-canvas");
const cctx = confettiCanvas.getContext("2d");
let particles = [];
let confettiRaf = null;

function resizeConfetti() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  confettiCanvas.width = window.innerWidth * dpr;
  confettiCanvas.height = window.innerHeight * dpr;
  cctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
window.addEventListener("resize", resizeConfetti);
resizeConfetti();

const CONFETTI_COLORS = [
  "#ef4444", "#f97316", "#facc15", "#22c55e",
  "#0ea5e9", "#8b5cf6", "#ec4899", "#14b8a6"
];

function burstConfetti(x, y, count = 75, spread = 1.05) {
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = (3.2 + Math.random() * 9.5) * spread;
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 5.5,
      size: 7 + Math.random() * 8,
      color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
      rot: Math.random() * 360,
      vrot: (Math.random() - 0.5) * 14,
      shape: Math.random() > 0.35 ? "rect" : "circle",
      life: 1,
      decay: 0.0075 + Math.random() * 0.008
    });
  }
  if (!confettiRaf) animateConfetti();
}

function launchGrandConfetti() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  burstConfetti(w * 0.25, h * 0.45, 85, 1.25);
  setTimeout(() => burstConfetti(w * 0.75, h * 0.45, 85, 1.25), 220);
  setTimeout(() => burstConfetti(w * 0.5, h * 0.3, 110, 1.4), 450);
}

function animateConfetti() {
  cctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  particles = particles.filter(p => p.life > 0 && p.y < window.innerHeight + 40);
  for (const p of particles) {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.24;
    p.vx *= 0.99;
    p.rot += p.vrot;
    p.life -= p.decay;

    cctx.save();
    cctx.globalAlpha = Math.max(0, p.life);
    cctx.translate(p.x, p.y);
    cctx.rotate((p.rot * Math.PI) / 180);
    cctx.fillStyle = p.color;
    if (p.shape === "rect") {
      cctx.fillRect(-p.size / 2, -p.size * 0.3, p.size, p.size * 0.6);
    } else {
      cctx.beginPath();
      cctx.arc(0, 0, p.size * 0.4, 0, Math.PI * 2);
      cctx.fill();
    }
    cctx.restore();
  }
  if (particles.length > 0) {
    confettiRaf = requestAnimationFrame(animateConfetti);
  } else {
    confettiRaf = null;
  }
}

// =============================================================================
// RENDERING
// =============================================================================
function getCurrentTasks() {
  return ROUTINES[state.mode].tasks;
}

function getNextUndoneTask() {
  return getCurrentTasks().find(t => !state.completed[t.id]) || null;
}

function getSpotlightTask() {
  const tasks = getCurrentTasks();
  if (activeSpotlightTaskId) {
    const found = tasks.find(t => t.id === activeSpotlightTaskId);
    if (found) return found;
  }
  return getNextUndoneTask() || tasks[tasks.length - 1];
}

function render() {
  const routine = ROUTINES[state.mode];
  const tasks = routine.tasks;
  const doneCount = tasks.filter(t => state.completed[t.id]).length;
  const allDone = doneCount === tasks.length;
  const nextUndone = getNextUndoneTask();

  // Body theme & iOS status bar tint
  document.body.className = state.mode === "morning" ? "mode-morning" : "mode-evening";
  const metaTheme = document.getElementById("meta-theme-color");
  if (metaTheme) metaTheme.setAttribute("content", routine.themeColor);

  document.getElementById("brand-icon").textContent = state.mode === "morning" ? "☀️" : "🌙";
  document.getElementById("mode-subtitle").textContent = routine.subtitle;

  // Tabs
  const tabMorning = document.getElementById("tab-morning");
  const tabEvening = document.getElementById("tab-evening");
  tabMorning.className = "mode-tab" + (state.mode === "morning" ? " active-morning" : "");
  tabEvening.className = "mode-tab" + (state.mode === "evening" ? " active-evening" : "");

  // Sound toggle
  document.getElementById("sound-icon").textContent = state.soundEnabled ? "🔊" : "🔇";
  document.getElementById("sound-label").textContent = state.soundEnabled ? "Ton an" : "Ton aus";

  // Stars
  document.getElementById("star-row").innerHTML = tasks
    .map(t => `<span class="star ${state.completed[t.id] ? "on" : "off"}">⭐</span>`)
    .join("");
  document.getElementById("progress-text").textContent = `${doneCount} / ${tasks.length} Sterne`;

  // Spotlight
  const spotTask = getSpotlightTask();
  const spotDino = DINOS[spotTask.dino];
  document.getElementById("spotlight-dino-svg").innerHTML = spotDino.svg;
  const namePill = document.getElementById("spotlight-dino-name");
  namePill.textContent = spotDino.name;
  namePill.style.background = spotDino.color;

  const spotTag = document.getElementById("spotlight-tag");
  if (allDone) {
    spotTag.textContent = "🏆 Alle Einsätze geschafft!";
    spotTag.style.background = "rgba(34, 197, 94, 0.2)";
    spotTag.style.color = state.mode === "evening" ? "#4ade80" : "#15803d";
  } else {
    spotTag.textContent = `⭐ Nächster Einsatz: ${spotTask.title}`;
    spotTag.style.background = spotDino.softBg;
    spotTag.style.color = spotDino.color;
  }

  const speechText = customSpeechOverride || (allDone ? routine.celebrationSpeech : spotTask.prompt);
  document.getElementById("spotlight-speech").textContent = `„${speechText}“`;

  // Grid Cards
  const grid = document.getElementById("tasks-grid");
  grid.innerHTML = tasks.map((task, idx) => {
    const dino = DINOS[task.dino];
    const done = !!state.completed[task.id];
    const isNext = !done && nextUndone && nextUndone.id === task.id;
    const isBrushingThis = brushTaskId === task.id && brushSecondsLeft > 0;
    const brushPct = isBrushingThis ? Math.round(((120 - brushSecondsLeft) / 120) * 100) : 0;
    const brushMin = String(Math.floor(brushSecondsLeft / 60));
    const brushSec = String(brushSecondsLeft % 60).padStart(2, "0");

    return `
      <article id="card-${task.id}" class="task-card ${done ? "is-done" : ""} ${isNext ? "is-next" : ""}" style="border-color: ${done ? "#22c55e" : isNext ? dino.color : "var(--border)"};">
        <div class="card-top">
          <div class="step-meta">
            <span class="step-num" style="background: ${done ? "#22c55e" : dino.softBg}; color: ${done ? "#ffffff" : dino.color};">
              ${done ? "✓" : idx + 1}
            </span>
            <span class="dino-label">${dino.name} · ${dino.role}</span>
          </div>
          <div class="card-top-right">
            <button class="card-call-btn" type="button" onclick="triggerTimeAlert('${task.id}')" title="Es ist Zeit für ${task.title}!">🎺</button>
            <span class="task-emoji" aria-hidden="true">${task.icon}</span>
          </div>
        </div>

        <div class="card-middle">
          <button class="card-dino-btn" type="button" onclick="tapDino('${task.id}')" style="background: ${dino.softBg};" aria-label="${dino.name} sprechen lassen">
            <div id="dino-svg-${task.id}" class="card-dino-svg ${done ? "" : "anim-float"}">${dino.svg}</div>
          </button>
          <div class="card-title-wrap">
            <h3 class="card-title">${task.title}</h3>
            <p class="card-status">${done ? "Geschafft! ⭐" : isNext ? "Jetzt dran!" : "Tippe den Dino an!"}</p>
          </div>
        </div>

        ${task.hasBrushTimer && !done ? `
          <div class="brush-box">
            <div class="brush-head">
              <span>🪥 2-Min Zahnputz-Timer</span>
              ${isBrushingThis ? `<span class="brush-time" style="color:${dino.color};">${brushMin}:${brushSec}</span>` : ""}
            </div>
            ${isBrushingThis ? `
              <div class="brush-bar-track"><div class="brush-bar-fill" style="width:${brushPct}%;"></div></div>
              <button class="brush-btn" type="button" style="background:var(--surface-strong); color:var(--text); border:1.5px solid var(--border);" onclick="stopBrushTimer()">⏹ Timer stoppen</button>
            ` : `
              <button class="brush-btn" type="button" style="background:${dino.softBg}; color:${dino.color};" onclick="startBrushTimer('${task.id}')">▶ Zahnputz-Timer starten (2 Min)</button>
            `}
          </div>
        ` : ""}

        <button class="done-btn ${done ? "checked" : ""}" type="button" style="${done ? "" : `background:${dino.color}; color:#ffffff;`}" onclick="toggleTask('${task.id}', event)">
          <span>${done ? "✅" : "⭐"}</span>
          <span>Gemacht!</span>
        </button>
      </article>
    `;
  }).join("");

  // Celebration banner
  const banner = document.getElementById("celebration-banner");
  if (allDone) {
    banner.classList.add("visible");
    document.getElementById("celebration-title").textContent = routine.celebrationTitle;
    document.getElementById("celebration-text").textContent = routine.celebrationText;
  } else {
    banner.classList.remove("visible");
  }
}

// =============================================================================
// INTERACTIONS
// =============================================================================
function switchMode(newMode) {
  if (state.mode === newMode) return;
  playPop();
  stopVoice();
  stopBrushTimer(true);
  state.mode = newMode;
  activeSpotlightTaskId = null;
  customSpeechOverride = null;
  render();
  const next = getNextUndoneTask();
  if (next) {
    playVoiceClip(`./audio/${next.id}-prompt.mp3`, next.prompt, 120);
  }
}

function tapDino(taskId) {
  const task = getCurrentTasks().find(t => t.id === taskId);
  if (!task) return;
  playPop();
  activeSpotlightTaskId = taskId;
  const isDone = !!state.completed[taskId];
  customSpeechOverride = isDone ? task.doneSpeech : task.prompt;
  render();

  const el = document.getElementById(`dino-svg-${taskId}`);
  if (el) {
    el.classList.remove("anim-wiggle");
    void el.offsetWidth;
    el.classList.add("anim-wiggle");
  }

  const audioFile = isDone ? `./audio/${task.id}-done.mp3` : `./audio/${task.id}-prompt.mp3`;
  playVoiceClip(audioFile, customSpeechOverride);
}

function speakSpotlight() {
  const tasks = getCurrentTasks();
  const allDone = tasks.every(t => state.completed[t.id]);
  const spotEl = document.getElementById("spotlight-dino-svg");
  spotEl.classList.remove("anim-wiggle");
  void spotEl.offsetWidth;
  spotEl.classList.add("anim-wiggle");

  if (allDone) {
    const routine = ROUTINES[state.mode];
    playVoiceClip(routine.celebrationAudio, routine.celebrationSpeech);
    return;
  }

  const task = getSpotlightTask();
  const isDone = !!state.completed[task.id];
  const file = isDone ? `./audio/${task.id}-done.mp3` : `./audio/${task.id}-prompt.mp3`;
  const text = isDone ? task.doneSpeech : task.prompt;
  playVoiceClip(file, text);
}

function toggleTask(taskId, evt) {
  const tasks = getCurrentTasks();
  const task = tasks.find(t => t.id === taskId);
  if (!task) return;

  if (state.completed[taskId]) {
    delete state.completed[taskId];
    playPop();
    activeSpotlightTaskId = taskId;
    customSpeechOverride = task.prompt;
    saveState();
    render();
    return;
  }

  // Mark as DONE!
  state.completed[taskId] = true;
  if (brushTaskId === taskId) stopBrushTimer(true);
  saveState();

  const allDone = tasks.every(t => state.completed[t.id]);
  const routine = ROUTINES[state.mode];
  activeSpotlightTaskId = taskId;
  customSpeechOverride = allDone ? routine.celebrationSpeech : task.doneSpeech;
  render();

  const dinoEl = document.getElementById(`dino-svg-${taskId}`);
  if (dinoEl) {
    dinoEl.classList.remove("anim-float");
    dinoEl.classList.add("anim-jump");
  }
  const spotEl = document.getElementById("spotlight-dino-svg");
  if (spotEl) {
    spotEl.classList.remove("anim-jump");
    void spotEl.offsetWidth;
    spotEl.classList.add("anim-jump");
  }

  let cx = window.innerWidth / 2;
  let cy = window.innerHeight / 2;
  if (evt && evt.currentTarget) {
    const rect = evt.currentTarget.getBoundingClientRect();
    cx = rect.left + rect.width / 2;
    cy = rect.top + rect.height / 2;
  }

  if (allDone) {
    playGrandFinale();
    launchGrandConfetti();
    playVoiceClip(routine.celebrationAudio, routine.celebrationSpeech, 450);
  } else {
    playSuccessChime();
    burstConfetti(cx, cy, 80, 1.1);
    playVoiceClip(`./audio/${task.id}-done.mp3`, task.doneSpeech, 320);

    setTimeout(() => {
      const next = getNextUndoneTask();
      if (next) {
        activeSpotlightTaskId = next.id;
        customSpeechOverride = null;
        render();
      }
    }, 4200);
  }
}

function triggerTimeAlert(specificTaskId = null) {
  const tasks = getCurrentTasks();
  const target = specificTaskId
    ? tasks.find(t => t.id === specificTaskId)
    : getNextUndoneTask();

  const spotCard = document.getElementById("spotlight-card");
  spotCard.classList.remove("anim-alarm");
  void spotCard.offsetWidth;
  spotCard.classList.add("anim-alarm");

  playDinoAlertFanfare();

  if (target) {
    activeSpotlightTaskId = target.id;
    customSpeechOverride = target.alertText;
    render();
    const card = document.getElementById(`card-${target.id}`);
    if (card) {
      card.classList.add("anim-alarm");
      card.scrollIntoView({ behavior: "smooth", block: "nearest" });
      setTimeout(() => card.classList.remove("anim-alarm"), 1200);
    }
    playVoiceClip(`./audio/${target.id}-alert.mp3`, target.alertText, 1050);
  } else {
    const routine = ROUTINES[state.mode];
    customSpeechOverride = routine.celebrationSpeech;
    render();
    playVoiceClip(routine.celebrationAudio, routine.celebrationSpeech, 1050);
  }
}

function replayGrandCelebration() {
  const routine = ROUTINES[state.mode];
  playGrandFinale();
  launchGrandConfetti();
  playVoiceClip(routine.celebrationAudio, routine.celebrationSpeech, 400);
}

function resetCurrentMode() {
  playPop();
  stopVoice();
  stopBrushTimer(true);
  for (const t of getCurrentTasks()) {
    delete state.completed[t.id];
  }
  activeSpotlightTaskId = null;
  customSpeechOverride = null;
  saveState();
  render();
}

function toggleSound() {
  state.soundEnabled = !state.soundEnabled;
  if (!state.soundEnabled) {
    stopVoice();
  } else {
    playPop();
  }
  saveState();
  render();
}

function toggleTimerDrawer() {
  playPop();
  document.getElementById("timer-drawer").classList.toggle("open");
}

// =============================================================================
// 2-MINUTE TOOTHBRUSHING TIMER & QUICK COUNTDOWN
// =============================================================================
function startBrushTimer(taskId) {
  stopBrushTimer(true);
  brushTaskId = taskId;
  brushSecondsLeft = 120;
  playDinoAlertFanfare();
  activeSpotlightTaskId = taskId;
  customSpeechOverride = "Zahnputz-Timer läuft! Zwei Minuten blitzeblank schrubben – los geht's!";
  render();
  playVoiceClip("./audio/brush-start.mp3", customSpeechOverride, 1000);

  brushTimerInterval = setInterval(() => {
    brushSecondsLeft--;
    if (brushSecondsLeft === 60) {
      playPop();
      customSpeechOverride = "Halbzeit! Schon eine Minute geputzt! Jetzt noch die Backenzähne!";
      playVoiceClip("./audio/brush-half.mp3", customSpeechOverride);
    }
    if (brushSecondsLeft <= 0) {
      const doneId = brushTaskId;
      stopBrushTimer(true);
      toggleTask(doneId, null);
      return;
    }
    render();
  }, 1000);
}

function stopBrushTimer(silent = false) {
  if (brushTimerInterval) {
    clearInterval(brushTimerInterval);
    brushTimerInterval = null;
  }
  brushSecondsLeft = 0;
  brushTaskId = null;
  if (!silent) render();
}

function startReminderTimer(seconds) {
  cancelReminderTimer();
  playPop();
  reminderSecondsLeft = seconds;
  updateReminderUI();
  reminderInterval = setInterval(() => {
    reminderSecondsLeft--;
    if (reminderSecondsLeft <= 0) {
      cancelReminderTimer();
      triggerTimeAlert();
      return;
    }
    updateReminderUI();
  }, 1000);
}

function cancelReminderTimer() {
  if (reminderInterval) {
    clearInterval(reminderInterval);
    reminderInterval = null;
  }
  reminderSecondsLeft = 0;
  updateReminderUI();
}

function updateReminderUI() {
  const pill = document.getElementById("countdown-pill");
  const val = document.getElementById("countdown-value");
  const cancelBtn = document.getElementById("btn-cancel-timer");
  const hint = document.getElementById("timer-hint");

  if (reminderSecondsLeft > 0) {
    const m = String(Math.floor(reminderSecondsLeft / 60)).padStart(2, "0");
    const s = String(reminderSecondsLeft % 60).padStart(2, "0");
    val.textContent = `${m}:${s}`;
    pill.classList.add("visible");
    cancelBtn.style.display = "inline-flex";
    hint.textContent = `⏰ Dino-Ruf startet in ${m}:${s}!`;
  } else {
    pill.classList.remove("visible");
    cancelBtn.style.display = "none";
    hint.textContent = "⏱️ Dino-Ruf verzögert auslösen:";
  }
}

// =============================================================================
// INIT & SERVICE WORKER (100% Offline Support on iPad)
// =============================================================================
loadState();
render();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}
