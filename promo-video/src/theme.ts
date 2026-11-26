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

export const COLORS = {
  // Fondos oscuros (estilo estudio / lanzamiento SaaS)
  BG_DARK: "#0B1120",
  BG_DARK_SURFACE: "#111A2E",
  BG_DARK_ELEVATED: "#18243E",
  BG_DARK_BORDER: "rgba(148, 163, 184, 0.16)",

  // Fondos claros (interfaz limpia del CRM)
  BG_CANVAS: "#F1F5F9",
  BG_CARD: "#FFFFFF",
  BG_WELL: "#E8ECF2",
  BG_PILL: "#E2E8F0",

  // Identidad SoloMyCRM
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

  // Tipografía
  INK: "#0F172A",
  INK_MUTED: "#475569",
  INK_SUBTLE: "#64748B",
  TEXT_LIGHT: "#F8FAFC",
  TEXT_LIGHT_MUTED: "#94A3B8",

  WHITE: "#FFFFFF",
} as const;
