import React from "react";
import { interpolate, spring, useVideoConfig } from "remotion";
import {
  Building2,
  CheckCircle2,
  Copy,
  ExternalLink,
  FileText,
  Mail,
  MessageSquare,
  Phone,
  Sparkles,
  Star,
} from "lucide-react";
import { CRM_THEMES, FONT_MONO } from "../theme";
import { CHOREO } from "../timeline.config";
import { CrmAppShell } from "../components/studio/CrmAppShell";

interface Scene3WhatsAppProps {
  frame: number;
}

const TEMPLATES = [
  {
    id: "t1",
    nombre: "Primer Contacto Inbound",
    canal: "WhatsApp",
    snippet: "Hola {{nombre}}, recibimos tu solicitud...",
  },
  {
    id: "t2",
    nombre: "Seguimiento Propuesta Comercial",
    canal: "WhatsApp Directo",
    snippet: "Hola {{nombre}}, revisé el alcance para {{empresa}}...",
  },
  {
    id: "t3",
    nombre: "Confirmación de Reunión",
    canal: "Recordatorio",
    snippet: "Hola {{nombre}}, confirmamos nuestra sesión...",
  },
];

export const Scene3WhatsApp: React.FC<Scene3WhatsAppProps> = ({ frame }) => {
  const { fps } = useVideoConfig();

  const templateSelected = frame >= CHOREO.waSelectTemplateClick;
  const varsResolved = frame >= CHOREO.waVariablesResolved;
  const sentClicked = frame >= CHOREO.waSendButtonClick;

  const modalSpring = spring({
    frame: Math.max(0, frame - 612),
    fps,
    config: { damping: 22, stiffness: 200 },
  });

  const sentToastSpring = spring({
    frame: Math.max(0, frame - CHOREO.waSendButtonClick),
    fps,
    config: { damping: 16, stiffness: 220 },
  });

  return (
    <CrmAppShell
      url="app.solomycrm.com/vendedor/prospectos"
      activeNav="prospectos"
      theme={CRM_THEMES.blue}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          padding: 22,
          backgroundColor: "#F8FAFC",
          position: "relative",
          display: "flex",
          flexDirection: "column",
          gap: 16,
        }}
      >
        {/* Ficha de Prospecto de fondo (ProspectoDetalle.jsx) */}
        <div
          style={{
            backgroundColor: "#FFFFFF",
            borderRadius: 18,
            padding: "18px 22px",
            border: "1px solid #E2E8F0",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 54,
                height: 54,
                borderRadius: 16,
                background: "linear-gradient(135deg, #2563EB, #1D4ED8)",
                color: "#FFFFFF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 20,
                fontWeight: 800,
              }}
            >
              SR
            </div>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ fontSize: 20, fontWeight: 800, color: "#0F172A" }}>
                  Sofía Ramírez
                </span>
                <span
                  style={{
                    padding: "3px 10px",
                    borderRadius: 999,
                    backgroundColor: "#EDE9FE",
                    color: "#6D28D9",
                    fontSize: 11.5,
                    fontWeight: 800,
                  }}
                >
                  Propuesta Enviada
                </span>
                <div style={{ display: "flex", gap: 2 }}>
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} size={13} fill="#FACC15" color="#FACC15" />
                  ))}
                </div>
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  marginTop: 5,
                  fontSize: 13,
                  color: "#64748B",
                  fontWeight: 600,
                }}
              >
                <span style={{ display: "flex", alignItems: "center", gap: 5 }}>
                  <Building2 size={14} /> Grupo Textil Norte
                </span>
                <span style={{ display: "flex", alignItems: "center", gap: 5 }}>
                  <Phone size={14} /> +52 81 2394 8810
                </span>
                <span style={{ display: "flex", alignItems: "center", gap: 5 }}>
                  <Mail size={14} /> sramirez@textilnorte.mx
                </span>
              </div>
            </div>
          </div>

          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 11.5, fontWeight: 700, color: "#64748B" }}>Valor Estimado</div>
            <div style={{ fontSize: 24, fontWeight: 800, color: "#059669" }}>$94,000 MXN</div>
          </div>
        </div>

        {/* Modal Plantillas de Mensajes (fiel a PlantillasMensajesModal.jsx) */}
        <div
          style={{
            flex: 1,
            backgroundColor: "#FFFFFF",
            borderRadius: 20,
            border: "1.5px solid #CBD5E1",
            boxShadow: "0 28px 65px rgba(15, 23, 42, 0.14)",
            display: "grid",
            gridTemplateColumns: "340px 1fr",
            overflow: "hidden",
            transform: `scale(${interpolate(modalSpring, [0, 1], [0.96, 1])})`,
            opacity: modalSpring,
          }}
        >
          {/* Columna izquierda: Selector de plantillas */}
          <div
            style={{
              borderRight: "1px solid #E2E8F0",
              padding: 18,
              backgroundColor: "#F8FAFC",
              display: "flex",
              flexDirection: "column",
              gap: 12,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <FileText size={17} color="#4F46E5" />
              <span style={{ fontSize: 15, fontWeight: 800, color: "#0F172A" }}>
                Plantillas Rápidas
              </span>
            </div>

            {TEMPLATES.map((tpl, idx) => {
              const active = templateSelected ? idx === 1 : idx === 0;
              return (
                <div
                  key={tpl.id}
                  style={{
                    padding: "13px 14px",
                    borderRadius: 13,
                    backgroundColor: active ? "#EEF2FF" : "#FFFFFF",
                    border: active ? "2px solid #6366F1" : "1px solid #E2E8F0",
                    boxShadow: active ? "0 8px 20px rgba(99, 102, 241, 0.15)" : "none",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: 13.5, fontWeight: 800, color: "#0F172A" }}>
                      {tpl.nombre}
                    </span>
                  </div>
                  <div
                    style={{
                      display: "inline-block",
                      marginTop: 4,
                      padding: "2px 8px",
                      borderRadius: 999,
                      backgroundColor: active ? "#DBEAFE" : "#F1F5F9",
                      color: active ? "#1D4ED8" : "#64748B",
                      fontSize: 10.5,
                      fontWeight: 700,
                    }}
                  >
                    {tpl.canal}
                  </div>
                  <div style={{ fontSize: 12, color: "#64748B", marginTop: 6 }}>
                    {tpl.snippet}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Columna derecha: Vista previa con variables dinámicas {{nombre}} y {{empresa}} */}
          <div
            style={{
              padding: "22px 28px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <Sparkles size={16} color="#059669" />
                  <span style={{ fontSize: 14, fontWeight: 800, color: "#0F172A" }}>
                    Vista Previa Inteligente · Variables Autocompletadas
                  </span>
                </div>
                <span
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 11.5,
                    fontWeight: 700,
                    color: varsResolved ? "#059669" : "#6366F1",
                    backgroundColor: varsResolved ? "#DCFCE7" : "#EEF2FF",
                    padding: "4px 10px",
                    borderRadius: 999,
                  }}
                >
                  {varsResolved ? "✓ Datos reales insertados" : "Detectando {{variables}}..."}
                </span>
              </div>

              {/* Burbuja estilo WhatsApp */}
              <div
                style={{
                  borderRadius: 18,
                  padding: "22px 24px",
                  backgroundColor: "#ECFDF5",
                  border: "1.5px solid #A7F3D0",
                  fontSize: 17,
                  lineHeight: 1.65,
                  color: "#0F172A",
                  fontWeight: 500,
                  boxShadow: "0 10px 25px rgba(16, 185, 129, 0.08)",
                }}
              >
                Hola{" "}
                <span
                  style={{
                    display: "inline-block",
                    padding: "2px 10px",
                    borderRadius: 8,
                    fontFamily: varsResolved ? "inherit" : FONT_MONO,
                    fontWeight: 800,
                    backgroundColor: varsResolved ? "#10B981" : "#E0E7FF",
                    color: varsResolved ? "#FFFFFF" : "#4338CA",
                  }}
                >
                  {varsResolved ? "Sofía Ramírez" : "{{nombre}}"}
                </span>
                , te comparto el resumen comercial que preparamos para{" "}
                <span
                  style={{
                    display: "inline-block",
                    padding: "2px 10px",
                    borderRadius: 8,
                    fontFamily: varsResolved ? "inherit" : FONT_MONO,
                    fontWeight: 800,
                    backgroundColor: varsResolved ? "#059669" : "#E0E7FF",
                    color: varsResolved ? "#FFFFFF" : "#4338CA",
                  }}
                >
                  {varsResolved ? "Grupo Textil Norte" : "{{empresa}}"}
                </span>
                . ¿Te queda bien revisarlo hoy a las 4:30 PM en una llamada de 10 minutos?
              </div>

              {/* Chips informativos de variables */}
              <div style={{ display: "flex", gap: 8, marginTop: 14, flexWrap: "wrap" }}>
                {[
                  { token: "{{nombre}}", val: "Sofía Ramírez" },
                  { token: "{{empresa}}", val: "Grupo Textil Norte" },
                  { token: "{{vendedor}}", val: "Equipo Comercial" },
                ].map((chip) => (
                  <span
                    key={chip.token}
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 11.5,
                      padding: "4px 10px",
                      borderRadius: 8,
                      backgroundColor: "#F1F5F9",
                      color: "#475569",
                      border: "1px solid #E2E8F0",
                    }}
                  >
                    <strong>{chip.token}</strong> → {chip.val}
                  </span>
                ))}
              </div>
            </div>

            {/* Botonera inferior con acceso directo a WhatsApp (target exacto en frame 858) */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                paddingTop: 16,
                borderTop: "1px solid #E2E8F0",
              }}
            >
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "10px 16px",
                  borderRadius: 11,
                  border: "1px solid #CBD5E1",
                  color: "#475569",
                  fontSize: 13,
                  fontWeight: 700,
                }}
              >
                <Copy size={15} /> Copiar texto
              </div>

              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "13px 26px",
                  borderRadius: 13,
                  background: sentClicked
                    ? "linear-gradient(135deg, #059669, #047857)"
                    : "linear-gradient(135deg, #22C55E, #16A34A)",
                  color: "#FFFFFF",
                  fontSize: 15,
                  fontWeight: 800,
                  boxShadow: "0 14px 30px rgba(22, 163, 74, 0.35)",
                  transform: sentClicked ? "scale(0.98)" : "scale(1)",
                }}
              >
                <MessageSquare size={18} />
                Enviar por WhatsApp Directo
                <ExternalLink size={15} />
              </div>
            </div>
          </div>
        </div>

        {/* Confirmación instantánea al hacer clic en WhatsApp */}
        {sentClicked && (
          <div
            style={{
              position: "absolute",
              top: 26,
              right: 30,
              padding: "12px 20px",
              borderRadius: 14,
              backgroundColor: "#065F46",
              color: "#FFFFFF",
              display: "flex",
              alignItems: "center",
              gap: 10,
              fontSize: 13.5,
              fontWeight: 800,
              boxShadow: "0 18px 40px rgba(6, 95, 70, 0.4)",
              transform: `translateY(${interpolate(sentToastSpring, [0, 1], [-16, 0])}px)`,
              opacity: sentToastSpring,
              zIndex: 80,
            }}
          >
            <CheckCircle2 size={18} color="#34D399" />
            WhatsApp abierto con mensaje personalizado · Actividad registrada
          </div>
        )}
      </div>
    </CrmAppShell>
  );
};
