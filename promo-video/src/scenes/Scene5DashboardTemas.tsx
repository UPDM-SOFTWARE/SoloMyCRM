import React from "react";
import { interpolate, spring, useVideoConfig } from "remotion";
import { BarChart3, CheckCircle2, Palette, Sparkles, TrendingUp } from "lucide-react";
import { ALL_16_SWATCHES, CRM_THEMES, CrmThemeTokens, FONT_MONO } from "../theme";
import { CHOREO } from "../timeline.config";
import { CrmAppShell } from "../components/studio/CrmAppShell";

interface Scene5DashboardTemasProps {
  frame: number;
  activeTheme: CrmThemeTokens;
}

const MONTHLY_BARS = [
  { mes: "Jun", pct: 48, monto: "$240k" },
  { mes: "Jul", pct: 60, monto: "$310k" },
  { mes: "Ago", pct: 56, monto: "$290k" },
  { mes: "Sep", pct: 74, monto: "$385k" },
  { mes: "Oct", pct: 84, monto: "$432k" },
  { mes: "Nov", pct: 96, monto: "$486k" },
];

export const Scene5DashboardTemas: React.FC<Scene5DashboardTemasProps> = ({
  frame,
  activeTheme,
}) => {
  const { fps } = useVideoConfig();

  // Pulso visual exacto en cada cambio de tema al beat
  let beatFlash = 0;
  for (const beat of CHOREO.themeBeats) {
    if (frame >= beat.frame && frame <= beat.frame + 16) {
      beatFlash = interpolate(frame - beat.frame, [0, 3, 16], [0, 1, 0]);
    }
  }

  return (
    <CrmAppShell url="app.solomycrm.com/vendedor" activeNav="dashboard" theme={activeTheme}>
      <div
        style={{
          width: "100%",
          height: "100%",
          padding: 22,
          backgroundColor: activeTheme.surfaceBg,
          color: activeTheme.textMain,
          display: "flex",
          flexDirection: "column",
          gap: 16,
          position: "relative",
        }}
      >
        {/* Destello rítmico al cambiar de tema en el beat */}
        {beatFlash > 0 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: 18,
              border: `3px solid ${activeTheme.primary400}`,
              backgroundColor: `${activeTheme.primary500}18`,
              opacity: beatFlash,
              pointerEvents: "none",
              zIndex: 50,
            }}
          />
        )}

        {/* Header + Selector en vivo de los 16 Temas de themeStore.js */}
        <div
          style={{
            backgroundColor: activeTheme.cardBg,
            borderRadius: 16,
            padding: "12px 18px",
            border: `1px solid ${activeTheme.border}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Palette size={20} color={activeTheme.primary500} />
            <span style={{ fontSize: 18, fontWeight: 800 }}>
              Analítica Comercial
            </span>
            <span
              style={{
                padding: "4px 11px",
                borderRadius: 999,
                backgroundColor: activeTheme.primary50,
                color: activeTheme.isDarkUi ? activeTheme.primary400 : activeTheme.primary600,
                fontSize: 12,
                fontWeight: 800,
              }}
            >
              Tema activo: {activeTheme.label}
            </span>
          </div>

          {/* Barra con los 16 Swatches reales de themeStore.js */}
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontFamily: FONT_MONO, fontSize: 11.5, fontWeight: 700, color: activeTheme.textMuted }}>
              16 Temas:
            </span>
            <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
              {ALL_16_SWATCHES.map((sw) => {
                const selected = sw.id === activeTheme.id;
                return (
                  <div
                    key={sw.id}
                    style={{
                      width: selected ? 26 : 18,
                      height: selected ? 26 : 18,
                      borderRadius: 999,
                      background: sw.bg,
                      border: selected
                        ? `2.5px solid ${activeTheme.textMain}`
                        : "1.5px solid rgba(148,163,184,0.35)",
                      boxShadow: selected ? `0 0 14px ${activeTheme.primary500}` : "none",
                    }}
                  />
                );
              })}
            </div>
          </div>
        </div>

        {/* Embudo Dinámico tematizado */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
          {[
            { stage: "Prospectos", count: "148", conv: "100%" },
            { stage: "Contactados", count: "96", conv: "64.8%" },
            { stage: "Citas Realizadas", count: "54", conv: "56.2%" },
            { stage: "Ventas Ganadas", count: "29", conv: "53.7%" },
          ].map((item, idx) => (
            <div
              key={item.stage}
              style={{
                borderRadius: 16,
                padding: "18px 18px",
                background:
                  idx === 3
                    ? `linear-gradient(135deg, ${activeTheme.primary500}, ${activeTheme.primary700})`
                    : activeTheme.cardBg,
                color: idx === 3 ? "#FFFFFF" : activeTheme.textMain,
                border: `1px solid ${activeTheme.border}`,
                boxShadow:
                  idx === 3
                    ? `0 14px 30px ${activeTheme.primary500}40`
                    : "none",
              }}
            >
              <div
                style={{
                  fontSize: 11.5,
                  fontWeight: 800,
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  opacity: idx === 3 ? 0.9 : 0.65,
                }}
              >
                {item.stage}
              </div>
              <div style={{ fontSize: 34, fontWeight: 900, marginTop: 6 }}>{item.count}</div>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 5,
                  marginTop: 8,
                  fontSize: 12,
                  fontWeight: 700,
                  color: idx === 3 ? "#FFFFFF" : activeTheme.primary500,
                }}
              >
                <CheckCircle2 size={14} /> Conversión {item.conv}
              </div>
            </div>
          ))}
        </div>

        {/* Gráfica de Ingresos + Eficiencia del Equipo */}
        <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1.45fr 1fr", gap: 16 }}>
          <div
            style={{
              backgroundColor: activeTheme.cardBg,
              borderRadius: 18,
              padding: "18px 22px",
              border: `1px solid ${activeTheme.border}`,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <BarChart3 size={18} color={activeTheme.primary500} />
                <span style={{ fontSize: 15, fontWeight: 800 }}>Evolución de Ventas Mensuales</span>
              </div>
              <span
                style={{
                  fontSize: 12,
                  fontWeight: 800,
                  color: "#10B981",
                  display: "flex",
                  alignItems: "center",
                  gap: 4,
                }}
              >
                <TrendingUp size={14} /> +28.4% Crecimiento
              </span>
            </div>

            <div
              style={{
                height: 220,
                display: "grid",
                gridTemplateColumns: "repeat(6, 1fr)",
                gap: 16,
                alignItems: "end",
                paddingTop: 18,
              }}
            >
              {MONTHLY_BARS.map((bar, i) => {
                const grow = spring({
                  frame: Math.max(0, frame - 1265 - i * 4),
                  fps,
                  config: { damping: 18, stiffness: 180 },
                });
                return (
                  <div
                    key={bar.mes}
                    style={{
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "flex-end",
                      alignItems: "center",
                      gap: 8,
                    }}
                  >
                    <span style={{ fontFamily: FONT_MONO, fontSize: 11.5, fontWeight: 700, color: activeTheme.textMuted }}>
                      {bar.monto}
                    </span>
                    <div
                      style={{
                        width: "100%",
                        height: `${bar.pct * grow}%`,
                        borderRadius: "10px 10px 6px 6px",
                        background:
                          i === 5
                            ? `linear-gradient(180deg, ${activeTheme.primary400}, ${activeTheme.primary600})`
                            : activeTheme.isDarkUi
                            ? "rgba(148, 163, 184, 0.24)"
                            : "#CBD5E1",
                        boxShadow: i === 5 ? `0 10px 24px ${activeTheme.primary500}44` : "none",
                      }}
                    />
                    <span style={{ fontSize: 12, fontWeight: 700, color: activeTheme.textMuted }}>
                      {bar.mes}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Panel lateral de metas y velocidad comercial */}
          <div
            style={{
              backgroundColor: activeTheme.cardBg,
              borderRadius: 18,
              padding: "20px 22px",
              border: `1px solid ${activeTheme.border}`,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <Sparkles size={18} color={activeTheme.primary500} />
              <span style={{ fontSize: 15, fontWeight: 800 }}>Metas del Equipo Comercial</span>
            </div>

            {[
              { label: "Meta Facturación Noviembre", pct: 92, val: "$486,500 / $520,000" },
              { label: "Velocidad de Respuesta Leads", pct: 96, val: "4 min promedio" },
              { label: "Citas Efectivas Realizadas", pct: 85, val: "54 / 60 sesiones" },
            ].map((goal) => (
              <div key={goal.label} style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12.5, fontWeight: 700 }}>
                  <span>{goal.label}</span>
                  <span style={{ color: activeTheme.primary500 }}>{goal.val}</span>
                </div>
                <div
                  style={{
                    height: 10,
                    borderRadius: 999,
                    backgroundColor: activeTheme.isDarkUi ? "rgba(255,255,255,0.08)" : "#E2E8F0",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: `${goal.pct}%`,
                      height: "100%",
                      borderRadius: 999,
                      background: `linear-gradient(90deg, ${activeTheme.primary400}, ${activeTheme.primary600})`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </CrmAppShell>
  );
};
