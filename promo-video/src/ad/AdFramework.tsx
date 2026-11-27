import React from "react";
import { Easing, Img, interpolate, spring, staticFile, useVideoConfig } from "remotion";
import {
  Calendar,
  Check,
  Columns3,
  LayoutDashboard,
  Search,
  Share2,
  UserCheck,
  X,
} from "lucide-react";
import { CRM_THEMES, FONT_MONO, FONT_SANS } from "../theme";

export const AD_FPS = 30;
export const aSec = (s: number) => Math.round(s * AD_FPS);

export type AdNavId =
  | "dashboard"
  | "calendario"
  | "prospectos"
  | "clientes"
  | "oportunidades"
  | "equipo"
  | "ajustes";

const RealNavIcon: React.FC<{ id: AdNavId }> = ({ id }) => {
  switch (id) {
    case "dashboard":
      return (
        <svg width="22" height="22" fill="currentColor" viewBox="0 0 20 20">
          <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
        </svg>
      );
    case "calendario":
      return (
        <svg width="22" height="22" fill="currentColor" viewBox="0 0 20 20">
          <path
            fillRule="evenodd"
            d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"
            clipRule="evenodd"
          />
        </svg>
      );
    case "prospectos":
      return (
        <svg width="22" height="22" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
        </svg>
      );
    case "clientes":
      return (
        <svg width="22" height="22" fill="currentColor" viewBox="0 0 20 20">
          <path
            fillRule="evenodd"
            d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
            clipRule="evenodd"
          />
        </svg>
      );
    case "oportunidades":
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="m11 17 2 2a1 1 0 1 0 3-3" />
          <path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" />
          <path d="m21 3 1 11h-2" />
          <path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3" />
          <path d="M3 4h8" />
        </svg>
      );
    case "equipo":
      return (
        <svg width="22" height="22" fill="currentColor" viewBox="0 0 20 20">
          <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />
        </svg>
      );
    case "ajustes":
      return (
        <svg width="22" height="22" fill="currentColor" viewBox="0 0 20 20">
          <path
            fillRule="evenodd"
            d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z"
            clipRule="evenodd"
          />
        </svg>
      );
  }
};

const TOP_NAV: AdNavId[] = ["dashboard", "calendario", "prospectos", "clientes", "oportunidades"];
const BOTTOM_NAV: AdNavId[] = ["equipo", "ajustes"];

/**
 * SHELL 100% PANTALLA COMPLETA (1920×1080, SIN VENTANA FLOTANTE NI TEXTO ARRIBA):
 * - Fondo real de la app `#CBD5E1` (`AnimatedGridBackground` en modo claro)
 * - Sidebar CERRADA 1:1 (`FloatingSidebar.jsx` colapsada = 80px con íconos + isotipo con punto verde)
 * - Entrada ultrarrápida (snappy cut) para energía tipo comercial SaaS
 */
export const AdFullscreenAppShell: React.FC<{
  localFrame: number;
  duration: number;
  activeNav: AdNavId;
  children: React.ReactNode;
}> = ({ localFrame, duration, activeNav, children }) => {
  const { fps } = useVideoConfig();
  const theme = CRM_THEMES.blue;

  const enter = spring({
    frame: localFrame,
    fps,
    config: { damping: 18, stiffness: 320, mass: 0.55 },
  });

  const exitP = interpolate(localFrame, [duration - 4, duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });

  const opacity = Math.min(enter, 1 - exitP);
  const contentY = interpolate(enter, [0, 1], [14, 0]);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: "#CBD5E1",
        backgroundImage:
          "linear-gradient(to right, rgba(148,163,184,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.22) 1px, transparent 1px)",
        backgroundSize: "36px 36px",
        padding: 16,
        display: "flex",
        gap: 16,
        fontFamily: FONT_SANS,
        opacity,
      }}
    >
      {/* FloatingSidebar CERRADA 1:1 (`w-20` = 80px) */}
      <div
        style={{
          width: 80,
          height: "100%",
          backgroundColor: "#FFFFFF",
          border: "1px solid #94A3B8",
          borderRadius: 20,
          boxShadow: "0 12px 30px rgba(15, 23, 42, 0.08)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          padding: "20px 0 18px",
          flexShrink: 0,
        }}
      >
        {/* Logo isotipo + punto verde online */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 8,
            paddingBottom: 18,
            marginBottom: 14,
            borderBottom: "1px solid #E2E8F0",
            width: 52,
          }}
        >
          <Img
            src={staticFile("isotipo-solomycrm.png")}
            style={{ width: 62, height: 62, objectFit: "contain", transform: "scale(1.35)" }}
          />
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: 99,
              backgroundColor: "#22C55E",
              boxShadow: "0 0 0 3px #DCFCE7",
            }}
          />
        </div>

        {/* Íconos principales */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10, alignItems: "center", flex: 1 }}>
          {TOP_NAV.map((id) => {
            const active = id === activeNav;
            return (
              <div
                key={id}
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 14,
                  background: active
                    ? `linear-gradient(135deg, ${theme.primary500}, ${theme.primary600})`
                    : "transparent",
                  color: active ? "#FFFFFF" : "#475569",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: active ? `0 8px 18px ${theme.primary600}44` : "none",
                }}
              >
                <RealNavIcon id={id} />
              </div>
            );
          })}
        </div>

        {/* Íconos inferiores (Equipo y Ajustes) */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 10,
            alignItems: "center",
            paddingTop: 14,
            borderTop: "1px solid #E2E8F0",
            width: 52,
          }}
        >
          {BOTTOM_NAV.map((id) => {
            const active = id === activeNav;
            return (
              <div
                key={id}
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 14,
                  background: active
                    ? `linear-gradient(135deg, ${theme.primary500}, ${theme.primary600})`
                    : "transparent",
                  color: active ? "#FFFFFF" : "#475569",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: active ? `0 8px 18px ${theme.primary600}44` : "none",
                }}
              >
                <RealNavIcon id={id} />
              </div>
            );
          })}
        </div>
      </div>

      {/* Contenedor real principal del software (100% pantalla completa) */}
      <div
        style={{
          flex: 1,
          minWidth: 0,
          height: "100%",
          backgroundColor: "#F1F5F9",
          border: "1px solid #94A3B8",
          borderRadius: 20,
          boxShadow: "0 12px 32px rgba(15, 23, 42, 0.08)",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          position: "relative",
          transform: `translateY(${contentY}px)`,
        }}
      >
        {children}
      </div>
    </div>
  );
};

/**
 * ESCENA INTERMEDIA KINÉTICA DE ALTA ENERGÍA (0.8s entre cada función)
 * Tipografía gigante animada sobre fondo claro limpio + ícono + línea de acento elástica
 */
export type KineticIconKind = "dashboard" | "detalle" | "kanban" | "meet" | "equipo";

const KineticBadgeIcon: React.FC<{ kind: KineticIconKind; color: string }> = ({ kind, color }) => {
  switch (kind) {
    case "dashboard":
      return <LayoutDashboard size={26} color={color} strokeWidth={2.5} />;
    case "detalle":
      return <UserCheck size={26} color={color} strokeWidth={2.5} />;
    case "kanban":
      return <Columns3 size={26} color={color} strokeWidth={2.5} />;
    case "meet":
      return <Calendar size={26} color={color} strokeWidth={2.5} />;
    case "equipo":
      return <Share2 size={26} color={color} strokeWidth={2.5} />;
  }
};

export const AdKineticBeatScene: React.FC<{
  localFrame: number;
  duration: number;
  pill: string;
  line1: string;
  line2: string;
  accent?: string;
  icon: KineticIconKind;
}> = ({ localFrame, duration, pill, line1, line2, accent = "#2563EB", icon }) => {
  const { fps } = useVideoConfig();

  const pillSpring = spring({
    frame: localFrame,
    fps,
    config: { damping: 14, stiffness: 320, mass: 0.6 },
  });
  const line1Spring = spring({
    frame: Math.max(0, localFrame - 2),
    fps,
    config: { damping: 15, stiffness: 310, mass: 0.65 },
  });
  const line2Spring = spring({
    frame: Math.max(0, localFrame - 6),
    fps,
    config: { damping: 13, stiffness: 300, mass: 0.65 },
  });
  const barW = interpolate(localFrame, [6, 17], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const exitP = interpolate(localFrame, [duration - 4, duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background:
          "radial-gradient(circle at 50% 45%, #FFFFFF 0%, #F1F5F9 68%, #E2E8F0 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "0 120px",
        fontFamily: FONT_SANS,
        opacity: 1 - exitP,
        transform: `scale(${1 + exitP * 0.04})`,
      }}
    >
      {/* Sutil cuadrícula de marca en el fondo */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(to right, rgba(148,163,184,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.14) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
          pointerEvents: "none",
        }}
      />

      {/* Pill de sección con ícono animado */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          display: "inline-flex",
          alignItems: "center",
          gap: 12,
          padding: "12px 24px",
          borderRadius: 999,
          backgroundColor: "#FFFFFF",
          border: `2px solid ${accent}33`,
          boxShadow: `0 12px 30px ${accent}1F`,
          marginBottom: 28,
          transform: `translateY(${interpolate(pillSpring, [0, 1], [26, 0])}px) scale(${interpolate(pillSpring, [0, 1], [0.85, 1])})`,
          opacity: pillSpring,
        }}
      >
        <KineticBadgeIcon kind={icon} color={accent} />
        <span
          style={{
            fontFamily: FONT_MONO,
            fontSize: 18,
            fontWeight: 900,
            textTransform: "uppercase",
            letterSpacing: "0.16em",
            color: accent,
          }}
        >
          {pill}
        </span>
      </div>

      {/* Línea 1 gigante */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          fontSize: 102,
          fontWeight: 900,
          letterSpacing: "-0.045em",
          lineHeight: 0.98,
          color: "#0F172A",
          transform: `translateY(${interpolate(line1Spring, [0, 1], [44, 0])}px)`,
          opacity: line1Spring,
        }}
      >
        {line1}
      </div>

      {/* Línea 2 gigante con acento y subrayado animado */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          display: "inline-block",
          marginTop: 8,
          fontSize: 102,
          fontWeight: 900,
          letterSpacing: "-0.045em",
          lineHeight: 1.0,
          color: accent,
          transform: `translateY(${interpolate(line2Spring, [0, 1], [50, 0])}px) scale(${interpolate(line2Spring, [0, 1], [0.92, 1])})`,
          opacity: line2Spring,
        }}
      >
        {line2}
        <div
          style={{
            height: 8,
            borderRadius: 99,
            backgroundColor: accent,
            width: `${barW}%`,
            marginTop: 12,
            opacity: 0.85,
          }}
        />
      </div>
    </div>
  );
};

/**
 * HOOK ULTRA RÁPIDO (0.0s – 2.5s):
 * Buscador escribiendo "crm fácil para vender" -> 2 CRMs genéricos tachados -> SoloMyCRM gana!
 */
export const AdSearchHookScene: React.FC<{ localFrame: number; duration: number }> = ({
  localFrame,
  duration,
}) => {
  const { fps } = useVideoConfig();

  const query = "crm fácil de usar para vender";
  const typedCount = Math.floor(
    interpolate(localFrame, [2, 24], [0, query.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const cursorBlink = Math.floor(localFrame / 5) % 2 === 0;

  const r1Pop = spring({ frame: Math.max(0, localFrame - 24), fps, config: { damping: 14, stiffness: 300 } });
  const r1Cross = spring({ frame: Math.max(0, localFrame - 34), fps, config: { damping: 14, stiffness: 320 } });

  const r2Pop = spring({ frame: Math.max(0, localFrame - 30), fps, config: { damping: 14, stiffness: 300 } });
  const r2Cross = spring({ frame: Math.max(0, localFrame - 40), fps, config: { damping: 14, stiffness: 320 } });

  const winnerPop = spring({ frame: Math.max(0, localFrame - 46), fps, config: { damping: 11, stiffness: 280 } });

  const exitP = interpolate(localFrame, [duration - 5, duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background:
          "radial-gradient(circle at 50% 35%, #FFFFFF 0%, #F1F5F9 68%, #E2E8F0 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "0 160px",
        fontFamily: FONT_SANS,
        opacity: 1 - exitP,
        transform: `scale(${1 + exitP * 0.03})`,
      }}
    >
      <div
        style={{
          fontFamily: FONT_MONO,
          fontSize: 16,
          fontWeight: 900,
          textTransform: "uppercase",
          letterSpacing: "0.22em",
          color: localFrame >= 46 ? "#2563EB" : "#64748B",
          marginBottom: 20,
        }}
      >
        {localFrame < 46 ? "Buscando un CRM que sí funcione..." : "Por fin encontraste lo que buscabas"}
      </div>

      {/* Barra de búsqueda */}
      <div
        style={{
          width: 1020,
          height: 86,
          borderRadius: 999,
          backgroundColor: "#FFFFFF",
          border: localFrame >= 46 ? "2.5px solid #2563EB" : "2px solid #94A3B8",
          boxShadow: "0 20px 50px rgba(15, 23, 42, 0.1)",
          display: "flex",
          alignItems: "center",
          padding: "0 16px 0 32px",
          gap: 18,
          marginBottom: 28,
        }}
      >
        <Search size={28} color="#2563EB" strokeWidth={2.6} />
        <div style={{ flex: 1, fontSize: 30, fontWeight: 800, color: "#0F172A", letterSpacing: "-0.02em" }}>
          {query.slice(0, typedCount)}
          {typedCount < query.length && (
            <span style={{ color: "#2563EB", opacity: cursorBlink ? 1 : 0 }}>|</span>
          )}
        </div>
        <div
          style={{
            padding: "13px 28px",
            borderRadius: 999,
            backgroundColor: "#2563EB",
            color: "#FFFFFF",
            fontSize: 18,
            fontWeight: 800,
          }}
        >
          Buscar
        </div>
      </div>

      {/* Resultados rápidos */}
      <div style={{ width: 980, display: "flex", flexDirection: "column", gap: 15 }}>
        {[
          {
            pop: r1Pop,
            cross: r1Cross,
            title: "MegaCRM Enterprise Suite™",
            desc: "$149 USD/mes · 180 módulos que no usarás · 4 semanas de capacitación",
            tag: "Muy complejo",
          },
          {
            pop: r2Pop,
            cross: r2Cross,
            title: "CRM Genérico 360 Cloud",
            desc: "47 campos obligatorios · Interfaz lenta · Nadie del equipo lo actualiza",
            tag: "Te revuelve",
          },
        ].map((item) => (
          <div
            key={item.title}
            style={{
              backgroundColor: "#FFFFFF",
              border: item.cross > 0.2 ? "1.5px solid #FCA5A5" : "1px solid #CBD5E1",
              borderRadius: 20,
              padding: "18px 26px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              opacity: item.pop * (1 - item.cross * 0.55),
              transform: `translateY(${interpolate(item.pop, [0, 1], [18, 0])}px) scale(${1 - item.cross * 0.03})`,
            }}
          >
            <div>
              <div
                style={{
                  fontSize: 22,
                  fontWeight: 800,
                  color: item.cross > 0.2 ? "#94A3B8" : "#1E293B",
                  textDecoration: item.cross > 0.2 ? "line-through" : "none",
                }}
              >
                {item.title}
              </div>
              <div style={{ fontSize: 15, color: "#64748B", marginTop: 3 }}>{item.desc}</div>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 7,
                padding: "7px 16px",
                borderRadius: 99,
                backgroundColor: "#FEF2F2",
                border: "1.5px solid #FCA5A5",
                color: "#DC2626",
                fontSize: 14,
                fontWeight: 900,
                transform: `scale(${item.cross})`,
                opacity: item.cross,
              }}
            >
              <X size={16} strokeWidth={3} /> {item.tag}
            </div>
          </div>
        ))}

        {/* Ganador: SoloMyCRM (logo suelto, sin caja) */}
        <div
          style={{
            backgroundColor: "#FFFFFF",
            border: "2.5px solid #2563EB",
            borderRadius: 24,
            padding: "24px 32px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            boxShadow: "0 24px 60px rgba(37, 99, 235, 0.24)",
            transform: `translateY(${interpolate(winnerPop, [0, 1], [34, 0])}px) scale(${interpolate(winnerPop, [0, 1], [0.9, 1.03])})`,
            opacity: winnerPop,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <Img
              src={staticFile("isotipo-solomycrm.png")}
              style={{ width: 84, height: 84, objectFit: "contain", transform: "scale(1.25)" }}
            />
            <div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
                <span style={{ fontSize: 32, fontWeight: 900, color: "#0F172A", letterSpacing: "-0.03em" }}>
                  solomycrm
                </span>
                <span style={{ fontFamily: FONT_MONO, fontSize: 15, fontWeight: 700, color: "#2563EB" }}>
                  www.solomycrm.com
                </span>
              </div>
              <div style={{ fontSize: 17, fontWeight: 600, color: "#334155", marginTop: 3 }}>
                Simple, rápido y adaptable. Solo lo que necesitas para vender más.
              </div>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "12px 22px",
              borderRadius: 999,
              backgroundColor: "#DCFCE7",
              border: "1.5px solid #4ADE80",
              color: "#15803D",
              fontSize: 16,
              fontWeight: 900,
              flexShrink: 0,
            }}
          >
            <Check size={19} strokeWidth={3} /> ¡Esto necesito!
          </div>
        </div>
      </div>
    </div>
  );
};
