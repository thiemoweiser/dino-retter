// =============================================================================
// DIE DINO-RETTER v6 – Unified Visual Sequence + Focused Hero View + Robust Voice
// =============================================================================

const AUDIO_VERSION = "v9";

// 1. CUSTOM DINO CHARACTERS
const DINOS = {
  platschi: {
    name: "Platschi",
    color: "#0ea5e9",
    softBg: "rgba(14, 165, 233, 0.16)",
    reminderText: "Hallooo, hier ist nochmal Platschi! Bist du schon auf dem Klo gewesen? Platsch-platsch, ich warte auf dich!",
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
    color: "#22c55e",
    softBg: "rgba(34, 197, 94, 0.16)",
    reminderText: "Huhu, Flitzi ruft! Hast du deine coolen Klamotten schon an? Zack, zack, Turbo-Dino!",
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
    color: "#f97316",
    softBg: "rgba(249, 115, 22, 0.16)",
    reminderText: "Mampf-mampf, hier ist Mampfi! Schmeckt das Frühstück? Sag Bescheid, wenn dein Dino-Bauch voll ist!",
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
    color: "#8b5cf6",
    softBg: "rgba(139, 92, 246, 0.16)",
    reminderText: "Bling-bling, hier ist nochmal Funkel! Funkeln deine Zähne schon? Schnapp dir die Zahnbürste!",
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
    color: "#eab308",
    softBg: "rgba(234, 179, 8, 0.2)",
    reminderText: "Huhu, hier ist Wuschel! Sind deine Haare schon schick gekämmt? Ich bin so gespannt auf deine Dino-Frisur!",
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
    color: "#ef4444",
    softBg: "rgba(239, 68, 68, 0.16)",
    reminderText: "Roaaar, hier ist nochmal Rexi! Jacke und Schuhe schon an? Die Kita wartet auf unseren Dino-Anführer!",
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
    color: "#818cf8",
    softBg: "rgba(129, 140, 248, 0.2)",
    reminderText: "Psst, hier ist nochmal Schlummi! Hast du deinen kuscheligen Schlafanzug schon an? Danach können wir schön träumen!",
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
  },
  rumpel: {
    name: "Rumpel",
    color: "#14b8a6",
    softBg: "rgba(20, 184, 166, 0.16)",
    reminderText: "Huhu, hihi, hier ist nochmal Rumpel! Sind schon alle Spielsachen in der Kiste? Los, den Rest schaffst du turbo-schnell!",
    svg: `
      <svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <!-- Cute Tail -->
        <path d="M32 86 Q12 82 14 68 Q26 74 40 78 Z" fill="#0d9488"/>
        <!-- Legs -->
        <rect x="42" y="88" width="12" height="18" rx="6" fill="#0d9488"/>
        <rect x="66" y="88" width="12" height="18" rx="6" fill="#14b8a6"/>
        <!-- Body -->
        <ellipse cx="58" cy="78" rx="26" ry="20" fill="#14b8a6"/>
        <ellipse cx="62" cy="82" rx="16" ry="12" fill="#ccfbf1"/>
        <!-- Head -->
        <ellipse cx="78" cy="52" rx="21" ry="18" fill="#14b8a6"/>
        <!-- Paw-Patrol-Style Yellow Helper Hardhat -->
        <path d="M56 44 C56 24 98 24 98 44 Z" fill="#facc15" stroke="#ca8a04" stroke-width="2.5"/>
        <rect x="52" y="42" width="50" height="7" rx="3.5" fill="#eab308" stroke="#ca8a04" stroke-width="2"/>
        <circle cx="77" cy="34" r="5" fill="#ffffff"/>
        <polygon points="77,30.5 78.2,33 81,33.3 78.9,35.2 79.4,37.8 77,36.5 74.6,37.8 75.1,35.2 73,33.3 75.8,33" fill="#0d9488"/>
        <!-- Eye -->
        <circle cx="80" cy="54" r="5.8" fill="#ffffff"/>
        <circle cx="82" cy="54" r="3.3" fill="#0f172a"/>
        <circle cx="83.2" cy="52.5" r="1.2" fill="#ffffff"/>
        <!-- Rosy Cheek & Smile -->
        <ellipse cx="73" cy="61" rx="4.2" ry="2.4" fill="#fb7185" opacity="0.65"/>
        <path d="M80 62 Q88 67 95 60" fill="none" stroke="#0f172a" stroke-width="2.6" stroke-linecap="round"/>
        <!-- Little Toy Block Badge -->
        <rect x="52" y="75" width="14" height="14" rx="3.5" fill="#f97316" stroke="#ffffff" stroke-width="1.8"/>
        <circle cx="59" cy="82" r="2.8" fill="#fef08a"/>
      </svg>`
  }
};

// 2. CUSTOM ACTIVITY ILLUSTRATIONS
const ACTIVITIES = {
  klo: `
    <svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <path d="M94 18 C94 12 102 12 102 18 C102 23 94 23 94 18 Z" fill="#38bdf8"/>
      <path d="M82 28 C82 23 88 23 88 28 C88 32 82 32 82 28 Z" fill="#7dd3fc"/>
      <path d="M22 22 L25 28 L31 31 L25 34 L22 40 L19 34 L13 31 L19 28 Z" fill="#facc15"/>
      <rect x="26" y="20" width="28" height="44" rx="7" fill="#ffffff" stroke="#0284c7" stroke-width="3.5"/>
      <rect x="23" y="16" width="34" height="9" rx="4.5" fill="#e0f2fe" stroke="#0284c7" stroke-width="3"/>
      <rect x="44" y="28" width="14" height="5" rx="2.5" fill="#38bdf8" stroke="#0284c7" stroke-width="2"/>
      <path d="M40 60 H94 C94 82 80 92 64 92 C48 92 40 82 40 60 Z" fill="#ffffff" stroke="#0284c7" stroke-width="3.5"/>
      <ellipse cx="67" cy="60" rx="28" ry="7" fill="#bae6fd" stroke="#0284c7" stroke-width="3.5"/>
      <path d="M46 88 L42 106 H84 L78 88 Z" fill="#e0f2fe" stroke="#0284c7" stroke-width="3.5" stroke-linejoin="round"/>
      <rect x="88" y="38" width="18" height="16" rx="4" fill="#ffffff" stroke="#64748b" stroke-width="2.5"/>
      <ellipse cx="97" cy="38" rx="9" ry="3.5" fill="#f1f5f9" stroke="#64748b" stroke-width="2.5"/>
      <circle cx="97" cy="38" r="2.2" fill="#94a3b8"/>
    </svg>`,
  umziehen: `
    <svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <path d="M36 20 L14 36 L26 52 L36 44 L36 74 H84 L84 44 L94 52 L106 36 L84 20 Q72 28 60 28 Q48 28 36 20 Z" fill="#22c55e" stroke="#15803d" stroke-width="3.5" stroke-linejoin="round"/>
      <rect x="38" y="42" width="44" height="10" fill="#fde047"/>
      <polygon points="60,36 63,43 70,43.5 64.5,48 66,55 60,51 54,55 55.5,48 50,43.5 57,43" fill="#f97316"/>
      <path d="M38 78 H82 L88 108 H66 L60 92 L54 108 H32 Z" fill="#3b82f6" stroke="#1d4ed8" stroke-width="3.5" stroke-linejoin="round"/>
      <line x1="38" y1="84" x2="82" y2="84" stroke="#93c5fd" stroke-width="3"/>
    </svg>`,
  fruehstueck: `
    <svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <path d="M74 62 L94 26" stroke="#94a3b8" stroke-width="6" stroke-linecap="round"/>
      <ellipse cx="97" cy="22" rx="7" ry="10" transform="rotate(28 97 22)" fill="#cbd5e1" stroke="#64748b" stroke-width="2.5"/>
      <path d="M22 66 Q40 44 60 50 Q80 44 92 66 Z" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>
      <circle cx="44" cy="57" r="4" fill="#ef4444"/>
      <circle cx="62" cy="54" r="4" fill="#3b82f6"/>
      <circle cx="75" cy="59" r="3.8" fill="#ef4444"/>
      <path d="M16 64 H98 C96 92 78 104 57 104 C36 104 18 92 16 64 Z" fill="#f97316" stroke="#c2410c" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M26 74 H88" stroke="#fed7aa" stroke-width="4" stroke-linecap="round"/>
      <circle cx="28" cy="40" r="14" fill="#ef4444" stroke="#b91c1c" stroke-width="2.5"/>
      <path d="M28 26 Q32 18 38 22" stroke="#22c55e" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <ellipse cx="23" cy="36" rx="3" ry="5" transform="rotate(-20 23 36)" fill="#fca5a5" opacity="0.8"/>
    </svg>`,
  zaehne: `
    <svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <path d="M22 20 L25 27 L32 30 L25 33 L22 40 L19 33 L12 30 L19 27 Z" fill="#facc15"/>
      <path d="M98 18 L100 24 L106 26 L100 28 L98 34 L96 28 L90 26 L96 24 Z" fill="#38bdf8"/>
      <path d="M36 32 C24 32 20 46 24 64 C28 84 34 102 44 102 C50 102 52 84 58 84 C64 84 66 102 72 102 C82 102 88 84 92 64 C96 46 92 32 80 32 C72 32 66 38 58 38 C50 38 44 32 36 32 Z" fill="#ffffff" stroke="#7c3aed" stroke-width="3.5" stroke-linejoin="round"/>
      <circle cx="47" cy="55" r="3.6" fill="#0f172a"/>
      <circle cx="69" cy="55" r="3.6" fill="#0f172a"/>
      <path d="M49 64 Q58 72 67 64" fill="none" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>
      <g transform="rotate(-18 76 86)">
        <rect x="44" y="82" width="66" height="11" rx="5.5" fill="#0ea5e9" stroke="#0369a1" stroke-width="2.5"/>
        <rect x="46" y="70" width="22" height="12" rx="3" fill="#ffffff" stroke="#0369a1" stroke-width="2.5"/>
        <path d="M46 70 Q54 60 66 66 Q62 72 48 72 Z" fill="#34d399" stroke="#059669" stroke-width="2"/>
      </g>
      <circle cx="32" cy="84" r="6" fill="#bae6fd" stroke="#38bdf8" stroke-width="2"/>
      <circle cx="22" cy="74" r="4" fill="#e0f2fe" stroke="#38bdf8" stroke-width="2"/>
    </svg>`,
  haare: `
    <svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <path d="M22 26 L25 32 L31 35 L25 38 L22 44 L19 38 L13 35 L19 32 Z" fill="#facc15"/>
      <path d="M96 74 L99 80 L105 83 L99 86 L96 92 L93 86 L87 83 L93 80 Z" fill="#fb7185"/>
      <path d="M24 88 Q42 72 62 84 Q80 94 92 80" fill="none" stroke="#f59e0b" stroke-width="6" stroke-linecap="round"/>
      <path d="M28 98 Q46 84 66 94 Q80 100 90 92" fill="none" stroke="#fbbf24" stroke-width="4.5" stroke-linecap="round"/>
      <g transform="rotate(-28 60 54)">
        <rect x="18" y="34" width="84" height="18" rx="9" fill="#fb7185" stroke="#be123c" stroke-width="3.5"/>
        <line x1="28" y1="52" x2="28" y2="74" stroke="#be123c" stroke-width="4.5" stroke-linecap="round"/>
        <line x1="38" y1="52" x2="38" y2="74" stroke="#be123c" stroke-width="4.5" stroke-linecap="round"/>
        <line x1="48" y1="52" x2="48" y2="74" stroke="#be123c" stroke-width="4.5" stroke-linecap="round"/>
        <line x1="58" y1="52" x2="58" y2="74" stroke="#be123c" stroke-width="4.5" stroke-linecap="round"/>
        <line x1="68" y1="52" x2="68" y2="74" stroke="#be123c" stroke-width="4.5" stroke-linecap="round"/>
        <line x1="78" y1="52" x2="78" y2="74" stroke="#be123c" stroke-width="4.5" stroke-linecap="round"/>
        <line x1="88" y1="52" x2="88" y2="74" stroke="#be123c" stroke-width="4.5" stroke-linecap="round"/>
        <polygon points="60,37 62,41 66.5,41.5 63,44.5 64,49 60,46.5 56,49 57,44.5 53.5,41.5 58,41" fill="#fde047"/>
      </g>
    </svg>`,
  kita: `
    <svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <path d="M40 24 C40 12 68 12 68 24" fill="none" stroke="#1d4ed8" stroke-width="5" stroke-linecap="round"/>
      <rect x="26" y="24" width="56" height="68" rx="18" fill="#3b82f6" stroke="#1d4ed8" stroke-width="3.5"/>
      <rect x="36" y="54" width="36" height="26" rx="10" fill="#93c5fd" stroke="#1d4ed8" stroke-width="3"/>
      <polygon points="54,32 57,39 64.5,39.5 58.8,44 60.5,51 54,47 47.5,51 49.2,44 43.5,39.5 51,39" fill="#facc15"/>
      <path d="M64 96 C64 82 74 78 82 78 L88 86 L104 90 C110 92 110 104 102 104 H66 C64 104 64 100 64 96 Z" fill="#ef4444" stroke="#b91c1c" stroke-width="3" stroke-linejoin="round"/>
      <path d="M64 100 H106" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>
      <line x1="80" y1="84" x2="88" y2="87" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round"/>
      <line x1="78" y1="89" x2="86" y2="92" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round"/>
    </svg>`,
  schlafanzug: `
    <svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <path d="M98 14 A12 12 0 1 0 108 32 A9.5 9.5 0 1 1 98 14 Z" fill="#fde047"/>
      <path d="M36 22 L12 42 L22 56 L36 46 L36 74 H84 L84 46 L98 56 L108 42 L84 22 Q72 30 60 30 Q48 30 36 22 Z" fill="#6366f1" stroke="#312e81" stroke-width="3.5" stroke-linejoin="round"/>
      <line x1="60" y1="30" x2="60" y2="74" stroke="#c7d2fe" stroke-width="2.5"/>
      <circle cx="46" cy="46" r="4" fill="#fde047"/>
      <circle cx="74" cy="54" r="3.5" fill="#fde047"/>
      <circle cx="48" cy="62" r="3" fill="#fde047"/>
      <path d="M38 78 H82 L86 108 H65 L60 92 L55 108 H34 Z" fill="#818cf8" stroke="#312e81" stroke-width="3.5" stroke-linejoin="round"/>
      <circle cx="46" cy="92" r="3" fill="#fde047"/>
      <circle cx="74" cy="96" r="3" fill="#fde047"/>
    </svg>`,
  aufraeumen: `
    <svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <!-- Sparkles -->
      <path d="M20 22 L23 28 L29 31 L23 34 L20 40 L17 34 L11 31 L17 28 Z" fill="#facc15"/>
      <path d="M98 18 L100 24 L106 26 L100 28 L98 34 L96 28 L90 26 L96 24 Z" fill="#38bdf8"/>
      <!-- Colorful Toy Blocks & Ball going into Toy Box -->
      <rect x="28" y="34" width="24" height="24" rx="5" transform="rotate(-10 40 46)" fill="#ef4444" stroke="#b91c1c" stroke-width="3"/>
      <rect x="50" y="26" width="24" height="24" rx="5" transform="rotate(8 62 38)" fill="#3b82f6" stroke="#1d4ed8" stroke-width="3"/>
      <circle cx="84" cy="46" r="14" fill="#facc15" stroke="#ca8a04" stroke-width="3"/>
      <path d="M74 38 Q84 46 94 38" fill="none" stroke="#ef4444" stroke-width="3"/>
      <!-- Downward Arrow showing "into the box!" -->
      <path d="M60 12 V23 M54 18 L60 24 L66 18" fill="none" stroke="#14b8a6" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Big Friendly Toy Box (Spielzeugkiste) -->
      <rect x="18" y="54" width="84" height="50" rx="12" fill="#14b8a6" stroke="#0f766e" stroke-width="3.5"/>
      <rect x="14" y="50" width="92" height="12" rx="6" fill="#2dd4bf" stroke="#0f766e" stroke-width="3"/>
      <!-- Cutout Handle & Star on Toy Box -->
      <rect x="44" y="69" width="32" height="9" rx="4.5" fill="#0f766e"/>
      <polygon points="60,82 62.5,87.5 68.5,88 64,92 65.3,98 60,94.8 54.7,98 56,92 51.5,88 57.5,87.5" fill="#fde047"/>
    </svg>`
};

// 3. ROUTINES
const ROUTINES = {
  morning: {
    themeColor: "#0ea5e9",
    celebrationTitle: "Alle Morgen-Einsätze geschafft! 🏆",
    celebrationSpeech: "Roaaar! Super gemacht! Alle Morgen-Aufgaben sind fertig! Du bist ein echter Dino-Superheld! Ab in die Kita!",
    celebrationAudio: "./audio/morning-finale.m4a",
    tasks: [
      {
        id: "m-klo",
        title: "Aufs Klo gehen",
        shortTitle: "Klo",
        activity: "klo",
        dino: "platschi",
        keywords: ["klo", "toilette", "pipi", "kacka", "platschi"],
        prompt: "Platsch-Alarm! Schnell aufs Klo, dann bist du turbo-bereit für den Tag!",
        alertText: "Dino-Ruf! Hallo, hier ist Platschi! Es ist Zeit, aufs Klo zu gehen! Auf geht's!",
        doneSpeech: "Juhuu! Platsch-fantastisch gemacht, du kleiner Dino-Held!"
      },
      {
        id: "m-umziehen",
        title: "Umziehen",
        shortTitle: "Umziehen",
        activity: "umziehen",
        dino: "flitzi",
        keywords: ["umziehen", "klamotten", "shirt", "hose", "flitzi"],
        prompt: "Turbo-Flitz! Rein in deine coolen Klamotten – zack, zack!",
        alertText: "Dino-Ruf! Hier ist Flitzi! Es ist Zeit zum Umziehen! Wer ist schneller als ein Blitz-Dino?",
        doneSpeech: "Wuuusch! So schnell wie ein Blitz-Dino! Mega stark!"
      },
      {
        id: "m-fruehstueck",
        title: "Frühstücken",
        shortTitle: "Frühstück",
        activity: "fruehstueck",
        dino: "mampfi",
        keywords: ["frühstück", "essen", "gegessen", "mampfi", "müsli", "brot"],
        prompt: "Hihi, Mampf-Power! Ein voller Dino-Bauch gibt dir heute Riesen-Kraft!",
        alertText: "Huhu, Dino-Ruf! Hier ist Mampfi! Es ist Zeit zum Frühstücken! Laden wir deine Dino-Energie auf!",
        doneSpeech: "Mmmh, lecker! Deine Dino-Energie ist auf hundert Prozent aufgeladen!"
      },
      {
        id: "m-zaehne",
        title: "Zähne putzen",
        shortTitle: "Zähne",
        activity: "zaehne",
        dino: "funkel",
        hasBrushTimer: true,
        keywords: ["zähne", "zahnbürste", "putzen", "geputzt", "funkel"],
        prompt: "Glitzer-Alarm! Bürsten wir zusammen alle Karius-Monster weg!",
        alertText: "Dino-Ruf! Hier ist Funkel! Es ist Zeit zum Zähne putzen! Schnapp dir deine Zahnbürste!",
        doneSpeech: "Bling-bling! Deine Zähne funkeln heller als eine Sternschnuppe!"
      },
      {
        id: "m-haare",
        title: "Haare kämmen",
        shortTitle: "Haare",
        activity: "haare",
        dino: "wuschel",
        keywords: ["haare", "kämmen", "gekämmt", "kamm", "frisur", "wuschel"],
        prompt: "Kamm-Check! Einmal schick machen für deine coole Dino-Frisur!",
        alertText: "Dino-Ruf! Hier ist Wuschel! Es ist Zeit zum Haare kämmen! Machen wir dich super schick!",
        doneSpeech: "Woah! Mega coole Dino-Frisur! Du siehst richtig spitze aus!"
      },
      {
        id: "m-kita",
        title: "Anziehen für Kita",
        shortTitle: "Kita",
        activity: "kita",
        dino: "rexi",
        keywords: ["kita", "kindergarten", "jacke", "schuhe", "rucksack", "rexi", "anziehen"],
        prompt: "Einsatz für die Kita! Jacke, Schuhe, Rucksack – los geht das Abenteuer!",
        alertText: "Dino-Ruf! Hier ist Rexi! Es ist Zeit, dich für die Kita anzuziehen! Jacke und Schuhe warten schon!",
        doneSpeech: "Roaaar! Bereit für die Kita! Du bist der mutigste Dino-Anführer!"
      }
    ]
  },
  evening: {
    themeColor: "#1e1b4b",
    celebrationTitle: "Gute Nacht, Dino-Held! 🌙🏆",
    celebrationSpeech: "Wunderbar gemacht! Alle Abend-Aufgaben sind fertig! Kuschel dich ein und träum süß von den Dinos. Gute Nacht!",
    celebrationAudio: "./audio/evening-finale.m4a",
    tasks: [
      {
        id: "e-aufraeumen",
        title: "Aufräumen",
        shortTitle: "Aufräumen",
        activity: "aufraeumen",
        dino: "rumpel",
        keywords: ["aufräumen", "aufgeräumt", "spielzeug", "spielsachen", "kiste", "rumpel"],
        prompt: "Huiii, Räum-Einsatz! Schnell alle Spielsachen in die Kiste – zack, zack!",
        alertText: "Huhu, Abend-Dino-Ruf! Hier ist Rumpel! Es ist Zeit zum Aufräumen! Alle Spielsachen ab in die Kiste!",
        doneSpeech: "Boah, jippie! Alles blitzeblank aufgeräumt! Du bist ein echter Aufräum-Profi!"
      },
      {
        id: "e-klo",
        title: "Aufs Klo gehen",
        shortTitle: "Klo",
        activity: "klo",
        dino: "platschi",
        keywords: ["klo", "toilette", "pipi", "platschi"],
        prompt: "Abend-Platsch! Noch einmal schnell aufs Klo vor dem Schlafengehen!",
        alertText: "Abend-Dino-Ruf! Hier ist Platschi! Es ist Zeit, noch einmal aufs Klo zu gehen!",
        doneSpeech: "Super gemacht! Platschi gibt dir ein riesiges Abend-High-Five!"
      },
      {
        id: "e-schlafanzug",
        title: "Schlafanzug anziehen",
        shortTitle: "Schlafanzug",
        activity: "schlafanzug",
        dino: "schlummi",
        keywords: ["schlafanzug", "pyjama", "schlafen", "anziehen", "schlummi"],
        prompt: "Kuschel-Einsatz! Rein in deinen super gemütlichen Schlafanzug!",
        alertText: "Kuschel-Dino-Ruf! Hier ist Schlummi! Es ist Zeit, den Schlafanzug anzuziehen!",
        doneSpeech: "Wie gemütlich! Jetzt bist du ein echter Kuschel-Dino!"
      },
      {
        id: "e-zaehne",
        title: "Zähne putzen",
        shortTitle: "Zähne",
        activity: "zaehne",
        dino: "funkel",
        hasBrushTimer: true,
        keywords: ["zähne", "zahnbürste", "putzen", "geputzt", "funkel"],
        prompt: "Abend-Glitzer! Putzen wir die Zähne blitzeblank für die ganze Nacht!",
        alertText: "Abend-Dino-Ruf! Hier ist Funkel! Es ist Zeit zum Zähne putzen vor dem Schlafen!",
        doneSpeech: "Bling-bling! Blitzeblanke Schlaf-Zähne! Funkel ist mega stolz auf dich!"
      }
    ]
  }
};

// =============================================================================
// STATE & STORAGE
// =============================================================================
const STORAGE_KEY = "dino_retter_pwa_v3";

function getTodayKey() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

let state = {
  date: getTodayKey(),
  mode: new Date().getHours() >= 16 ? "evening" : "morning",
  completed: {},
  soundEnabled: true,
  autoReminderSec: 180 // Default 3-Min gentle Dino reminder
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem("dino_retter_pwa_v2");
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (typeof saved.soundEnabled === "boolean") state.soundEnabled = saved.soundEnabled;
    if (typeof saved.autoReminderSec === "number") state.autoReminderSec = saved.autoReminderSec;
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
      soundEnabled: state.soundEnabled,
      autoReminderSec: state.autoReminderSec
    }));
  } catch (e) {}
}

let activeTaskId = null;
let customSpeechOverride = null;
let pendingVoiceTimer = null;
let pendingNextStepTimer = null;
let onVoiceEndedCallback = null;

// Timers
let brushTimerInterval = null;
let brushSecondsLeft = 0;
let brushTaskId = null;
let autoRemInterval = null;
let autoRemSecondsLeft = 0;

// Screen Wake Lock
let wakeLock = null;
async function syncWakeLock() {
  if (!("wakeLock" in navigator)) return;
  const keepAwake = state.autoReminderSec > 0 || voiceListening;
  try {
    if (keepAwake && !wakeLock) {
      wakeLock = await navigator.wakeLock.request("screen");
      wakeLock.addEventListener("release", () => { wakeLock = null; });
    } else if (!keepAwake && wakeLock) {
      await wakeLock.release();
      wakeLock = null;
    }
  } catch (e) {}
}
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") syncWakeLock();
});

// =============================================================================
// AUDIO ENGINE
// =============================================================================
let audioCtx = null;
let isDinoSpeaking = false;
const voicePlayer = new Audio();
voicePlayer.preload = "auto";
voicePlayer.playsInline = true;

function setSpeakingUI(speaking) {
  isDinoSpeaking = speaking;
  const orb = document.getElementById("hero-orb");
  if (orb) orb.classList.toggle("is-speaking", speaking);

  if (!speaking) {
    callCooldownUntil = Math.max(callCooldownUntil, Date.now() + 1100);
  }

  if (speaking && recognition && recognitionRunning) {
    try { recognition.abort(); } catch (e) {}
  } else if (!speaking && voiceListening && !pendingNextStepTimer && !onVoiceEndedCallback && !callSensorActive) {
    scheduleRecognitionRestart(450);
  }
}

voicePlayer.addEventListener("play", () => setSpeakingUI(true));
voicePlayer.addEventListener("ended", () => {
  const cb = onVoiceEndedCallback;
  onVoiceEndedCallback = null;
  setSpeakingUI(false);
  if (cb) cb();
});
voicePlayer.addEventListener("pause", () => setSpeakingUI(false));
voicePlayer.addEventListener("error", () => {
  const cb = onVoiceEndedCallback;
  onVoiceEndedCallback = null;
  setSpeakingUI(false);
  if (cb) cb();
});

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

function playGentleNudgeChime() {
  if (!state.soundEnabled) return;
  unlockAudio();
  if (!audioCtx) return;
  playTone(audioCtx, 587.33, 0.00, 0.18, "sine", 0.2);
  playTone(audioCtx, 783.99, 0.17, 0.22, "sine", 0.2);
  playTone(audioCtx, 880.00, 0.36, 0.32, "triangle", 0.18);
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
  const now = audioCtx.currentTime + 1.02;
  const roarOsc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  roarOsc.type = "sawtooth";
  roarOsc.frequency.setValueAtTime(195, now);
  roarOsc.frequency.exponentialRampToValueAtTime(112, now + 0.34);
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.08, now + 0.05);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
  roarOsc.connect(gain);
  gain.connect(audioCtx.destination);
  roarOsc.start(now);
  roarOsc.stop(now + 0.38);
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

function playStepTransitionChime() {
  if (!state.soundEnabled) return;
  unlockAudio();
  if (!audioCtx) return;
  // Bright friendly 2-note "Next up!" sparkle chime
  playTone(audioCtx, 523.25, 0.00, 0.16, "triangle", 0.2); // C5
  playTone(audioCtx, 783.99, 0.14, 0.28, "triangle", 0.22); // G5
}

function stopVoice() {
  if (pendingVoiceTimer) {
    clearTimeout(pendingVoiceTimer);
    pendingVoiceTimer = null;
  }
  if (pendingNextStepTimer) {
    clearTimeout(pendingNextStepTimer);
    pendingNextStepTimer = null;
  }
  onVoiceEndedCallback = null;
  try {
    voicePlayer.pause();
    voicePlayer.currentTime = 0;
  } catch (e) {}
  setSpeakingUI(false);
  if ("speechSynthesis" in window) {
    try { window.speechSynthesis.cancel(); } catch (e) {}
  }
}

function speakFallbackTTS(text, onEnded = null) {
  if (!state.soundEnabled || !("speechSynthesis" in window)) {
    if (onEnded) onEnded();
    return;
  }
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "de-DE";
    if (onEnded) {
      u.onend = onEnded;
      u.onerror = onEnded;
    }
    window.speechSynthesis.speak(u);
  } catch (e) {
    if (onEnded) onEnded();
  }
}

function playVoiceClip(mp3Url, fallbackText, delayMs = 0, onEnded = null) {
  stopVoice();
  if (!state.soundEnabled) {
    if (onEnded) {
      pendingNextStepTimer = setTimeout(() => {
        pendingNextStepTimer = null;
        onEnded();
      }, 1600);
    }
    return;
  }

  const sep = mp3Url.includes("?") ? "&" : "?";
  const versionedUrl = `${mp3Url}${sep}${AUDIO_VERSION}`;
  onVoiceEndedCallback = onEnded;

  const run = () => {
    pendingVoiceTimer = null;
    voicePlayer.src = versionedUrl;
    const promise = voicePlayer.play();
    if (promise && typeof promise.catch === "function") {
      promise.catch(() => {
        const cb = onVoiceEndedCallback;
        onVoiceEndedCallback = null;
        speakFallbackTTS(fallbackText, cb);
      });
    }
  };

  if (delayMs > 0) {
    pendingVoiceTimer = setTimeout(run, delayMs);
  } else {
    run();
  }
}

// =============================================================================
// ROBUST VOICE CONTROL + iPad HOME-SCREEN RUF-SENSOR FALLBACK
// =============================================================================
const SpeechRecClass = window.SpeechRecognition || window.webkitSpeechRecognition || null;
const isIOSDevice = /iPad|iPhone|iPod/i.test(navigator.userAgent) ||
  (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
const isStandalonePWA = window.navigator.standalone === true ||
  (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches);

let recognition = null;
let voiceListening = false;
let recognitionRunning = false;
let restartTimer = null;
let speechWatchdog = null;
let lastCommandTime = 0;
let voiceFeedbackTimer = null;

// iPad Home-Screen Fallback: getUserMedia "Ruf-Sensor" (Voice Activity Detector)
let callSensorActive = false;
let callStream = null;
let callAnalyser = null;
let callRaf = null;
let callAboveSince = 0;
let callCooldownUntil = 0;
const CALL_LEVELS = [
  { label: "Leise", threshold: 0.065 },
  { label: "Normal", threshold: 0.11 },
  { label: "Laut", threshold: 0.17 }
];
let callSensIdx = 1;

function setVoiceBar(visible, message, mode = "listen") {
  const bar = document.getElementById("voice-bar");
  const status = document.getElementById("voice-status");
  const meterWrap = document.getElementById("voice-meter-wrap");
  if (!bar || !status) return;
  bar.classList.toggle("visible", visible);
  bar.classList.toggle("heard", mode === "heard");
  bar.classList.toggle("warn", mode === "warn");
  if (message) status.textContent = message;
  if (meterWrap) meterWrap.style.display = (visible && callSensorActive) ? "inline-flex" : "none";
}

function cycleCallSensitivity() {
  callSensIdx = (callSensIdx + 1) % CALL_LEVELS.length;
  const btn = document.getElementById("voice-sens-btn");
  if (btn) btn.textContent = CALL_LEVELS[callSensIdx].label;
  playPop();
}

function stopCallSensor() {
  callSensorActive = false;
  if (callRaf) {
    cancelAnimationFrame(callRaf);
    callRaf = null;
  }
  if (callStream) {
    callStream.getTracks().forEach(t => t.stop());
    callStream = null;
  }
  callAnalyser = null;
  callAboveSince = 0;
  const fill = document.getElementById("voice-meter-fill");
  if (fill) fill.style.width = "0%";
}

async function startCallSensor(reasonNote = "") {
  stopCallSensor();
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    voiceListening = false;
    setVoiceBar(true, "⚠️ Mikrofon in dieser Ansicht gesperrt – bitte einmal direkt in Safari öffnen.", "warn");
    render();
    return;
  }

  try {
    unlockAudio();
    const stream = await navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true }
    });
    if (!voiceListening) {
      stream.getTracks().forEach(t => t.stop());
      return;
    }

    callStream = stream;
    callSensorActive = true;
    const source = audioCtx.createMediaStreamSource(stream);
    callAnalyser = audioCtx.createAnalyser();
    callAnalyser.fftSize = 512;
    source.connect(callAnalyser);

    const sensBtn = document.getElementById("voice-sens-btn");
    if (sensBtn) sensBtn.textContent = CALL_LEVELS[callSensIdx].label;

    const note = reasonNote || "🎤 Ruf-Sensor aktiv! Laut „Fertig!“ rufen → Dino jubelt!";
    setVoiceBar(true, note, "listen");
    render();

    const buf = new Float32Array(callAnalyser.fftSize);
    const tick = () => {
      if (!callSensorActive || !callAnalyser) return;
      const now = Date.now();
      const fill = document.getElementById("voice-meter-fill");

      // Pause sensing while Dino is speaking or during sound effects + cooldown
      if (isDinoSpeaking || pendingVoiceTimer || pendingNextStepTimer || now < callCooldownUntil) {
        callAboveSince = 0;
        if (fill) fill.style.width = "0%";
        callRaf = requestAnimationFrame(tick);
        return;
      }

      callAnalyser.getFloatTimeDomainData(buf);
      let sum = 0;
      for (let i = 0; i < buf.length; i++) sum += buf[i] * buf[i];
      const rms = Math.sqrt(sum / buf.length);
      const thr = CALL_LEVELS[callSensIdx].threshold;
      const pct = Math.min(100, Math.round((rms / (thr * 1.4)) * 100));
      if (fill) fill.style.width = `${pct}%`;

      if (rms >= thr) {
        if (!callAboveSince) callAboveSince = now;
        if (now - callAboveSince >= 320) {
          callAboveSince = 0;
          callCooldownUntil = now + 4500;
          const cur = getActiveTask();
          if (cur && !state.completed[cur.id]) {
            toggleTask(cur.id, null);
            setVoiceBar(true, `✅ Ruf gehört! ${cur.shortTitle} abgehakt!`, "heard");
            clearTimeout(voiceFeedbackTimer);
            voiceFeedbackTimer = setTimeout(() => {
              if (callSensorActive) setVoiceBar(true, note, "listen");
            }, 3000);
          } else {
            const next = getNextUndoneTask();
            if (next) toggleTask(next.id, null);
          }
        }
      } else {
        callAboveSince = 0;
      }

      callRaf = requestAnimationFrame(tick);
    };
    callRaf = requestAnimationFrame(tick);
  } catch (err) {
    voiceListening = false;
    stopCallSensor();
    const msg = (isIOSDevice && isStandalonePWA)
      ? "⚠️ Alte Home-Screen-Verknüpfung blockiert Mikrofon – bitte Icon einmal löschen & neu über Safari „Zum Home-Bildschirm“ anlegen!"
      : "⚠️ Mikrofon blockiert – bitte in iPad-Einstellungen → Safari → Mikrofon erlauben.";
    setVoiceBar(true, msg, "warn");
    render();
  }
}

function scheduleRecognitionRestart(delayMs = 300) {
  clearTimeout(restartTimer);
  if (!voiceListening || isDinoSpeaking || callSensorActive) return;
  restartTimer = setTimeout(() => {
    if (!voiceListening || isDinoSpeaking || recognitionRunning || callSensorActive) return;
    startRecognitionInstance();
  }, delayMs);
}

function startRecognitionInstance() {
  if (!SpeechRecClass) {
    startCallSensor("🎤 Ruf-Sensor aktiv! Laut „Fertig!“ rufen → Schritt wird abgehakt!");
    return;
  }
  try {
    const rec = new SpeechRecClass();
    rec.lang = "de-DE";
    rec.continuous = false;
    rec.interimResults = true;
    rec.maxAlternatives = 3;

    let started = false;
    clearTimeout(speechWatchdog);
    speechWatchdog = setTimeout(() => {
      if (!started && voiceListening && !callSensorActive) {
        try { rec.abort(); } catch (e) {}
        recognitionRunning = false;
        const msg = isStandalonePWA
          ? "🎤 iPad Home-Screen Ruf-Sensor aktiv! Laut „Fertig!“ rufen (Wort-Erkennung geht direkt in Safari)"
          : "🎤 Ruf-Sensor aktiv! Laut „Fertig!“ rufen → Dino jubelt!";
        startCallSensor(msg);
      }
    }, 2400);

    rec.onstart = () => {
      started = true;
      clearTimeout(speechWatchdog);
      recognitionRunning = true;
      if (voiceListening) {
        setVoiceBar(true, "🎤 Aktiv! Sag „Fertig!“, „Gemacht!“, „Nochmal!“ oder einen Schritt…", "listen");
      }
    };

    rec.onresult = (event) => {
      if (isDinoSpeaking || !voiceListening) return;
      let fullText = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const res = event.results[i];
        fullText += " " + Array.from(res).map(a => a.transcript).join(" ");
      }
      const clean = fullText.toLowerCase().trim();
      if (!clean) return;

      const displaySnippet = event.results[event.results.length - 1][0].transcript.trim();
      setVoiceBar(true, `🎤 Gehört: „${displaySnippet}“`, "listen");

      const now = Date.now();
      if (now - lastCommandTime > 1800) {
        const triggered = handleVoiceCommand(clean);
        if (triggered) {
          lastCommandTime = now;
          try { rec.stop(); } catch (e) {}
        }
      }
    };

    rec.onerror = (event) => {
      clearTimeout(speechWatchdog);
      recognitionRunning = false;
      const err = event.error;
      if (err === "no-speech" || err === "aborted") {
        return;
      }
      if (err === "service-not-allowed" || err === "not-allowed" || err === "network") {
        // Apple blocks webkitSpeechRecognition inside iPad Home-Screen PWAs – switch smoothly to getUserMedia Ruf-Sensor!
        const msg = (isIOSDevice && isStandalonePWA)
          ? "🎤 iPad Home-Screen Ruf-Sensor aktiv! Laut „Fertig!“ rufen (für Wort-Erkennung: in Safari öffnen)"
          : "🎤 Ruf-Sensor aktiv! Laut „Fertig!“ rufen → Schritt wird abgehakt!";
        startCallSensor(msg);
      } else if (err === "audio-capture") {
        voiceListening = false;
        setVoiceBar(true, "⚠️ Kein Mikrofon gefunden – bitte Mikrofon prüfen.", "warn");
        render();
      } else {
        setVoiceBar(true, `⚠️ Sprach-Hinweis (${err}) – tippe nochmal auf 🎤.`, "warn");
      }
    };

    rec.onend = () => {
      clearTimeout(speechWatchdog);
      recognitionRunning = false;
      if (voiceListening && !isDinoSpeaking && !callSensorActive) {
        scheduleRecognitionRestart(260);
      }
    };

    recognition = rec;
    rec.start();
  } catch (e) {
    clearTimeout(speechWatchdog);
    recognitionRunning = false;
    startCallSensor("🎤 Ruf-Sensor aktiv! Laut „Fertig!“ rufen → Schritt wird abgehakt!");
  }
}

function stopVoiceControl() {
  voiceListening = false;
  clearTimeout(restartTimer);
  clearTimeout(speechWatchdog);
  try { if (recognition) recognition.abort(); } catch (e) {}
  recognitionRunning = false;
  stopCallSensor();
  setVoiceBar(false, "");
  syncWakeLock();
  render();
}

function toggleVoiceControl() {
  unlockAudio();

  if (voiceListening) {
    stopVoiceControl();
    return;
  }

  stopVoice();
  voiceListening = true;
  setVoiceBar(true, "🎤 Starte Mikrofon…", "listen");
  if (isIOSDevice && isStandalonePWA) {
    // On iPadOS Home-Screen PWAs, Apple blocks webkitSpeechRecognition; start the reliable getUserMedia Ruf-Sensor directly!
    startCallSensor("🎤 iPad Home-Screen Ruf-Sensor aktiv! Laut „Fertig!“ rufen (Wort-Erkennung geht direkt in Safari)");
  } else {
    startRecognitionInstance();
  }
  syncWakeLock();
  render();
}

function handleVoiceCommand(text) {
  if (!text) return false;
  const tasks = getCurrentTasks();
  const doneWords = ["fertig", "gemacht", "geschafft", "erledigt", "weiter", "nächste", "nächster", "jawohl", "hab ich", "habe ich", "bin fertig", "fertig bin"];
  const repeatWords = ["nochmal", "noch mal", "wiederholen", "was soll", "hilfe", "hallo", "dino"];
  const timerWords = ["timer", "stoppuhr", "start", "los geht"];

  const hasDone = doneWords.some(w => text.includes(w));
  const hasRepeat = repeatWords.some(w => text.includes(w));
  const hasTimer = timerWords.some(w => text.includes(w));
  const matchedTask = tasks.find(t => t.keywords && t.keywords.some(k => text.includes(k)));

  let feedback = null;

  if (matchedTask && hasDone) {
    if (!state.completed[matchedTask.id]) {
      toggleTask(matchedTask.id, null);
      feedback = `✅ „${matchedTask.shortTitle} fertig!“ – abgehakt!`;
    } else {
      feedback = `⭐ „${matchedTask.shortTitle}“ war schon fertig!`;
    }
  } else if (hasDone) {
    const cur = getActiveTask();
    if (cur && !state.completed[cur.id]) {
      toggleTask(cur.id, null);
      feedback = `✅ „Fertig!“ – ${cur.shortTitle} abgehakt!`;
    } else {
      const next = getNextUndoneTask();
      if (next) {
        toggleTask(next.id, null);
        feedback = `✅ „Fertig!“ – ${next.shortTitle} abgehakt!`;
      } else {
        replayGrandCelebration();
        feedback = "🏆 Alles schon geschafft! Jubel!";
      }
    }
  } else if (hasTimer) {
    const brushTask = tasks.find(t => t.hasBrushTimer && !state.completed[t.id]);
    if (brushTask) {
      startBrushTimer(brushTask.id);
      feedback = "🪥 Zahnputz-Timer gestartet!";
    }
  } else if (matchedTask) {
    selectStep(matchedTask.id);
    feedback = `🦖 ${DINOS[matchedTask.dino].name} spricht!`;
  } else if (hasRepeat) {
    speakSpotlight();
    feedback = "🔊 Dino spricht nochmal!";
  }

  if (feedback) {
    setVoiceBar(true, feedback, "heard");
    clearTimeout(voiceFeedbackTimer);
    voiceFeedbackTimer = setTimeout(() => {
      if (voiceListening) {
        setVoiceBar(true, "🎤 Aktiv! Sag „Fertig!“, „Gemacht!“, „Nochmal!“ oder einen Schritt…", "listen");
      }
    }, 3000);
    return true;
  }
  return false;
}

// =============================================================================
// AUTO-REMINDER ENGINE
// =============================================================================
function setAutoReminder(seconds) {
  playPop();
  state.autoReminderSec = seconds;
  saveState();
  resetAutoReminderCountdown();
  syncWakeLock();
  render();
}

function resetAutoReminderCountdown() {
  if (autoRemInterval) {
    clearInterval(autoRemInterval);
    autoRemInterval = null;
  }

  const next = getNextUndoneTask();
  if (!state.autoReminderSec || !next) {
    autoRemSecondsLeft = 0;
    updateAutoReminderUI();
    return;
  }

  autoRemSecondsLeft = state.autoReminderSec;
  updateAutoReminderUI();

  autoRemInterval = setInterval(() => {
    if (brushTimerInterval) return;
    const currentNext = getNextUndoneTask();
    if (!currentNext) {
      resetAutoReminderCountdown();
      return;
    }

    autoRemSecondsLeft--;
    if (autoRemSecondsLeft <= 0) {
      const target = (activeTaskId && !state.completed[activeTaskId])
        ? getCurrentTasks().find(t => t.id === activeTaskId) || currentNext
        : currentNext;
      triggerGentleDinoReminder(target);
      autoRemSecondsLeft = state.autoReminderSec;
    }
    updateAutoReminderUI();
  }, 1000);
}

function triggerGentleDinoReminder(task) {
  if (!task) return;
  const dino = DINOS[task.dino];
  activeTaskId = task.id;
  customSpeechOverride = dino.reminderText;
  render();

  const orb = document.getElementById("hero-orb");
  if (orb) {
    orb.classList.remove("anim-alarm");
    void orb.offsetWidth;
    orb.classList.add("anim-alarm");
  }

  playGentleNudgeChime();
  playVoiceClip(`./audio/rem-${task.dino}.m4a`, dino.reminderText, 650);
}

function formatSec(sec) {
  const m = String(Math.floor(sec / 60)).padStart(2, "0");
  const s = String(sec % 60).padStart(2, "0");
  return `${m}:${s}`;
}

function updateAutoReminderUI() {
  const pill = document.getElementById("rem-pill");
  const val = document.getElementById("rem-value");
  const active = state.autoReminderSec > 0 && autoRemSecondsLeft > 0;

  if (pill && val) {
    pill.classList.toggle("visible", active);
    val.textContent = formatSec(autoRemSecondsLeft);
  }

  [0, 15, 120, 180, 300].forEach(opt => {
    const btn = document.getElementById(`rem-opt-${opt}`);
    if (btn) btn.classList.toggle("active-opt", state.autoReminderSec === opt);
  });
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

function burstConfetti(x, y, count = 85, spread = 1.15) {
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = (3.4 + Math.random() * 9.5) * spread;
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
  burstConfetti(w * 0.25, h * 0.45, 90, 1.25);
  setTimeout(() => burstConfetti(w * 0.75, h * 0.45, 90, 1.25), 220);
  setTimeout(() => burstConfetti(w * 0.5, h * 0.3, 120, 1.4), 450);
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
// RENDERING (Visual Sequence Track Above + Focused Hero View Below)
// =============================================================================
function getCurrentTasks() {
  return ROUTINES[state.mode].tasks;
}

function getNextUndoneTask() {
  return getCurrentTasks().find(t => !state.completed[t.id]) || null;
}

function getActiveTask() {
  const tasks = getCurrentTasks();
  if (activeTaskId) {
    const found = tasks.find(t => t.id === activeTaskId);
    if (found) return found;
  }
  return getNextUndoneTask() || tasks[tasks.length - 1];
}

function renderBrushWidget(task, dino) {
  const isBrushingThis = brushTaskId === task.id && brushSecondsLeft > 0;
  const brushPct = isBrushingThis ? Math.min(100, Math.max(4, Math.round(((120 - brushSecondsLeft) / 120) * 100))) : 0;
  const brushMin = String(Math.floor(brushSecondsLeft / 60));
  const brushSec = String(brushSecondsLeft % 60).padStart(2, "0");

  return `
    <div class="brush-box">
      ${isBrushingThis ? `
        <div class="brush-track-wrap">
          <div class="brush-bar-track"><div class="brush-bar-fill" style="width:${brushPct}%;"></div></div>
          <span class="brush-runner" style="left:${brushPct}%;">🪥</span>
        </div>
        <div class="brush-row">
          <span class="brush-time-mini">⏳ ${brushMin}:${brushSec}</span>
          <button class="brush-btn" type="button" style="background:var(--surface-strong); color:var(--text); border:1.5px solid var(--border); flex:0 0 64px;" onclick="stopBrushTimer()" aria-label="Timer stoppen">⏹</button>
        </div>
      ` : `
        <button class="brush-btn" type="button" style="background:${dino.softBg}; color:${dino.color};" onclick="startBrushTimer('${task.id}')" aria-label="2 Minuten Zahnputz-Timer starten">
          <span>🪥</span>
          <span>⏳</span>
          <span>▶️</span>
        </button>
      `}
    </div>
  `;
}

function render() {
  const routine = ROUTINES[state.mode];
  const tasks = routine.tasks;
  const doneCount = tasks.filter(t => state.completed[t.id]).length;
  const allDone = doneCount === tasks.length;
  const curTask = getActiveTask();
  const curDino = DINOS[curTask.dino];
  const speechText = customSpeechOverride || (allDone ? routine.celebrationSpeech : curTask.prompt);

  // Body theme
  document.body.className = `mode-${state.mode}`;
  const metaTheme = document.getElementById("meta-theme-color");
  if (metaTheme) metaTheme.setAttribute("content", routine.themeColor);

  // Top Bar Tabs & Icons
  document.getElementById("tab-morning").className = "mode-tab" + (state.mode === "morning" ? " active-morning" : "");
  document.getElementById("tab-evening").className = "mode-tab" + (state.mode === "evening" ? " active-evening" : "");
  document.getElementById("btn-mic").className = "icon-pill" + (voiceListening ? " mic-on" : "");
  document.getElementById("sound-icon").textContent = state.soundEnabled ? "🔊" : "🔇";

  // Stars
  document.getElementById("star-row").innerHTML = tasks
    .map(t => `<span class="star ${state.completed[t.id] ? "on" : "off"}">⭐</span>`)
    .join("");

  // 1) VISUAL SEQUENCE TRACK ABOVE THE HERO VIEW
  const track = document.getElementById("sequence-track");
  track.innerHTML = tasks.map((t, idx) => {
    const d = DINOS[t.dino];
    const done = !!state.completed[t.id];
    const isActive = !allDone && curTask.id === t.id;
    const arrow = idx < tasks.length - 1
      ? `<span class="seq-arrow ${done ? "done-arrow" : ""}" aria-hidden="true">➜</span>`
      : "";

    return `
      <button id="seq-${t.id}" class="seq-step ${done ? "is-done" : ""} ${isActive ? "is-active" : ""}" style="${isActive ? `border-color:${d.color};` : ""}" type="button" onclick="selectStep('${t.id}')" aria-label="${t.title}">
        <span class="seq-num" style="background:${done ? "#22c55e" : d.color}; color:#ffffff;">${idx + 1}</span>
        ${done ? `<span class="seq-done-check">✓</span>` : ""}
        <div class="seq-icon">${ACTIVITIES[t.activity]}</div>
        <div class="seq-mini-dino">${d.svg}</div>
        <span class="seq-label">${t.shortTitle}</span>
      </button>
      ${arrow}
    `;
  }).join("");

  // 2) MAIN FOCUSED HERO VIEW
  const orb = document.getElementById("hero-orb");
  orb.style.background = allDone ? "rgba(34, 197, 94, 0.18)" : curDino.softBg;
  orb.style.borderColor = allDone ? "#22c55e" : curDino.color;

  document.getElementById("hero-dino-svg").innerHTML = curDino.svg;
  document.getElementById("hero-activity-svg").innerHTML = allDone
    ? `<span style="font-size:2.9rem;">🏆</span>`
    : ACTIVITIES[curTask.activity];

  document.getElementById("hero-title").textContent = allDone
    ? routine.celebrationTitle
    : `${curTask.title} · ${curDino.name}`;
  document.getElementById("hero-speech").textContent = `„${speechText}“`;

  // Toothbrushing Timer (only when on Zähne putzen and not yet done)
  const brushArea = document.getElementById("hero-brush-area");
  if (!allDone && curTask.hasBrushTimer && !state.completed[curTask.id]) {
    brushArea.innerHTML = renderBrushWidget(curTask, curDino);
  } else {
    brushArea.innerHTML = "";
  }

  // Done / Replay Button
  const doneBtn = document.getElementById("btn-done");
  if (allDone) {
    doneBtn.innerHTML = `<span class="big-btn-emoji">🎉</span><span class="big-btn-label">Nochmal Jubel!</span>`;
  } else if (state.completed[curTask.id]) {
    doneBtn.innerHTML = `<span class="big-btn-emoji">✅</span><span class="big-btn-label">Schon fertig!</span>`;
  } else {
    doneBtn.innerHTML = `<span class="big-btn-emoji">👍</span><span class="big-btn-label">Gemacht!</span>`;
  }

  // Big Mic Button
  const micBig = document.getElementById("btn-mic-big");
  micBig.className = "big-btn btn-mic" + (voiceListening ? " mic-on" : "");
  document.getElementById("mic-big-label").textContent = voiceListening ? "Hört zu…" : "Zuhören";

  updateAutoReminderUI();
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
  activeTaskId = null;
  customSpeechOverride = null;
  resetAutoReminderCountdown();
  render();
  const next = getNextUndoneTask();
  if (next) {
    playVoiceClip(`./audio/${next.id}-prompt.m4a`, next.prompt, 120);
  }
}

function selectStep(taskId) {
  const task = getCurrentTasks().find(t => t.id === taskId);
  if (!task) return;
  playPop();
  activeTaskId = taskId;
  const done = !!state.completed[taskId];
  customSpeechOverride = done ? task.doneSpeech : task.prompt;
  resetAutoReminderCountdown();
  render();

  const dinoEl = document.getElementById("hero-dino-svg");
  if (dinoEl) {
    dinoEl.classList.remove("anim-wiggle");
    void dinoEl.offsetWidth;
    dinoEl.classList.add("anim-wiggle");
  }

  const file = done ? `./audio/${taskId}-done.m4a` : `./audio/${taskId}-prompt.m4a`;
  playVoiceClip(file, customSpeechOverride);
}

function speakSpotlight() {
  const tasks = getCurrentTasks();
  const allDone = tasks.every(t => state.completed[t.id]);
  const dinoEl = document.getElementById("hero-dino-svg");
  if (dinoEl) {
    dinoEl.classList.remove("anim-wiggle");
    void dinoEl.offsetWidth;
    dinoEl.classList.add("anim-wiggle");
  }

  resetAutoReminderCountdown();

  if (allDone) {
    const routine = ROUTINES[state.mode];
    playVoiceClip(routine.celebrationAudio, routine.celebrationSpeech);
    return;
  }

  const task = getActiveTask();
  const done = !!state.completed[task.id];
  const file = done ? `./audio/${task.id}-done.m4a` : `./audio/${task.id}-prompt.m4a`;
  const text = done ? task.doneSpeech : task.prompt;
  playVoiceClip(file, text);
}

function completeCurrentStep(evt) {
  const tasks = getCurrentTasks();
  if (tasks.every(t => state.completed[t.id])) {
    replayGrandCelebration();
    return;
  }
  const cur = getActiveTask();
  if (state.completed[cur.id]) {
    const next = getNextUndoneTask();
    if (next) announceNextStep(next);
    return;
  }
  toggleTask(cur.id, evt);
}

function toggleTask(taskId, evt) {
  const tasks = getCurrentTasks();
  const task = tasks.find(t => t.id === taskId);
  if (!task) return;

  if (state.completed[taskId]) {
    delete state.completed[taskId];
    playPop();
    activeTaskId = taskId;
    customSpeechOverride = task.prompt;
    saveState();
    resetAutoReminderCountdown();
    render();
    return;
  }

  state.completed[taskId] = true;
  if (brushTaskId === taskId) stopBrushTimer(true);
  saveState();

  const allDone = tasks.every(t => state.completed[t.id]);
  const routine = ROUTINES[state.mode];
  activeTaskId = taskId;
  customSpeechOverride = allDone ? routine.celebrationSpeech : task.doneSpeech;
  resetAutoReminderCountdown();
  render();

  const dinoEl = document.getElementById("hero-dino-svg");
  if (dinoEl) {
    dinoEl.classList.remove("anim-float", "anim-jump");
    void dinoEl.offsetWidth;
    dinoEl.classList.add("anim-jump");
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
    burstConfetti(cx, cy, 90, 1.15);
    // After current Dino finishes praising, automatically announce the next step!
    playVoiceClip(`./audio/${task.id}-done.m4a`, task.doneSpeech, 320, () => {
      const next = getNextUndoneTask();
      if (!next) return;
      pendingNextStepTimer = setTimeout(() => {
        pendingNextStepTimer = null;
        announceNextStep(next);
      }, 550);
    });
  }
}

function announceNextStep(nextTask) {
  if (!nextTask || state.completed[nextTask.id]) return;
  activeTaskId = nextTask.id;
  customSpeechOverride = nextTask.alertText;
  resetAutoReminderCountdown();
  render();

  const seqBtn = document.getElementById(`seq-${nextTask.id}`);
  if (seqBtn) seqBtn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });

  const orb = document.getElementById("hero-orb");
  if (orb) {
    orb.classList.remove("anim-alarm");
    void orb.offsetWidth;
    orb.classList.add("anim-alarm");
  }

  playStepTransitionChime();
  playVoiceClip(`./audio/${nextTask.id}-alert.m4a`, nextTask.alertText, 480);
}

function triggerTimeAlert() {
  const cur = getActiveTask();
  const target = (cur && !state.completed[cur.id]) ? cur : getNextUndoneTask();

  const orb = document.getElementById("hero-orb");
  if (orb) {
    orb.classList.remove("anim-alarm");
    void orb.offsetWidth;
    orb.classList.add("anim-alarm");
  }

  resetAutoReminderCountdown();
  playDinoAlertFanfare();

  if (target) {
    activeTaskId = target.id;
    customSpeechOverride = target.alertText;
    render();
    playVoiceClip(`./audio/${target.id}-alert.m4a`, target.alertText, 1050);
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
  activeTaskId = null;
  customSpeechOverride = null;
  saveState();
  resetAutoReminderCountdown();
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

// =============================================================================
// 2-MINUTE TOOTHBRUSHING TIMER
// =============================================================================
function startBrushTimer(taskId) {
  stopBrushTimer(true);
  brushTaskId = taskId;
  brushSecondsLeft = 120;
  playDinoAlertFanfare();
  activeTaskId = taskId;
  customSpeechOverride = "Zahnputz-Timer läuft! Zwei Minuten blitzeblank schrubben – los geht's!";
  render();
  playVoiceClip("./audio/brush-start.m4a", customSpeechOverride, 1000);

  brushTimerInterval = setInterval(() => {
    brushSecondsLeft--;
    if (brushSecondsLeft === 60) {
      playPop();
      customSpeechOverride = "Halbzeit! Schon eine Minute geputzt! Jetzt noch die Backenzähne!";
      playVoiceClip("./audio/brush-half.m4a", customSpeechOverride);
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

// =============================================================================
// INIT & SERVICE WORKER
// =============================================================================
loadState();
render();
resetAutoReminderCountdown();
syncWakeLock();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}
