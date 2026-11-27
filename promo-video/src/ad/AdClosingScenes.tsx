import React from "react";
import { Easing, Img, interpolate, spring, staticFile, useVideoConfig } from "remotion";
import {
  ArrowRight,
  Briefcase,
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  FileText,
  Link as LinkIcon,
  MoreVertical,
  Plus,
  UserPlus,
  Video,
} from "lucide-react";
import { CRM_THEMES, FONT_MONO, FONT_SANS } from "../theme";
import { CleanCursor } from "../webtour/FixedShell";
import { AdFullscreenAppShell, aSec } from "./AdFramework";

const GoogleG: React.FC<{ size?: number }> = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
    <path d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.83z" fill="#FBBC05" />
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.83c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335" />
  </svg>
);

const KANBAN_COLS = [
  { id: "nueva", label: "Nueva Oportunidad", headerBg: "#059669" },
  { id: "calificacion", label: "Calificación", headerBg: "#2563EB" },
  { id: "cotizacion", label: "Cotización Enviada", headerBg: "#7C3AED" },
  { id: "negociacion", label: "En Negociación", headerBg: "#F59E0B" },
  { id: "ganada", label: "Venta Ganada", headerBg: "#059669" },
];

const CONFETTI_DOTS = [
  { dx: -105, dy: -82, color: "#10B981", size: 10 },
  { dx: 95, dy: -70, color: "#3B82F6", size: 9 },
  { dx: -75, dy: 62, color: "#EAB308", size: 9 },
  { dx: 110, dy: 52, color: "#22C55E", size: 11 },
  { dx: 18, dy: -98, color: "#6366F1", size: 8 },
  { dx: -125, dy: -12, color: "#F59E0B", size: 8 },
  { dx: 130, dy: -16, color: "#10B981", size: 9 },
  { dx: -28, dy: 86, color: "#3B82F6", size: 8 },
];

const KanbanCardUI: React.FC<{
  titulo: string;
  cliente: string;
  monto: string;
  isProspecto: boolean;
  isGanada?: boolean;
  isDragging?: boolean;
  celebrateScale?: number;
}> = ({ titulo, cliente, monto, isProspecto, isGanada, isDragging, celebrateScale = 1 }) => (
  <div
    style={{
      position: "relative",
      borderRadius: 13,
      border: isDragging
        ? "2px solid #2563EB"
        : isGanada
          ? "1.5px solid #34D399"
          : "1px solid #CBD5E1",
      backgroundColor: isGanada ? "#ECFDF5" : "#FFFFFF",
      padding: 15,
      boxShadow: isDragging
        ? "0 26px 52px rgba(15, 23, 42, 0.25)"
        : isGanada
          ? "0 8px 22px rgba(16, 185, 129, 0.16)"
          : "0 1px 4px rgba(15, 23, 42, 0.05)",
      overflow: "hidden",
      transform: `scale(${celebrateScale})`,
    }}
  >
    {isGanada && (
      <div
        style={{
          position: "absolute",
          right: -22,
          top: 10,
          backgroundColor: "#10B981",
          color: "#FFFFFF",
          fontSize: 8.5,
          fontWeight: 900,
          textTransform: "uppercase",
          letterSpacing: "0.12em",
          padding: "2px 24px",
          transform: "rotate(45deg)",
        }}
      >
        Ganada
      </div>
    )}
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 6 }}>
      <div style={{ minWidth: 0 }}>
        <div style={{ fontSize: 15, fontWeight: 800, color: "#0F172A", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{titulo}</div>
        <div style={{ fontSize: 12, color: "#475569", marginTop: 3 }}>{cliente}</div>
      </div>
      <MoreVertical size={14} color="#64748B" />
    </div>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 12 }}>
      <span style={{ fontSize: 13, fontWeight: 800, color: "#047857", backgroundColor: "#D1FAE5", padding: "4px 11px", borderRadius: 99 }}>{monto}</span>
      <span style={{ fontSize: 8.5, fontWeight: 800, letterSpacing: "0.09em", textTransform: "uppercase", padding: "3px 7px", borderRadius: 6, backgroundColor: isProspecto ? "#FEF3C7" : "#DBEAFE", color: isProspecto ? "#B45309" : "#1D4ED8" }}>
        {isProspecto ? "PROSPECTO" : "CLIENTE"}
      </span>
    </div>
  </div>
);

/**
 * UI 3: Kanban Oportunidades a PANTALLA COMPLETA + Drag elástico + Confeti + Revenue jump
 */
export const AdKanbanOportunidadesScene: React.FC<{ localFrame: number; duration: number }> = ({
  localFrame,
  duration,
}) => {
  const { fps } = useVideoConfig();
  const theme = CRM_THEMES.blue;
  const dragStart = aSec(0.35); // frame 10
  const dragDrop = aSec(1.1);   // frame 33

  const dragP = interpolate(localFrame, [dragStart, dragDrop], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const isDragging = localFrame >= dragStart && localFrame < dragDrop;
  const isDropped = localFrame >= dragDrop;

  const dropBounce = spring({
    frame: Math.max(0, localFrame - dragDrop),
    fps,
    config: { damping: 11, stiffness: 280 },
  });
  const confettiP = interpolate(localFrame, [dragDrop, dragDrop + 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const wonRevenue = Math.round(
    interpolate(localFrame, [dragDrop, dragDrop + 14], [128000, 273000], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    })
  );

  return (
    <>
      <AdFullscreenAppShell localFrame={localFrame} duration={duration} activeNav="oportunidades">
        <div style={{ flex: 1, padding: 22, display: "flex", flexDirection: "column", gap: 16, position: "relative", minHeight: 0 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <h1 style={{ margin: 0, fontSize: 25, fontWeight: 900, color: "#0F172A" }}>Oportunidades</h1>
              <p style={{ margin: "2px 0 0", fontSize: 13, color: "#475569" }}>Arrastra las tarjetas entre etapas</p>
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <div
                style={{
                  padding: "9px 16px",
                  borderRadius: 10,
                  backgroundColor: isDropped ? "#DCFCE7" : "#FFFFFF",
                  border: isDropped ? "1.5px solid #4ADE80" : "1px solid #CBD5E1",
                  fontSize: 14,
                  fontWeight: 900,
                  color: isDropped ? "#15803D" : "#1E293B",
                }}
              >
                Ganadas este mes: ${wonRevenue.toLocaleString("es-MX")} {isDropped && "↑"}
              </div>
              <div style={{ padding: "9px 16px", borderRadius: 10, backgroundColor: theme.primary600, color: "#FFFFFF", fontSize: 13.5, fontWeight: 700, display: "flex", alignItems: "center", gap: 7 }}>
                <Plus size={15} /> Nueva Oportunidad
              </div>
            </div>
          </div>

          <div style={{ flex: 1, display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 14, minHeight: 0 }}>
            {KANBAN_COLS.map((col) => (
              <div key={col.id} style={{ backgroundColor: "#FFFFFF", border: "1px solid #CBD5E1", borderRadius: 15, display: "flex", flexDirection: "column", overflow: "hidden" }}>
                <div style={{ padding: "12px 14px", backgroundColor: col.headerBg, color: "#FFFFFF", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: 13.5, fontWeight: 800 }}>{col.label}</span>
                  <span style={{ fontSize: 11.5, fontWeight: 800, backgroundColor: "rgba(255,255,255,0.25)", padding: "2px 9px", borderRadius: 99 }}>
                    {col.id === "ganada" ? (isDropped ? 2 : 1) : col.id === "negociacion" ? (isDropped ? 1 : 2) : 2}
                  </span>
                </div>
                <div style={{ padding: 12, display: "flex", flexDirection: "column", gap: 12, flex: 1, backgroundColor: "#F8FAFC", position: "relative" }}>
                  {col.id === "nueva" && (
                    <>
                      <KanbanCardUI titulo="Plan Pro Anual" cliente="Constructora del Valle" monto="$112,000" isProspecto />
                      <KanbanCardUI titulo="Migración CRM 12x" cliente="Inmobiliaria Sur" monto="$48,000" isProspecto />
                    </>
                  )}
                  {col.id === "calificacion" && (
                    <>
                      <KanbanCardUI titulo="Suite Ventas Clínicas" cliente="Clínica Dental Nova" monto="$64,000" isProspecto />
                      <KanbanCardUI titulo="Licencia Equipo 8" cliente="Distribuidora MX" monto="$39,500" isProspecto={false} />
                    </>
                  )}
                  {col.id === "cotizacion" && (
                    <>
                      <KanbanCardUI titulo="Implementación Full" cliente="Tech Solutions LATAM" monto="$98,500" isProspecto />
                      <KanbanCardUI titulo="Renovación + Módulos" cliente="Logística Norte" monto="$85,000" isProspecto={false} />
                    </>
                  )}
                  {col.id === "negociacion" && (
                    <>
                      {!isDragging && !isDropped && (
                        <KanbanCardUI titulo="Licencia Enterprise" cliente="Grupo Altavista" monto="$145,000" isProspecto />
                      )}
                      <KanbanCardUI titulo="Expansión Sucursales" cliente="Grupo Industrial QRO" monto="$76,000" isProspecto={false} />
                    </>
                  )}
                  {col.id === "ganada" && (
                    <>
                      {isDragging && (
                        <div style={{ height: 96, borderRadius: 13, border: "2px dashed #3B82F6", backgroundColor: "#EFF6FF", padding: 12, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                          <div style={{ height: 9, width: "55%", borderRadius: 99, backgroundColor: "#BFDBFE" }} />
                          <div style={{ height: 9, width: "75%", borderRadius: 99, backgroundColor: "#DBEAFE" }} />
                        </div>
                      )}
                      {isDropped && (
                        <div style={{ position: "relative" }}>
                          <KanbanCardUI
                            titulo="Licencia Enterprise"
                            cliente="Grupo Altavista"
                            monto="$145,000"
                            isProspecto={false}
                            isGanada
                            celebrateScale={interpolate(dropBounce, [0, 1], [1.06, 1])}
                          />
                          {CONFETTI_DOTS.map((d, i) => (
                            <div
                              key={i}
                              style={{
                                position: "absolute",
                                left: "50%",
                                top: "45%",
                                width: d.size,
                                height: d.size,
                                borderRadius: i % 2 === 0 ? 99 : 2,
                                backgroundColor: d.color,
                                transform: `translate(${d.dx * confettiP}px, ${d.dy * confettiP}px) rotate(${confettiP * 180}deg)`,
                                opacity: 1 - confettiP,
                                pointerEvents: "none",
                              }}
                            />
                          ))}
                        </div>
                      )}
                      <KanbanCardUI titulo="CRM Comercial 15x" cliente="Financiera Azteca" monto="$128,000" isProspecto={false} isGanada />
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>

          {isDragging && (
            <div
              style={{
                position: "absolute",
                left: interpolate(dragP, [0, 1], [1091, 1443]),
                top: interpolate(dragP, [0, 1], [148, 140]) - Math.sin(dragP * Math.PI) * 32,
                width: 314,
                transform: `rotate(${interpolate(dragP, [0, 0.5, 1], [-3, 5, 0])}deg) scale(1.05)`,
                zIndex: 50,
                pointerEvents: "none",
              }}
            >
              <KanbanCardUI titulo="Licencia Enterprise" cliente="Grupo Altavista" monto="$145,000" isProspecto isDragging />
            </div>
          )}
        </div>
      </AdFullscreenAppShell>

      <CleanCursor
        frame={localFrame}
        points={[
          { frame: 0, x: 1210, y: 270 },
          { frame: dragStart, x: 1360, y: 215 },
          { frame: dragDrop, x: 1712, y: 215 },
          { frame: 60, x: 1712, y: 215 },
        ]}
        clicks={[dragStart, dragDrop]}
      />
    </>
  );
};

/**
 * UI 4: Calendario REAL 1:1 (`src/pages/Calendario.jsx` líneas 1538–2008):
 * - Izquierda (2 cols): Cuadrícula mensual completa (`Noviembre 2026`) con `DOM–SÁB`, días pasados tachados, badge `HOY`, día `27` seleccionado en azul con puntos de citas
 * - Derecha (1 col): Pestañas `AGENDA` | `AGENDAR` (activa) con el formulario exacto de 3 pasos:
 *    1. ¿Con quién? (Prospecto / Cliente + Sofía Mendoza — Grupo Altavista)
 *    2. ¿A qué hora? (11:00 Hrs)
 *    3. Detalles (Responsable, Invitados, Plataforma: MiroTalk | Google Meet [activo] | Enlace Propio, Notas)
 *    + Botón `CONFIRMAR CITA A LAS 11:00`
 * - Al hacer clic: aparece el modal real `SuccessMeetingModal` (`¡Cita Agendada!` + `SALA DE MEET GENERADA` + `COPIAR ENLACE` + `CERRAR`)
 */
const NOV_2026_GRID: Array<{ n: number | null; past?: boolean; today?: boolean; selected?: boolean; crm?: number; google?: number }> = [
  { n: 1, past: true }, { n: 2, past: true }, { n: 3, past: true }, { n: 4, past: true }, { n: 5, past: true }, { n: 6, past: true }, { n: 7, past: true },
  { n: 8, past: true }, { n: 9, past: true }, { n: 10, past: true }, { n: 11, past: true }, { n: 12, past: true }, { n: 13, past: true }, { n: 14, past: true },
  { n: 15, past: true }, { n: 16, past: true }, { n: 17, past: true }, { n: 18, past: true }, { n: 19, past: true }, { n: 20, past: true }, { n: 21, past: true },
  { n: 22, past: true }, { n: 23, past: true }, { n: 24, past: true }, { n: 25, past: true }, { n: 26, today: true, crm: 2, google: 1 }, { n: 27, selected: true, crm: 3, google: 1 }, { n: 28, crm: 1 },
  { n: 29 }, { n: 30, crm: 2 }, { n: null }, { n: null }, { n: null }, { n: null }, { n: null },
];

export const AdCalendarioMeetScene: React.FC<{ localFrame: number; duration: number }> = ({
  localFrame,
  duration,
}) => {
  const { fps } = useVideoConfig();
  const theme = CRM_THEMES.blue;

  const clickConfirm = aSec(0.8); // frame 24
  const confirmed = localFrame >= clickConfirm;

  const modalPop = spring({
    frame: Math.max(0, localFrame - clickConfirm),
    fps,
    config: { damping: 14, stiffness: 280 },
  });

  return (
    <>
      <AdFullscreenAppShell localFrame={localFrame} duration={duration} activeNav="calendario">
        <div style={{ flex: 1, padding: 20, display: "grid", gridTemplateColumns: "2fr 1fr", gap: 22, minHeight: 0, position: "relative" }}>
          {/* IZQUIERDA (lg:col-span-2): Cuadrícula mensual completa 1:1 (`lines 1549–1688`) */}
          <div style={{ backgroundColor: "#FFFFFF", border: "1px solid #E5E7EB", borderRadius: 14, padding: 24, boxShadow: "0 1px 2px rgba(15,23,42,0.04)", display: "flex", flexDirection: "column", minHeight: 0 }}>
            {/* Header del mes */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
              <div style={{ padding: 8, borderRadius: 10, color: "#4B5563" }}>
                <ChevronLeft size={24} />
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <h2 style={{ margin: 0, fontSize: 26, fontWeight: 800, color: "#111827" }}>Noviembre 2026</h2>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "4px 11px", borderRadius: 99, border: "1px solid #BFDBFE", backgroundColor: "#EFF6FF", fontSize: 11, fontWeight: 700, color: "#1D4ED8" }}>
                  <GoogleG size={13} /> Sincronizado
                </span>
              </div>
              <div style={{ padding: 8, borderRadius: 10, color: "#4B5563" }}>
                <ChevronRight size={24} />
              </div>
            </div>

            {/* Cabecera días */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 10, marginBottom: 10 }}>
              {["DOM", "LUN", "MAR", "MIÉ", "JUE", "VIE", "SÁB"].map((d) => (
                <div key={d} style={{ textAlign: "center", fontSize: 13, fontWeight: 700, color: "#9CA3AF", letterSpacing: "0.08em", padding: "4px 0" }}>
                  {d}
                </div>
              ))}
            </div>

            {/* Grilla mensual 7x5 de celdas `rounded-2xl` reales */}
            <div style={{ flex: 1, display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gridTemplateRows: "repeat(5, 1fr)", gap: 10, minHeight: 0 }}>
              {NOV_2026_GRID.map((cell, idx) => {
                if (!cell.n) return <div key={idx} />;
                const isSel = !!cell.selected;
                const isTod = !!cell.today;
                const isPast = !!cell.past;

                return (
                  <div
                    key={idx}
                    style={{
                      position: "relative",
                      borderRadius: 16,
                      border: isSel
                        ? `2px solid ${theme.primary500}`
                        : isTod
                          ? "1.5px solid #BFDBFE"
                          : isPast
                            ? "1px solid #F1F5F9"
                            : "1px solid #E2E8F0",
                      backgroundColor: isSel
                        ? theme.primary500
                        : isTod
                          ? "#EFF6FF"
                          : isPast
                            ? "#F8FAFC"
                            : "#FFFFFF",
                      color: isSel ? "#FFFFFF" : isTod ? "#1D4ED8" : isPast ? "#94A3B8" : "#334155",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      boxShadow: isSel ? "0 12px 24px rgba(59,130,246,0.34)" : "none",
                      transform: isSel ? "scale(1.03)" : "none",
                    }}
                  >
                    {isTod && (
                      <span style={{ position: "absolute", top: 7, right: 7, fontSize: 8.5, fontWeight: 900, color: theme.primary500, backgroundColor: "#FFFFFF", padding: "2px 5px", borderRadius: 4, boxShadow: "0 1px 2px rgba(0,0,0,0.06)" }}>
                        HOY
                      </span>
                    )}
                    <span style={{ fontSize: 25, fontWeight: 900, textDecoration: isPast ? "line-through" : "none", textDecorationColor: "#CBD5E1" }}>
                      {cell.n}
                    </span>
                    {(cell.crm || cell.google) && (
                      <div style={{ position: "absolute", bottom: 9, display: "flex", alignItems: "center", gap: 6 }}>
                        {cell.crm && (
                          <span style={{ display: "flex", alignItems: "center", gap: 2 }}>
                            <span style={{ width: 6, height: 6, borderRadius: 99, backgroundColor: isSel ? "#FFFFFF" : theme.primary500 }} />
                            {cell.crm > 1 && <span style={{ fontSize: 9, fontWeight: 900, color: isSel ? "#FFFFFF" : "#94A3B8" }}>{cell.crm}</span>}
                          </span>
                        )}
                        {cell.google && (
                          <span style={{ width: 6, height: 6, borderRadius: 99, backgroundColor: isSel ? "rgba(255,255,255,0.55)" : "#60A5FA" }} />
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* DERECHA (lg:col-span-1): Pestañas `AGENDA` | `AGENDAR` + Formulario real de 3 pasos (`lines 1691–2008`) */}
          <div style={{ backgroundColor: "#FFFFFF", border: "1px solid #E5E7EB", borderRadius: 14, padding: 18, boxShadow: "0 1px 2px rgba(15,23,42,0.04)", display: "flex", flexDirection: "column", minHeight: 0, overflow: "hidden" }}>
            {/* Tabs Agenda | Agendar */}
            <div style={{ display: "flex", borderBottom: "1px solid #F1F5F9", marginBottom: 14, flexShrink: 0 }}>
              <div style={{ flex: 1, padding: "11px 0", textAlign: "center", fontSize: 12, fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.12em", color: "#94A3B8", borderBottom: "2px solid transparent" }}>
                Agenda
              </div>
              <div style={{ flex: 1, padding: "11px 0", textAlign: "center", fontSize: 12, fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.12em", color: theme.primary600, borderBottom: `2px solid ${theme.primary500}` }}>
                Agendar
              </div>
            </div>

            {/* Header Nueva Cita */}
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14, flexShrink: 0 }}>
              <div style={{ width: 42, height: 42, borderRadius: 12, backgroundColor: "#EFF6FF", border: "1px solid #DBEAFE", color: theme.primary600, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <CalendarIcon size={20} />
              </div>
              <div>
                <div style={{ fontSize: 15, fontWeight: 900, color: "#1E293B" }}>Nueva Cita</div>
                <div style={{ fontSize: 10.5, fontWeight: 700, color: "#94A3B8", textTransform: "uppercase", letterSpacing: "0.1em", marginTop: 1 }}>
                  Jueves, 27 nov
                </div>
              </div>
            </div>

            {/* Formulario 3 pasos exacto */}
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 13, minHeight: 0 }}>
              {/* 1. ¿Con quién? */}
              <div style={{ backgroundColor: "#F8FAFC", border: "1px solid #F1F5F9", borderRadius: 16, padding: 14, display: "flex", flexDirection: "column", gap: 10 }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontSize: 10.5, fontWeight: 900, color: "#64748B", textTransform: "uppercase", letterSpacing: "0.1em", display: "flex", alignItems: "center", gap: 6 }}>
                    <Briefcase size={12} /> 1. ¿Con quién?
                  </span>
                  <div style={{ display: "flex", backgroundColor: "#F1F5F9", padding: 3, borderRadius: 8, border: "1px solid #E2E8F0" }}>
                    <span style={{ padding: "3px 10px", fontSize: 9.5, fontWeight: 900, textTransform: "uppercase", color: "#94A3B8" }}>Prospecto</span>
                    <span style={{ padding: "3px 10px", fontSize: 9.5, fontWeight: 900, textTransform: "uppercase", backgroundColor: "#FFFFFF", color: theme.primary600, borderRadius: 6, border: "1px solid #E2E8F0" }}>Cliente</span>
                  </div>
                </div>
                <div style={{ height: 42, padding: "0 14px", backgroundColor: "#FFFFFF", border: "1px solid #E2E8F0", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 12.5, fontWeight: 700, color: "#334155" }}>
                  <span>Sofía M. — Grupo Altavista</span>
                  <ChevronRight size={15} color="#94A3B8" style={{ transform: "rotate(90deg)" }} />
                </div>
              </div>

              {/* 2. ¿A qué hora? */}
              <div style={{ backgroundColor: "#F8FAFC", border: "1px solid #F1F5F9", borderRadius: 16, padding: 14 }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
                  <span style={{ fontSize: 10.5, fontWeight: 900, color: "#64748B", textTransform: "uppercase", letterSpacing: "0.1em", display: "flex", alignItems: "center", gap: 6 }}>
                    <Clock size={12} /> 2. ¿A qué hora?
                  </span>
                  <span style={{ fontSize: 9.5, fontWeight: 700, color: "#94A3B8", backgroundColor: "#FFFFFF", padding: "2px 8px", borderRadius: 99, border: "1px solid #E2E8F0" }}>
                    27 de noviembre
                  </span>
                </div>
                <div style={{ padding: "12px 14px", backgroundColor: "#FFFFFF", border: `1.5px solid ${theme.primary500}`, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "space-between", boxShadow: "0 0 0 3px rgba(59,130,246,0.12)" }}>
                  <span style={{ fontSize: 13, fontWeight: 900, color: theme.primary600, display: "flex", alignItems: "center", gap: 8 }}>
                    <Clock size={16} color={theme.primary500} /> 11:00 Hrs
                  </span>
                  <ChevronRight size={15} color="#94A3B8" />
                </div>
              </div>

              {/* 3. Detalles (Opcional) */}
              <div style={{ backgroundColor: "#F8FAFC", border: "1px solid #F1F5F9", borderRadius: 16, padding: 14, display: "flex", flexDirection: "column", gap: 12, flex: 1 }}>
                <span style={{ fontSize: 10.5, fontWeight: 900, color: "#64748B", textTransform: "uppercase", letterSpacing: "0.1em", display: "flex", alignItems: "center", gap: 6 }}>
                  <FileText size={12} /> 3. Detalles (Opcional)
                </span>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                  <div>
                    <div style={{ fontSize: 9, fontWeight: 700, color: "#94A3B8", textTransform: "uppercase", marginBottom: 4 }}>Responsable</div>
                    <div style={{ height: 36, padding: "0 10px", backgroundColor: "#FFFFFF", border: "1px solid #E2E8F0", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 11.5, fontWeight: 700, color: "#475569" }}>
                      <span>Brayan Morales</span>
                      <ChevronRight size={12} color="#94A3B8" style={{ transform: "rotate(90deg)" }} />
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: 9, fontWeight: 700, color: "#94A3B8", textTransform: "uppercase", marginBottom: 4 }}>Agregar Invitados</div>
                    <div style={{ display: "flex", gap: 5 }}>
                      <div style={{ flex: 1, height: 36, padding: "0 9px", backgroundColor: "#FFFFFF", border: "1px solid #E2E8F0", borderRadius: 10, display: "flex", alignItems: "center", fontSize: 10.5, color: "#475569", overflow: "hidden", whiteSpace: "nowrap" }}>
                        sofia@altavista.mx
                      </div>
                      <div style={{ width: 36, height: 36, borderRadius: 10, backgroundColor: "#1E293B", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                        <UserPlus size={14} />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Plataforma de Videollamada 1:1 (MiroTalk | Google Meet | Enlace Propio) */}
                <div>
                  <div style={{ fontSize: 9, fontWeight: 700, color: "#94A3B8", textTransform: "uppercase", marginBottom: 6 }}>Plataforma de Videollamada</div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8 }}>
                    <div style={{ padding: "11px 6px", borderRadius: 12, backgroundColor: "#FFFFFF", border: "1px solid #E2E8F0", color: "#64748B", display: "flex", flexDirection: "column", alignItems: "center", gap: 4, fontSize: 10.5, fontWeight: 700 }}>
                      <Video size={18} color="#94A3B8" /> MiroTalk
                    </div>
                    <div style={{ padding: "11px 6px", borderRadius: 12, backgroundColor: "#2563EB", border: "1px solid #2563EB", color: "#FFFFFF", display: "flex", flexDirection: "column", alignItems: "center", gap: 4, fontSize: 10.5, fontWeight: 800, boxShadow: "0 6px 14px rgba(37,99,235,0.28)" }}>
                      <Video size={18} color="#FFFFFF" /> Google Meet
                    </div>
                    <div style={{ padding: "11px 6px", borderRadius: 12, backgroundColor: "#FFFFFF", border: "1px solid #E2E8F0", color: "#64748B", display: "flex", flexDirection: "column", alignItems: "center", gap: 4, fontSize: 10.5, fontWeight: 700 }}>
                      <LinkIcon size={18} color="#94A3B8" /> Enlace Propio
                    </div>
                  </div>
                </div>

                <div style={{ flex: 1, padding: 11, backgroundColor: "#FFFFFF", border: "1px solid #E2E8F0", borderRadius: 12, fontSize: 12, color: "#334155" }}>
                  Revisión final de expansión de 10 usuarios adicionales.
                </div>
              </div>

              {/* Botón SUBMIT 1:1 (`lines 1988–2003`) */}
              <div
                style={{
                  padding: "16px 16px",
                  borderRadius: 16,
                  background: `linear-gradient(135deg, ${theme.primary600} 0%, ${theme.primary500} 100%)`,
                  color: "#FFFFFF",
                  fontSize: 12,
                  fontWeight: 900,
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  boxShadow: "0 8px 24px rgba(59,130,246,0.38)",
                  flexShrink: 0,
                }}
              >
                <CalendarIcon size={16} /> Confirmar Cita a las 11:00
              </div>
            </div>
          </div>

          {/* MODAL REAL `SuccessMeetingModal` (`Calendario.jsx` líneas 1466–1534) al confirmar */}
          {confirmed && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                backgroundColor: "rgba(15, 23, 42, 0.42)",
                backdropFilter: "blur(6px)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                zIndex: 40,
                opacity: modalPop,
              }}
            >
              <div
                style={{
                  width: 420,
                  backgroundColor: "#FFFFFF",
                  borderRadius: 28,
                  border: "1px solid #F1F5F9",
                  boxShadow: "0 30px 70px rgba(15, 23, 42, 0.3)",
                  padding: "34px 32px",
                  textAlign: "center",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  transform: `scale(${interpolate(modalPop, [0, 1], [0.88, 1])})`,
                }}
              >
                <div style={{ width: 82, height: 82, borderRadius: 99, backgroundColor: "#ECFDF5", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20 }}>
                  <div style={{ width: 58, height: 58, borderRadius: 18, backgroundColor: "#10B981", display: "flex", alignItems: "center", justifyContent: "center", transform: "rotate(12deg)", boxShadow: "0 10px 24px rgba(16,185,129,0.35)" }}>
                    <CalendarIcon size={30} color="#FFFFFF" style={{ transform: "rotate(-12deg)" }} />
                  </div>
                </div>

                <h3 style={{ margin: "0 0 8px", fontSize: 28, fontWeight: 900, color: "#0F172A" }}>¡Cita Agendada!</h3>
                <p style={{ margin: "0 0 4px", fontSize: 15, color: "#64748B", fontWeight: 500 }}>
                  Con <strong style={{ color: "#1E293B" }}>Sofía Mendoza</strong> el
                </p>
                <p style={{ margin: "0 0 12px", fontSize: 15, fontWeight: 800, color: "#1E293B" }}>
                  jueves, 27 de noviembre a las 11:00
                </p>
                <span style={{ fontSize: 10.5, fontWeight: 900, color: "#059669", textTransform: "uppercase", letterSpacing: "0.1em", backgroundColor: "#ECFDF5", border: "1px solid #D1FAE5", padding: "5px 14px", borderRadius: 99, marginBottom: 22 }}>
                  Invitación enviada por correo a sofia@altavista.mx
                </span>

                <div style={{ width: "100%", padding: 18, borderRadius: 18, backgroundColor: "#EFF6FF", border: "1px solid #DBEAFE", marginBottom: 20, display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{ width: 32, height: 32, borderRadius: 99, backgroundColor: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 1px 3px rgba(0,0,0,0.08)" }}>
                      <Video size={16} color="#2563EB" />
                    </div>
                    <span style={{ fontSize: 11.5, fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.08em", color: "#1E40AF" }}>
                      Sala de Meet Generada
                    </span>
                  </div>
                  <div style={{ fontFamily: FONT_MONO, fontSize: 12, fontWeight: 700, color: "#2563EB" }}>
                    meet.google.com/smx-k9qr-wzt
                  </div>
                  <div style={{ width: "100%", padding: "12px 0", borderRadius: 12, backgroundColor: "#FFFFFF", border: "1px solid #BFDBFE", color: "#2563EB", fontSize: 12, fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                    <Copy size={15} /> COPIAR ENLACE
                  </div>
                </div>

                <div style={{ width: "100%", padding: "15px 0", borderRadius: 16, backgroundColor: "#0F172A", color: "#FFFFFF", fontSize: 12.5, fontWeight: 900, letterSpacing: "0.06em" }}>
                  CERRAR
                </div>
              </div>
            </div>
          )}
        </div>
      </AdFullscreenAppShell>

      <CleanCursor
        frame={localFrame}
        points={[
          { frame: 0, x: 1450, y: 760 },
          { frame: clickConfirm, x: 1585, y: 996 },
          { frame: 63, x: 1585, y: 996 },
        ]}
        clicks={[clickConfirm]}
      />
    </>
  );
};

/**
 * OUTRO CTA FUERTE CON SHIMMER Y LOGO SUELTO SIN CAJA
 */
export const AdCtaOutroScene: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const { fps } = useVideoConfig();

  const logoPop = spring({ frame: localFrame, fps, config: { damping: 14, stiffness: 260 } });
  const textPop = spring({ frame: Math.max(0, localFrame - 4), fps, config: { damping: 15, stiffness: 260 } });
  const btnPop = spring({ frame: Math.max(0, localFrame - 9), fps, config: { damping: 14, stiffness: 260 } });

  const shimmerX = interpolate(localFrame, [14, 44], [-180, 480], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background:
          "radial-gradient(circle at 50% 45%, #FFFFFF 0%, #F1F5F9 68%, #E2E8F0 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "0 120px",
        fontFamily: FONT_SANS,
      }}
    >
      {/* Logo COMPLETAMENTE SUELTO sin contenedor ni caja */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 18,
          marginBottom: 24,
          transform: `scale(${interpolate(logoPop, [0, 1], [0.8, 1])})`,
          opacity: logoPop,
        }}
      >
        <Img
          src={staticFile("isotipo-solomycrm.png")}
          style={{
            height: 132,
            width: "auto",
            objectFit: "contain",
            transform: "scale(1.25)",
          }}
        />
        <span
          style={{
            fontSize: 56,
            fontWeight: 900,
            letterSpacing: "-0.04em",
            color: "#0F172A",
          }}
        >
          solomycrm
        </span>
      </div>

      <div style={{ transform: `translateY(${interpolate(textPop, [0, 1], [20, 0])}px)`, opacity: textPop }}>
        <h1 style={{ margin: 0, fontSize: 84, fontWeight: 900, letterSpacing: "-0.04em", lineHeight: 1.03, color: "#0F172A" }}>
          Vende más. <span style={{ color: "#2563EB" }}>Sin complicarte.</span>
        </h1>
        <p style={{ margin: "16px 0 34px", fontSize: 26, fontWeight: 500, color: "#475569" }}>
          Simple, rápido y adaptable a tu negocio desde el día uno.
        </p>
      </div>

      {/* Botón CTA con Shimmer */}
      <div
        style={{
          position: "relative",
          overflow: "hidden",
          display: "inline-flex",
          alignItems: "center",
          gap: 12,
          padding: "20px 44px",
          borderRadius: 999,
          background: "linear-gradient(135deg, #2563EB, #1D4ED8)",
          color: "#FFFFFF",
          fontSize: 24,
          fontWeight: 900,
          boxShadow: "0 18px 42px rgba(37, 99, 235, 0.38)",
          transform: `scale(${interpolate(btnPop, [0, 1], [0.88, 1])})`,
          opacity: btnPop,
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -20,
            bottom: -20,
            left: shimmerX,
            width: 84,
            background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.48), transparent)",
            transform: "skewX(-22deg)",
            pointerEvents: "none",
          }}
        />
        <span style={{ position: "relative", zIndex: 2 }}>Probar Demo Gratis</span>
        <ArrowRight size={25} strokeWidth={3} style={{ position: "relative", zIndex: 2 }} />
      </div>

      <div style={{ marginTop: 24, display: "flex", alignItems: "center", gap: 24, fontSize: 17, fontWeight: 700, color: "#475569", opacity: btnPop }}>
        <span style={{ fontFamily: FONT_MONO, color: "#2563EB", fontWeight: 800 }}>www.solomycrm.com</span>
        <span>·</span>
        <span>Sin tarjeta de crédito</span>
        <span>·</span>
        <span>Listo en 30 segundos</span>
      </div>
    </div >
  );
};
