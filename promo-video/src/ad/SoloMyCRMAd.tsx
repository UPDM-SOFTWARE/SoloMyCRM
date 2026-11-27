import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import {
  AD_FPS,
  AdKineticBeatScene,
  AdSearchHookScene,
  aSec,
} from "./AdFramework";
import {
  AdClienteDetalleLiveScene,
  AdDashboardScene,
  AdProspectosSeparadosScene,
} from "./AdCoreScenes";
import {
  AdCalendarioMeetScene,
  AdCtaOutroScene,
  AdKanbanOportunidadesScene,
} from "./AdClosingScenes";

/**
 * ANUNCIO COMERCIAL ALTA ENERGÍA (19.3s · 30 fps · 1920×1080 · 100% PANTALLA COMPLETA + BEATS KINÉTICOS):
 * - Cero ventana flotante, cero texto arriba del software
 * - Escenas kinéticas animadas de 0.8s entre cada módulo para ritmo comercial veloz
 * - Software 1:1 en pantalla completa con sidebar cerrada
 *
 *  0.0s –  2.5s (75f) : Hook Buscador — CRMs genéricos tachados → SoloMyCRM gana
 *  2.5s –  3.3s (24f) : Beat Kinético — Dashboard en vivo
 *  3.3s –  5.0s (51f) : UI Fullscreen — Dashboard 1:1 (contadores rápidos)
 *  5.0s –  5.8s (24f) : Beat Kinético — Panel Detallado 360°
 *  5.8s –  8.6s (84f) : UI Fullscreen — ClienteDetalle 1:1 (nota en vivo + scroll)
 *  8.6s –  9.4s (24f) : Beat Kinético — Oportunidades Kanban
 *  9.4s – 11.4s (60f) : UI Fullscreen — Kanban drag elástico + GANADA + confeti
 * 11.4s – 12.2s (24f) : Beat Kinético — Google Meet Automático
 * 12.2s – 14.3s (63f) : UI Fullscreen — Calendario + Correo volando + Sala Meet
 * 14.3s – 15.1s (24f) : Beat Kinético — Trabajo Colaborativo · Listas separadas
 * 15.1s – 17.3s (66f) : UI Fullscreen — Prospectos en 3 listas reales separadas (Privados / Compartidos / De Andrea)
 * 17.3s – 19.3s (60f) : CTA Outro — Logo suelto + Vende más. Sin complicarte. + Shimmer
 */
const SEGMENTS = [
  { id: "hook",        dur: aSec(2.5) }, // 75f
  { id: "beat-dash",   dur: aSec(0.8) }, // 24f
  { id: "ui-dash",     dur: aSec(1.7) }, // 51f
  { id: "beat-det",    dur: aSec(0.8) }, // 24f
  { id: "ui-det",      dur: aSec(2.8) }, // 84f
  { id: "beat-kanban", dur: aSec(0.8) }, // 24f
  { id: "ui-kanban",   dur: aSec(2.0) }, // 60f
  { id: "beat-meet",   dur: aSec(0.8) }, // 24f
  { id: "ui-meet",     dur: aSec(2.1) }, // 63f
  { id: "beat-colab",  dur: aSec(0.8) }, // 24f
  { id: "ui-colab",    dur: aSec(2.2) }, // 66f
  { id: "cta",         dur: aSec(2.0) }, // 60f
] as const;

export const AD_TOTAL_FRAMES = SEGMENTS.reduce((sum, s) => sum + s.dur, 0);
export const AD_VIDEO_FPS = AD_FPS;

export const SoloMyCRMAd: React.FC = () => {
  const frame = useCurrentFrame();

  let cursor = 0;
  const starts: Record<string, { from: number; dur: number }> = {};
  for (const seg of SEGMENTS) {
    starts[seg.id] = { from: cursor, dur: seg.dur };
    cursor += seg.dur;
  }

  return (
    <AbsoluteFill style={{ backgroundColor: "#F8FAFC", overflow: "hidden" }}>
      <Sequence from={starts["hook"].from} durationInFrames={starts["hook"].dur}>
        <AdSearchHookScene localFrame={frame - starts["hook"].from} duration={starts["hook"].dur} />
      </Sequence>

      <Sequence from={starts["beat-dash"].from} durationInFrames={starts["beat-dash"].dur}>
        <AdKineticBeatScene
          localFrame={frame - starts["beat-dash"].from}
          duration={starts["beat-dash"].dur}
          pill="Dashboard en vivo"
          line1="Tu embudo claro."
          line2="En 1 segundo."
          accent="#2563EB"
          icon="dashboard"
        />
      </Sequence>

      <Sequence from={starts["ui-dash"].from} durationInFrames={starts["ui-dash"].dur}>
        <AdDashboardScene localFrame={frame - starts["ui-dash"].from} duration={starts["ui-dash"].dur} />
      </Sequence>

      <Sequence from={starts["beat-det"].from} durationInFrames={starts["beat-det"].dur}>
        <AdKineticBeatScene
          localFrame={frame - starts["beat-det"].from}
          duration={starts["beat-det"].dur}
          pill="Panel Detallado 360°"
          line1="Todo de cada cliente."
          line2="En una pantalla."
          accent="#2563EB"
          icon="detalle"
        />
      </Sequence>

      <Sequence from={starts["ui-det"].from} durationInFrames={starts["ui-det"].dur}>
        <AdClienteDetalleLiveScene localFrame={frame - starts["ui-det"].from} duration={starts["ui-det"].dur} />
      </Sequence>

      <Sequence from={starts["beat-kanban"].from} durationInFrames={starts["beat-kanban"].dur}>
        <AdKineticBeatScene
          localFrame={frame - starts["beat-kanban"].from}
          duration={starts["beat-kanban"].dur}
          pill="Oportunidades Kanban"
          line1="Arrastra y cierra"
          line2="más ventas."
          accent="#059669"
          icon="kanban"
        />
      </Sequence>

      <Sequence from={starts["ui-kanban"].from} durationInFrames={starts["ui-kanban"].dur}>
        <AdKanbanOportunidadesScene localFrame={frame - starts["ui-kanban"].from} duration={starts["ui-kanban"].dur} />
      </Sequence>

      <Sequence from={starts["beat-meet"].from} durationInFrames={starts["beat-meet"].dur}>
        <AdKineticBeatScene
          localFrame={frame - starts["beat-meet"].from}
          duration={starts["beat-meet"].dur}
          pill="Google Meet Automático"
          line1="Agenda en 2 clics."
          line2="Meet al instante."
          accent="#2563EB"
          icon="meet"
        />
      </Sequence>

      <Sequence from={starts["ui-meet"].from} durationInFrames={starts["ui-meet"].dur}>
        <AdCalendarioMeetScene localFrame={frame - starts["ui-meet"].from} duration={starts["ui-meet"].dur} />
      </Sequence>

      <Sequence from={starts["beat-colab"].from} durationInFrames={starts["beat-colab"].dur}>
        <AdKineticBeatScene
          localFrame={frame - starts["beat-colab"].from}
          duration={starts["beat-colab"].dur}
          pill="Trabajo Colaborativo"
          line1="Tu equipo unido."
          line2="Listas separadas."
          accent="#4F46E5"
          icon="equipo"
        />
      </Sequence>

      <Sequence from={starts["ui-colab"].from} durationInFrames={starts["ui-colab"].dur}>
        <AdProspectosSeparadosScene localFrame={frame - starts["ui-colab"].from} duration={starts["ui-colab"].dur} />
      </Sequence>

      <Sequence from={starts["cta"].from} durationInFrames={starts["cta"].dur}>
        <AdCtaOutroScene localFrame={frame - starts["cta"].from} />
      </Sequence>
    </AbsoluteFill>
  );
};
