/**
 * SafePride × Vespa Pride 3D — Same-Origin Shared State Bridge
 * Reads live customizer build & garage directly from Vespa Pride 3D's localStorage.
 */

const KEY_CURRENT = "vespa_pride_current_v2";
const KEY_GARAGE = "vespa_pride_garage_v2";

export const VESPA_MODELS = {
  sprint: { label: "Sprint 150 六角運動", short: "Sprint 150" },
  primavera: { label: "Primavera 150 春天經典", short: "Primavera 150" },
  gts: { label: "GTS 300 Super 旗艦", short: "GTS 300" },
  v946: { label: "Vespa 946 懸浮概念", short: "Vespa 946" },
  px: { label: "PX 150 老偉士鐵殼", short: "PX 150" }
};

export const VESPA_LIVERIES = {
  rainbow: {
    label: "經典六色彩虹",
    short: "經典彩虹",
    colors: ["#e5232b", "#ff8a1f", "#ffd91a", "#12964b", "#2050c8", "#7a2a94"],
    css: "linear-gradient(135deg,#e5232b,#ff8a1f,#ffd91a,#12964b,#2050c8,#7a2a94)",
    accent: "#ff6b9d"
  },
  lesbian: {
    label: "日落粉橘紫",
    short: "日落粉橘紫",
    colors: ["#d52d00", "#f07a2c", "#ffa566", "#fff1e8", "#d968a8", "#a30262"],
    css: "linear-gradient(135deg,#d52d00,#ff9a56,#fff,#d162a4,#a30262)",
    accent: "#ff8c66"
  },
  bi: {
    label: "粉紫藍霓虹",
    short: "粉紫藍",
    colors: ["#e0107c", "#9b4f96", "#1c3fc0"],
    css: "linear-gradient(135deg,#d60270,#9b4f96,#0038a8)",
    accent: "#c06eff"
  },
  trans: {
    label: "糖果粉藍白",
    short: "糖果粉藍白",
    colors: ["#5bcefa", "#f5a9b8", "#ffffff", "#f5a9b8", "#5bcefa"],
    css: "linear-gradient(135deg,#5bcefa,#f5a9b8,#ffffff)",
    accent: "#72d8ff"
  },
  holo: {
    label: "極光變色龍",
    short: "極光變色龍",
    colors: ["#22d3ee", "#a855f7", "#ec4899", "#fde047", "#34d399"],
    css: "linear-gradient(135deg,#22d3ee,#c084fc,#f472b6,#fde047)",
    accent: "#4ce6e0"
  },
  mint: {
    label: "義式薄荷綠",
    short: "薄荷綠",
    colors: ["#2f9e84", "#5cc9ae", "#bfeedd"],
    css: "linear-gradient(135deg,#2f9e84,#5cc9ae,#bfeedd)",
    accent: "#5cc9ae"
  }
};

const PRICES = {
  caliper: { stock: 0, brembo_red: 6800, brembo_gold: 7200, cnc_rainbow: 11800 },
  disc: { stock: 0, goldwave: 4500, drilled: 5200 },
  shock: { stock: 0, ohlins: 18500, rpm: 9800, ti: 13600 },
  exhaust: { stock: 0, akrapovic: 13000, polini: 9500, ti: 16800 },
  rim: { silver: 0, black: 5600, rainbow: 7800 },
  mirror: { round_chrome: 0, horn_black: 2400, bar_end: 3200, hex_ti: 3800 },
  trim: { chrome: 0, black: 3500, titanium: 5200, gold: 4800 },
  grip: { stock: 0, redgold: 1800, purple: 1800 },
  windshield: { none: 0, smoke: 2800, tall: 3400 }
};

const PART_LABELS = {
  caliper: { stock: "原廠單二", brembo_red: "Brembo 紅對四", brembo_gold: "Brembo 金對四", cnc_rainbow: "CNC 彩鈦輻射" },
  shock: { stock: "原廠黑彈簧", ohlins: "Öhlins 金瓶", rpm: "RPM 紫紅掛瓶", ti: "彩鈦掛瓶" },
  exhaust: { stock: "原廠鍍鉻管", akrapovic: "蠍子碳纖管", polini: "Polini 斜口", ti: "手工燒鈦管" }
};

export const DEFAULT_VESPA_BUILD = {
  model: "sprint",
  livery: "rainbow",
  graphic: "stripe",
  finish: "gloss",
  caliper: "brembo_red",
  disc: "goldwave",
  shock: "ohlins",
  exhaust: "akrapovic",
  rim: "black",
  tire: "white",
  mirror: "bar_end",
  trim: "chrome",
  grip: "redgold",
  windshield: "smoke",
  rack: "flag",
  plate: "PRIDE-946"
};

export function formatNTD(n) {
  return `NT$ ${Number(n || 0).toLocaleString("zh-Hant-TW")}`;
}

export function calcVespaTotal(raw) {
  let sum = 0;
  for (const [k, map] of Object.entries(PRICES)) {
    sum += map[raw?.[k]] || 0;
  }
  return sum;
}

export function loadVespaBuild() {
  let raw = DEFAULT_VESPA_BUILD;
  try {
    const saved = localStorage.getItem(KEY_CURRENT);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed && typeof parsed === "object") {
        raw = { ...DEFAULT_VESPA_BUILD, ...parsed };
      }
    }
  } catch {
    // fallback to defaults
  }

  const modelId = VESPA_MODELS[raw.model] ? raw.model : "sprint";
  const liveryId = VESPA_LIVERIES[raw.livery] ? raw.livery : "rainbow";
  const plate = String(raw.plate || "PRIDE-946").toUpperCase().replace(/[^A-Z0-9\-\s]/g, "").slice(0, 10) || "PRIDE-946";

  return {
    raw,
    model: modelId,
    modelLabel: VESPA_MODELS[modelId].label,
    modelShort: VESPA_MODELS[modelId].short,
    livery: liveryId,
    liveryLabel: VESPA_LIVERIES[liveryId].label,
    liveryShort: VESPA_LIVERIES[liveryId].short,
    liveryColors: VESPA_LIVERIES[liveryId].colors,
    liveryCss: VESPA_LIVERIES[liveryId].css,
    accent: VESPA_LIVERIES[liveryId].accent,
    plate,
    caliperLabel: PART_LABELS.caliper[raw.caliper] || "Brembo 紅對四",
    shockLabel: PART_LABELS.shock[raw.shock] || "Öhlins 金瓶",
    exhaustLabel: PART_LABELS.exhaust[raw.exhaust] || "蠍子碳纖管",
    total: calcVespaTotal(raw),
    totalFormatted: formatNTD(calcVespaTotal(raw))
  };
}

export function loadVespaGarageCount() {
  try {
    const saved = localStorage.getItem(KEY_GARAGE);
    if (!saved) return 0;
    const arr = JSON.parse(saved);
    return Array.isArray(arr) ? Math.min(12, arr.length) : 0;
  } catch {
    return 0;
  }
}

export function watchVespaBuild(onChange) {
  let lastSig = "";
  const emit = (force = false) => {
    const build = loadVespaBuild();
    const garageCount = loadVespaGarageCount();
    const sig = `${build.model}|${build.livery}|${build.plate}|${build.total}|${garageCount}`;
    if (force || sig !== lastSig) {
      lastSig = sig;
      onChange(build, garageCount);
    }
    return build;
  };

  window.addEventListener("storage", (e) => {
    if (!e.key || e.key === KEY_CURRENT || e.key === KEY_GARAGE) emit();
  });

  emit(true);
  return { refresh: () => emit(true) };
}

/**
 * Crisp custom inline SVG mini Pride Vespa scooter tinted with the user's exact livery.
 */
export function renderVespaAvatarSvg(colors = VESPA_LIVERIES.rainbow.colors, size = 30) {
  const c0 = colors[0] || "#e5232b";
  const c1 = colors[Math.floor(colors.length / 2)] || "#12964b";
  const c2 = colors[colors.length - 1] || "#7a2a94";
  const uid = `vg${c0.replace("#", "")}${c2.replace("#", "")}${size}`;
  return `<svg width="${size}" height="${size}" viewBox="0 0 48 48" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="${uid}" x1="4" y1="8" x2="44" y2="38" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="${c0}"/>
        <stop offset="50%" stop-color="${c1}"/>
        <stop offset="100%" stop-color="${c2}"/>
      </linearGradient>
    </defs>
    <circle cx="13" cy="34" r="7" fill="#181d2c" stroke="#eef4ff" stroke-width="2.2"/>
    <circle cx="13" cy="34" r="2.6" fill="#ffd966"/>
    <circle cx="36" cy="34" r="7" fill="#181d2c" stroke="#eef4ff" stroke-width="2.2"/>
    <circle cx="36" cy="34" r="2.6" fill="#ffd966"/>
    <path d="M8 29 C9 21 17 19 23 21 L29 14 L34 14 L32 23 C37 24 41 27 42 32 L11 32 Z" fill="url(#${uid})" stroke="#ffffff" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M12 20 L23 20 L21 16 L13 16 Z" fill="#6b3e26" stroke="#fff3e0" stroke-width="1.2"/>
    <circle cx="34.5" cy="14" r="3" fill="#fff7d6"/>
    <rect x="3" y="10" width="2.4" height="14" rx="1.2" fill="#e2e8f0"/>
    <rect x="5" y="10" width="8" height="5.5" rx="1" fill="url(#${uid})"/>
  </svg>`;
}
