import React from "react";
import { Easing, interpolate, spring, useVideoConfig } from "remotion";
import { COLORS, FONT_MONO, FONT_SANS } from "../theme";

/* -------------------------------------------------------------------------- */
/* 1. Tipografía Cinética                                                     */
/* -------------------------------------------------------------------------- */

interface KineticLineProps {
  children: React.ReactNode;
  frame: number;
  startFrame: number;
  distance?: number;
  style?: React.CSSProperties;
}

export const KineticLine: React.FC<KineticLineProps> = ({
  children,
  frame,
  startFrame,
  distance = 80,
  style,
}) => {
  const { fps } = useVideoConfig();
  const progress = spring({
    frame: Math.max(0, frame - startFrame),
    fps,
    config: { damping: 22, stiffness: 210, mass: 0.8 },
  });

  const translateY = interpolate(progress, [0, 1], [distance, 0]);
  const opacity = interpolate(frame, [startFrame, startFrame + 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        overflow: "hidden",
        display: "block",
        paddingBottom: "0.18em",
        marginBottom: "-0.18em",
        ...style,
      }}
    >
      <div
        style={{
          transform: `translateY(${translateY}px)`,
          opacity,
          willChange: "transform, opacity",
        }}
      >
        {children}
      </div>
    </div>
  );
};

interface KineticWordsProps {
  words: Array<{
    text: string;
    color?: string;
    style?: React.CSSProperties;
  }>;
  frame: number;
  startFrame: number;
  stagger?: number;
  gap?: string | number;
  style?: React.CSSProperties;
}

export const KineticWords: React.FC<KineticWordsProps> = ({
  words,
  frame,
  startFrame,
  stagger = 4,
  gap = "0.26em",
  style,
}) => {
  const { fps } = useVideoConfig();

  return (
    <div
      style={{
        display: "inline-flex",
        flexWrap: "wrap",
        justifyContent: "center",
        columnGap: gap,
        rowGap: "0.08em",
        ...style,
      }}
    >
      {words.map((word, i) => {
        const wStart = startFrame + i * stagger;
        const p = spring({
          frame: Math.max(0, frame - wStart),
          fps,
          config: { damping: 22, stiffness: 230, mass: 0.78 },
        });
        const y = interpolate(p, [0, 1], [72, 0]);
        const op = interpolate(frame, [wStart, wStart + 6], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        return (
          <span
            key={`${word.text}-${i}`}
            style={{
              display: "inline-block",
              overflow: "hidden",
              verticalAlign: "bottom",
              paddingBottom: "0.08em",
              marginBottom: "-0.08em",
            }}
          >
            <span
              style={{
                display: "inline-block",
                transform: `translateY(${y}px)`,
                opacity: op,
                color: word.color,
                ...word.style,
              }}
            >
              {word.text}
            </span>
          </span>
        );
      })}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 2. Cursor de Estudio con Trayectoria Curva y Ondas de Clic                 */
/* -------------------------------------------------------------------------- */

export interface CursorWaypoint {
  frame: number;
  x: number;
  y: number;
}

interface StudioCursorProps {
  frame: number;
  waypoints: CursorWaypoint[];
  clickFrames?: number[];
  enterFrame?: number;
  exitFrame?: number;
  rippleColor?: string;
  scale?: number;
}

export const StudioCursor: React.FC<StudioCursorProps> = ({
  frame,
  waypoints,
  clickFrames = [],
  enterFrame = 0,
  exitFrame = 9999,
  rippleColor = COLORS.BRAND_BLUE,
  scale = 1,
}) => {
  if (waypoints.length === 0 || frame < enterFrame || frame > exitFrame) {
    return null;
  }

  let x = waypoints[0].x;
  let y = waypoints[0].y;

  if (frame >= waypoints[waypoints.length - 1].frame) {
    x = waypoints[waypoints.length - 1].x;
    y = waypoints[waypoints.length - 1].y;
  } else {
    for (let i = 0; i < waypoints.length - 1; i++) {
      const a = waypoints[i];
      const b = waypoints[i + 1];
      if (frame >= a.frame && frame <= b.frame) {
        const span = Math.max(1, b.frame - a.frame);
        const t = (frame - a.frame) / span;
        const eased = Easing.bezier(0.22, 1, 0.36, 1)(t);
        const dist = Math.hypot(b.x - a.x, b.y - a.y);
        const arc = dist > 40 ? Math.sin(Math.PI * t) * Math.min(18, dist * 0.04) : 0;
        x = a.x + (b.x - a.x) * eased;
        y = a.y + (b.y - a.y) * eased + arc;
        break;
      }
    }
  }

  const enterOpacity = interpolate(frame, [enterFrame, enterFrame + 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const exitOpacity = interpolate(frame, [exitFrame - 8, exitFrame], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const opacity = Math.min(enterOpacity, exitOpacity);

  let pressScale = 1;
  for (const cf of clickFrames) {
    if (frame >= cf - 3 && frame <= cf + 8) {
      if (frame <= cf) {
        pressScale = interpolate(frame, [cf - 3, cf], [1, 0.82], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
      } else {
        pressScale = interpolate(frame, [cf, cf + 8], [0.82, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
      }
    }
  }

  let tiltDeg = -4;
  for (let i = 0; i < waypoints.length - 1; i++) {
    const a = waypoints[i];
    const b = waypoints[i + 1];
    if (frame >= a.frame && frame <= b.frame && b.frame > a.frame) {
      const dx = (b.x - a.x) / (b.frame - a.frame);
      tiltDeg = Math.max(-14, Math.min(8, -4 + dx * 0.25));
      break;
    }
  }

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        pointerEvents: "none",
        zIndex: 60,
        opacity,
        willChange: "transform, opacity",
      }}
    >
      {clickFrames.map((cf) => {
        if (frame < cf || frame > cf + 26) return null;
        const p = (frame - cf) / 26;
        const r = interpolate(p, [0, 1], [6, 54]);
        const rOp = interpolate(p, [0, 0.2, 1], [0.75, 0.55, 0]);
        return (
          <div
            key={`ripple-${cf}`}
            style={{
              position: "absolute",
              left: -r,
              top: -r,
              width: r * 2,
              height: r * 2,
              borderRadius: "9999px",
              border: `2.5px solid ${rippleColor}`,
              backgroundColor: `${rippleColor}1A`,
              opacity: rOp,
            }}
          />
        );
      })}

      <div
        style={{
          transform: `scale(${scale * pressScale}) rotate(${tiltDeg}deg)`,
          transformOrigin: "0 0",
          filter: "drop-shadow(0 8px 16px rgba(15, 23, 42, 0.28))",
        }}
      >
        <svg
          width="32"
          height="36"
          viewBox="0 0 28 32"
          fill="none"
          style={{ display: "block", transform: "translate(-2px, -2px)" }}
        >
          <path
            d="M2.5 2.5L11.2 27.5L15.1 17.6L25 13.7L2.5 2.5Z"
            fill={COLORS.INK}
            stroke={COLORS.WHITE}
            strokeWidth="2.4"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 3. Cámara Virtual (Zoom, Paneo y Enfoque Cinematográfico)                  */
/* -------------------------------------------------------------------------- */

export interface CameraKeyframe {
  frame: number;
  scale: number;
  x: number;
  y: number;
}

interface CameraRigProps {
  frame: number;
  keyframes: CameraKeyframe[];
  children: React.ReactNode;
  style?: React.CSSProperties;
}

export const CameraRig: React.FC<CameraRigProps> = ({
  frame,
  keyframes,
  children,
  style,
}) => {
  let scale = keyframes[0]?.scale ?? 1;
  let x = keyframes[0]?.x ?? 0;
  let y = keyframes[0]?.y ?? 0;

  if (keyframes.length > 0) {
    if (frame >= keyframes[keyframes.length - 1].frame) {
      const last = keyframes[keyframes.length - 1];
      scale = last.scale;
      x = last.x;
      y = last.y;
    } else {
      for (let i = 0; i < keyframes.length - 1; i++) {
        const a = keyframes[i];
        const b = keyframes[i + 1];
        if (frame >= a.frame && frame <= b.frame) {
          const span = Math.max(1, b.frame - a.frame);
          const t = (frame - a.frame) / span;
          const eased = Easing.bezier(0.22, 1, 0.36, 1)(t);
          scale = a.scale + (b.scale - a.scale) * eased;
          x = a.x + (b.x - a.x) * eased;
          y = a.y + (b.y - a.y) * eased;
          break;
        }
      }
    }
  }

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        transform: `translate3d(${x}px, ${y}px, 0) scale(${scale})`,
        transformOrigin: "center center",
        willChange: "transform",
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 4. Marco de Ventana SaaS (para mostrar pantallas del CRM)                  */
/* -------------------------------------------------------------------------- */

interface BrowserFrameProps {
  url?: string;
  title?: string;
  dark?: boolean;
  width?: number | string;
  height?: number | string;
  children: React.ReactNode;
  style?: React.CSSProperties;
}

export const BrowserFrame: React.FC<BrowserFrameProps> = ({
  url = "app.solomycrm.com/dashboard",
  title = "SoloMyCRM",
  dark = false,
  width = 1360,
  height = 780,
  children,
  style,
}) => {
  return (
    <div
      style={{
        width,
        height,
        borderRadius: 20,
        overflow: "hidden",
        backgroundColor: dark ? COLORS.BG_DARK_SURFACE : COLORS.BG_CARD,
        border: dark
          ? `1px solid ${COLORS.BG_DARK_BORDER}`
          : "1px solid rgba(15, 23, 42, 0.10)",
        boxShadow: dark
          ? "0 36px 90px rgba(0, 0, 0, 0.55), 0 0 0 1px rgba(255,255,255,0.04)"
          : "0 30px 80px rgba(15, 23, 42, 0.16), 0 4px 16px rgba(15, 23, 42, 0.06)",
        display: "flex",
        flexDirection: "column",
        fontFamily: FONT_SANS,
        ...style,
      }}
    >
      {/* Barra superior estilo macOS */}
      <div
        style={{
          height: 44,
          padding: "0 18px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          backgroundColor: dark ? "#0F172A" : "#F8FAFC",
          borderBottom: dark
            ? `1px solid ${COLORS.BG_DARK_BORDER}`
            : "1px solid rgba(15, 23, 42, 0.08)",
          flexShrink: 0,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8, width: 120 }}>
          <span style={{ width: 12, height: 12, borderRadius: 99, backgroundColor: "#EF4444" }} />
          <span style={{ width: 12, height: 12, borderRadius: 99, backgroundColor: "#F59E0B" }} />
          <span style={{ width: 12, height: 12, borderRadius: 99, backgroundColor: "#22C55E" }} />
        </div>

        <div
          style={{
            padding: "5px 18px",
            borderRadius: 8,
            backgroundColor: dark ? "rgba(255,255,255,0.05)" : "#EFF3F8",
            color: dark ? COLORS.TEXT_LIGHT_MUTED : COLORS.INK_SUBTLE,
            fontFamily: FONT_MONO,
            fontSize: 13,
            fontWeight: 500,
            letterSpacing: "-0.01em",
          }}
        >
          {url}
        </div>

        <div
          style={{
            width: 120,
            textAlign: "right",
            fontSize: 12,
            fontWeight: 600,
            color: dark ? COLORS.TEXT_LIGHT_MUTED : COLORS.INK_SUBTLE,
          }}
        >
          {title}
        </div>
      </div>

      {/* Contenido de la pantalla */}
      <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>
        {children}
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 5. Tarjeta KPI Animada (Contador + Badge de Tendencia)                     */
/* -------------------------------------------------------------------------- */

interface FloatingMetricCardProps {
  frame: number;
  startFrame: number;
  label: string;
  targetValue: number;
  prefix?: string;
  suffix?: string;
  trend?: string;
  accentColor?: string;
  dark?: boolean;
  style?: React.CSSProperties;
}

export const FloatingMetricCard: React.FC<FloatingMetricCardProps> = ({
  frame,
  startFrame,
  label,
  targetValue,
  prefix = "",
  suffix = "",
  trend,
  accentColor = COLORS.BRAND_BLUE,
  dark = false,
  style,
}) => {
  const { fps } = useVideoConfig();
  const enter = spring({
    frame: Math.max(0, frame - startFrame),
    fps,
    config: { damping: 20, stiffness: 200, mass: 0.85 },
  });

  const countProgress = interpolate(frame, [startFrame + 6, startFrame + 50], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const currentValue = Math.round(targetValue * countProgress);
  const formattedValue = currentValue.toLocaleString("es-MX");

  return (
    <div
      style={{
        padding: "20px 24px",
        borderRadius: 18,
        backgroundColor: dark ? COLORS.BG_DARK_SURFACE : COLORS.WHITE,
        border: dark
          ? `1px solid ${COLORS.BG_DARK_BORDER}`
          : "1px solid rgba(15, 23, 42, 0.08)",
        boxShadow: dark
          ? "0 20px 50px rgba(0,0,0,0.45)"
          : "0 18px 40px rgba(15, 23, 42, 0.10)",
        transform: `translateY(${interpolate(enter, [0, 1], [32, 0])}px) scale(${interpolate(
          enter,
          [0, 1],
          [0.94, 1]
        )})`,
        opacity: interpolate(frame, [startFrame, startFrame + 10], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
        minWidth: 250,
        fontFamily: FONT_SANS,
        ...style,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 10,
        }}
      >
        <span
          style={{
            fontSize: 14,
            fontWeight: 600,
            color: dark ? COLORS.TEXT_LIGHT_MUTED : COLORS.INK_SUBTLE,
          }}
        >
          {label}
        </span>
        <span
          style={{
            width: 10,
            height: 10,
            borderRadius: 99,
            backgroundColor: accentColor,
            boxShadow: `0 0 12px ${accentColor}`,
          }}
        />
      </div>

      <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
        <span
          style={{
            fontSize: 38,
            fontWeight: 800,
            letterSpacing: "-0.03em",
            color: dark ? COLORS.TEXT_LIGHT : COLORS.INK,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {prefix}
          {formattedValue}
          {suffix}
        </span>

        {trend && (
          <span
            style={{
              fontSize: 13,
              fontWeight: 700,
              padding: "4px 10px",
              borderRadius: 999,
              backgroundColor: `${COLORS.BRAND_EMERALD}22`,
              color: dark ? "#4ADE80" : COLORS.BRAND_EMERALD,
            }}
          >
            {trend}
          </span>
        )}
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 6. Fondo de Estudio (Grid + Luz Ambiental) y Grano Fílmico                 */
/* -------------------------------------------------------------------------- */

interface GridBackdropProps {
  dark?: boolean;
  accentColor?: string;
}

export const GridBackdrop: React.FC<GridBackdropProps> = ({
  dark = true,
  accentColor = COLORS.BRAND_BLUE,
}) => {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: dark ? COLORS.BG_DARK : COLORS.BG_CANVAS,
        backgroundImage: dark
          ? `radial-gradient(circle at 50% 0%, ${accentColor}26, transparent 58%), radial-gradient(rgba(148, 163, 184, 0.16) 1px, transparent 1px)`
          : `radial-gradient(circle at 50% 0%, ${accentColor}16, transparent 58%), radial-gradient(rgba(15, 23, 42, 0.10) 1px, transparent 1px)`,
        backgroundSize: "100% 100%, 36px 36px",
        pointerEvents: "none",
      }}
    />
  );
};

export const FilmGrainOverlay: React.FC = () => {
  return (
    <svg
      width="100%"
      height="100%"
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        opacity: 0.025,
        zIndex: 90,
        mixBlendMode: "overlay",
      }}
    >
      <filter id="solomycrm-studio-grain">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.82"
          numOctaves="3"
          stitchTiles="stitch"
        />
      </filter>
      <rect width="100%" height="100%" filter="url(#solomycrm-studio-grain)" />
    </svg>
  );
};
