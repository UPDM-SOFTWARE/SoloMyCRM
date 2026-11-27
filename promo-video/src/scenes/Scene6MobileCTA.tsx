import React from "react";
import { Img, interpolate, spring, staticFile, useVideoConfig } from "remotion";
import {
  ArrowRight,
  Bell,
  Calendar,
  CheckCircle2,
  Phone,
  Sparkles,
  Users,
} from "lucide-react";
import { CRM_THEMES, FONT_MONO, FONT_SANS } from "../theme";
import { CHOREO } from "../timeline.config";
import { CrmAppShell } from "../components/studio/CrmAppShell";
import { PhoneFrame } from "../components/studio/PhoneFrame";

interface Scene6MobileCTAProps {
  frame: number;
}

export const Scene6MobileCTA: React.FC<Scene6MobileCTAProps> = ({ frame }) => {
  const { fps } = useVideoConfig();

  const ctaPressed = frame >= CHOREO.ctaButtonClick;
  const showOutroLockup = frame >= CHOREO.outroLockupStart;

  const splitEnter = spring({
    frame: Math.max(0, frame - 1620),
    fps,
    config: { damping: 20, stiffness: 180 },
  });

  const outroSpring = spring({
    frame: Math.max(0, frame - CHOREO.outroLockupStart),
    fps,
    config: { damping: 20, stiffness: 190 },
  });

  if (showOutroLockup) {
    // Pantalla final limpia de marca (29.8s - 32.0s) ideal para loop en Hero Web y Reels
    return (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: FONT_SANS,
          transform: `scale(${interpolate(outroSpring, [0, 1], [0.92, 1])})`,
          opacity: outroSpring,
        }}
      >
        <div
          style={{
            padding: "46px 68px",
            borderRadius: 36,
            backgroundColor: "rgba(15, 23, 42, 0.82)",
            border: "1px solid rgba(255, 255, 255, 0.14)",
            boxShadow: "0 45px 110px rgba(0, 0, 0, 0.65)",
            backdropFilter: "blur(20px)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 24,
            textAlign: "center",
          }}
        >
          <div
            style={{
              padding: "16px 32px",
              borderRadius: 22,
              backgroundColor: "#FFFFFF",
              boxShadow: "0 16px 40px rgba(0,0,0,0.25)",
            }}
          >
            <Img
              src={staticFile("logosolomycrm.png")}
              style={{ height: 68, objectFit: "contain", display: "block" }}
            />
          </div>

          <div
            style={{
              fontSize: 54,
              fontWeight: 900,
              letterSpacing: "-0.03em",
              color: "#FFFFFF",
              lineHeight: 1.08,
            }}
          >
            www.solomycrm.com
          </div>

          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: "12px 26px",
              borderRadius: 999,
              background: "linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)",
              color: "#FFFFFF",
              fontSize: 20,
              fontWeight: 800,
              boxShadow: "0 16px 36px rgba(37, 99, 235, 0.45)",
            }}
          >
            <Sparkles size={20} color="#FACC15" />
            Prueba la Demo Interactiva · Sin tarjeta
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: FONT_SANS,
      }}
    >
      {/* Vista Desktop escalada a la izquierda + CTA card */}
      <div
        style={{
          position: "absolute",
          left: 150,
          top: 120,
          transform: `scale(0.68) translateX(${interpolate(splitEnter, [0, 1], [-40, 0])}px)`,
          transformOrigin: "top left",
          opacity: splitEnter,
        }}
      >
        <CrmAppShell
          url="www.solomycrm.com/demo-login"
          activeNav="dashboard"
          theme={CRM_THEMES.blue}
          width={1420}
          height={820}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              padding: 36,
              background: "linear-gradient(145deg, #FFFFFF 0%, #EFF6FF 100%)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div>
              <span
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 14,
                  fontWeight: 700,
                  color: "#2563EB",
                  backgroundColor: "#DBEAFE",
                  padding: "6px 14px",
                  borderRadius: 999,
                }}
              >
                ACCESO DEMO EN 1 CLIC · DATOS PRECARGADOS
              </span>
              <h2
                style={{
                  fontSize: 44,
                  fontWeight: 900,
                  color: "#0F172A",
                  letterSpacing: "-0.03em",
                  margin: "18px 0 10px",
                  lineHeight: 1.12,
                }}
              >
                Tu CRM listo en Web y Móvil,
                <br />
                sincronizado al instante.
              </h2>
              <p style={{ fontSize: 19, color: "#475569", maxWidth: 680, margin: 0 }}>
                Explora el pipeline Kanban, plantillas de WhatsApp, Google Calendar y los 16 temas con una cuenta demo real.
              </p>
            </div>

            <div style={{ display: "flex", gap: 18 }}>
              {[
                { label: "Sin instalar nada", val: "100% Cloud" },
                { label: "Configuración", val: "< 2 minutos" },
                { label: "Soporte WhatsApp", val: "Incluido" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  style={{
                    padding: "16px 22px",
                    borderRadius: 16,
                    backgroundColor: "#FFFFFF",
                    border: "1px solid #DBEAFE",
                  }}
                >
                  <div style={{ fontSize: 22, fontWeight: 900, color: "#0F172A" }}>{stat.val}</div>
                  <div style={{ fontSize: 13.5, fontWeight: 600, color: "#64748B" }}>{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Botón CTA clickeado por el cursor en frame 1752 (x ~ 760, y ~ 725 en escenario) */}
            <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 14,
                  padding: "22px 42px",
                  borderRadius: 18,
                  background: ctaPressed
                    ? "linear-gradient(135deg, #10B981, #059669)"
                    : "linear-gradient(135deg, #2563EB, #1D4ED8)",
                  color: "#FFFFFF",
                  fontSize: 24,
                  fontWeight: 900,
                  boxShadow: "0 22px 45px rgba(37, 99, 235, 0.38)",
                  transform: ctaPressed ? "scale(0.96)" : "scale(1)",
                }}
              >
                {ctaPressed ? "✓ Abriendo Demo en Vivo..." : "Probar Demo Gratis"}
                <ArrowRight size={24} />
              </div>
              <span style={{ fontSize: 16, fontWeight: 700, color: "#64748B" }}>
                Sin tarjeta de crédito
              </span>
            </div>
          </div>
        </CrmAppShell>
      </div>

      {/* Vista Móvil en sincronía fiel a DashboardMobile.jsx */}
      <div
        style={{
          position: "absolute",
          right: 195,
          top: 145,
          transform: `translateY(${interpolate(splitEnter, [0, 1], [55, 0])}px)`,
          opacity: splitEnter,
        }}
      >
        <PhoneFrame width={356} height={735}>
          <div style={{ padding: 16, display: "flex", flexDirection: "column", gap: 14, backgroundColor: "#F8FAFC", height: "100%" }}>
            {/* Topbar Hoy / Semana / Mes */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                padding: 4,
                borderRadius: 12,
                backgroundColor: "#E2E8F0",
                textAlign: "center",
                fontSize: 11,
                fontWeight: 800,
              }}
            >
              <div style={{ padding: "6px 0", borderRadius: 9, backgroundColor: "#FFFFFF", color: "#0F172A" }}>HOY</div>
              <div style={{ padding: "6px 0", color: "#64748B" }}>SEMANA</div>
              <div style={{ padding: "6px 0", color: "#64748B" }}>MES</div>
            </div>

            {/* Grid 2x2 de KPIs idéntico a DashboardMobile.jsx */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {[
                { label: "NUEVOS", val: "38", grad: "linear-gradient(135deg, #60A5FA, #2563EB)", Icon: Users },
                { label: "LLAMADAS", val: "64", grad: "linear-gradient(135deg, #38BDF8, #0284C7)", Icon: Phone },
                { label: "CITAS", val: "12", grad: "linear-gradient(135deg, #C084FC, #7C3AED)", Icon: Calendar },
                { label: "FACTURADO", val: "$486k", grad: "linear-gradient(135deg, #34D399, #059669)", Icon: CheckCircle2 },
              ].map((m) => (
                <div
                  key={m.label}
                  style={{
                    borderRadius: 18,
                    padding: 14,
                    background: m.grad,
                    color: "#FFFFFF",
                    minHeight: 92,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    boxShadow: "0 8px 18px rgba(15,23,42,0.12)",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 10, fontWeight: 800, opacity: 0.92 }}>
                    <m.Icon size={12} /> {m.label}
                  </div>
                  <div style={{ fontSize: 25, fontWeight: 900 }}>{m.val}</div>
                </div>
              ))}
            </div>

            {/* Próximas Reuniones */}
            <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 4 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, fontWeight: 900, color: "#1E293B" }}>
                <Calendar size={13} color="#8B5CF6" /> PRÓXIMAS REUNIONES
              </div>
              {[
                { name: "Logística Pacífico", hora: "Hoy · 11:00 AM · Google Meet" },
                { name: "Grupo Textil Norte", hora: "Hoy · 04:30 PM · Seguimiento" },
              ].map((r) => (
                <div
                  key={r.name}
                  style={{
                    backgroundColor: "#FFFFFF",
                    borderRadius: 14,
                    padding: "11px 13px",
                    borderLeft: "4px solid #8B5CF6",
                    boxShadow: "0 2px 8px rgba(15,23,42,0.04)",
                  }}
                >
                  <div style={{ fontSize: 12.5, fontWeight: 800, color: "#0F172A" }}>{r.name}</div>
                  <div style={{ fontSize: 11, color: "#64748B", marginTop: 2 }}>{r.hora}</div>
                </div>
              ))}
            </div>

            {/* Recordatorios Pendientes */}
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, fontWeight: 900, color: "#1E293B" }}>
                <Bell size={13} color="#F43F5E" /> RECORDATORIOS AL DÍA
              </div>
              <div
                style={{
                  backgroundColor: "#FFFFFF",
                  borderRadius: 14,
                  padding: "11px 13px",
                  borderLeft: "4px solid #10B981",
                  fontSize: 12,
                  fontWeight: 700,
                  color: "#047857",
                }}
              >
                ✓ Venta Ganada · Grupo Regio (+$128k)
              </div>
            </div>
          </div>
        </PhoneFrame>
      </div>
    </div>
  );
};
