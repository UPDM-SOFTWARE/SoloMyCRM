import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { COLORS, FONT_MONO, FONT_SANS } from "../theme";
import {
  BrowserFrame,
  CameraRig,
  FilmGrainOverlay,
  FloatingMetricCard,
  GridBackdrop,
  KineticLine,
  KineticWords,
  StudioCursor,
} from "../components";

/**
 * Laboratorio Visual de SoloMyCRM.
 * Composición de prueba para inspeccionar y calibrar las herramientas visuales
 * (tipografía cinética, cámara virtual, marco SaaS, tarjetas KPI y cursor de estudio)
 * antes de ensamblar las escenas del video final.
 */
export const ToolkitShowcase: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.BG_DARK,
        fontFamily: FONT_SANS,
        overflow: "hidden"
      }}
    >
      <GridBackdrop dark accentColor={COLORS.BRAND_BLUE} />

      <CameraRig
        frame={frame}
        keyframes={[
          { frame: 0, scale: 1, x: 0, y: 0 },
          { frame: 150, scale: 1, x: 0, y: 0 },
          { frame: 215, scale: 1.14, x: -70, y: -35 },
          { frame: 270, scale: 1.14, x: -70, y: -35 },
          { frame: 300, scale: 1, x: 0, y: 0 },
        ]}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 36,
            padding: 64,
          }}
        >
          {/* Encabezado con Logo y Tipografía Cinética */}
          <div style={{ textAlign: "center" }}>
            <KineticLine frame={frame} startFrame={6} distance={40}>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 12,
                  padding: "8px 18px",
                  borderRadius: 999,
                  backgroundColor: "rgba(37, 99, 235, 0.14)",
                  border: "1px solid rgba(96, 165, 250, 0.30)",
                  marginBottom: 16,
                }}
              >
                <Img
                  src={staticFile("isotipo-solomycrm.png")}
                  style={{ width: 22, height: 22, objectFit: "contain" }}
                />
                <span
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 14,
                    fontWeight: 600,
                    color: COLORS.BRAND_BLUE_LIGHT,
                    letterSpacing: "0.04em",
                    textTransform: "uppercase",
                  }}
                >
                  Laboratorio Visual · SoloMyCRM
                </span>
              </div>
            </KineticLine>

            <KineticWords
              frame={frame}
              startFrame={18}
              stagger={4}
              style={{
                fontSize: 58,
                fontWeight: 800,
                letterSpacing: "-0.03em",
                color: COLORS.TEXT_LIGHT,
                lineHeight: 1.08,
              }}
              words={[
                { text: "Herramientas" },
                { text: "visuales" },
                { text: "listas", color: COLORS.BRAND_BLUE_LIGHT },
                { text: "para" },
                { text: "producir.", color: COLORS.BRAND_GOLD },
              ]}
            />
          </div>

          {/* Marco de Ventana SaaS con KPIs Animados */}
          <BrowserFrame
            dark
            url="app.solomycrm.com/dashboard"
            title="SoloMyCRM"
            width={1280}
            height={540}
          >
            <div
              style={{
                width: "100%",
                height: "100%",
                padding: 40,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                background:
                  "linear-gradient(160deg, rgba(17,26,46,1) 0%, rgba(11,17,32,1) 100%)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <Img
                  src={staticFile("logosolomycrm.png")}
                  style={{
                    height: 34,
                    objectFit: "contain",
                    translate: "839.8px 21.7px"
                  }}
                />
                <span
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 13,
                    color: COLORS.TEXT_LIGHT_MUTED,
                    padding: "6px 14px",
                    borderRadius: 8,
                    backgroundColor: "rgba(255,255,255,0.05)",
                    border: `1px solid ${COLORS.BG_DARK_BORDER}`,
                  }}
                >
                  Preview · 1920×1080 @ 60fps
                </span>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(3, 1fr)",
                  gap: 24,
                }}
              >
                <FloatingMetricCard
                  dark
                  frame={frame}
                  startFrame={42}
                  label="Pipeline Activo"
                  targetValue={485000}
                  prefix="$"
                  trend="+28%"
                  accentColor={COLORS.BRAND_BLUE_LIGHT}
                />
                <FloatingMetricCard
                  dark
                  frame={frame}
                  startFrame={52}
                  label="Leads Calificados"
                  targetValue={142}
                  trend="+19%"
                  accentColor={COLORS.BRAND_GOLD}
                />
                <FloatingMetricCard
                  dark
                  frame={frame}
                  startFrame={62}
                  label="Tasa de Cierre"
                  targetValue={34}
                  suffix="%"
                  trend="+6.4%"
                  accentColor={COLORS.BRAND_EMERALD}
                />
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "16px 22px",
                  borderRadius: 14,
                  backgroundColor: "rgba(255,255,255,0.03)",
                  border: `1px solid ${COLORS.BG_DARK_BORDER}`,
                }}
              >
                <span style={{ color: COLORS.TEXT_LIGHT_MUTED, fontSize: 15 }}>
                  Cada herramienta visual se construye aquí de forma modular antes de ensamblar el video final.
                </span>
                <span
                  style={{
                    padding: "10px 20px",
                    borderRadius: 10,
                    backgroundColor: COLORS.BRAND_BLUE,
                    color: COLORS.WHITE,
                    fontSize: 14,
                    fontWeight: 700,
                  }}
                >
                  Nueva Herramienta
                </span>
              </div>
            </div>
          </BrowserFrame>
        </div>

        {/* Cursor de estudio interactuando con el botón */}
        <StudioCursor
          frame={frame}
          enterFrame={95}
          exitFrame={290}
          rippleColor={COLORS.BRAND_BLUE_LIGHT}
          waypoints={[
            { frame: 95, x: 520, y: 760 },
            { frame: 145, x: 1430, y: 775 },
            { frame: 200, x: 1430, y: 775 },
            { frame: 255, x: 1120, y: 540 },
          ]}
          clickFrames={[152]}
        />
      </CameraRig>

      <FilmGrainOverlay />
    </AbsoluteFill>
  );
};
