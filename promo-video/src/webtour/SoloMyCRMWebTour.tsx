import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { FONT_SANS } from "../theme";
import { CleanLightCaption, LightFlashTitle, tSec } from "./FixedShell";
import { RealDashboardScene, RealLoginScene } from "./LoginAndDashboard";
import { RealClienteDetalleScene, RealClientesListScene } from "./ClientesYDetalle";
import {
  ExternalEmailToMeetScene,
  RealCalendarioAgendarScene,
  RealCalendarioEntrarMeetScene,
} from "./CalendarioYMeet";
import {
  FinalOutroScene,
  RealColaboracionScene,
  RealEquipoScene,
} from "./EquipoYColaboracion";

/**
 * TIMELINE ULTRA-DINÁMICO Y CONCRETO (29.5s = 885 frames @ 30 fps)
 * - 100% FONDO CLARO (#F8FAFC → #E2E8F0), cero fondos oscuros
 * - Logo de SoloMyCRM SIEMPRE suelto, sin cajas ni contenedores
 * - Pantalla 100% FIJA (cero zooms raros)
 * - Contraste real (#CBD5E1 de AnimatedGridBackground + bordes nítidos)
 * - Protagonismo al Panel Detallado, Agendación + Meet y Trabajo en Equipo
 */
const SEGMENTS = {
  hook1: { start: tSec(0), dur: tSec(1.3) },           // 0.0 – 1.3s
  hook2: { start: tSec(1.3), dur: tSec(1.2) },         // 1.3 – 2.5s (logo suelto!)
  login: { start: tSec(2.5), dur: tSec(2.5) },         // 2.5 – 5.0s (Login real CON 28 SVGs cayendo)
  dashboard: { start: tSec(5.0), dur: tSec(4.0) },     // 5.0 – 9.0s (Dashboard REAL: 4.0s exactos, solo visual, sin clicks ni zooms)
  clientesList: { start: tSec(9.0), dur: tSec(2.6) },  // 9.0 – 11.6s (Lista real scrolleando + clic)
  clienteDetalle: { start: tSec(11.6), dur: tSec(5.2) },// 11.6 – 16.8s (PROTAGONISTA #1: Panel Detallado completo)
  titleMeet: { start: tSec(16.8), dur: tSec(1.0) },    // 16.8 – 17.8s (Flash title rápido)
  calAgendar: { start: tSec(17.8), dur: tSec(3.0) },   // 17.8 – 20.8s (Calendario real agendando Meet rápido)
  extEmailMeet: { start: tSec(20.8), dur: tSec(3.0) }, // 20.8 – 23.8s (Fuera del CRM: correo → clic → entra al Meet)
  calEntrarMeet: { start: tSec(23.8), dur: tSec(2.0) },// 23.8 – 25.8s (Desde el CRM: botón Meet directo)
  equipo: { start: tSec(25.8), dur: tSec(1.8) },       // 25.8 – 27.6s (Equipo real)
  colaboracion: { start: tSec(27.6), dur: tSec(1.9) }, // 27.6 – 29.5s (Trabajo colaborativo real: compartir en 1 clic)
  outro: { start: tSec(29.5), dur: tSec(2.2) },        // 29.5 – 31.7s (Cierre limpio fondo claro, logo suelto)
} as const;

export const WEB_TOUR_TOTAL_FRAMES = tSec(31.7); // 951 frames @ 30 fps

export const SoloMyCRMWebTour: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(circle at 50% 0%, #FFFFFF 0%, #F1F5F9 58%, #E2E8F0 100%)",
        fontFamily: FONT_SANS,
        overflow: "hidden",
      }}
    >
      {/* 1. Hook flash */}
      <Sequence from={SEGMENTS.hook1.start} durationInFrames={SEGMENTS.hook1.dur}>
        <LightFlashTitle
          localFrame={frame - SEGMENTS.hook1.start}
          duration={SEGMENTS.hook1.dur}
          headline="¿Cansado de CRMs"
          highlight="llenos de ruido?"
          subtitle="Mil funciones que nunca usas y cero claridad."
        />
      </Sequence>

      {/* 2. Presentación con logo SUELTO sin caja */}
      <Sequence from={SEGMENTS.hook2.start} durationInFrames={SEGMENTS.hook2.dur}>
        <LightFlashTitle
          localFrame={frame - SEGMENTS.hook2.start}
          duration={SEGMENTS.hook2.dur}
          showLogo
          headline="Simple, rápido y"
          highlight="hecho para vender."
        />
      </Sequence>

      {/* 3. Login REAL con iconos SVG cayendo */}
      <Sequence from={SEGMENTS.login.start} durationInFrames={SEGMENTS.login.dur}>
        <RealLoginScene localFrame={frame - SEGMENTS.login.start} />
      </Sequence>

      {/* 4. Dashboard REAL (4.0s exactos, solo visual, sin clicks ni zooms) */}
      <Sequence from={SEGMENTS.dashboard.start} durationInFrames={SEGMENTS.dashboard.dur}>
        <RealDashboardScene localFrame={frame - SEGMENTS.dashboard.start} />
        <CleanLightCaption
          label="Dashboard · Todo tu embudo y foco del día en 1 vista"
          localFrame={frame - SEGMENTS.dashboard.start}
          duration={SEGMENTS.dashboard.dur}
        />
      </Sequence>

      {/* 5. Lista de Clientes real scrolleando + clic */}
      <Sequence from={SEGMENTS.clientesList.start} durationInFrames={SEGMENTS.clientesList.dur}>
        <RealClientesListScene localFrame={frame - SEGMENTS.clientesList.start} />
        <CleanLightCaption
          label="Clientes y Prospectos · Encuentra y abre cualquier ficha al instante"
          localFrame={frame - SEGMENTS.clientesList.start}
          duration={SEGMENTS.clientesList.dur}
        />
      </Sequence>

      {/* 6. PROTAGONISTA #1: Panel Detallado completo */}
      <Sequence from={SEGMENTS.clienteDetalle.start} durationInFrames={SEGMENTS.clienteDetalle.dur}>
        <RealClienteDetalleScene localFrame={frame - SEGMENTS.clienteDetalle.start} />
        <CleanLightCaption
          label="Panel detallado · KPIs, ventas, suscripciones, oportunidades e historial completo"
          localFrame={frame - SEGMENTS.clienteDetalle.start}
          duration={SEGMENTS.clienteDetalle.dur}
        />
      </Sequence>

      {/* 7. Micro-título flash Reuniones */}
      <Sequence from={SEGMENTS.titleMeet.start} durationInFrames={SEGMENTS.titleMeet.dur}>
        <LightFlashTitle
          localFrame={frame - SEGMENTS.titleMeet.start}
          duration={SEGMENTS.titleMeet.dur}
          eyebrow="Calendario integrado"
          headline="Agenda un Google Meet"
          highlight="en segundos."
        />
      </Sequence>

      {/* 8. Calendario real agendando rápido */}
      <Sequence from={SEGMENTS.calAgendar.start} durationInFrames={SEGMENTS.calAgendar.dur}>
        <RealCalendarioAgendarScene localFrame={frame - SEGMENTS.calAgendar.start} />
        <CleanLightCaption
          label="Calendario · Elige día, hora y Google Meet automático"
          localFrame={frame - SEGMENTS.calAgendar.start}
          duration={SEGMENTS.calAgendar.dur}
        />
      </Sequence>

      {/* 9. Animación fuera del CRM: Correo al cliente → Entra al Meet */}
      <Sequence from={SEGMENTS.extEmailMeet.start} durationInFrames={SEGMENTS.extEmailMeet.dur}>
        <ExternalEmailToMeetScene localFrame={frame - SEGMENTS.extEmailMeet.start} />
        <CleanLightCaption
          label="El cliente recibe su invitación por correo y entra al Meet en 1 clic"
          localFrame={frame - SEGMENTS.extEmailMeet.start}
          duration={SEGMENTS.extEmailMeet.dur}
        />
      </Sequence>

      {/* 10. Desde el CRM: Entrar al Meet simple */}
      <Sequence from={SEGMENTS.calEntrarMeet.start} durationInFrames={SEGMENTS.calEntrarMeet.dur}>
        <RealCalendarioEntrarMeetScene localFrame={frame - SEGMENTS.calEntrarMeet.start} />
        <CleanLightCaption
          label="Y tú entras directo a la sala desde tu agenda en el CRM"
          localFrame={frame - SEGMENTS.calEntrarMeet.start}
          duration={SEGMENTS.calEntrarMeet.dur}
        />
      </Sequence>

      {/* 11. Equipo real */}
      <Sequence from={SEGMENTS.equipo.start} durationInFrames={SEGMENTS.equipo.dur}>
        <RealEquipoScene localFrame={frame - SEGMENTS.equipo.start} />
        <CleanLightCaption
          label="Equipo · Gestiona asesores y calendarios sincronizados"
          localFrame={frame - SEGMENTS.equipo.start}
          duration={SEGMENTS.equipo.dur}
        />
      </Sequence>

      {/* 12. Trabajo colaborativo real (Compartidos) */}
      <Sequence from={SEGMENTS.colaboracion.start} durationInFrames={SEGMENTS.colaboracion.dur}>
        <RealColaboracionScene localFrame={frame - SEGMENTS.colaboracion.start} />
        <CleanLightCaption
          label="Trabajo colaborativo · Comparte prospectos y clientes en 1 clic"
          localFrame={frame - SEGMENTS.colaboracion.start}
          duration={SEGMENTS.colaboracion.dur}
        />
      </Sequence>

      {/* 13. Cierre limpio con logo SUELTO sobre fondo claro */}
      <Sequence from={SEGMENTS.outro.start} durationInFrames={SEGMENTS.outro.dur}>
        <FinalOutroScene localFrame={frame - SEGMENTS.outro.start} />
      </Sequence>
    </AbsoluteFill>
  );
};
