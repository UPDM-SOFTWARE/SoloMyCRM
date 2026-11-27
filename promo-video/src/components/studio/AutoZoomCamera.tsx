import React from "react";
import { spring, useVideoConfig } from "remotion";
import { SmartCameraTarget } from "../../timeline.config";
import { HEIGHT, WIDTH } from "../../theme";

interface AutoZoomCameraProps {
  frame: number;
  keyframes: SmartCameraTarget[];
  aspect: "landscape" | "vertical";
  children: React.ReactNode;
}

/**
 * Cámara inteligente estilo Screen Studio.
 * Interpola entre objetivos (scale, focusX, focusY) usando curvas spring suaves
 * y re-encuadra el escenario virtual 1920×1080 tanto en 16:9 como en 9:16 (safe-zone).
 */
export const AutoZoomCamera: React.FC<AutoZoomCameraProps> = ({
  frame,
  keyframes,
  aspect,
  children,
}) => {
  const { fps, width: viewportW, height: viewportH } = useVideoConfig();

  let scale = keyframes[0]?.scale ?? 1;
  let focusX = keyframes[0]?.focusX ?? WIDTH / 2;
  let focusY = keyframes[0]?.focusY ?? HEIGHT / 2;

  for (let i = 1; i < keyframes.length; i++) {
    const prev = keyframes[i - 1];
    const curr = keyframes[i];
    if (frame >= prev.frame) {
      const p = spring({
        frame: Math.max(0, frame - prev.frame),
        fps,
        durationInFrames: Math.max(18, curr.frame - prev.frame),
        config: {
          damping: 24,
          stiffness: 130,
          mass: 0.9,
        },
      });
      scale = prev.scale + (curr.scale - prev.scale) * p;
      focusX = prev.focusX + (curr.focusX - prev.focusX) * p;
      focusY = prev.focusY + (curr.focusY - prev.focusY) * p;
    }
  }

  // Ligera respiración flotante para que ninguna toma se sienta congelada
  const subtleFloatX = Math.sin(frame * 0.028) * 4;
  const subtleFloatY = Math.cos(frame * 0.022) * 3;

  // En vertical 9:16 aplicamos un factor base para que la interfaz llene bien la zona segura central
  const baseFit = aspect === "vertical" ? 0.88 : 1;
  const finalScale = scale * baseFit;

  const centerOffsetX = viewportW / 2 - (focusX + subtleFloatX) * finalScale;
  const centerOffsetY =
    viewportH / 2 -
    (focusY + subtleFloatY) * finalScale +
    (aspect === "vertical" ? 30 : -14);

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        width: WIDTH,
        height: HEIGHT,
        transformOrigin: "0 0",
        transform: `translate3d(${centerOffsetX}px, ${centerOffsetY}px, 0) scale(${finalScale})`,
        willChange: "transform",
      }}
    >
      {children}
    </div>
  );
};
