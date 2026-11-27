import React from "react";
import { Img, interpolate, spring, staticFile, useVideoConfig } from "remotion";
import {
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  ChevronRight,
  Eye,
  Lock,
  Mail,
  Plus,
  Sliders,
  TrendingUp,
  XCircle,
  Zap,
} from "lucide-react";
import { CRM_THEMES } from "../theme";
import { CleanCursor, FixedBrowserFrame, RealMainLayout, tSec } from "./FixedShell";

/**
 * Los 5 iconos SVG EXACTOS de `FloatingIcons` en `src/pages/auth/Login.jsx` (líneas 85-150)
 * cayendo continuamente de -15% a 115% de forma determinística por frame!
 */
const FallingLoginSvg: React.FC<{ idx: number; size: number }> = ({ idx, size }) => {
  switch (idx % 5) {
    case 0:
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 7a4 4 0 1 0 8 0a4 4 0 1 0 -8 0" />
          <path d="M7 3v4h4" />
          <path d="M9 17l0 4" />
          <path d="M17 14l0 7" />
          <path d="M13 13l0 8" />
          <path d="M21 12l0 9" />
        </svg>
      );
    case 1:
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 21v-14" />
          <path d="M9 15l3 -3l3 3" />
          <path d="M15 10l3 -3l3 3" />
          <path d="M3 21l18 0" />
          <path d="M12 21l0 -9" />
          <path d="M3 6l3 -3l3 3" />
          <path d="M6 21v-18" />
        </svg>
      );
    case 2:
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
          <path d="M18 3a4 4 0 0 1 4 4v8a4 4 0 0 1 -4 4h-4.724l-4.762 2.857a1 1 0 0 1 -1.508 -.743l-.006 -.114v-2h-1a4 4 0 0 1 -3.995 -3.8l-.005 -.2v-8a4 4 0 0 1 4 -4zm-2.8 9.286a1 1 0 0 0 -1.414 .014a2.5 2.5 0 0 1 -3.572 0a1 1 0 0 0 -1.428 1.4a4.5 4.5 0 0 0 6.428 0a1 1 0 0 0 -.014 -1.414m-5.69 -4.286h-.01a1 1 0 1 0 0 2h.01a1 1 0 0 0 0 -2m5 0h-.01a1 1 0 0 0 0 2h.01a1 1 0 0 0 0 -2" />
        </svg>
      );
    case 3:
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16.7 8a3 3 0 0 0 -2.7 -2h-4a3 3 0 0 0 0 6h4a3 3 0 0 1 0 6h-4a3 3 0 0 1 -2.7 -2" />
          <path d="M12 3v3m0 12v3" />
        </svg>
      );
    default:
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7 15h-3a1 1 0 0 1 -1 -1v-8a1 1 0 0 1 1 -1h12a1 1 0 0 1 1 1v3" />
          <path d="M7 10a1 1 0 0 1 1 -1h12a1 1 0 0 1 1 1v8a1 1 0 0 1 -1 1h-12a1 1 0 0 1 -1 -1l0 -8" />
          <path d="M12 14a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" />
        </svg>
      );
  }
};

const FALLING_ITEMS = Array.from({ length: 28 }, (_, i) => {
  // Pseudo-aleatorio determinístico por columna (igual que Login.jsx)
  const seed = (i * 37 + 13) % 100;
  return {
    id: i,
    leftPct: (i / 28) * 96 + (seed % 3),
    initialPhase: ((i * 29 + 7) % 100) / 100,
    speed: 0.0042 + ((i * 17) % 10) * 0.00035, // velocidad constante y fluida cayendo
    scale: 0.85 + ((i * 13) % 4) * 0.1,
    opacity: 0.55 + ((i * 19) % 4) * 0.1,
  };
});

/**
 * ESCENA 1: Réplica 1:1 de `src/pages/auth/Login.jsx`
 * - Fondo real `AnimatedGridBackground` (`#CBD5E1`)
 * - 28 iconos SVG reales cayendo (`FloatingIcons`) detrás del Hero
 * - Logo SUELTO sin contenedor
 * - Escritura ágil + clic en Ingresar → ¡Éxito!
 */
export const RealLoginScene: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const theme = CRM_THEMES.blue;

  const userFull = "brayan.morales";
  const typedUserCount = Math.floor(
    interpolate(localFrame, [6, 28], [0, userFull.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const typedPassCount = Math.floor(
    interpolate(localFrame, [30, 44], [0, 10], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  const clickFrame = tSec(1.85); // frame 55
  const isSuccess = localFrame >= clickFrame + 5;
  const isValidating = localFrame >= clickFrame && localFrame < clickFrame + 5;

  return (
    <div style={{ position: "relative", width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <FixedBrowserFrame url="app.solomycrm.com">
        {/* AnimatedGridBackground REAL: #CBD5E1 */}
        <div
          style={{
            flex: 1,
            padding: 12,
            gap: 12,
            display: "flex",
            flexDirection: "column",
            backgroundColor: "#CBD5E1",
          }}
        >
          {/* Top Navbar 1:1 */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "13px 30px",
              backgroundColor: "rgba(255,255,255,0.92)",
              border: "1px solid #CBD5E1",
              borderRadius: 16,
              boxShadow: "0 2px 8px rgba(15,23,42,0.06)",
            }}
          >
            <strong style={{ fontSize: 12, fontWeight: 900, letterSpacing: "0.24em", textTransform: "uppercase", color: "#0F172A" }}>
              solomycrm.com|
            </strong>

            <div style={{ display: "flex", alignItems: "center", gap: 42 }}>
              {["Página web", "Contáctanos", "Términos y condiciones de uso", "Política de privacidad"].map((link) => (
                <span key={link} style={{ fontSize: 10, fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.14em", color: "#64748B" }}>
                  {link}
                </span>
              ))}
              <span
                style={{
                  fontSize: 10,
                  fontWeight: 900,
                  textTransform: "uppercase",
                  letterSpacing: "0.14em",
                  color: "#FFFFFF",
                  backgroundColor: theme.primary500,
                  padding: "8px 16px",
                  borderRadius: 8,
                }}
              >
                Demo
              </span>
            </div>
          </div>

          {/* Content Split: Left Hero (con FloatingIcons SVG cayendo!) + Right Login Card */}
          <div style={{ flex: 1, display: "flex", gap: 12, minHeight: 0 }}>
            {/* Left Hero Card 1:1 */}
            <div
              style={{
                flex: 1,
                backgroundColor: "#FFFFFF",
                borderRadius: 24,
                border: "1px solid #CBD5E1",
                padding: 46,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                position: "relative",
                overflow: "hidden",
                boxShadow: "0 4px 18px rgba(15,23,42,0.06)",
              }}
            >
              {/* ═══ ICONOS SVG REALES CAYENDO (`FloatingIcons` de Login.jsx) ═══ */}
              <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none", zIndex: 0 }}>
                {FALLING_ITEMS.map((item) => {
                  const cycle = (item.initialPhase + localFrame * item.speed) % 1;
                  const topPct = -15 + cycle * 130; // -15% a 115%
                  return (
                    <div
                      key={item.id}
                      style={{
                        position: "absolute",
                        left: `${item.leftPct}%`,
                        top: `${topPct}%`,
                        transform: `scale(${item.scale})`,
                        opacity: item.opacity,
                        color: "#CBD5E1", // text-slate-300 exacto de Login.jsx
                      }}
                    >
                      <FallingLoginSvg idx={item.id} size={44} />
                    </div>
                  );
                })}
              </div>

              {/* Status badge top-right */}
              <div
                style={{
                  position: "absolute",
                  top: 24,
                  right: 24,
                  display: "flex",
                  alignItems: "center",
                  gap: 7,
                  padding: "6px 12px",
                  borderRadius: 999,
                  border: "1px solid #CBD5E1",
                  backgroundColor: "rgba(255,255,255,0.85)",
                  zIndex: 5,
                }}
              >
                <span style={{ width: 6, height: 6, borderRadius: 99, backgroundColor: "#22C55E" }} />
                <span style={{ fontSize: 9, fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.14em", color: "#475569" }}>
                  SoloMyCRM V15
                </span>
              </div>

              {/* DynamicHeroText 1:1 */}
              <div style={{ maxWidth: 620, marginTop: 18, position: "relative", zIndex: 2 }}>
                <h1 style={{ margin: "0 0 22px", fontSize: 88, fontWeight: 900, letterSpacing: "-0.045em", lineHeight: 0.95, color: "#0F172A" }}>
                  Es simple y{"\n"}
                  <span style={{ color: theme.primary600 }}>directo.</span>
                </h1>
                <p style={{ margin: 0, fontSize: 20, fontWeight: 500, color: "#475569", lineHeight: 1.5, maxWidth: 500 }}>
                  sin funciones innecesarias solo lo que necesitas.
                </p>
              </div>

              {/* 4 Bottom Metrics 1:1 */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(4, 1fr)",
                  gap: 24,
                  paddingTop: 28,
                  borderTop: "1px solid #E2E8F0",
                  position: "relative",
                  zIndex: 2,
                  backgroundColor: "rgba(255,255,255,0.88)",
                }}
              >
                {[
                  { val: "+3x", label: "Conversión de Ventas" },
                  { val: "+150%", label: "Productividad" },
                  { val: "10k+", label: "Prospectos Gestionados" },
                  { val: "24/7", label: "Disponibilidad" },
                ].map((m, i) => (
                  <div
                    key={m.label}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 4,
                      borderLeft: i === 0 ? "none" : "1px solid #CBD5E1",
                      paddingLeft: i === 0 ? 0 : 18,
                    }}
                  >
                    <span style={{ fontSize: 36, fontWeight: 900, color: theme.primary600, letterSpacing: "-0.04em" }}>{m.val}</span>
                    <span style={{ fontSize: 9.5, fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.12em", color: "#64748B" }}>
                      {m.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Login Card 480px 1:1 */}
            <div
              style={{
                width: 480,
                flexShrink: 0,
                backgroundColor: "#FFFFFF",
                borderRadius: 24,
                border: "1px solid #CBD5E1",
                boxShadow: "0 18px 48px -12px rgba(15,23,42,0.12)",
                display: "flex",
                flexDirection: "column",
                overflow: "hidden",
              }}
            >
              <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", padding: "32px 46px" }}>
                {/* Logo SUELTO sin contenedor + Inicia sesión */}
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: 32 }}>
                  <Img src={staticFile("logosolomycrm.png")} style={{ width: 92, height: 92, objectFit: "contain", marginBottom: 14 }} />
                  <h2 style={{ margin: 0, fontSize: 30, fontWeight: 900, letterSpacing: "-0.03em", color: theme.primary600 }}>
                    Inicia sesión
                  </h2>
                </div>

                {/* Form */}
                <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                  <div>
                    <div style={{ fontSize: 10, fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.14em", color: localFrame >= 6 && localFrame < 30 ? theme.primary600 : "#64748B", marginBottom: 8, paddingLeft: 4 }}>
                      Usuario
                    </div>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 14,
                        padding: "14px 18px",
                        borderRadius: 16,
                        backgroundColor: "#F8FAFC",
                        border: localFrame >= 6 && localFrame < 30 ? `1.5px solid ${theme.primary500}` : "1px solid #CBD5E1",
                      }}
                    >
                      <Mail size={18} color={localFrame >= 6 && localFrame < 30 ? theme.primary500 : "#64748B"} />
                      <span style={{ fontSize: 16, fontWeight: 700, color: typedUserCount > 0 ? "#0F172A" : "#94A3B8" }}>
                        {typedUserCount > 0 ? userFull.slice(0, typedUserCount) : "Usuario"}
                      </span>
                    </div>
                  </div>

                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, paddingLeft: 4 }}>
                      <span style={{ fontSize: 10, fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.14em", color: localFrame >= 30 && localFrame < 50 ? theme.primary600 : "#64748B" }}>
                        Contraseña
                      </span>
                      <span style={{ fontSize: 10, fontWeight: 700, color: "#94A3B8" }}>¿Olvidaste tu contraseña?</span>
                    </div>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "14px 18px",
                        borderRadius: 16,
                        backgroundColor: "#F8FAFC",
                        border: localFrame >= 30 && localFrame < 50 ? `1.5px solid ${theme.primary500}` : "1px solid #CBD5E1",
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                        <Lock size={18} color={localFrame >= 30 && localFrame < 50 ? theme.primary500 : "#64748B"} />
                        <span style={{ fontSize: 16, fontWeight: 700, color: typedPassCount > 0 ? "#0F172A" : "#94A3B8", letterSpacing: "0.12em" }}>
                          {typedPassCount > 0 ? "•".repeat(typedPassCount) : "••••••••"}
                        </span>
                      </div>
                      <div style={{ padding: "4px 7px", borderRadius: 8, backgroundColor: "#FFFFFF", border: "1px solid #CBD5E1", color: "#64748B", display: "flex" }}>
                        <Eye size={15} />
                      </div>
                    </div>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: 10, paddingLeft: 4 }}>
                    <div style={{ width: 20, height: 20, borderRadius: 6, backgroundColor: theme.primary500, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Check size={12} color="#FFFFFF" strokeWidth={4} />
                    </div>
                    <span style={{ fontSize: 10, fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.14em", color: "#64748B" }}>
                      Mantener sesión activa
                    </span>
                  </div>

                  <div
                    style={{
                      marginTop: 4,
                      width: "100%",
                      padding: "16px 0",
                      borderRadius: 12,
                      background: isSuccess
                        ? "#22C55E"
                        : isValidating
                        ? "#60A5FA"
                        : `linear-gradient(to right, ${theme.primary500}, ${theme.primary600})`,
                      color: "#FFFFFF",
                      fontSize: 12,
                      fontWeight: 900,
                      textTransform: "uppercase",
                      letterSpacing: "0.14em",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 10,
                      boxShadow: isSuccess ? "none" : "0 12px 24px -6px rgba(37,99,235,0.45)",
                    }}
                  >
                    {isSuccess ? (
                      <>
                        <Check size={17} strokeWidth={3} /> ¡Éxito!
                      </>
                    ) : isValidating ? (
                      "Validando..."
                    ) : (
                      <>
                        Ingresar <ArrowRight size={16} />
                      </>
                    )}
                  </div>
                </div>
              </div>

              <div style={{ padding: "16px 24px", borderTop: "1px solid #E2E8F0", backgroundColor: "#F8FAFC", textAlign: "center" }}>
                <span style={{ fontSize: 8.5, fontWeight: 800, color: "#94A3B8", textTransform: "uppercase", letterSpacing: "0.22em" }}>
                  Versión Beta
                </span>
              </div>
            </div>
          </div>
        </div>
      </FixedBrowserFrame>

      <CleanCursor
        frame={localFrame}
        points={[
          { frame: 0, x: 1450, y: 500 },
          { frame: 38, x: 1540, y: 635 },
          { frame: clickFrame, x: 1590, y: 748 },
          { frame: 80, x: 1590, y: 748 },
        ]}
        clicks={[clickFrame]}
      />
    </div>
  );
};

/**
 * ESCENA 2: Dashboard REAL 1:1 — 4.0s exactos, SOLO VISUAL, NADA de zooms ni clicks.
 * Bordes `#CBD5E1` de alto contraste para que cada tarjeta y división se vea súper definida.
 */
export const RealDashboardScene: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const { fps } = useVideoConfig();
  const theme = CRM_THEMES.blue;

  const stages = [
    {
      etapa: "PROSPECTOS",
      cantidad: 148,
      grad: "linear-gradient(135deg, #3B82F6 0%, #1D4ED8 100%)",
      contador: "+14 nuevos hoy",
      exito: 112,
      pctExito: "75.7%",
      labelExito: "Contactados",
      perdida: 36,
      pctPerdida: "24.3%",
      labelPerdida: "Sin contactar",
    },
    {
      etapa: "CONTACTO",
      cantidad: 112,
      grad: "linear-gradient(135deg, #60A5FA 0%, #2563EB 100%)",
      contador: "+38 esfuerzos hoy",
      exito: 64,
      pctExito: "57.1%",
      labelExito: "Con oportunidad",
      perdida: 48,
      pctPerdida: "42.9%",
      labelPerdida: "Sin oportunidad",
    },
    {
      etapa: "OPORTUNIDADES",
      cantidad: 64,
      grad: "linear-gradient(135deg, #93C5FD 0%, #3B82F6 100%)",
      contador: "+6 nuevas hoy",
      exito: 28,
      pctExito: "43.8%",
      labelExito: "Ganadas",
      perdida: 9,
      pctPerdida: "14.1%",
      labelPerdida: "Perdidas",
    },
    {
      etapa: "CIERRES",
      cantidad: 28,
      grad: "linear-gradient(135deg, #4ADE80 0%, #16A34A 100%)",
      contador: "+3 ganadas hoy",
      exito: 28,
      pctExito: "43.8%",
      labelExito: "Tasa de cierre",
      perdida: undefined,
    },
  ];

  return (
    <div style={{ position: "relative", width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <RealMainLayout url="app.solomycrm.com/vendedor" activeNav="dashboard">
        <div style={{ flex: 1, padding: 22, display: "flex", flexDirection: "column", gap: 18, overflow: "hidden" }}>
          {/* Header 1:1 */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 4px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <TrendingUp size={17} color={theme.primary600} />
              <span style={{ fontSize: 14, fontWeight: 800, color: "#1E293B", textTransform: "uppercase", letterSpacing: "0.1em" }}>
                Resumen de Ventas
              </span>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 4, backgroundColor: "#FFFFFF", border: "1px solid #CBD5E1", borderRadius: 10, padding: 4 }}>
              {["Hoy", "Semana", "Mes", "Total"].map((lbl, idx) => (
                <div
                  key={lbl}
                  style={{
                    padding: "5px 14px",
                    borderRadius: 7,
                    fontSize: 11,
                    fontWeight: 800,
                    backgroundColor: idx === 0 ? theme.primary50 : "transparent",
                    color: idx === 0 ? theme.primary600 : "#475569",
                    border: idx === 0 ? `1px solid ${theme.primary100}` : "1px solid transparent",
                  }}
                >
                  {lbl}
                </div>
              ))}
            </div>
          </div>

          {/* FunnelVisual 1:1 */}
          <div style={{ display: "flex", alignItems: "stretch", gap: 8 }}>
            {stages.map((s, idx) => {
              const enter = spring({
                frame: Math.max(0, localFrame - idx * 4),
                fps,
                config: { damping: 20, stiffness: 200 },
              });
              return (
                <React.Fragment key={s.etapa}>
                  <div
                    style={{
                      flex: 1,
                      height: 206,
                      borderRadius: 10,
                      padding: 13,
                      background: s.grad,
                      boxShadow: "0 6px 16px rgba(15, 23, 42, 0.14)",
                      position: "relative",
                      overflow: "hidden",
                      display: "flex",
                      flexDirection: "column",
                      transform: `translateY(${interpolate(enter, [0, 1], [12, 0])}px)`,
                      opacity: enter,
                    }}
                  >
                    <div
                      style={{
                        position: "absolute",
                        right: 0,
                        top: 0,
                        height: "100%",
                        width: "34%",
                        backgroundColor: "rgba(255,255,255,0.08)",
                        transform: "skewX(12deg)",
                        transformOrigin: "top right",
                      }}
                    />
                    <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", position: "relative", zIndex: 2 }}>
                      <span style={{ color: "#FFFFFF", fontWeight: 800, fontSize: 11.5, letterSpacing: "0.08em", opacity: 0.94 }}>
                        {s.etapa}
                      </span>
                      <span style={{ color: "#FFFFFF", fontWeight: 900, fontSize: 36, lineHeight: 0.95, letterSpacing: "-0.03em" }}>
                        {s.cantidad}
                      </span>
                    </div>

                    <div style={{ flex: 1 }} />

                    <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 7, position: "relative", zIndex: 2 }}>
                      <div style={{ display: "inline-flex", alignItems: "center", gap: 4, backgroundColor: "rgba(255,255,255,0.22)", borderRadius: 999, padding: "2px 8px" }}>
                        <TrendingUp size={10} color="#FFFFFF" />
                        <span style={{ color: "#FFFFFF", fontSize: 9.5, fontWeight: 700 }}>{s.contador}</span>
                      </div>
                    </div>

                    <div style={{ backgroundColor: "rgba(0,0,0,0.16)", borderRadius: 7, padding: "8px 10px", display: "flex", flexDirection: "column", gap: 6, position: "relative", zIndex: 2 }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                          <CheckCircle2 size={13} color="#86EFAC" />
                          <span style={{ fontSize: 11.5, fontWeight: 600, color: "#DCFCE7" }}>{s.labelExito}</span>
                        </div>
                        <div style={{ display: "flex", alignItems: "baseline", gap: 5 }}>
                          <span style={{ fontSize: 16, fontWeight: 800, color: "#FFFFFF" }}>{s.exito}</span>
                          <span style={{ fontSize: 10, fontWeight: 700, color: "#BBF7D0", backgroundColor: "rgba(34,197,94,0.34)", padding: "1px 5px", borderRadius: 4 }}>
                            {s.pctExito}
                          </span>
                        </div>
                      </div>
                      {s.perdida !== undefined && (
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "1px solid rgba(255,255,255,0.14)", paddingTop: 6 }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                            <XCircle size={13} color="#FCA5A5" />
                            <span style={{ fontSize: 11.5, fontWeight: 600, color: "#FEE2E2" }}>{s.labelPerdida}</span>
                          </div>
                          <div style={{ display: "flex", alignItems: "baseline", gap: 5 }}>
                            <span style={{ fontSize: 16, fontWeight: 800, color: "#FFFFFF" }}>{s.perdida}</span>
                            <span style={{ fontSize: 10, fontWeight: 700, color: "#FECACA", backgroundColor: "rgba(239,68,68,0.34)", padding: "1px 5px", borderRadius: 4 }}>
                              {s.pctPerdida}
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                  {idx < stages.length - 1 && (
                    <div style={{ display: "flex", alignItems: "center", flexShrink: 0 }}>
                      <ArrowRight size={22} color="#64748B" />
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>

          {/* Bottom 2 columns: Foco del Día + Centro de Control con bordes nítidos #CBD5E1 */}
          <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, minHeight: 0 }}>
            <div style={{ display: "flex", flexDirection: "column", minHeight: 0 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "0 4px", marginBottom: 12 }}>
                <Zap size={16} color={theme.primary600} />
                <span style={{ fontSize: 12, fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.1em", color: "#1E293B" }}>
                  Foco del Día
                </span>
              </div>
              <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 1fr", gridTemplateRows: "1fr 1fr", gap: 14 }}>
                <div style={{ backgroundColor: "#FFFFFF", border: "1px solid #CBD5E1", borderRadius: 14, padding: 20, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", gap: 6, boxShadow: "0 1px 4px rgba(15,23,42,0.05)" }}>
                  <span style={{ fontSize: 34, fontWeight: 900, color: "#0F172A", letterSpacing: "-0.03em", lineHeight: 1 }}>$145,000</span>
                  <span style={{ fontSize: 12, fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.09em", color: "#334155", marginTop: 4 }}>Mejor Oportunidad</span>
                  <span style={{ fontSize: 12, fontWeight: 600, color: "#64748B" }}>Licencia Enterprise · Altavista</span>
                </div>
                <div style={{ backgroundColor: "#FFFFFF", border: "1px solid #CBD5E1", borderRadius: 14, padding: 20, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", gap: 6, boxShadow: "0 1px 4px rgba(15,23,42,0.05)" }}>
                  <span style={{ fontSize: 34, fontWeight: 900, color: "#0F172A", letterSpacing: "-0.03em", lineHeight: 1 }}>8</span>
                  <span style={{ fontSize: 12, fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.09em", color: "#334155", marginTop: 4 }}>Sin Contactar</span>
                  <span style={{ fontSize: 12, fontWeight: 600, color: "#64748B" }}>Carlos Vega</span>
                </div>
                <div style={{ backgroundColor: "#FFFFFF", border: "1px solid #CBD5E1", borderRadius: 14, padding: 20, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", gap: 10, boxShadow: "0 1px 4px rgba(15,23,42,0.05)" }}>
                  <Plus size={34} strokeWidth={2.5} color="#475569" />
                  <span style={{ fontSize: 12, fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.09em", color: "#334155" }}>Crear Tarea</span>
                </div>
                <div style={{ backgroundColor: "#FFFFFF", border: "1px solid #CBD5E1", borderRadius: 14, padding: 20, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", gap: 8, boxShadow: "0 1px 4px rgba(15,23,42,0.05)" }}>
                  <Calendar size={32} strokeWidth={2.2} color="#475569" />
                  <span style={{ fontSize: 12, fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.09em", color: "#334155" }}>Siguiente Cita</span>
                  <span style={{ fontSize: 12, fontWeight: 600, color: "#64748B" }}>Sofía Mendoza · 11:00 AM</span>
                </div>
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", minHeight: 0 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "0 4px", marginBottom: 12 }}>
                <Sliders size={16} color={theme.primary600} />
                <span style={{ fontSize: 12, fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.1em", color: "#1E293B" }}>
                  Centro de Control
                </span>
              </div>
              <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 14 }}>
                {[
                  { title: "MÉTRICAS Y DINERO", l1: "EN OPORTUNIDADES", v1: "$890,500", l2: "FACTURADO", v2: "$1,485,000" },
                  { title: "TAREAS", l1: "PENDIENTES", v1: "6", l2: "COMPLETADAS", v2: "24" },
                  { title: "ACTIVIDAD RECIENTE", l1: "ESFUERZOS HOY", v1: "38", l2: "NUEVOS HOY", v2: "14" },
                ].map((c) => (
                  <div
                    key={c.title}
                    style={{
                      flex: 1,
                      backgroundColor: "#FFFFFF",
                      border: "1px solid #CBD5E1",
                      borderRadius: 14,
                      padding: "16px 22px",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "center",
                      position: "relative",
                      overflow: "hidden",
                      boxShadow: "0 1px 4px rgba(15,23,42,0.05)",
                    }}
                  >
                    <div style={{ position: "absolute", right: 10, top: 0, bottom: 0, display: "flex", alignItems: "center", color: "#CBD5E1" }}>
                      <ChevronRight size={80} strokeWidth={0.75} style={{ marginRight: -46 }} />
                      <ChevronRight size={80} strokeWidth={0.75} />
                    </div>
                    <div style={{ fontSize: 14.5, fontWeight: 900, letterSpacing: "0.09em", color: "#0F172A", marginBottom: 10 }}>{c.title}</div>
                    <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                      <div>
                        <div style={{ fontSize: 9.5, fontWeight: 800, color: "#64748B", letterSpacing: "0.08em", marginBottom: 2 }}>{c.l1}</div>
                        <div style={{ fontSize: 16, fontWeight: 900, color: "#1E293B" }}>{c.v1}</div>
                      </div>
                      <div style={{ width: 1, height: 28, backgroundColor: "#CBD5E1" }} />
                      <div>
                        <div style={{ fontSize: 9.5, fontWeight: 800, color: "#64748B", letterSpacing: "0.08em", marginBottom: 2 }}>{c.l2}</div>
                        <div style={{ fontSize: 16, fontWeight: 900, color: "#1E293B" }}>{c.v2}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </RealMainLayout>
    </div>
  );
};
