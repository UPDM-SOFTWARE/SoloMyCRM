import React from "react";
import { AbsoluteFill, interpolate } from "remotion";

interface AmbientBackdropProps {
  frame: number;
  glowA: string;
  glowB: string;
}

/**
 * Fondo de estudio estilo Screen Studio con degradado dinámico suave y rejilla sutil.
 */
export const AmbientBackdrop: React.FC<AmbientBackdropProps> = ({
  frame,
  glowA,
  glowB,
}) => {
  const driftX = Math.sin(frame * 0.018) * 90;
  const driftY = Math.cos(frame * 0.014) * 55;
  const driftX2 = Math.cos(frame * 0.015) * -110;
  const pulse = interpolate(Math.sin(frame * 0.03), [-1, 1], [0.26, 0.38]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#070B14",
        overflow: "hidden",
        pointerEvents: "none",
      }}
    >
      {/* Orbe de luz principal */}
      <div
        style={{
          position: "absolute",
          width: 1200,
          height: 1200,
          left: "12%",
          top: "-18%",
          borderRadius: "50%",
          background: `radial-gradient(circle, ${glowA} 0%, transparent 68%)`,
          opacity: pulse,
          transform: `translate3d(${driftX}px, ${driftY}px, 0)`,
          filter: "blur(70px)",
          transition: "background 0.25s ease",
        }}
      />

      {/* Orbe de luz secundario */}
      <div
        style={{
          position: "absolute",
          width: 1100,
          height: 1100,
          right: "6%",
          bottom: "-22%",
          borderRadius: "50%",
          background: `radial-gradient(circle, ${glowB} 0%, transparent 68%)`,
          opacity: pulse * 0.9,
          transform: `translate3d(${driftX2}px, ${-driftY}px, 0)`,
          filter: "blur(80px)",
          transition: "background 0.25s ease",
        }}
      />

      {/* Micro-retícula arquitectónica */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(rgba(148, 163, 184, 0.14) 1px, transparent 1px)",
          backgroundSize: "34px 34px",
          opacity: 0.55,
        }}
      />

      {/* Viñeta cinematográfica suave */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 50%, transparent 55%, rgba(3, 6, 14, 0.65) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};
