import { loadFont as loadPlusJakarta } from "@remotion/google-fonts/PlusJakartaSans";
import { loadFont as loadJetBrainsMono } from "@remotion/google-fonts/JetBrainsMono";

const sansFont = loadPlusJakarta("normal", {
  weights: ["400", "500", "600", "700", "800"],
  subsets: ["latin", "latin-ext"],
});

const monoFont = loadJetBrainsMono("normal", {
  weights: ["500", "600", "700"],
  subsets: ["latin", "latin-ext"],
});

export const FONT_SANS = `${sansFont.fontFamily}, "Inter", "Segoe UI", system-ui, sans-serif`;
export const FONT_MONO = `${monoFont.fontFamily}, "SFMono-Regular", Consolas, monospace`;

export const FPS = 60;
export const WIDTH = 1920;
export const HEIGHT = 1080;
export const VERTICAL_WIDTH = 1080;
export const VERTICAL_HEIGHT = 1920;
export const TOTAL_DURATION_SEC = 32;
export const TOTAL_FRAMES = FPS * TOTAL_DURATION_SEC; // 1920 frames

export const COLORS = {
  BG_DARK: "#0B1120",
  BG_DARK_SURFACE: "#111A2E",
  BG_DARK_ELEVATED: "#18243E",
  BG_DARK_BORDER: "rgba(148, 163, 184, 0.16)",

  BG_CANVAS: "#F1F5F9",
  BG_CARD: "#FFFFFF",
  BG_WELL: "#E8ECF2",
  BG_PILL: "#E2E8F0",

  BRAND_BLUE: "#2563EB",
  BRAND_BLUE_LIGHT: "#60A5FA",
  BRAND_BLUE_SOFT: "#DBEAFE",
  BRAND_GOLD: "#EAB308",
  BRAND_GOLD_SOFT: "#FEF9C3",
  BRAND_EMERALD: "#16A34A",
  BRAND_EMERALD_SOFT: "#DCFCE7",
  BRAND_ROSE: "#E11D48",
  BRAND_ROSE_SOFT: "#FFE4E6",
  BRAND_PURPLE: "#7C3AED",
  BRAND_PURPLE_SOFT: "#EDE9FE",

  INK: "#0F172A",
  INK_MUTED: "#475569",
  INK_SUBTLE: "#64748B",
  TEXT_LIGHT: "#F8FAFC",
  TEXT_LIGHT_MUTED: "#94A3B8",

  WHITE: "#FFFFFF",
} as const;

export interface CrmThemeTokens {
  id: string;
  label: string;
  category: "clasicos" | "desvanecidos" | "especiales";
  primary50: string;
  primary100: string;
  primary400: string;
  primary500: string;
  primary600: string;
  primary700: string;
  surfaceBg: string;
  cardBg: string;
  sidebarBg: string;
  textMain: string;
  textMuted: string;
  border: string;
  isDarkUi: boolean;
  ambientGlowA: string;
  ambientGlowB: string;
  swatch: string;
}

/**
 * Espejo fiel de los 16 temas de `src/store/themeStore.js` e `src/index.css`
 */
export const CRM_THEMES: Record<string, CrmThemeTokens> = {
  blue: {
    id: "blue",
    label: "Azul Claro",
    category: "clasicos",
    primary50: "#EFF6FF",
    primary100: "#DBEAFE",
    primary400: "#60A5FA",
    primary500: "#3B82F6",
    primary600: "#2563EB",
    primary700: "#1D4ED8",
    surfaceBg: "#F1F5F9",
    cardBg: "#FFFFFF",
    sidebarBg: "#FFFFFF",
    textMain: "#0F172A",
    textMuted: "#64748B",
    border: "#E2E8F0",
    isDarkUi: false,
    ambientGlowA: "#2563EB",
    ambientGlowB: "#0EA5E9",
    swatch: "#3B82F6",
  },
  midnight: {
    id: "midnight",
    label: "Midnight",
    category: "desvanecidos",
    primary50: "#1E293B",
    primary100: "#334155",
    primary400: "#94A3B8",
    primary500: "#38BDF8",
    primary600: "#0284C7",
    primary700: "#0369A1",
    surfaceBg: "#0B1120",
    cardBg: "#111A2E",
    sidebarBg: "#0F172A",
    textMain: "#F8FAFC",
    textMuted: "#94A3B8",
    border: "rgba(148, 163, 184, 0.18)",
    isDarkUi: true,
    ambientGlowA: "#1E3A8A",
    ambientGlowB: "#334155",
    swatch: "linear-gradient(135deg, #0f172a 0%, #334155 100%)",
  },
  cyberpunk: {
    id: "cyberpunk",
    label: "Cyberpunk",
    category: "especiales",
    primary50: "#2E1065",
    primary100: "#4A044E",
    primary400: "#22D3EE",
    primary500: "#D946EF",
    primary600: "#C026D3",
    primary700: "#A21CAF",
    surfaceBg: "#120924",
    cardBg: "#1D1038",
    sidebarBg: "#170B2E",
    textMain: "#FDF4FF",
    textMuted: "#E879F9",
    border: "rgba(217, 70, 239, 0.28)",
    isDarkUi: true,
    ambientGlowA: "#D946EF",
    ambientGlowB: "#06B6D4",
    swatch: "linear-gradient(135deg, #06b6d4 0%, #d946ef 55%, #4a044e 100%)",
  },
  sunset: {
    id: "sunset",
    label: "Sunset",
    category: "desvanecidos",
    primary50: "#FFF7ED",
    primary100: "#FFEDD5",
    primary400: "#FB923C",
    primary500: "#FB7185",
    primary600: "#F97316",
    primary700: "#EA580C",
    surfaceBg: "#FFF8F3",
    cardBg: "#FFFFFF",
    sidebarBg: "#FFFFFF",
    textMain: "#1E1B18",
    textMuted: "#78716C",
    border: "#FED7AA",
    isDarkUi: false,
    ambientGlowA: "#F97316",
    ambientGlowB: "#FB7185",
    swatch: "linear-gradient(135deg, #fb7185 0%, #fb923c 55%, #facc15 100%)",
  },
  solomycrm: {
    id: "solomycrm",
    label: "SoloMyCRM",
    category: "clasicos",
    primary50: "#FEFCE8",
    primary100: "#FEF9C3",
    primary400: "#22C55E",
    primary500: "#EAB308",
    primary600: "#CA8A04",
    primary700: "#A16207",
    surfaceBg: "#F8FAFC",
    cardBg: "#FFFFFF",
    sidebarBg: "#FFFFFF",
    textMain: "#0F172A",
    textMuted: "#64748B",
    border: "#E2E8F0",
    isDarkUi: false,
    ambientGlowA: "#EAB308",
    ambientGlowB: "#22C55E",
    swatch: "#EAB308",
  },
};

/** Los 16 swatches reales de `themeStore.js` para mostrar en el selector visual */
export const ALL_16_SWATCHES: Array<{ id: string; label: string; bg: string }> = [
  { id: "blue", label: "Azul", bg: "#3b82f6" },
  { id: "yellow", label: "Amarillo", bg: "#eab308" },
  { id: "solomycrm", label: "SoloMyCRM", bg: "linear-gradient(135deg, #eab308 0%, #22c55e 100%)" },
  { id: "rose", label: "Rosa", bg: "#f43f5e" },
  { id: "green", label: "Verde", bg: "#22c55e" },
  { id: "slate", label: "Grafito", bg: "#64748b" },
  { id: "midnight", label: "Midnight", bg: "linear-gradient(135deg, #0f172a 0%, #334155 100%)" },
  { id: "sunset", label: "Sunset", bg: "linear-gradient(135deg, #fb7185 0%, #fb923c 55%, #facc15 100%)" },
  { id: "ocean", label: "Océano", bg: "linear-gradient(135deg, #38bdf8 0%, #0284c7 100%)" },
  { id: "lavender", label: "Lavanda", bg: "linear-gradient(135deg, #c084fc 0%, #7e22ce 100%)" },
  { id: "mint", label: "Menta", bg: "linear-gradient(135deg, #5eead4 0%, #0f766e 100%)" },
  { id: "cyberpunk", label: "Cyberpunk", bg: "linear-gradient(135deg, #06b6d4 0%, #d946ef 100%)" },
  { id: "gold", label: "Oro", bg: "linear-gradient(135deg, #fde48a 0%, #b45309 100%)" },
  { id: "mystic", label: "Místico", bg: "linear-gradient(135deg, #10b981 0%, #064e3b 100%)" },
  { id: "volcano", label: "Volcán", bg: "linear-gradient(135deg, #f97316 0%, #991b1b 100%)" },
  { id: "galaxy", label: "Galaxia", bg: "linear-gradient(135deg, #4510bc 0%, #db2777 100%)" },
];
