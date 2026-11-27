import React from "react";
import { interpolate, spring, useVideoConfig } from "remotion";
import {
  Briefcase,
  Calendar as CalendarIcon,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  Edit2,
  ExternalLink,
  FileText,
  Link as LinkIcon,
  Mail,
  Mic,
  PhoneOff,
  RefreshCw,
  Trash2,
  User,
  Video,
} from "lucide-react";
import { CRM_THEMES, FONT_MONO, FONT_SANS } from "../theme";
import { CleanCursor, RealMainLayout, tSec } from "./FixedShell";

const DAYS_HEADER = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];

const RealCalendarGrid: React.FC<{ selectedDay: number }> = ({ selectedDay }) => {
  const theme = CRM_THEMES.blue;
  const cells = Array.from({ length: 30 }, (_, i) => i + 1);

  return (
    <div style={{ flex: 1, backgroundColor: "#FFFFFF", border: "1px solid #CBD5E1", borderRadius: 14, padding: 22, display: "flex", flexDirection: "column", minHeight: 0, boxShadow: "0 1px 4px rgba(15,23,42,0.05)" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
        <div style={{ padding: 8, borderRadius: 10, color: "#475569" }}><ChevronLeft size={22} /></div>
        <h2 style={{ margin: 0, fontSize: 24, fontWeight: 900, color: "#0F172A" }}>Noviembre 2026</h2>
        <div style={{ padding: 8, borderRadius: 10, color: "#475569" }}><ChevronRight size={22} /></div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 8, marginBottom: 8 }}>
        {DAYS_HEADER.map((d) => (
          <div key={d} style={{ textAlign: "center", fontWeight: 800, color: "#64748B", fontSize: 12.5, textTransform: "uppercase", letterSpacing: "0.08em", padding: "4px 0" }}>
            {d}
          </div>
        ))}
      </div>

      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gridTemplateRows: "repeat(5, 1fr)", gap: 8 }}>
        {cells.map((day) => {
          const isPast = day < 26;
          const isToday = day === 26;
          const isSelected = day === selectedDay;
          const hasCrmEvent = day === 27 || day === 28 || day === 29;
          const hasGoogleEvent = day === 26 || day === 27;

          return (
            <div
              key={day}
              style={{
                position: "relative",
                borderRadius: 16,
                border: isSelected
                  ? `1.5px solid ${theme.primary600}`
                  : isToday
                  ? `1.5px solid #93C5FD`
                  : isPast
                  ? "1px solid #E2E8F0"
                  : "1px solid #CBD5E1",
                backgroundColor: isSelected
                  ? theme.primary500
                  : isToday
                  ? "#EFF6FF"
                  : isPast
                  ? "#F8FAFC"
                  : "#FFFFFF",
                color: isSelected
                  ? "#FFFFFF"
                  : isToday
                  ? theme.primary700
                  : isPast
                  ? "#94A3B8"
                  : "#1E293B",
                boxShadow: isSelected ? "0 8px 18px rgba(37,99,235,0.34)" : "none",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {isToday && !isSelected && (
                <span style={{ position: "absolute", top: 6, right: 6, fontSize: 8, fontWeight: 900, color: theme.primary600, backgroundColor: "#FFFFFF", padding: "2px 5px", borderRadius: 4, border: "1px solid #BFDBFE" }}>
                  HOY
                </span>
              )}

              <span style={{ fontSize: 23, fontWeight: 900, textDecoration: isPast && !isSelected ? "line-through" : "none", textDecorationColor: "#94A3B8" }}>
                {day}
              </span>

              {(hasCrmEvent || hasGoogleEvent) && !isPast && (
                <div style={{ position: "absolute", bottom: 8, display: "flex", gap: 4, alignItems: "center" }}>
                  {hasCrmEvent && <span style={{ width: 6, height: 6, borderRadius: 99, backgroundColor: isSelected ? "#FFFFFF" : theme.primary600 }} />}
                  {hasGoogleEvent && <span style={{ width: 6, height: 6, borderRadius: 99, backgroundColor: isSelected ? "rgba(255,255,255,0.6)" : "#60A5FA" }} />}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

/**
 * ESCENA 5: Calendario REAL (`Calendario.jsx` 1:1) — Agendar Meet rápido (3.0s ágiles)
 */
export const RealCalendarioAgendarScene: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const { fps } = useVideoConfig();
  const theme = CRM_THEMES.blue;

  const clickDay27 = tSec(0.55); // frame 16
  const clickConfirm = tSec(1.7); // frame 51

  const selectedDay = localFrame >= clickDay27 ? 27 : 26;
  const showSuccess = localFrame >= clickConfirm;

  const successEnter = spring({
    frame: Math.max(0, localFrame - clickConfirm),
    fps,
    config: { damping: 18, stiffness: 220 },
  });

  return (
    <div style={{ position: "relative", width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <RealMainLayout url="app.solomycrm.com/vendedor/calendario" activeNav="calendario">
        <div style={{ flex: 1, padding: 20, display: "grid", gridTemplateColumns: "2fr 1fr", gap: 20, backgroundColor: "#F1F5F9", position: "relative", minHeight: 0 }}>
          <RealCalendarGrid selectedDay={selectedDay} />

          {/* Panel derecho 1:1 — AGENDAR */}
          <div style={{ backgroundColor: "#FFFFFF", border: "1px solid #CBD5E1", borderRadius: 14, padding: 18, display: "flex", flexDirection: "column", overflow: "hidden", boxShadow: "0 1px 4px rgba(15,23,42,0.05)" }}>
            <div style={{ display: "flex", borderBottom: "1px solid #E2E8F0", marginBottom: 14 }}>
              <div style={{ flex: 1, padding: "10px 0", textAlign: "center", fontSize: 11.5, fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.1em", color: "#64748B" }}>
                Agenda
              </div>
              <div style={{ flex: 1, padding: "10px 0", textAlign: "center", fontSize: 11.5, fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.1em", color: theme.primary600, borderBottom: `2.5px solid ${theme.primary500}` }}>
                Agendar
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
              <div style={{ width: 38, height: 38, borderRadius: 12, backgroundColor: "#EFF6FF", border: "1px solid #BFDBFE", color: theme.primary600, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <CalendarIcon size={19} />
              </div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 900, color: "#0F172A" }}>Nueva Cita</div>
                <div style={{ fontSize: 10, fontWeight: 800, color: "#64748B", textTransform: "uppercase", letterSpacing: "0.08em", marginTop: 2 }}>
                  {selectedDay === 27 ? "viernes, 27 nov" : "jueves, 26 nov"}
                </div>
              </div>
            </div>

            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ backgroundColor: "#F8FAFC", border: "1px solid #CBD5E1", borderRadius: 14, padding: 12 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                  <span style={{ fontSize: 10, fontWeight: 900, color: "#475569", textTransform: "uppercase", letterSpacing: "0.08em", display: "flex", alignItems: "center", gap: 5 }}>
                    <Briefcase size={11} /> 1. ¿Con quién?
                  </span>
                  <div style={{ display: "flex", backgroundColor: "#E2E8F0", padding: 3, borderRadius: 8 }}>
                    <span style={{ padding: "3px 8px", fontSize: 9, fontWeight: 900, color: "#64748B", textTransform: "uppercase" }}>Prospecto</span>
                    <span style={{ padding: "3px 8px", fontSize: 9, fontWeight: 900, color: theme.primary600, backgroundColor: "#FFFFFF", borderRadius: 6, textTransform: "uppercase" }}>Cliente</span>
                  </div>
                </div>
                <div style={{ height: 40, padding: "0 14px", backgroundColor: "#FFFFFF", border: "1px solid #CBD5E1", borderRadius: 11, display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 12, fontWeight: 700, color: "#1E293B" }}>
                  <span>Sofía Mendoza — Grupo Altavista</span>
                  <ChevronRight size={15} color="#64748B" style={{ transform: "rotate(90deg)" }} />
                </div>
              </div>

              <div style={{ backgroundColor: "#F8FAFC", border: "1px solid #CBD5E1", borderRadius: 14, padding: 12 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                  <span style={{ fontSize: 10, fontWeight: 900, color: "#475569", textTransform: "uppercase", letterSpacing: "0.08em", display: "flex", alignItems: "center", gap: 5 }}>
                    <Clock size={11} /> 2. ¿A qué hora?
                  </span>
                  <span style={{ fontSize: 9.5, fontWeight: 700, color: "#475569", backgroundColor: "#FFFFFF", padding: "2px 8px", borderRadius: 99, border: "1px solid #CBD5E1" }}>
                    {selectedDay} de noviembre
                  </span>
                </div>
                <div style={{ padding: "11px 14px", backgroundColor: "#FFFFFF", border: `1.5px solid ${theme.primary500}`, borderRadius: 11, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontSize: 12.5, fontWeight: 900, color: theme.primary600, display: "flex", alignItems: "center", gap: 7 }}>
                    <Clock size={15} color={theme.primary500} /> 11:00 Hrs
                  </span>
                  <ChevronRight size={15} color="#64748B" />
                </div>
              </div>

              <div style={{ backgroundColor: "#F8FAFC", border: "1px solid #CBD5E1", borderRadius: 14, padding: 12, display: "flex", flexDirection: "column", gap: 10 }}>
                <span style={{ fontSize: 10, fontWeight: 900, color: "#475569", textTransform: "uppercase", letterSpacing: "0.08em", display: "flex", alignItems: "center", gap: 5 }}>
                  <FileText size={11} /> 3. Detalles (Opcional)
                </span>
                <div>
                  <div style={{ fontSize: 9, fontWeight: 800, color: "#64748B", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 6 }}>
                    Plataforma de Videollamada
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8 }}>
                    <div style={{ padding: "10px 6px", borderRadius: 11, backgroundColor: "#FFFFFF", border: "1px solid #CBD5E1", color: "#475569", display: "flex", flexDirection: "column", alignItems: "center", gap: 4, fontSize: 10, fontWeight: 700 }}>
                      <Video size={17} color="#64748B" /> MiroTalk
                    </div>
                    <div style={{ padding: "10px 6px", borderRadius: 11, backgroundColor: "#2563EB", border: "1px solid #2563EB", color: "#FFFFFF", display: "flex", flexDirection: "column", alignItems: "center", gap: 4, fontSize: 10, fontWeight: 800, boxShadow: "0 6px 14px rgba(37,99,235,0.28)" }}>
                      <Video size={17} color="#FFFFFF" /> Google Meet
                    </div>
                    <div style={{ padding: "10px 6px", borderRadius: 11, backgroundColor: "#FFFFFF", border: "1px solid #CBD5E1", color: "#475569", display: "flex", flexDirection: "column", alignItems: "center", gap: 4, fontSize: 10, fontWeight: 700 }}>
                      <LinkIcon size={17} color="#64748B" /> Enlace Propio
                    </div>
                  </div>
                </div>
                <div style={{ backgroundColor: "#FFFFFF", border: "1px solid #CBD5E1", borderRadius: 10, padding: "9px 12px", fontSize: 11.5, color: "#334155" }}>
                  Revisión final de expansión de 10 usuarios adicionales.
                </div>
              </div>

              <div
                style={{
                  marginTop: "auto",
                  width: "100%",
                  padding: "14px 0",
                  borderRadius: 14,
                  background: `linear-gradient(135deg, ${theme.primary600} 0%, ${theme.primary500} 100%)`,
                  color: "#FFFFFF",
                  fontSize: 11,
                  fontWeight: 900,
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  boxShadow: "0 8px 22px -4px rgba(37,99,235,0.42)",
                }}
              >
                <CalendarIcon size={15} /> Confirmar Cita a las 11:00
              </div>
            </div>
          </div>

          {/* Modal ¡Cita Agendada! 1:1 */}
          {showSuccess && (
            <div style={{ position: "absolute", inset: 0, backgroundColor: "rgba(15, 23, 42, 0.35)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 40 }}>
              <div
                style={{
                  width: 390,
                  backgroundColor: "#FFFFFF",
                  borderRadius: 24,
                  border: "1px solid #CBD5E1",
                  padding: 30,
                  textAlign: "center",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  boxShadow: "0 24px 60px rgba(15,23,42,0.28)",
                  transform: `scale(${interpolate(successEnter, [0, 1], [0.9, 1])})`,
                  opacity: successEnter,
                }}
              >
                <div style={{ width: 74, height: 74, borderRadius: 99, backgroundColor: "#ECFDF5", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 18 }}>
                  <div style={{ width: 52, height: 52, borderRadius: 15, backgroundColor: "#10B981", transform: "rotate(12deg)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <CalendarIcon size={26} color="#FFFFFF" style={{ transform: "rotate(-12deg)" }} />
                  </div>
                </div>
                <h3 style={{ margin: "0 0 6px", fontSize: 24, fontWeight: 900, color: "#0F172A" }}>¡Cita Agendada!</h3>
                <p style={{ margin: "0 0 4px", fontSize: 13.5, color: "#475569" }}>
                  Con <strong style={{ color: "#0F172A" }}>Sofía Mendoza</strong> · Vie 27 nov, 11:00
                </p>
                <span style={{ fontSize: 10, fontWeight: 900, color: "#047857", textTransform: "uppercase", letterSpacing: "0.09em", backgroundColor: "#DCFCE7", padding: "5px 12px", borderRadius: 99, border: "1px solid #86EFAC", margin: "10px 0 18px" }}>
                  Invitación enviada + Google Calendar
                </span>

                <div style={{ width: "100%", padding: 15, backgroundColor: "#EFF6FF", border: "1px solid #93C5FD", borderRadius: 16 }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginBottom: 10 }}>
                    <div style={{ width: 28, height: 28, borderRadius: 99, backgroundColor: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Video size={14} color="#2563EB" />
                    </div>
                    <span style={{ fontSize: 11, fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.08em", color: "#1E40AF" }}>
                      Sala de Meet Generada
                    </span>
                  </div>
                  <div style={{ width: "100%", padding: "10px 0", backgroundColor: "#FFFFFF", border: "1px solid #93C5FD", color: "#2563EB", borderRadius: 10, fontSize: 12, fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                    <Copy size={14} /> COPIAR ENLACE
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </RealMainLayout>

      <CleanCursor
        frame={localFrame}
        points={[
          { frame: 0, x: 960, y: 500 },
          { frame: clickDay27, x: 1060, y: 765 },
          { frame: clickConfirm, x: 1580, y: 915 },
          { frame: 90, x: 1580, y: 915 },
        ]}
        clicks={[clickDay27, clickConfirm]}
      />
    </div>
  );
};

/**
 * ESCENA 6: Animación FUERA del software sobre FONDO CLARO (3.0s ágiles)
 * Al cliente le llega el correo → clic en "Unirse con Google Meet" → entra automáticamente a la sala.
 */
export const ExternalEmailToMeetScene: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const { fps } = useVideoConfig();

  const clickJoinFrame = tSec(1.35); // frame 40
  const inMeet = localFrame >= clickJoinFrame + 5;

  const emailEnter = spring({
    frame: localFrame,
    fps,
    config: { damping: 18, stiffness: 200 },
  });

  const meetEnter = spring({
    frame: Math.max(0, localFrame - (clickJoinFrame + 5)),
    fps,
    config: { damping: 18, stiffness: 200 },
  });

  return (
    <div style={{ position: "relative", width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT_SANS }}>
      {!inMeet ? (
        <div
          style={{
            width: 1160,
            borderRadius: 24,
            backgroundColor: "#FFFFFF",
            border: "1.5px solid #CBD5E1",
            boxShadow: "0 24px 60px rgba(15, 23, 42, 0.14)",
            overflow: "hidden",
            transform: `translateY(${interpolate(emailEnter, [0, 1], [24, 0])}px)`,
            opacity: emailEnter,
          }}
        >
          <div style={{ padding: "16px 28px", backgroundColor: "#F8FAFC", borderBottom: "1px solid #CBD5E1", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, backgroundColor: "#FEE2E2", border: "1px solid #FECACA", color: "#DC2626", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Mail size={18} />
              </div>
              <div>
                <div style={{ fontSize: 15, fontWeight: 800, color: "#0F172A" }}>Correo del cliente · sofia@altavista.mx</div>
                <div style={{ fontSize: 12, color: "#475569" }}>Invitación automática enviada desde SoloMyCRM</div>
              </div>
            </div>
            <span style={{ padding: "5px 12px", borderRadius: 99, backgroundColor: "#DCFCE7", border: "1px solid #86EFAC", color: "#15803D", fontSize: 11.5, fontWeight: 800 }}>
              Recibido al instante
            </span>
          </div>

          <div style={{ padding: "32px 40px" }}>
            <div style={{ fontSize: 11.5, fontWeight: 900, color: "#2563EB", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 8 }}>
              Invitación de Google Calendar
            </div>
            <h2 style={{ margin: "0 0 20px", fontSize: 30, fontWeight: 900, color: "#0F172A", letterSpacing: "-0.025em" }}>
              Reunión con Brayan Morales — Grupo Altavista
            </h2>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, padding: 20, borderRadius: 16, backgroundColor: "#F8FAFC", border: "1px solid #CBD5E1", marginBottom: 24 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 42, height: 42, borderRadius: 12, backgroundColor: "#EFF6FF", border: "1px solid #BFDBFE", color: "#2563EB", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <CalendarIcon size={20} />
                </div>
                <div>
                  <div style={{ fontSize: 11, fontWeight: 800, color: "#64748B", textTransform: "uppercase" }}>Cuándo</div>
                  <div style={{ fontSize: 15, fontWeight: 800, color: "#0F172A" }}>Vie 27 nov 2026 · 11:00 – 11:45</div>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 42, height: 42, borderRadius: 12, backgroundColor: "#DCFCE7", border: "1px solid #86EFAC", color: "#047857", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <User size={20} />
                </div>
                <div>
                  <div style={{ fontSize: 11, fontWeight: 800, color: "#64748B", textTransform: "uppercase" }}>Organizador</div>
                  <div style={{ fontSize: 15, fontWeight: 800, color: "#0F172A" }}>Brayan Morales · SoloMyCRM</div>
                </div>
              </div>
            </div>

            <div style={{ padding: 22, borderRadius: 18, backgroundColor: "#EFF6FF", border: "1.5px solid #93C5FD", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 20 }}>
              <div>
                <div style={{ fontSize: 15.5, fontWeight: 900, color: "#1E3A8A" }}>Información para unirse a Google Meet</div>
                <div style={{ fontFamily: FONT_MONO, fontSize: 13.5, fontWeight: 700, color: "#2563EB", marginTop: 4 }}>
                  https://meet.google.com/smx-k9qr-wzt
                </div>
              </div>

              <div
                style={{
                  padding: "14px 26px",
                  borderRadius: 12,
                  backgroundColor: "#1A73E8",
                  color: "#FFFFFF",
                  fontSize: 15,
                  fontWeight: 800,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  boxShadow: "0 10px 24px rgba(26, 115, 232, 0.35)",
                }}
              >
                <Video size={18} /> Unirse con Google Meet
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Sala Google Meet abierta automáticamente (sobre fondo claro) */
        <div
          style={{
            width: 1360,
            height: 790,
            borderRadius: 24,
            backgroundColor: "#FFFFFF",
            border: "1.5px solid #CBD5E1",
            boxShadow: "0 28px 70px rgba(15, 23, 42, 0.16)",
            padding: 24,
            display: "flex",
            flexDirection: "column",
            gap: 18,
            transform: `scale(${interpolate(meetEnter, [0, 1], [0.95, 1])})`,
            opacity: meetEnter,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingBottom: 14, borderBottom: "1px solid #E2E8F0" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 38, height: 38, borderRadius: 11, backgroundColor: "#00897B", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Video size={19} />
              </div>
              <div>
                <div style={{ fontSize: 16, fontWeight: 900, color: "#0F172A" }}>Google Meet · Grupo Altavista</div>
                <div style={{ fontFamily: FONT_MONO, fontSize: 12.5, color: "#475569" }}>meet.google.com/smx-k9qr-wzt</div>
              </div>
            </div>
            <span style={{ padding: "6px 14px", borderRadius: 99, backgroundColor: "#DCFCE7", border: "1px solid #86EFAC", color: "#15803D", fontSize: 12, fontWeight: 800 }}>
              ● Sala creada automáticamente · Conectados
            </span>
          </div>

          <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
            {[
              { initials: "SM", name: "Sofía Mendoza (Cliente)", grad: "linear-gradient(135deg, #2563EB, #60A5FA)", role: "Unida en 1 clic desde su correo" },
              { initials: "BM", name: "Brayan Morales (Vendedor)", grad: "linear-gradient(135deg, #059669, #34D399)", role: "Organizador · SoloMyCRM" },
            ].map((u) => (
              <div
                key={u.name}
                style={{
                  borderRadius: 18,
                  backgroundColor: "#F1F5F9",
                  border: "1px solid #CBD5E1",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <div
                  style={{
                    width: 122,
                    height: 122,
                    borderRadius: 999,
                    background: u.grad,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 42,
                    fontWeight: 900,
                    color: "#FFFFFF",
                    boxShadow: "0 14px 30px rgba(15,23,42,0.16)",
                  }}
                >
                  {u.initials}
                </div>
                <div style={{ marginTop: 18, fontSize: 18, fontWeight: 900, color: "#0F172A" }}>{u.name}</div>
                <div style={{ marginTop: 4, fontSize: 13.5, color: "#475569", fontWeight: 600 }}>{u.role}</div>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 16, paddingTop: 4 }}>
            <div style={{ width: 48, height: 48, borderRadius: 99, backgroundColor: "#E2E8F0", color: "#0F172A", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Mic size={20} />
            </div>
            <div style={{ width: 48, height: 48, borderRadius: 99, backgroundColor: "#E2E8F0", color: "#0F172A", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Video size={20} />
            </div>
            <div style={{ width: 64, height: 48, borderRadius: 99, backgroundColor: "#EA4335", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <PhoneOff size={20} />
            </div>
          </div>
        </div>
      )}

      {!inMeet && (
        <CleanCursor
          frame={localFrame}
          points={[
            { frame: 0, x: 960, y: 450 },
            { frame: clickJoinFrame, x: 1315, y: 685 },
            { frame: clickJoinFrame + 6, x: 1315, y: 685 },
          ]}
          clicks={[clickJoinFrame]}
        />
      )}
    </div>
  );
};

/**
 * ESCENA 7: Desde el software (`Calendario.jsx` pestaña `AGENDA` 1:1) — entrar al Meet en 1 clic
 */
export const RealCalendarioEntrarMeetScene: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const theme = CRM_THEMES.blue;
  const clickMeetFrame = tSec(0.95); // frame 28
  const clicked = localFrame >= clickMeetFrame;

  return (
    <div style={{ position: "relative", width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <RealMainLayout url="app.solomycrm.com/vendedor/calendario" activeNav="calendario">
        <div style={{ flex: 1, padding: 20, display: "grid", gridTemplateColumns: "2fr 1fr", gap: 20, backgroundColor: "#F1F5F9", minHeight: 0 }}>
          <RealCalendarGrid selectedDay={27} />

          <div style={{ backgroundColor: "#FFFFFF", border: "1px solid #CBD5E1", borderRadius: 14, padding: 18, display: "flex", flexDirection: "column", boxShadow: "0 1px 4px rgba(15,23,42,0.05)" }}>
            <div style={{ display: "flex", borderBottom: "1px solid #E2E8F0", marginBottom: 16 }}>
              <div style={{ flex: 1, padding: "10px 0", textAlign: "center", fontSize: 11.5, fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.1em", color: theme.primary600, borderBottom: `2.5px solid ${theme.primary500}` }}>
                Agenda
              </div>
              <div style={{ flex: 1, padding: "10px 0", textAlign: "center", fontSize: 11.5, fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.1em", color: "#64748B" }}>
                Agendar
              </div>
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: 14, marginBottom: 16, borderBottom: "1px solid #E2E8F0" }}>
              <div>
                <div style={{ fontSize: 20, fontWeight: 900, color: "#0F172A" }}>
                  Agenda <span style={{ color: theme.primary600 }}>27 nov</span>
                </div>
                <div style={{ fontSize: 10, fontWeight: 800, color: "#64748B", textTransform: "uppercase", letterSpacing: "0.08em" }}>
                  Planificación del día
                </div>
              </div>
              <div style={{ padding: 8, color: "#64748B" }}><RefreshCw size={18} /></div>
            </div>

            {/* Tarjeta CRM 1:1 */}
            <div style={{ backgroundColor: "#FFFFFF", border: `1.5px solid ${clicked ? "#2563EB" : "#CBD5E1"}`, borderRadius: 12, padding: 14, position: "relative", boxShadow: "0 4px 12px rgba(15,23,42,0.06)" }}>
              <div style={{ position: "absolute", top: 12, right: 12, backgroundColor: "#F1F5F9", border: "1px solid #CBD5E1", padding: "3px 7px", borderRadius: 8, fontSize: 9.5, fontWeight: 900, color: "#475569", display: "flex", alignItems: "center", gap: 4 }}>
                <Clock size={11} /> 11:00 AM
              </div>

              <div style={{ fontSize: 9.5, fontWeight: 900, color: "#64748B", textTransform: "uppercase", letterSpacing: "0.09em", marginBottom: 4 }}>
                Reunión con cliente
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
                <span style={{ fontSize: 14.5, fontWeight: 900, color: "#0F172A" }}>Sofía Mendoza</span>
                <ExternalLink size={13} color={theme.primary600} />
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "4px 12px", marginBottom: 10 }}>
                <span style={{ fontSize: 10, fontWeight: 700, color: "#64748B", textTransform: "uppercase", display: "flex", alignItems: "center", gap: 4 }}>
                  <Briefcase size={10} /> Grupo Altavista
                </span>
                <span style={{ fontSize: 10, fontWeight: 700, color: "#64748B", display: "flex", alignItems: "center", gap: 4 }}>
                  <Mail size={10} /> sofia@altavista.mx
                </span>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 10 }}>
                <span style={{ fontSize: 9.5, fontWeight: 900, color: "#64748B", textTransform: "uppercase" }}>Invitados:</span>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "2px 7px", backgroundColor: "#EFF6FF", border: "1px solid #BFDBFE", borderRadius: 6, fontSize: 9.5, fontWeight: 800, color: "#1D4ED8" }}>
                  <Mail size={9} /> sofia@altavista.mx
                </span>
              </div>

              <div style={{ padding: 10, backgroundColor: "#F8FAFC", border: "1px solid #E2E8F0", borderRadius: 8, marginBottom: 12 }}>
                <span style={{ fontSize: 10.5, fontStyle: "italic", color: "#475569" }}>
                  "Revisión final de expansión de 10 usuarios adicionales."
                </span>
              </div>

              <div style={{ display: "flex", gap: 8, paddingTop: 10, borderTop: "1px solid #E2E8F0" }}>
                <div
                  style={{
                    flex: 2,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 6,
                    padding: "10px 0",
                    backgroundColor: clicked ? "#1D4ED8" : "#2563EB",
                    color: "#FFFFFF",
                    fontSize: 11,
                    fontWeight: 900,
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    borderRadius: 9,
                    boxShadow: clicked ? "0 0 0 4px rgba(37,99,235,0.35)" : "0 6px 14px rgba(37,99,235,0.28)",
                  }}
                >
                  <Video size={14} /> Meet
                </div>
                <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "10px 0", backgroundColor: "#EFF6FF", color: "#2563EB", border: "1px solid #93C5FD", borderRadius: 9 }}>
                  <Copy size={14} />
                </div>
                <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "10px 0", backgroundColor: "#0F172A", color: "#34D399", borderRadius: 9 }}>
                  <CheckCircle size={15} />
                </div>
              </div>

              {clicked && (
                <div style={{ marginTop: 12, padding: "9px 12px", borderRadius: 10, backgroundColor: "#DCFCE7", border: "1px solid #86EFAC", color: "#047857", fontSize: 11.5, fontWeight: 800, display: "flex", alignItems: "center", gap: 7 }}>
                  <Video size={14} /> Entrando a meet.google.com/smx-k9qr-wzt
                </div>
              )}

              <div style={{ position: "absolute", top: 44, right: 12, display: "flex", gap: 4, color: "#94A3B8" }}>
                <Edit2 size={13} />
                <Trash2 size={13} />
              </div>
            </div>
          </div>
        </div>
      </RealMainLayout>

      <CleanCursor
        frame={localFrame}
        points={[
          { frame: 0, x: 1320, y: 420 },
          { frame: clickMeetFrame, x: 1495, y: 540 },
          { frame: 60, x: 1495, y: 540 },
        ]}
        clicks={[clickMeetFrame]}
      />
    </div>
  );
};
