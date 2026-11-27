import React from "react";
import { interpolate, spring, useVideoConfig } from "remotion";
import {
  Calendar,
  CheckCircle2,
  Clock,
  CreditCard,
  FileText,
  Repeat,
  Video,
} from "lucide-react";
import { CRM_THEMES, FONT_MONO } from "../theme";
import { CHOREO } from "../timeline.config";
import { CrmAppShell } from "../components/studio/CrmAppShell";

interface Scene4ModulosCalendarioProps {
  frame: number;
}

export const Scene4ModulosCalendario: React.FC<Scene4ModulosCalendarioProps> = ({
  frame,
}) => {
  const { fps } = useVideoConfig();
  const showCalendar = frame >= CHOREO.calendarCutFrame;
  const slotSelected = frame >= CHOREO.calendarSlotClick;
  const meetingConfirmed = frame >= CHOREO.calendarConfirmClick;
  const pdfHighlighted = frame >= CHOREO.modulosHighlightPdf;

  const cutSpring = spring({
    frame: Math.max(0, frame - CHOREO.calendarCutFrame),
    fps,
    config: { damping: 22, stiffness: 230 },
  });

  const confirmSpring = spring({
    frame: Math.max(0, frame - CHOREO.calendarConfirmClick),
    fps,
    config: { damping: 16, stiffness: 220 },
  });

  if (!showCalendar) {
    // Sub-escena 4A: Ficha Modular del Cliente (ModulosCliente.jsx)
    return (
      <CrmAppShell
        url="app.solomycrm.com/vendedor/clientes"
        activeNav="clientes"
        theme={CRM_THEMES.blue}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            padding: 24,
            backgroundColor: "#F8FAFC",
            display: "flex",
            flexDirection: "column",
            gap: 18,
          }}
        >
          {/* Cabecera Cliente */}
          <div
            style={{
              backgroundColor: "#FFFFFF",
              borderRadius: 18,
              padding: "16px 22px",
              border: "1px solid #E2E8F0",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ fontSize: 21, fontWeight: 800, color: "#0F172A" }}>
                  Logística Pacífico S.A. de C.V.
                </span>
                <span
                  style={{
                    padding: "4px 10px",
                    borderRadius: 999,
                    backgroundColor: "#DCFCE7",
                    color: "#15803D",
                    fontSize: 11.5,
                    fontWeight: 800,
                  }}
                >
                  Cliente Activo
                </span>
              </div>
              <div style={{ fontSize: 13, color: "#64748B", marginTop: 4 }}>
                Contacto principal: Carlos Mendoza · Módulos flexibles personalizados
              </div>
            </div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 13, fontWeight: 700, color: "#2563EB" }}>
              LTV Acumulado · $342,000 MXN
            </div>
          </div>

          {/* 3 Módulos Flexibles: Contratos PDF, Pagos, Suscripciones */}
          <div style={{ flex: 1, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 18 }}>
            {/* 1. Contratos PDF */}
            <div
              style={{
                backgroundColor: "#FFFFFF",
                borderRadius: 18,
                padding: 20,
                border: "1px solid #E2E8F0",
                display: "flex",
                flexDirection: "column",
                gap: 12,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 11,
                    backgroundColor: "#EFF6FF",
                    color: "#2563EB",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <FileText size={19} />
                </div>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 800, color: "#0F172A" }}>Contratos PDF</div>
                  <div style={{ fontSize: 11.5, color: "#64748B" }}>Expediente legal en la nube</div>
                </div>
              </div>

              {[
                { name: "Contrato_Marco_2026.pdf", vigencia: "Vigente · Dic 2026", ok: true },
                { name: "Anexo_SLA_Logistica.pdf", vigencia: "Firmado digitalmente", ok: true },
                { name: "Poliza_Soporte_VIP.pdf", vigencia: "Renovación anual", ok: true },
              ].map((doc) => (
                <div
                  key={doc.name}
                  style={{
                    padding: "12px 14px",
                    borderRadius: 12,
                    backgroundColor: "#F8FAFC",
                    border: "1px solid #E2E8F0",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: "#0F172A" }}>{doc.name}</div>
                    <div style={{ fontSize: 11, color: "#059669", fontWeight: 700, marginTop: 2 }}>
                      {doc.vigencia}
                    </div>
                  </div>
                  <span
                    style={{
                      padding: "4px 8px",
                      borderRadius: 6,
                      backgroundColor: "#FEE2E2",
                      color: "#DC2626",
                      fontSize: 10,
                      fontWeight: 800,
                    }}
                  >
                    PDF
                  </span>
                </div>
              ))}
            </div>

            {/* 2. Control de Pagos (resaltado por el cursor) */}
            <div
              style={{
                backgroundColor: "#FFFFFF",
                borderRadius: 18,
                padding: 20,
                border: pdfHighlighted ? "2px solid #2563EB" : "1px solid #E2E8F0",
                boxShadow: pdfHighlighted ? "0 18px 40px rgba(37,99,235,0.14)" : "none",
                display: "flex",
                flexDirection: "column",
                gap: 12,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 11,
                    backgroundColor: "#ECFDF5",
                    color: "#059669",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <CreditCard size={19} />
                </div>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 800, color: "#0F172A" }}>Historial de Pagos</div>
                  <div style={{ fontSize: 11.5, color: "#64748B" }}>Cobranza al corriente</div>
                </div>
              </div>

              {[
                { concepto: "Mensualidad Noviembre", monto: "$28,500", estado: "Pagado", bg: "#DCFCE7", col: "#15803D" },
                { concepto: "Mensualidad Octubre", monto: "$28,500", estado: "Pagado", bg: "#DCFCE7", col: "#15803D" },
                { concepto: "Mensualidad Diciembre", monto: "$28,500", estado: "Programado", bg: "#FEF3C7", col: "#B45309" },
              ].map((pago) => (
                <div
                  key={pago.concepto}
                  style={{
                    padding: "12px 14px",
                    borderRadius: 12,
                    backgroundColor: "#F8FAFC",
                    border: "1px solid #E2E8F0",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: "#0F172A" }}>{pago.concepto}</div>
                    <div style={{ fontFamily: FONT_MONO, fontSize: 12.5, fontWeight: 800, color: "#0F172A", marginTop: 2 }}>
                      {pago.monto} MXN
                    </div>
                  </div>
                  <span
                    style={{
                      padding: "4px 10px",
                      borderRadius: 999,
                      backgroundColor: pago.bg,
                      color: pago.col,
                      fontSize: 11,
                      fontWeight: 800,
                    }}
                  >
                    {pago.estado}
                  </span>
                </div>
              ))}
            </div>

            {/* 3. Suscripciones Recurrentes */}
            <div
              style={{
                backgroundColor: "#FFFFFF",
                borderRadius: 18,
                padding: 20,
                border: "1px solid #E2E8F0",
                display: "flex",
                flexDirection: "column",
                gap: 12,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 11,
                    backgroundColor: "#F5F3FF",
                    color: "#7C3AED",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Repeat size={19} />
                </div>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 800, color: "#0F172A" }}>Suscripciones</div>
                  <div style={{ fontSize: 11.5, color: "#64748B" }}>Ingresos recurrentes MRR</div>
                </div>
              </div>

              <div
                style={{
                  padding: 18,
                  borderRadius: 14,
                  background: "linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)",
                  color: "#FFFFFF",
                }}
              >
                <div style={{ fontSize: 12, fontWeight: 700, opacity: 0.85 }}>PLAN CORPORATIVO ANUAL</div>
                <div style={{ fontSize: 28, fontWeight: 900, marginTop: 4 }}>$28,500 / mes</div>
                <div style={{ fontSize: 12, marginTop: 8, opacity: 0.9 }}>
                  ✓ Renovación automática activa · Próximo corte 01 Dic
                </div>
              </div>

              <div
                style={{
                  padding: "12px 14px",
                  borderRadius: 12,
                  backgroundColor: "#F8FAFC",
                  border: "1px solid #E2E8F0",
                  fontSize: 12.5,
                  color: "#475569",
                  fontWeight: 600,
                }}
              >
                45 licencias activas · 100% adopción del equipo
              </div>
            </div>
          </div>
        </div>
      </CrmAppShell>
    );
  }

  // Sub-escena 4B: Corte dinámico al Calendario con sincronización Google Calendar
  return (
    <CrmAppShell
      url="app.solomycrm.com/vendedor/calendario"
      activeNav="calendario"
      theme={CRM_THEMES.blue}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          padding: 24,
          backgroundColor: "#F8FAFC",
          display: "flex",
          flexDirection: "column",
          gap: 18,
          transform: `translateX(${interpolate(cutSpring, [0, 1], [35, 0])}px)`,
          opacity: cutSpring,
        }}
      >
        {/* Header con badge de Google Calendar */}
        <div
          style={{
            backgroundColor: "#FFFFFF",
            borderRadius: 18,
            padding: "14px 22px",
            border: "1px solid #E2E8F0",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <Calendar size={22} color="#2563EB" />
            <span style={{ fontSize: 20, fontWeight: 800, color: "#0F172A" }}>
              Agenda Comercial · Noviembre 2026
            </span>
          </div>

          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "7px 14px",
              borderRadius: 999,
              backgroundColor: "#ECFDF5",
              border: "1px solid #A7F3D0",
              color: "#047857",
              fontSize: 12.5,
              fontWeight: 800,
            }}
          >
            <span style={{ width: 8, height: 8, borderRadius: 99, backgroundColor: "#10B981" }} />
            Google Calendar Conectado · Bidireccional
          </div>
        </div>

        <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1.15fr 1fr", gap: 18 }}>
          {/* Selector de horarios disponibles */}
          <div
            style={{
              backgroundColor: "#FFFFFF",
              borderRadius: 18,
              padding: 22,
              border: "1px solid #E2E8F0",
              display: "flex",
              flexDirection: "column",
              gap: 14,
            }}
          >
            <div style={{ fontSize: 15, fontWeight: 800, color: "#0F172A" }}>
              Jueves 26 de Noviembre · Horarios Disponibles
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              {[
                { hora: "09:30 AM", label: "Ocupado (Google)", busy: true },
                { hora: "11:00 AM", label: "Disponible", target: true },
                { hora: "01:00 PM", label: "Disponible" },
                { hora: "04:00 PM", label: "Demo Grupo Regio", busy: true },
                { hora: "05:00 PM", label: "Disponible" },
                { hora: "06:00 PM", label: "Disponible" },
              ].map((slot) => {
                const isSelected = Boolean(slot.target && slotSelected);
                return (
                  <div
                    key={slot.hora}
                    style={{
                      padding: "16px 16px",
                      borderRadius: 14,
                      backgroundColor: slot.busy
                        ? "#F1F5F9"
                        : isSelected
                        ? "#2563EB"
                        : "#FFFFFF",
                      border: isSelected
                        ? "2px solid #1D4ED8"
                        : "1px solid #E2E8F0",
                      color: slot.busy
                        ? "#94A3B8"
                        : isSelected
                        ? "#FFFFFF"
                        : "#0F172A",
                      boxShadow: isSelected
                        ? "0 14px 28px rgba(37, 99, 235, 0.30)"
                        : "none",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 15, fontWeight: 800 }}>
                      <Clock size={15} />
                      {slot.hora}
                    </div>
                    <div style={{ fontSize: 11.5, marginTop: 4, opacity: 0.85, fontWeight: 600 }}>
                      {isSelected ? "✓ Seleccionado" : slot.label}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Tarjeta de Confirmación de Reunión + Google Meet */}
          <div
            style={{
              backgroundColor: "#FFFFFF",
              borderRadius: 18,
              padding: 24,
              border: meetingConfirmed ? "2px solid #10B981" : "1px solid #E2E8F0",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div style={{ fontSize: 16, fontWeight: 800, color: "#0F172A" }}>
                Nueva Reunión de Renovación
              </div>

              <div
                style={{
                  padding: 16,
                  borderRadius: 14,
                  backgroundColor: "#F8FAFC",
                  border: "1px solid #E2E8F0",
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                }}
              >
                <div style={{ fontSize: 14, fontWeight: 800, color: "#0F172A" }}>
                  Cliente: Carlos Mendoza · Logística Pacífico
                </div>
                <div style={{ fontSize: 13, color: "#475569", fontWeight: 600 }}>
                  Horario: {slotSelected ? "Jueves 26 Nov · 11:00 AM" : "Selecciona horario"}
                </div>
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    color: "#2563EB",
                    fontSize: 12.5,
                    fontWeight: 700,
                  }}
                >
                  <Video size={15} /> Enlace de videollamada e invitación automática
                </div>
              </div>

              {meetingConfirmed && (
                <div
                  style={{
                    padding: "14px 16px",
                    borderRadius: 14,
                    backgroundColor: "#ECFDF5",
                    border: "1px solid #6EE7B7",
                    color: "#065F46",
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    fontSize: 13,
                    fontWeight: 800,
                    transform: `scale(${interpolate(confirmSpring, [0, 1], [0.92, 1])})`,
                  }}
                >
                  <CheckCircle2 size={19} color="#10B981" />
                  ¡Cita sincronizada en Google Calendar e invitación enviada!
                </div>
              )}
            </div>

            <div
              style={{
                padding: "14px 22px",
                borderRadius: 13,
                background: meetingConfirmed
                  ? "linear-gradient(135deg, #10B981, #059669)"
                  : "linear-gradient(135deg, #2563EB, #1D4ED8)",
                color: "#FFFFFF",
                textAlign: "center",
                fontSize: 15,
                fontWeight: 800,
                boxShadow: "0 12px 26px rgba(37, 99, 235, 0.28)",
              }}
            >
              {meetingConfirmed ? "✓ Agendada en Google Calendar" : "Confirmar y Sincronizar Cita"}
            </div>
          </div>
        </div>
      </div>
    </CrmAppShell>
  );
};
