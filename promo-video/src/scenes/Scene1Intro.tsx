import React from "react";
import { Easing, interpolate, spring, useVideoConfig } from "remotion";
import {
  ArrowUpRight,
  Bell,
  Calendar,
  CheckCircle2,
  Phone,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import { CRM_THEMES, FONT_MONO } from "../theme";
import { CrmAppShell } from "../components/studio/CrmAppShell";

interface Scene1IntroProps {
  frame: number;
}

const FUNNEL_PREVIEW = [
  { label: "Prospectos Nuevos", value: 148, delta: "+18 hoy", grad: "linear-gradient(135deg, #3B82F6, #1D4ED8)", pct: "100%" },
  { label: "En Contacto", value: 96, delta: "64.8%", grad: "linear-gradient(135deg, #0EA5E9, #0284C7)", pct: "64.8%" },
  { label: "Reunión Agendada", value: 54, delta: "56.2%", grad: "linear-gradient(135deg, #8B5CF6, #6D28D9)", pct: "56.2%" },
  { label: "Venta Ganada", value: 29, delta: "+$486k", grad: "linear-gradient(135deg, #10B981, #059669)", pct: "53.7%" },
];

export const Scene1Intro: React.FC<Scene1IntroProps> = ({ frame }) => {
  const { fps } = useVideoConfig();
  const theme = CRM_THEMES.blue;

  const countP = interpolate(frame, [8, 75], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const revenue = Math.round(486500 * countP);
  const leads = Math.round(148 * countP);
  const calls = Math.round(64 * countP);
  const meetings = Math.round(12 * countP);

  return (
    <CrmAppShell url="app.solomycrm.com/vendedor" activeNav="dashboard" theme={theme}>
      <div
        style={{
          width: "100%",
          height: "100%",
          padding: 24,
          display: "flex",
          flexDirection: "column",
          gap: 18,
          backgroundColor: "#F8FAFC",
        }}
      >
        {/* Top Header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <h2 style={{ margin: 0, fontSize: 24, fontWeight: 800, color: "#0F172A", letterSpacing: "-0.02em" }}>
                Resumen Comercial de Hoy
              </h2>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "4px 11px",
                  borderRadius: 999,
                  backgroundColor: "#DCFCE7",
                  color: "#15803D",
                  fontSize: 12,
                  fontWeight: 700,
                }}
              >
                <Zap size={13} /> En vivo · Sin retrasos
              </span>
            </div>
            <p style={{ margin: "4px 0 0", fontSize: 13.5, color: "#64748B", fontWeight: 500 }}>
              Todo tu embudo, llamadas y cierres del día en una sola vista
            </p>
          </div>

          {/* Selector de periodo fiel a Dashboard.jsx */}
          <div
            style={{
              display: "flex",
              gap: 4,
              padding: 4,
              borderRadius: 12,
              backgroundColor: "#E2E8F0",
            }}
          >
            {["Hoy", "Semana", "Mes", "Total"].map((p, idx) => (
              <div
                key={p}
                style={{
                  padding: "7px 16px",
                  borderRadius: 9,
                  backgroundColor: idx === 0 ? "#FFFFFF" : "transparent",
                  color: idx === 0 ? "#0F172A" : "#64748B",
                  fontSize: 12.5,
                  fontWeight: 700,
                  boxShadow: idx === 0 ? "0 2px 6px rgba(15,23,42,0.08)" : "none",
                }}
              >
                {p}
              </div>
            ))}
          </div>
        </div>

        {/* Fila 4 KPIs */}
        <div style={{ display: "grid", gridTemplateColumns: "1.35fr 1fr 1fr 1fr", gap: 16 }}>
          {[
            {
              label: "Ventas Facturadas (Mes)",
              val: `$${revenue.toLocaleString("es-MX")}`,
              badge: "+28.4% vs mes ant.",
              color: "#10B981",
              bg: "#ECFDF5",
              Icon: TrendingUp,
            },
            {
              label: "Prospectos Activos",
              val: String(leads),
              badge: "+18 nuevos hoy",
              color: "#2563EB",
              bg: "#EFF6FF",
              Icon: Users,
            },
            {
              label: "Llamadas Efectivas",
              val: String(calls),
              badge: "92% meta diaria",
              color: "#7C3AED",
              bg: "#F5F3FF",
              Icon: Phone,
            },
            {
              label: "Reuniones Hoy",
              val: String(meetings),
              badge: "4 por cerrar",
              color: "#EA580C",
              bg: "#FFF7ED",
              Icon: Calendar,
            },
          ].map((kpi, i) => {
            const cardSpring = spring({
              frame: Math.max(0, frame - i * 4),
              fps,
              config: { damping: 20, stiffness: 210 },
            });
            return (
              <div
                key={kpi.label}
                style={{
                  backgroundColor: "#FFFFFF",
                  borderRadius: 16,
                  padding: "18px 20px",
                  border: "1px solid #E2E8F0",
                  boxShadow: "0 8px 24px rgba(15, 23, 42, 0.04)",
                  transform: `translateY(${interpolate(cardSpring, [0, 1], [22, 0])}px)`,
                  opacity: cardSpring,
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: 12.5, fontWeight: 700, color: "#64748B" }}>{kpi.label}</span>
                  <div
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: 10,
                      backgroundColor: kpi.bg,
                      color: kpi.color,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <kpi.Icon size={17} />
                  </div>
                </div>
                <div
                  style={{
                    fontSize: 31,
                    fontWeight: 800,
                    color: "#0F172A",
                    letterSpacing: "-0.03em",
                    marginTop: 8,
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  {kpi.val}
                </div>
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 4,
                    marginTop: 8,
                    fontSize: 11.5,
                    fontWeight: 700,
                    color: kpi.color,
                    backgroundColor: kpi.bg,
                    padding: "3px 9px",
                    borderRadius: 999,
                  }}
                >
                  <ArrowUpRight size={13} />
                  {kpi.badge}
                </div>
              </div>
            );
          })}
        </div>

        {/* FunnelVisual fiel al componente real */}
        <div
          style={{
            backgroundColor: "#FFFFFF",
            borderRadius: 18,
            padding: 20,
            border: "1px solid #E2E8F0",
            display: "flex",
            flexDirection: "column",
            gap: 14,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 14, fontWeight: 800, color: "#0F172A", textTransform: "uppercase", letterSpacing: "0.04em" }}>
              Embudo de Conversión en Tiempo Real
            </span>
            <span style={{ fontFamily: FONT_MONO, fontSize: 12, fontWeight: 700, color: "#2563EB" }}>
              Tasa global de cierre · 34.2%
            </span>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
            {FUNNEL_PREVIEW.map((st, idx) => {
              const s = spring({
                frame: Math.max(0, frame - 12 - idx * 5),
                fps,
                config: { damping: 20, stiffness: 190 },
              });
              return (
                <div
                  key={st.label}
                  style={{
                    height: 158,
                    borderRadius: 14,
                    padding: 16,
                    background: st.grad,
                    color: "#FFFFFF",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    position: "relative",
                    overflow: "hidden",
                    transform: `scale(${interpolate(s, [0, 1], [0.92, 1])})`,
                    opacity: s,
                    boxShadow: "0 12px 26px rgba(15, 23, 42, 0.12)",
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      right: -18,
                      top: 0,
                      width: 90,
                      height: "100%",
                      background: "rgba(255,255,255,0.10)",
                      transform: "skewX(14deg)",
                    }}
                  />
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <span style={{ fontSize: 11.5, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.05em", maxWidth: 130 }}>
                      {st.label}
                    </span>
                    <span style={{ fontSize: 32, fontWeight: 900, lineHeight: 1 }}>{st.value}</span>
                  </div>

                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "8px 10px",
                      borderRadius: 9,
                      backgroundColor: "rgba(0,0,0,0.18)",
                      fontSize: 12,
                      fontWeight: 700,
                    }}
                  >
                    <span style={{ display: "flex", alignItems: "center", gap: 5 }}>
                      <CheckCircle2 size={14} /> Continúan
                    </span>
                    <span>{st.delta}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Fila inferior: Próximas acciones */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, flex: 1 }}>
          <div
            style={{
              backgroundColor: "#FFFFFF",
              borderRadius: 16,
              padding: "16px 20px",
              border: "1px solid #E2E8F0",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: 12,
                  backgroundColor: "#FEF2F2",
                  color: "#DC2626",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Bell size={20} />
              </div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 800, color: "#0F172A" }}>
                  2 seguimientos prioritarios hoy
                </div>
                <div style={{ fontSize: 12.5, color: "#64748B", marginTop: 2 }}>
                  Grupo Industrial Regio ($128,000) · Clínica Santa María ($64,000)
                </div>
              </div>
            </div>
            <span
              style={{
                padding: "6px 12px",
                borderRadius: 999,
                backgroundColor: "#FEE2E2",
                color: "#B91C1C",
                fontSize: 11.5,
                fontWeight: 800,
              }}
            >
              Atender ahora
            </span>
          </div>

          <div
            style={{
              backgroundColor: "#FFFFFF",
              borderRadius: 16,
              padding: "16px 20px",
              border: "1px solid #E2E8F0",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: 12,
                  backgroundColor: "#EFF6FF",
                  color: "#2563EB",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Calendar size={20} />
              </div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 800, color: "#0F172A" }}>
                  Próxima demo · 11:00 AM con Logística Pacífico
                </div>
                <div style={{ fontSize: 12.5, color: "#64748B", marginTop: 2 }}>
                  Google Meet listo · Recordatorio automático enviado
                </div>
              </div>
            </div>
            <span
              style={{
                padding: "6px 12px",
                borderRadius: 999,
                backgroundColor: "#DBEAFE",
                color: "#1D4ED8",
                fontSize: 11.5,
                fontWeight: 800,
              }}
            >
              En 25 min
            </span>
          </div>
        </div>
      </div>
    </CrmAppShell>
  );
};
