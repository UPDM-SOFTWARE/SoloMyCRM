import { FPS } from "./theme";

export const sec = (seconds: number): number => Math.round(seconds * FPS);

/* ═══════════════════════════════════════════════════════════════════════════
 * 1. RUTAS DE AUDIO (CERO VOZ EN OFF — 100% SFX + MÚSICA INSTRUMENTAL)
 *    Por defecto apunta a los .wav generados con `npm run audio` en /public/audio.
 *    Si colocas tus propios MP3 libres de derechos en /public/audio (click.mp3,
 *    whoosh.mp3, pop.mp3, chime.mp3, bg-beat.mp3), solo cambia la extensión aquí.
 * ═══════════════════════════════════════════════════════════════════════════ */
export const AUDIO_FILES = {
  bgBeat: "audio/bg-beat.wav", // o "audio/bg-beat.mp3"
  whoosh: "audio/whoosh.wav",  // o "audio/whoosh.mp3"
  click: "audio/click.wav",    // o "audio/click.mp3"
  pop: "audio/pop.wav",        // o "audio/pop.mp3"
  chime: "audio/chime.wav",    // o "audio/chime.mp3"
  snap: "audio/snap.wav",      // o "audio/snap.mp3"
} as const;

export type SfxKind = Exclude<keyof typeof AUDIO_FILES, "bgBeat">;

export interface SfxCue {
  frame: number;
  sfx: SfxKind;
  volume?: number;
}

/* ═══════════════════════════════════════════════════════════════════════════
 * 2. CONFIGURACIÓN DE ESCENAS Y KINETIC CAPTIONS (MÁXIMO 5 PALABRAS POR LÍNEA)
 * ═══════════════════════════════════════════════════════════════════════════ */
export interface SceneConfig {
  id: string;
  startFrame: number;
  endFrame: number;
  captionPrimary: string;
  captionSecondary?: string;
  accentColor: string;
  browserUrl: string;
  activeNav: "dashboard" | "oportunidades" | "prospectos" | "clientes" | "calendario" | "equipo" | "ajustes";
}

export const SCENES = {
  scene1Intro: {
    id: "scene1Intro",
    startFrame: sec(0),
    endFrame: sec(3), // 0 - 180
    captionPrimary: "¿Cómo van tus ventas hoy?",
    captionSecondary: "En 5 segundos",
    accentColor: "#3B82F6",
    browserUrl: "app.solomycrm.com/vendedor",
    activeNav: "dashboard",
  },
  scene2Kanban: {
    id: "scene2Kanban",
    startFrame: sec(3),
    endFrame: sec(10), // 180 - 600
    captionPrimary: "Prioriza en un vistazo",
    captionSecondary: "Semáforo vivo · Kanban ágil",
    accentColor: "#10B981",
    browserUrl: "app.solomycrm.com/vendedor/oportunidades",
    activeNav: "oportunidades",
  },
  scene3WhatsApp: {
    id: "scene3WhatsApp",
    startFrame: sec(10),
    endFrame: sec(16), // 600 - 960
    captionPrimary: "Seguimiento en 1 clic",
    captionSecondary: "Sin APIs complejas",
    accentColor: "#22C55E",
    browserUrl: "app.solomycrm.com/vendedor/prospectos",
    activeNav: "prospectos",
  },
  scene4ModulosCalendario: {
    id: "scene4ModulosCalendario",
    startFrame: sec(16),
    endFrame: sec(21), // 960 - 1260
    captionPrimary: "Contratos, pagos y Google Calendar",
    captionSecondary: "Todo conectado al cliente",
    accentColor: "#8B5CF6",
    browserUrl: "app.solomycrm.com/vendedor/clientes",
    activeNav: "clientes",
  },
  scene5DashboardTemas: {
    id: "scene5DashboardTemas",
    startFrame: sec(21),
    endFrame: sec(27), // 1260 - 1620
    captionPrimary: "Métricas en vivo · 16 temas",
    captionSecondary: "Personaliza tu espacio comercial",
    accentColor: "#EC4899",
    browserUrl: "app.solomycrm.com/vendedor",
    activeNav: "dashboard",
  },
  scene6MobileCTA: {
    id: "scene6MobileCTA",
    startFrame: sec(27),
    endFrame: sec(32), // 1620 - 1920
    captionPrimary: "Pruébalo en 1 clic",
    captionSecondary: "Sin tarjeta · Demo instantánea",
    accentColor: "#EAB308",
    browserUrl: "www.solomycrm.com/demo-login",
    activeNav: "dashboard",
  },
} as const satisfies Record<string, SceneConfig>;

/* ═══════════════════════════════════════════════════════════════════════════
 * 3. HITOS INTERNOS DE COREOGRAFÍA (SINCRONIZADOS A 60 FPS)
 * ═══════════════════════════════════════════════════════════════════════════ */
export const CHOREO = {
  // Escena 2: Kanban (180..600)
  kanbanToggleModeClick: sec(5.2), // 312: Alterna "Modo Escáner" -> "Modo Operativo"
  kanbanDragStart: sec(6.8),       // 408: Inicia drag de tarjeta en "En Negociación"
  kanbanDragDrop: sec(8.4),        // 504: Suelta tarjeta en "Venta Ganada"

  // Escena 3: WhatsApp (600..960)
  waSelectTemplateClick: sec(11.6), // 696: Elige plantilla rápida con {{nombre}} y {{empresa}}
  waVariablesResolved: sec(12.3),   // 738: Variables autocompletadas con datos reales
  waSendButtonClick: sec(14.3),     // 858: Clic en botón directo de WhatsApp

  // Escena 4: Módulos Cliente + Calendario (960..1260)
  modulosHighlightPdf: sec(16.9),   // 1014: Resalta Pagos + Contratos PDF
  calendarCutFrame: sec(18.3),      // 1098: Corte dinámico al módulo Calendario
  calendarSlotClick: sec(19.3),     // 1158: Selección de horario 11:00 AM
  calendarConfirmClick: sec(20.1),  // 1206: Confirmación + badge Google Calendar

  // Escena 5: Dashboard + 4 cambios de tema al beat (1260..1620)
  themeBeats: [
    { frame: sec(21.0), themeId: "blue" },      // 1260: Base Azul Claro
    { frame: sec(22.5), themeId: "midnight" },  // 1350: Beat 1 -> Midnight
    { frame: sec(23.75), themeId: "cyberpunk" },// 1425: Beat 2 -> Cyberpunk
    { frame: sec(25.0), themeId: "sunset" },    // 1500: Beat 3 -> Sunset
    { frame: sec(26.25), themeId: "solomycrm" },// 1575: Beat 4 -> SoloMyCRM
  ] as const,

  // Escena 6: Desktop + Mobile + CTA Final (1620..1920)
  ctaButtonClick: sec(29.1),        // 1746: Clic en "Probar Demo Gratis"
  outroLockupStart: sec(29.8),      // 1788: Cierre limpio con logo + www.solomycrm.com
} as const;

/* ═══════════════════════════════════════════════════════════════════════════
 * 4. CÁMARA INTELIGENTE (AUTO-ZOOM SPRING 1.3x - 1.6x) PARA 16:9 Y 9:16
 * ═══════════════════════════════════════════════════════════════════════════ */
export interface SmartCameraTarget {
  frame: number;
  scale: number;
  focusX: number;
  focusY: number;
}

export const CAMERA_KEYFRAMES: {
  landscape: SmartCameraTarget[];
  vertical: SmartCameraTarget[];
} = {
  landscape: [
    // Escena 1: Zoom de entrada hacia la interfaz principal
    { frame: sec(0.0), scale: 1.32, focusX: 960, focusY: 430 },
    { frame: sec(1.3), scale: 1.02, focusX: 960, focusY: 530 },
    { frame: sec(2.8), scale: 1.05, focusX: 960, focusY: 530 },

    // Escena 2: Kanban — Zoom al semáforo + switch Modo Operativo + Drag a Venta Ganada
    { frame: sec(3.3), scale: 1.38, focusX: 1120, focusY: 300 },
    { frame: sec(4.9), scale: 1.46, focusX: 1410, focusY: 260 },
    { frame: sec(6.5), scale: 1.36, focusX: 1240, focusY: 420 },
    { frame: sec(8.3), scale: 1.42, focusX: 1440, focusY: 420 },
    { frame: sec(9.7), scale: 1.03, focusX: 960, focusY: 540 },

    // Escena 3: ProspectoDetalle + Selector de Plantillas WhatsApp
    { frame: sec(10.3), scale: 1.34, focusX: 820, focusY: 450 },
    { frame: sec(11.6), scale: 1.46, focusX: 1080, focusY: 540 },
    { frame: sec(14.1), scale: 1.54, focusX: 1360, focusY: 740 },
    { frame: sec(15.7), scale: 1.03, focusX: 960, focusY: 540 },

    // Escena 4: Módulos Cliente -> Corte a Calendario + Google Sync
    { frame: sec(16.3), scale: 1.38, focusX: 1060, focusY: 530 },
    { frame: sec(18.1), scale: 1.08, focusX: 960, focusY: 540 },
    { frame: sec(18.6), scale: 1.40, focusX: 1180, focusY: 560 },
    { frame: sec(20.7), scale: 1.03, focusX: 960, focusY: 540 },

    // Escena 5: Plano amplio del Dashboard mostrando embudo, gráficas y 16 temas
    { frame: sec(21.2), scale: 1.05, focusX: 980, focusY: 520 },
    { frame: sec(23.5), scale: 1.18, focusX: 1080, focusY: 470 },
    { frame: sec(26.6), scale: 1.02, focusX: 960, focusY: 535 },

    // Escena 6: Desktop + Mobile en sincronía -> Zoom al botón "Probar Demo Gratis"
    { frame: sec(27.2), scale: 1.0, focusX: 960, focusY: 520 },
    { frame: sec(28.7), scale: 1.32, focusX: 620, focusY: 610 },
    { frame: sec(29.8), scale: 1.0, focusX: 960, focusY: 540 },
  ],

  // Encuadre vertical 9:16 centrado en zona segura (Reels / TikTok / Meta Ads)
  vertical: [
    { frame: sec(0.0), scale: 1.24, focusX: 920, focusY: 430 },
    { frame: sec(1.4), scale: 0.96, focusX: 1020, focusY: 520 },

    // Kanban centrado en semáforo, switch y columnas activas
    { frame: sec(3.3), scale: 1.28, focusX: 1120, focusY: 310 },
    { frame: sec(5.0), scale: 1.38, focusX: 1430, focusY: 250 },
    { frame: sec(6.7), scale: 1.28, focusX: 1250, focusY: 420 },
    { frame: sec(8.4), scale: 1.34, focusX: 1460, focusY: 420 },

    // WhatsApp modal centrado en safe-zone
    { frame: sec(10.4), scale: 1.24, focusX: 760, focusY: 490 },
    { frame: sec(11.8), scale: 1.32, focusX: 1180, focusY: 540 },
    { frame: sec(14.2), scale: 1.44, focusX: 1390, focusY: 760 },

    // Módulos + Calendario
    { frame: sec(16.3), scale: 1.28, focusX: 1075, focusY: 540 },
    { frame: sec(18.6), scale: 1.32, focusX: 1180, focusY: 580 },

    // Dashboard + 16 temas
    { frame: sec(21.2), scale: 0.96, focusX: 1050, focusY: 500 },
    { frame: sec(23.8), scale: 1.14, focusX: 1120, focusY: 460 },
    { frame: sec(26.6), scale: 0.96, focusX: 1020, focusY: 520 },

    // Mobile protagonista + Zoom al CTA
    { frame: sec(27.2), scale: 1.16, focusX: 1240, focusY: 515 },
    { frame: sec(28.7), scale: 1.38, focusX: 520, focusY: 615 },
    { frame: sec(29.8), scale: 0.92, focusX: 960, focusY: 540 },
  ],
};

/* ═══════════════════════════════════════════════════════════════════════════
 * 5. TRAYECTORIAS DEL CURSOR SINTÉTICO (CURVAS BÉZIER + CLICS + DRAG)
 * ═══════════════════════════════════════════════════════════════════════════ */
export interface CursorKeyframe {
  frame: number;
  x: number;
  y: number;
  dragging?: boolean;
}

export const CURSOR_TIMELINE: {
  waypoints: CursorKeyframe[];
  clicks: number[];
} = {
  waypoints: [
    // Escena 1: Recorrido suave por KPIs y Embudo
    { frame: sec(0.3), x: 640, y: 340 },
    { frame: sec(1.7), x: 1060, y: 540 },
    { frame: sec(2.9), x: 330, y: 455 },

    // Escena 2: Kanban — Clic en "Modo Operativo" y Drag de tarjeta a "Venta Ganada"
    { frame: sec(3.5), x: 960, y: 210 },
    { frame: CHOREO.kanbanToggleModeClick, x: 1595, y: 208 },
    { frame: sec(5.7), x: 1595, y: 208 },
    { frame: CHOREO.kanbanDragStart, x: 1227, y: 375 },
    { frame: sec(7.1), x: 1245, y: 365, dragging: true },
    { frame: sec(7.8), x: 1390, y: 355, dragging: true },
    { frame: CHOREO.kanbanDragDrop, x: 1533, y: 375, dragging: true },
    { frame: sec(9.5), x: 1533, y: 375 },

    // Escena 3: ProspectoDetalle — Selección de plantilla y botón WhatsApp Directo
    { frame: sec(10.4), x: 640, y: 380 },
    { frame: CHOREO.waSelectTemplateClick, x: 640, y: 495 },
    { frame: sec(12.5), x: 1180, y: 515 },
    { frame: CHOREO.waSendButtonClick, x: 1510, y: 895 },
    { frame: sec(15.6), x: 1510, y: 895 },

    // Escena 4: Módulos Cliente -> Calendario Google Sync
    { frame: sec(16.3), x: 690, y: 520 },
    { frame: CHOREO.modulosHighlightPdf, x: 1075, y: 540 },
    { frame: sec(18.2), x: 1450, y: 520 },
    { frame: CHOREO.calendarSlotClick, x: 945, y: 435 },
    { frame: CHOREO.calendarConfirmClick, x: 1405, y: 885 },
    { frame: sec(20.8), x: 1405, y: 885 },

    // Escena 5: Dashboard — Recorrido sobre los swatches de los 16 temas al beat
    { frame: sec(21.4), x: 1255, y: 208 },
    { frame: sec(22.5), x: 1392, y: 208 },
    { frame: sec(23.75), x: 1510, y: 208 },
    { frame: sec(25.0), x: 1416, y: 208 },
    { frame: sec(26.25), x: 1302, y: 208 },
    { frame: sec(26.8), x: 1140, y: 460 },

    // Escena 6: Vista Mobile -> Clic en botón "Probar Demo Gratis"
    { frame: sec(27.5), x: 1380, y: 460 },
    { frame: CHOREO.ctaButtonClick, x: 435, y: 626 },
    { frame: sec(29.7), x: 435, y: 626 },
  ],
  clicks: [
    CHOREO.kanbanToggleModeClick,
    CHOREO.kanbanDragStart,
    CHOREO.waSelectTemplateClick,
    CHOREO.waSendButtonClick,
    CHOREO.modulosHighlightPdf,
    CHOREO.calendarSlotClick,
    CHOREO.calendarConfirmClick,
    sec(22.5),
    sec(23.75),
    sec(25.0),
    sec(26.25),
    CHOREO.ctaButtonClick,
  ],
};

/* ═══════════════════════════════════════════════════════════════════════════
 * 6. PARTITURA DE EFECTOS DE SONIDO (SFX CUES)
 * ═══════════════════════════════════════════════════════════════════════════ */
export const SFX_CUES: SfxCue[] = [
  // Escena 1: Whoosh limpio de entrada
  { frame: sec(0.05), sfx: "whoosh", volume: 0.65 },

  // Escena 2: Kanban + Click Modo Operativo + Pop drag/drop + Chime Venta Ganada
  { frame: sec(3.0), sfx: "whoosh", volume: 0.45 },
  { frame: CHOREO.kanbanToggleModeClick, sfx: "click", volume: 0.75 },
  { frame: CHOREO.kanbanDragStart, sfx: "pop", volume: 0.60 },
  { frame: CHOREO.kanbanDragDrop, sfx: "pop", volume: 0.75 },
  { frame: CHOREO.kanbanDragDrop + 4, sfx: "chime", volume: 0.80 },

  // Escena 3: Navegación + Selección plantilla + Envío WhatsApp
  { frame: sec(10.0), sfx: "whoosh", volume: 0.45 },
  { frame: CHOREO.waSelectTemplateClick, sfx: "click", volume: 0.75 },
  { frame: CHOREO.waVariablesResolved, sfx: "pop", volume: 0.50 },
  { frame: CHOREO.waSendButtonClick, sfx: "click", volume: 0.75 },
  { frame: CHOREO.waSendButtonClick + 5, sfx: "chime", volume: 0.65 },

  // Escena 4: Módulos Cliente + Corte a Calendario + Confirmación Google Calendar
  { frame: sec(16.0), sfx: "whoosh", volume: 0.45 },
  { frame: CHOREO.modulosHighlightPdf, sfx: "pop", volume: 0.60 },
  { frame: CHOREO.calendarCutFrame, sfx: "whoosh", volume: 0.50 },
  { frame: CHOREO.calendarSlotClick, sfx: "click", volume: 0.70 },
  { frame: CHOREO.calendarConfirmClick, sfx: "chime", volume: 0.80 },

  // Escena 5: 4 Snaps/Swishes rítmicos exactos en cada cambio de tema
  { frame: sec(21.0), sfx: "whoosh", volume: 0.45 },
  { frame: sec(22.5), sfx: "snap", volume: 0.85 },
  { frame: sec(23.75), sfx: "snap", volume: 0.85 },
  { frame: sec(25.0), sfx: "snap", volume: 0.85 },
  { frame: sec(26.25), sfx: "snap", volume: 0.85 },

  // Escena 6: Transición Mobile + Click CTA + Cierre limpio
  { frame: sec(27.0), sfx: "whoosh", volume: 0.60 },
  { frame: CHOREO.ctaButtonClick, sfx: "click", volume: 0.85 },
  { frame: CHOREO.outroLockupStart, sfx: "chime", volume: 0.85 },
];
