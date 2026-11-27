import React from "react";
import { Easing, interpolate } from "remotion";
import { CursorKeyframe } from "../../timeline.config";
import { COLORS } from "../../theme";

interface BezierCursorProps {
  frame: number;
  waypoints: CursorKeyframe[];
  clicks: number[];
  visibleUntilFrame?: number;
  accentColor?: string;
}

/**
 * Cursor sintético estilo Screen Studio:
 * - Movimiento por curvas cuadráticas/cúbicas Bézier (nunca lineal)
 * - Inclinación dinámica por velocidad y al arrastrar tarjetas (dragging)
 * - Compresión elástica + doble onda ripple en cada clic
 */
export const BezierCursor: React.FC<BezierCursorProps> = ({
  frame,
  waypoints,
  clicks,
  visibleUntilFrame = 1785,
  accentColor = COLORS.BRAND_BLUE,
}) => {
  if (waypoints.length === 0 || frame > visibleUntilFrame) return null;

  let x = waypoints[0].x;
  let y = waypoints[0].y;
  let isDragging = Boolean(waypoints[0].dragging);
  let velocityX = 0;

  if (frame >= waypoints[waypoints.length - 1].frame) {
    const last = waypoints[waypoints.length - 1];
    x = last.x;
    y = last.y;
    isDragging = Boolean(last.dragging);
  } else {
    for (let i = 0; i < waypoints.length - 1; i++) {
      const a = waypoints[i];
      const b = waypoints[i + 1];
      if (frame >= a.frame && frame <= b.frame) {
        const span = Math.max(1, b.frame - a.frame);
        const rawT = (frame - a.frame) / span;
        const t = Easing.bezier(0.22, 1, 0.36, 1)(rawT);

        // Punto de control Bézier perpendicular para trayectoria humana orgánica
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.hypot(dx, dy);
        const curveSign = i % 2 === 0 ? 1 : -1;
        const ctrlOffset = dist > 30 ? Math.min(52, dist * 0.14) * curveSign : 0;
        const cx = (a.x + b.x) / 2 - (dy / (dist || 1)) * ctrlOffset;
        const cy = (a.y + b.y) / 2 + (dx / (dist || 1)) * ctrlOffset;

        const u = 1 - t;
        x = u * u * a.x + 2 * u * t * cx + t * t * b.x;
        y = u * u * a.y + 2 * u * t * cy + t * t * b.y;
        isDragging = Boolean(a.dragging || b.dragging);
        velocityX = dx / span;
        break;
      }
    }
  }

  const opacity = interpolate(
    frame,
    [0, 12, visibleUntilFrame - 12, visibleUntilFrame],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Compresión al hacer clic o mantener arrastrando
  let pressScale = isDragging ? 0.92 : 1;
  for (const cf of clicks) {
    if (frame >= cf - 3 && frame <= cf + 9) {
      pressScale =
        frame <= cf
          ? interpolate(frame, [cf - 3, cf], [1, 0.8])
          : interpolate(frame, [cf, cf + 9], [0.8, 1]);
    }
  }

  const baseTilt = isDragging ? -14 : -4;
  const tiltDeg = Math.max(-22, Math.min(12, baseTilt + velocityX * 0.32));

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        zIndex: 120,
        pointerEvents: "none",
        opacity,
        willChange: "transform, opacity",
      }}
    >
      {/* Ondas Ripple en cada clic */}
      {clicks.map((cf) => {
        if (frame < cf || frame > cf + 28) return null;
        const p = (frame - cf) / 28;
        const r = interpolate(p, [0, 1], [6, 56]);
        const rOp = interpolate(p, [0, 0.2, 1], [0.85, 0.55, 0]);
        return (
          <div
            key={`rip-${cf}`}
            style={{
              position: "absolute",
              left: -r,
              top: -r,
              width: r * 2,
              height: r * 2,
              borderRadius: "50%",
              border: `2.5px solid ${accentColor}`,
              backgroundColor: `${accentColor}24`,
              opacity: rOp,
            }}
          />
        );
      })}

      {/* Halo sutil mientras arrastra una tarjeta */}
      {isDragging && (
        <div
          style={{
            position: "absolute",
            left: -18,
            top: -18,
            width: 36,
            height: 36,
            borderRadius: "50%",
            backgroundColor: `${accentColor}2E`,
            border: `1.5px solid ${accentColor}`,
          }}
        />
      )}

      {/* Puntero vectorial de alta nitidez */}
      <div
        style={{
          transform: `scale(${pressScale}) rotate(${tiltDeg}deg)`,
          transformOrigin: "0 0",
          filter: isDragging
            ? "drop-shadow(0 14px 22px rgba(15, 23, 42, 0.42))"
            : "drop-shadow(0 8px 14px rgba(15, 23, 42, 0.32))",
        }}
      >
        <svg
          width="34"
          height="38"
          viewBox="0 0 28 32"
          fill="none"
          style={{ display: "block", transform: "translate(-2px, -2px)" }}
        >
          <path
            d="M2.5 2.5L11.2 27.5L15.1 17.6L25 13.7L2.5 2.5Z"
            fill="#0F172A"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
  );
};
