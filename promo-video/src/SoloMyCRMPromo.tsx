import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CRM_THEMES, CrmThemeTokens, FONT_SANS, TOTAL_FRAMES } from "./theme";
import {
  AUDIO_FILES,
  CAMERA_KEYFRAMES,
  CHOREO,
  CURSOR_TIMELINE,
  SCENES,
  SFX_CUES,
  SceneConfig,
} from "./timeline.config";
import { FilmGrainOverlay } from "./components/MotionPrimitives";
import { AmbientBackdrop } from "./components/studio/AmbientBackdrop";
import { AutoZoomCamera } from "./components/studio/AutoZoomCamera";
import { BezierCursor } from "./components/studio/BezierCursor";
import { KineticCaptionBar } from "./components/studio/KineticCaptionBar";
import { Scene1Intro } from "./scenes/Scene1Intro";
import { Scene2Kanban } from "./scenes/Scene2Kanban";
import { Scene3WhatsApp } from "./scenes/Scene3WhatsApp";
import { Scene4ModulosCalendario } from "./scenes/Scene4ModulosCalendario";
import { Scene5DashboardTemas } from "./scenes/Scene5DashboardTemas";
import { Scene6MobileCTA } from "./scenes/Scene6MobileCTA";

export type SoloMyCRMPromoProps = {
  aspect?: "landscape" | "vertical";
};

function getActiveScene(frame: number): SceneConfig {
  const list = Object.values(SCENES);
  for (const s of list) {
    if (frame >= s.startFrame && frame < s.endFrame) {
      return s;
    }
  }
  return SCENES.scene6MobileCTA;
}

function getActiveDashboardTheme(frame: number): CrmThemeTokens {
  let chosen = CRM_THEMES.blue;
  for (const beat of CHOREO.themeBeats) {
    if (frame >= beat.frame) {
      chosen = CRM_THEMES[beat.themeId] ?? CRM_THEMES.blue;
    }
  }
  return chosen;
}

export const SoloMyCRMPromo: React.FC<SoloMyCRMPromoProps> = ({
  aspect = "landscape",
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const activeScene = getActiveScene(frame);
  const inScene5 =
    frame >= SCENES.scene5DashboardTemas.startFrame &&
    frame < SCENES.scene5DashboardTemas.endFrame;
  const activeTheme = inScene5 ? getActiveDashboardTheme(frame) : CRM_THEMES.blue;

  const cameraTargets =
    aspect === "vertical"
      ? CAMERA_KEYFRAMES.vertical
      : CAMERA_KEYFRAMES.landscape;

  // Volumen de música con fade-in y fade-out suave para loop limpio en WebHero
  const musicVolume = interpolate(
    frame,
    [0, 24, TOTAL_FRAMES - 45, TOTAL_FRAMES],
    [0, 0.52, 0.52, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#070B14",
        fontFamily: FONT_SANS,
        overflow: "hidden",
      }}
    >
      {/* 1. Pista Musical Instrumental + Cues de Efectos de Sonido (CERO VOZ EN OFF) */}
      <Audio src={staticFile(AUDIO_FILES.bgBeat)} volume={musicVolume} />

      {SFX_CUES.map((cue, idx) => (
        <Sequence
          key={`${cue.sfx}-${cue.frame}-${idx}`}
          from={cue.frame}
          durationInFrames={90}
        >
          <Audio src={staticFile(AUDIO_FILES[cue.sfx])} volume={cue.volume ?? 0.7} />
        </Sequence>
      ))}

      {/* 2. Fondo Ambiental Dinámico Estilo Screen Studio */}
      <AmbientBackdrop
        frame={frame}
        glowA={inScene5 ? activeTheme.ambientGlowA : activeScene.accentColor}
        glowB={inScene5 ? activeTheme.ambientGlowB : "#1D4ED8"}
      />

      {/* 3. Escenario Virtual 1920×1080 gobernado por AutoZoomCamera */}
      <AutoZoomCamera frame={frame} keyframes={cameraTargets} aspect={aspect}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {frame < SCENES.scene2Kanban.startFrame && (
            <Scene1Intro frame={frame} />
          )}

          {frame >= SCENES.scene2Kanban.startFrame &&
            frame < SCENES.scene3WhatsApp.startFrame && (
              <Scene2Kanban frame={frame} />
            )}

          {frame >= SCENES.scene3WhatsApp.startFrame &&
            frame < SCENES.scene4ModulosCalendario.startFrame && (
              <Scene3WhatsApp frame={frame} />
            )}

          {frame >= SCENES.scene4ModulosCalendario.startFrame &&
            frame < SCENES.scene5DashboardTemas.startFrame && (
              <Scene4ModulosCalendario frame={frame} />
            )}

          {frame >= SCENES.scene5DashboardTemas.startFrame &&
            frame < SCENES.scene6MobileCTA.startFrame && (
              <Scene5DashboardTemas frame={frame} activeTheme={activeTheme} />
            )}

          {frame >= SCENES.scene6MobileCTA.startFrame && (
            <Scene6MobileCTA frame={frame} />
          )}
        </div>

        {/* Cursor Sintético con Curvas Bézier, Ripples e Inclinación de Drag */}
        <BezierCursor
          frame={frame}
          waypoints={CURSOR_TIMELINE.waypoints}
          clicks={CURSOR_TIMELINE.clicks}
          visibleUntilFrame={CHOREO.outroLockupStart - 4}
          accentColor={activeScene.accentColor}
        />
      </AutoZoomCamera>

      {/* 4. Tipografía de Apoyo (Kinetic Captions) en Zona Segura */}
      <KineticCaptionBar
        frame={frame}
        activeScene={activeScene}
        aspect={aspect}
        hideAfterFrame={CHOREO.outroLockupStart}
      />

      {/* 5. Barra de progreso minimalista inferior (ideal para reproducción silenciosa en web) */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: aspect === "vertical" ? 6 : 4,
          backgroundColor: "rgba(255, 255, 255, 0.08)",
          zIndex: 180,
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${(frame / durationInFrames) * 100}%`,
            background: `linear-gradient(90deg, #3B82F6, ${activeScene.accentColor})`,
          }}
        />
      </div>

      {/* 6. Grano Fílmico Sutil */}
      <FilmGrainOverlay />
    </AbsoluteFill>
  );
};
