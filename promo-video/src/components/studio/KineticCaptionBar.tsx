import React from "react";
import { interpolate, spring, useVideoConfig } from "remotion";
import { FONT_MONO, FONT_SANS } from "../../theme";
import { SceneConfig } from "../../timeline.config";

interface KineticCaptionBarProps {
  frame: number;
  activeScene: SceneConfig;
  aspect: "landscape" | "vertical";
  hideAfterFrame?: number;
}

/**
 * Barra flotante de subtítulos cinéticos de apoyo (estilo Screen Studio / Linear).
 * En 16:9 se ubica en la franja inferior limpia; en 9:16 se ubica en la zona segura superior
 * para no chocar con la botonera/descripción de Reels, TikTok o Meta Ads.
 */
export const KineticCaptionBar: React.FC<KineticCaptionBarProps> = ({
  frame,
  activeScene,
  aspect,
  hideAfterFrame = 1790,
}) => {
  const { fps } = useVideoConfig();

  if (frame >= hideAfterFrame) return null;

  const localFrame = Math.max(0, frame - activeScene.startFrame);
  const sceneSpan = activeScene.endFrame - activeScene.startFrame;

  const enter = spring({
    frame: localFrame,
    fps,
    config: { damping: 22, stiffness: 220, mass: 0.75 },
  });

  const exitOpacity = interpolate(
    localFrame,
    [sceneSpan - 10, sceneSpan],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const translateY = interpolate(enter, [0, 1], [aspect === "vertical" ? -28 : 28, 0]);
  const opacity = Math.min(
    interpolate(localFrame, [0, 8], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
    exitOpacity
  );

  const isVertical = aspect === "vertical";

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        ...(isVertical ? { top: 150 } : { bottom: 30 }),
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        zIndex: 150,
        padding: "0 36px",
      }}
    >
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          flexDirection: isVertical ? "column" : "row",
          gap: isVertical ? 8 : 16,
          padding: isVertical ? "18px 30px" : "13px 26px",
          borderRadius: isVertical ? 26 : 999,
          backgroundColor: "rgba(9, 13, 24, 0.86)",
          border: "1px solid rgba(255, 255, 255, 0.14)",
          boxShadow:
            "0 22px 50px rgba(0, 0, 0, 0.50), 0 0 0 1px rgba(255, 255, 255, 0.05)",
          backdropFilter: "blur(16px)",
          transform: `translateY(${translateY}px)`,
          opacity,
          fontFamily: FONT_SANS,
          textAlign: "center",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span
            style={{
              width: 11,
              height: 11,
              borderRadius: "50%",
              backgroundColor: activeScene.accentColor,
              boxShadow: `0 0 14px ${activeScene.accentColor}`,
              flexShrink: 0,
            }}
          />
          <span
            style={{
              fontSize: isVertical ? 34 : 23,
              fontWeight: 800,
              letterSpacing: "-0.025em",
              color: "#FFFFFF",
              lineHeight: 1.15,
            }}
          >
            {activeScene.captionPrimary}
          </span>
        </div>

        {activeScene.captionSecondary && (
          <>
            {!isVertical && (
              <span
                style={{
                  width: 1,
                  height: 18,
                  backgroundColor: "rgba(148, 163, 184, 0.35)",
                }}
              />
            )}
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: isVertical ? 20 : 15,
                fontWeight: 600,
                color: activeScene.accentColor,
                letterSpacing: "-0.01em",
              }}
            >
              {activeScene.captionSecondary}
            </span>
          </>
        )}
      </div>
    </div>
  );
};
