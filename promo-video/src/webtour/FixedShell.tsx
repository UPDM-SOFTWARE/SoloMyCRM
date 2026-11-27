import React from "react";
import { Easing, Img, interpolate, spring, staticFile, useVideoConfig } from "remotion";
import { ChevronLeft } from "lucide-react";
import { CRM_THEMES, FONT_MONO, FONT_SANS } from "../theme";

export type RealNavId =
  | "dashboard"
  | "calendario"
  | "prospectos"
  | "clientes"
  | "oportunidades"
  | "equipo"
  | "ajustes";

export const TOUR_FPS = 30;
export const tSec = (seconds: number) => Math.round(seconds * TOUR_FPS);

/**
 * Iconos SVG exactos de `src/layouts/MainLayout.jsx`
 */
const RealNavIcon: React.FC<{ id: RealNavId }> = ({ id }) => {
  switch (id) {
    case "dashboard":
      return (
        <svg width="20" height="20" fill="currentColor" viewBox="0 0 20 20">
          <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
        </svg>
      );
    case "calendario":
      return (
        <svg width="20" height="20" fill="currentColor" viewBox="0 0 20 20">
          <path
            fillRule="evenodd"
            d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"
            clipRule="evenodd"
          />
        </svg>
      );
    case "prospectos":
      return (
        <svg width="20" height="20" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
        </svg>
      );
    case "clientes":
      return (
        <svg width="20" height="20" fill="currentColor" viewBox="0 0 20 20">
          <path
            fillRule="evenodd"
            d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
            clipRule="evenodd"
          />
        </svg>
      );
    case "oportunidades":
      return (
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m11 17 2 2a1 1 0 1 0 3-3" />
          <path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" />
          <path d="m21 3 1 11h-2" />
          <path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3" />
          <path d="M3 4h8" />
        </svg>
      );
    case "equipo":
      return (
        <svg width="20" height="20" fill="currentColor" viewBox="0 0 20 20">
          <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />
        </svg>
      );
    case "ajustes":
      return (
        <svg width="20" height="20" fill="currentColor" viewBox="0 0 20 20">
          <path
            fillRule="evenodd"
            d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z"
            clipRule="evenodd"
          />
        </svg>
      );
  }
};

const TOP_NAV: Array<{ id: RealNavId; label: string }> = [
  { id: "dashboard", label: "Dashboard" },
  { id: "calendario", label: "Calendario" },
  { id: "prospectos", label: "Prospectos" },
  { id: "clientes", label: "Clientes" },
  { id: "oportunidades", label: "Oportunidades" },
];

const BOTTOM_NAV: Array<{ id: RealNavId; label: string }> = [
  { id: "equipo", label: "Equipo" },
  { id: "ajustes", label: "Ajustes" },
];

/**
 * Marco de ventana 100% FIJO sobre fondo claro, con bordes y contraste nítido.
 * Tamaño 1800×990 centrado en 1920×1080 (cero zooms raros ni movimientos de ventana).
 */
export const FixedBrowserFrame: React.FC<{
  url: string;
  children: React.ReactNode;
}> = ({ url, children }) => (
  <div
    style={{
      width: 1800,
      height: 990,
      borderRadius: 18,
      overflow: "hidden",
      backgroundColor: "#CBD5E1", // Slate-300 exacto de AnimatedGridBackground.jsx
      border: "1.5px solid #94A3B8",
      boxShadow: "0 24px 60px rgba(15, 23, 42, 0.14), 0 4px 14px rgba(15, 23, 42, 0.08)",
      display: "flex",
      flexDirection: "column",
      fontFamily: FONT_SANS,
    }}
  >
    {/* Barra superior minimalista */}
    <div
      style={{
        height: 38,
        padding: "0 16px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        backgroundColor: "#FFFFFF",
        borderBottom: "1px solid #CBD5E1",
        flexShrink: 0,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 7, width: 110 }}>
        <span style={{ width: 11, height: 11, borderRadius: 99, backgroundColor: "#FF5F56" }} />
        <span style={{ width: 11, height: 11, borderRadius: 99, backgroundColor: "#FFBD2E" }} />
        <span style={{ width: 11, height: 11, borderRadius: 99, backgroundColor: "#27C93F" }} />
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 7,
          padding: "3px 18px",
          borderRadius: 7,
          backgroundColor: "#F1F5F9",
          border: "1px solid #CBD5E1",
          fontFamily: FONT_MONO,
          fontSize: 12,
          fontWeight: 600,
          color: "#475569",
        }}
      >
        <span style={{ width: 7, height: 7, borderRadius: 99, backgroundColor: "#22C55E" }} />
        {url}
      </div>

      <div style={{ width: 110 }} />
    </div>

    <div style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column", position: "relative", overflow: "hidden" }}>
      {children}
    </div>
  </div>
);

/**
 * Réplica 1:1 de `MainLayout.jsx` + `FloatingSidebar.jsx` + `AnimatedGridBackground` (`#cbd5e1`)
 * Contraste fiel al software real: fondo `#CBD5E1` (slate-300), sidebar blanco `#FFFFFF` con borde `#CBD5E1`,
 * contenedor principal `bg-white/90` con borde definido para que TODAS las líneas se vean con claridad.
 */
export const RealMainLayout: React.FC<{
  url: string;
  activeNav: RealNavId;
  collapsed?: boolean;
  children: React.ReactNode;
}> = ({ url, activeNav, collapsed = false, children }) => {
  const theme = CRM_THEMES.blue;

  return (
    <FixedBrowserFrame url={url}>
      {/* AnimatedGridBackground REAL: bg-[#cbd5e1] (slate-300) */}
      <div
        style={{
          flex: 1,
          display: "flex",
          padding: 16,
          gap: 16,
          backgroundColor: "#CBD5E1",
          minHeight: 0,
          overflow: "hidden",
        }}
      >
        {/* FloatingSidebar 1:1 */}
        <aside
          style={{
            width: collapsed ? 80 : 240,
            borderRadius: 16,
            backgroundColor: "#FFFFFF",
            border: "1px solid #CBD5E1",
            boxShadow: "0 2px 8px rgba(15, 23, 42, 0.06)",
            display: "flex",
            flexDirection: "column",
            flexShrink: 0,
            overflow: "hidden",
          }}
        >
          {/* Header — Logo libre sin caja */}
          <div
            style={{
              padding: "12px 14px",
              borderBottom: "1px solid #E2E8F0",
              display: "flex",
              alignItems: "center",
              justifyContent: collapsed ? "center" : "flex-start",
              gap: 10,
            }}
          >
            <Img
              src={staticFile("isotipo-solomycrm.png")}
              style={{ width: 32, height: 32, objectFit: "contain", flexShrink: 0 }}
            />

            {!collapsed && (
              <>
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div
                    style={{
                      fontSize: 16.5,
                      fontWeight: 900,
                      letterSpacing: "-0.025em",
                      lineHeight: 1.05,
                      backgroundImage: `linear-gradient(90deg, ${theme.primary600}, ${theme.primary400})`,
                      WebkitBackgroundClip: "text",
                      color: "transparent",
                    }}
                  >
                    Brayan Morales
                  </div>
                  <div style={{ fontSize: 11, fontWeight: 600, color: "#64748B", marginTop: 3 }}>
                    Vendedor
                  </div>
                </div>
                <ChevronLeft size={18} color="#64748B" />
              </>
            )}
          </div>

          {/* Nav items */}
          <nav style={{ flex: 1, padding: 12, display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              {TOP_NAV.map((item) => {
                const isActive = item.id === activeNav;
                return (
                  <div
                    key={item.id}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: collapsed ? "center" : "flex-start",
                      gap: 12,
                      padding: collapsed ? "12px 0" : "11px 12px",
                      borderRadius: 12,
                      backgroundColor: isActive ? theme.primary500 : "transparent",
                      color: isActive ? "#FFFFFF" : "#475569",
                      fontWeight: isActive ? 700 : 500,
                      fontSize: 14,
                      boxShadow: isActive ? "0 8px 16px rgba(59,130,246,0.32)" : "none",
                    }}
                  >
                    <RealNavIcon id={item.id} />
                    {!collapsed && <span>{item.label}</span>}
                  </div>
                );
              })}
            </div>

            <div style={{ flex: 1 }} />

            <div style={{ display: "flex", flexDirection: "column", gap: 4, paddingTop: 10, marginTop: 8, borderTop: "1px solid #E2E8F0" }}>
              {BOTTOM_NAV.map((item) => {
                const isActive = item.id === activeNav;
                return (
                  <div
                    key={item.id}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: collapsed ? "center" : "flex-start",
                      gap: 12,
                      padding: collapsed ? "12px 0" : "11px 12px",
                      borderRadius: 12,
                      backgroundColor: isActive ? theme.primary500 : "transparent",
                      color: isActive ? "#FFFFFF" : "#475569",
                      fontWeight: isActive ? 700 : 500,
                      fontSize: 14,
                      boxShadow: isActive ? "0 8px 16px rgba(59,130,246,0.32)" : "none",
                    }}
                  >
                    <RealNavIcon id={item.id} />
                    {!collapsed && <span>{item.label}</span>}
                  </div>
                );
              })}
            </div>
          </nav>
        </aside>

        {/* Contenedor principal con contraste claro y nítido */}
        <main
          style={{
            flex: 1,
            minWidth: 0,
            minHeight: 0,
            borderRadius: 24,
            backgroundColor: "#F1F5F9",
            border: "1px solid #CBD5E1",
            boxShadow: "0 2px 10px rgba(15, 23, 42, 0.06)",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            position: "relative",
          }}
        >
          {children}
        </main>
      </div>
    </FixedBrowserFrame>
  );
};

/**
 * Cortinilla rápida y dinámica sobre FONDO CLARO.
 * REGLA ESTRICTA: el logo de SoloMyCRM va SUELTO, NUNCA en caja ni contenedor.
 */
export const LightFlashTitle: React.FC<{
  localFrame: number;
  duration: number;
  eyebrow?: string;
  headline: string;
  highlight?: string;
  subtitle?: string;
  showLogo?: boolean;
}> = ({ localFrame, duration, eyebrow, headline, highlight, subtitle, showLogo }) => {
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: localFrame,
    fps,
    config: { damping: 18, stiffness: 240, mass: 0.7 },
  });

  const fadeOut = interpolate(localFrame, [duration - 7, duration], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const y = interpolate(enter, [0, 1], [18, 0]);
  const scale = interpolate(enter, [0, 1], [0.96, 1]);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "0 140px",
        opacity: Math.min(enter, fadeOut),
        transform: `translateY(${y}px) scale(${scale})`,
        fontFamily: FONT_SANS,
      }}
    >
      {/* Logo COMPLETAMENTE SUELTO sin caja ni fondo ni borde */}
      {showLogo && (
        <Img
          src={staticFile("logosolomycrm.png")}
          style={{
            height: 92,
            width: "auto",
            objectFit: "contain",
            marginBottom: 24,
          }}
        />
      )}

      {eyebrow && (
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 15,
            fontWeight: 800,
            textTransform: "uppercase",
            letterSpacing: "0.18em",
            color: "#2563EB",
            marginBottom: 14,
          }}
        >
          {eyebrow}
        </div>
      )}

      <h1
        style={{
          margin: 0,
          fontSize: 78,
          fontWeight: 900,
          letterSpacing: "-0.04em",
          lineHeight: 1.04,
          color: "#0F172A",
          maxWidth: 1360,
        }}
      >
        {headline}{" "}
        {highlight && <span style={{ color: "#2563EB" }}>{highlight}</span>}
      </h1>

      {subtitle && (
        <p
          style={{
            margin: "18px 0 0",
            fontSize: 26,
            fontWeight: 500,
            color: "#475569",
            maxWidth: 920,
            lineHeight: 1.38,
          }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};

/**
 * Etiqueta discreta clara en la parte inferior del encuadre (sin tapar la UI)
 */
export const CleanLightCaption: React.FC<{
  label: string;
  localFrame: number;
  duration: number;
}> = ({ label, localFrame, duration }) => {
  const opacity = Math.min(
    interpolate(localFrame, [0, 6], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    interpolate(localFrame, [duration - 6, duration], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
  );

  return (
    <div
      style={{
        position: "absolute",
        bottom: 10,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        opacity,
        zIndex: 80,
      }}
    >
      <div
        style={{
          padding: "5px 18px",
          borderRadius: 999,
          backgroundColor: "#0F172A",
          color: "#FFFFFF",
          fontSize: 14,
          fontWeight: 700,
          letterSpacing: "-0.01em",
          fontFamily: FONT_SANS,
          boxShadow: "0 6px 18px rgba(15, 23, 42, 0.2)",
        }}
      >
        {label}
      </div>
    </div>
  );
};

/**
 * Cursor limpio y ágil (coordenadas 1920×1080)
 */
export interface SimpleCursorPoint {
  frame: number;
  x: number;
  y: number;
}

export const CleanCursor: React.FC<{
  frame: number;
  points: SimpleCursorPoint[];
  clicks?: number[];
}> = ({ frame, points, clicks = [] }) => {
  if (points.length === 0) return null;

  let x = points[0].x;
  let y = points[0].y;

  if (frame >= points[points.length - 1].frame) {
    x = points[points.length - 1].x;
    y = points[points.length - 1].y;
  } else {
    for (let i = 0; i < points.length - 1; i++) {
      const a = points[i];
      const b = points[i + 1];
      if (frame >= a.frame && frame <= b.frame) {
        const span = Math.max(1, b.frame - a.frame);
        const t = Easing.bezier(0.22, 1, 0.36, 1)((frame - a.frame) / span);
        x = a.x + (b.x - a.x) * t;
        y = a.y + (b.y - a.y) * t;
        break;
      }
    }
  }

  let scale = 1;
  for (const cf of clicks) {
    if (frame >= cf - 2 && frame <= cf + 5) {
      scale =
        frame <= cf
          ? interpolate(frame, [cf - 2, cf], [1, 0.82])
          : interpolate(frame, [cf, cf + 5], [0.82, 1]);
    }
  }

  return (
    <div style={{ position: "absolute", left: x, top: y, zIndex: 120, pointerEvents: "none" }}>
      {clicks.map((cf) => {
        if (frame < cf || frame > cf + 14) return null;
        const p = (frame - cf) / 14;
        const r = interpolate(p, [0, 1], [6, 36]);
        const op = interpolate(p, [0, 1], [0.75, 0]);
        return (
          <div
            key={cf}
            style={{
              position: "absolute",
              left: -r,
              top: -r,
              width: r * 2,
              height: r * 2,
              borderRadius: "50%",
              border: "2.5px solid #2563EB",
              backgroundColor: "rgba(37,99,235,0.16)",
              opacity: op,
            }}
          />
        );
      })}

      <svg
        width="30"
        height="34"
        viewBox="0 0 28 32"
        fill="none"
        style={{
          display: "block",
          transform: `scale(${scale}) translate(-2px, -2px)`,
          transformOrigin: "0 0",
          filter: "drop-shadow(0 5px 10px rgba(15, 23, 42, 0.28))",
        }}
      >
        <path
          d="M2.5 2.5L11.2 27.5L15.1 17.6L25 13.7L2.5 2.5Z"
          fill="#0F172A"
          stroke="#FFFFFF"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};
