import React from "react";
import { Easing, interpolate, spring, useVideoConfig } from "remotion";
import {
  ArrowLeft,
  ArrowRight,
  Bell,
  Building2,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  Download,
  Edit2,
  Eye,
  FileText,
  Filter,
  Globe,
  Mail,
  MapPin,
  Phone,
  Plus,
  Repeat,
  Save,
  Search,
  Send,
  Share2,
  ShoppingBag,
  Sliders,
  Star,
  Target,
  Trash2,
  TrendingUp,
  Upload,
  UserPlus,
  Video,
  XCircle,
  Zap,
} from "lucide-react";
import { CRM_THEMES } from "../theme";
import { CleanCursor } from "../webtour/FixedShell";
import { AdFullscreenAppShell, aSec } from "./AdFramework";

/**
 * UI 1: Dashboard REAL 1:1 a PANTALLA COMPLETA (sin marco flotante ni texto arriba)
 * Contadores ultrarrápidos + entrada elástica en cascada
 */
export const AdDashboardScene: React.FC<{ localFrame: number; duration: number }> = ({
  localFrame,
  duration,
}) => {
  const { fps } = useVideoConfig();
  const theme = CRM_THEMES.blue;

  const countP = interpolate(localFrame, [2, 26], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const stages = [
    { etapa: "PROSPECTOS", cantidad: Math.round(148 * countP), grad: "linear-gradient(135deg, #3B82F6, #1D4ED8)", contador: `+${Math.round(14 * countP)} hoy`, exito: Math.round(112 * countP), pctE: "75.7%", lE: "Contactados", perdida: Math.round(36 * countP), pctP: "24.3%", lP: "Sin contactar" },
    { etapa: "CONTACTO", cantidad: Math.round(112 * countP), grad: "linear-gradient(135deg, #60A5FA, #2563EB)", contador: `+${Math.round(38 * countP)} hoy`, exito: Math.round(64 * countP), pctE: "57.1%", lE: "Con oportunidad", perdida: Math.round(48 * countP), pctP: "42.9%", lP: "Sin oportunidad" },
    { etapa: "OPORTUNIDADES", cantidad: Math.round(64 * countP), grad: "linear-gradient(135deg, #93C5FD, #3B82F6)", contador: `+${Math.round(6 * countP)} hoy`, exito: Math.round(28 * countP), pctE: "43.8%", lE: "Ganadas", perdida: Math.round(9 * countP), pctP: "14.1%", lP: "Perdidas" },
    { etapa: "CIERRES", cantidad: Math.round(28 * countP), grad: "linear-gradient(135deg, #4ADE80, #16A34A)", contador: `+${Math.round(3 * countP)} hoy`, exito: Math.round(28 * countP), pctE: "43.8%", lE: "Tasa de cierre", perdida: undefined },
  ];

  const topDeal = Math.round(145000 * countP).toLocaleString("es-MX");
  const oppsMoney = Math.round(890500 * countP).toLocaleString("es-MX");
  const billedMoney = Math.round(1485000 * countP).toLocaleString("es-MX");

  return (
    <AdFullscreenAppShell localFrame={localFrame} duration={duration} activeNav="dashboard">
      <div style={{ flex: 1, padding: 24, display: "flex", flexDirection: "column", gap: 18, overflow: "hidden" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 4px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
            <TrendingUp size={18} color={theme.primary600} />
            <span style={{ fontSize: 15, fontWeight: 900, color: "#1E293B", textTransform: "uppercase", letterSpacing: "0.1em" }}>
              Resumen de Ventas
            </span>
          </div>
          <div style={{ display: "flex", gap: 4, backgroundColor: "#FFFFFF", border: "1px solid #CBD5E1", borderRadius: 10, padding: 4 }}>
            {["Hoy", "Semana", "Mes", "Total"].map((lbl, idx) => (
              <div key={lbl} style={{ padding: "5px 14px", borderRadius: 7, fontSize: 12, fontWeight: 800, backgroundColor: idx === 0 ? "#EFF6FF" : "transparent", color: idx === 0 ? theme.primary600 : "#475569" }}>
                {lbl}
              </div>
            ))}
          </div>
        </div>

        {/* FunnelVisual 1:1 */}
        <div style={{ display: "flex", alignItems: "stretch", gap: 10 }}>
          {stages.map((s, idx) => {
            const pop = spring({ frame: Math.max(0, localFrame - idx * 2), fps, config: { damping: 14, stiffness: 300 } });
            return (
              <React.Fragment key={s.etapa}>
                <div
                  style={{
                    flex: 1,
                    height: 224,
                    borderRadius: 14,
                    padding: 16,
                    background: s.grad,
                    boxShadow: "0 10px 24px rgba(15,23,42,0.12)",
                    position: "relative",
                    overflow: "hidden",
                    display: "flex",
                    flexDirection: "column",
                    transform: `translateY(${interpolate(pop, [0, 1], [22, 0])}px) scale(${interpolate(pop, [0, 1], [0.93, 1])})`,
                    opacity: pop,
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <span style={{ color: "#FFFFFF", fontWeight: 800, fontSize: 13, letterSpacing: "0.08em" }}>{s.etapa}</span>
                    <span style={{ color: "#FFFFFF", fontWeight: 900, fontSize: 42, lineHeight: 0.95 }}>{s.cantidad}</span>
                  </div>
                  <div style={{ flex: 1 }} />
                  <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 8 }}>
                    <span style={{ backgroundColor: "rgba(255,255,255,0.22)", borderRadius: 99, padding: "3px 10px", color: "#FFFFFF", fontSize: 11, fontWeight: 800 }}>{s.contador}</span>
                  </div>
                  <div style={{ backgroundColor: "rgba(0,0,0,0.16)", borderRadius: 9, padding: "10px 12px", display: "flex", flexDirection: "column", gap: 6 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 13, fontWeight: 600, color: "#DCFCE7" }}><CheckCircle2 size={14} color="#86EFAC" /> {s.lE}</span>
                      <span style={{ fontSize: 17, fontWeight: 800, color: "#FFFFFF" }}>{s.exito} <span style={{ fontSize: 10.5, backgroundColor: "rgba(34,197,94,0.35)", padding: "2px 6px", borderRadius: 5 }}>{s.pctE}</span></span>
                    </div>
                    {s.perdida !== undefined && (
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid rgba(255,255,255,0.14)", paddingTop: 6 }}>
                        <span style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 13, fontWeight: 600, color: "#FEE2E2" }}><XCircle size={14} color="#FCA5A5" /> {s.lP}</span>
                        <span style={{ fontSize: 17, fontWeight: 800, color: "#FFFFFF" }}>{s.perdida} <span style={{ fontSize: 10.5, backgroundColor: "rgba(239,68,68,0.35)", padding: "2px 6px", borderRadius: 5 }}>{s.pctP}</span></span>
                      </div>
                    )}
                  </div>
                </div>
                {idx < stages.length - 1 && <div style={{ display: "flex", alignItems: "center" }}><ArrowRight size={22} color="#64748B" /></div>}
              </React.Fragment>
            );
          })}
        </div>

        {/* Bottom: Foco del Día + Centro de Control */}
        <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, minHeight: 0 }}>
          <div style={{ display: "flex", flexDirection: "column", minHeight: 0 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
              <Zap size={16} color={theme.primary600} />
              <span style={{ fontSize: 13, fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.1em", color: "#1E293B" }}>Foco del Día</span>
            </div>
            <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 1fr", gridTemplateRows: "1fr 1fr", gap: 14 }}>
              {[
                { big: `$${topDeal}`, label: "Mejor Oportunidad", sub: "Licencia Enterprise · Altavista" },
                { big: `${Math.round(8 * countP)}`, label: "Sin Contactar", sub: "Carlos Vega" },
                { icon: Plus, label: "Crear Tarea", sub: "" },
                { icon: Calendar, label: "Siguiente Cita", sub: "Sofía Mendoza · 11:00 AM" },
              ].map((item, i) => {
                const cPop = spring({ frame: Math.max(0, localFrame - (5 + i * 2)), fps, config: { damping: 16, stiffness: 280 } });
                return (
                  <div
                    key={item.label}
                    style={{
                      backgroundColor: "#FFFFFF",
                      border: "1px solid #CBD5E1",
                      borderRadius: 16,
                      padding: 20,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      textAlign: "center",
                      gap: 6,
                      transform: `translateY(${interpolate(cPop, [0, 1], [16, 0])}px)`,
                      opacity: cPop,
                    }}
                  >
                    {item.big ? (
                      <span style={{ fontSize: 40, fontWeight: 900, color: "#0F172A", lineHeight: 1 }}>{item.big}</span>
                    ) : item.icon ? (
                      <item.icon size={36} strokeWidth={2.3} color="#475569" />
                    ) : null}
                    <span style={{ fontSize: 13, fontWeight: 900, textTransform: "uppercase", color: "#334155", marginTop: 4 }}>{item.label}</span>
                    {item.sub && <span style={{ fontSize: 13, color: "#64748B", fontWeight: 600 }}>{item.sub}</span>}
                  </div>
                );
              })}
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", minHeight: 0 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
              <Sliders size={16} color={theme.primary600} />
              <span style={{ fontSize: 13, fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.1em", color: "#1E293B" }}>Centro de Control</span>
            </div>
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 14 }}>
              {[
                { t: "MÉTRICAS Y DINERO", l1: "EN OPORTUNIDADES", v1: `$${oppsMoney}`, l2: "FACTURADO", v2: `$${billedMoney}` },
                { t: "TAREAS", l1: "PENDIENTES", v1: `${Math.round(6 * countP)}`, l2: "COMPLETADAS", v2: `${Math.round(24 * countP)}` },
                { t: "ACTIVIDAD RECIENTE", l1: "ESFUERZOS HOY", v1: `${Math.round(38 * countP)}`, l2: "NUEVOS HOY", v2: `${Math.round(14 * countP)}` },
              ].map((c, i) => {
                const cPop = spring({ frame: Math.max(0, localFrame - (6 + i * 2)), fps, config: { damping: 16, stiffness: 280 } });
                return (
                  <div
                    key={c.t}
                    style={{
                      flex: 1,
                      backgroundColor: "#FFFFFF",
                      border: "1px solid #CBD5E1",
                      borderRadius: 16,
                      padding: "16px 24px",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "center",
                      position: "relative",
                      overflow: "hidden",
                      transform: `translateX(${interpolate(cPop, [0, 1], [20, 0])}px)`,
                      opacity: cPop,
                    }}
                  >
                    <div style={{ position: "absolute", right: 14, top: 0, bottom: 0, display: "flex", alignItems: "center", color: "#CBD5E1" }}>
                      <ChevronRight size={82} strokeWidth={0.75} style={{ marginRight: -46 }} />
                      <ChevronRight size={82} strokeWidth={0.75} />
                    </div>
                    <div style={{ fontSize: 15, fontWeight: 900, letterSpacing: "0.09em", color: "#0F172A", marginBottom: 10 }}>{c.t}</div>
                    <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
                      <div>
                        <div style={{ fontSize: 10, fontWeight: 800, color: "#64748B" }}>{c.l1}</div>
                        <div style={{ fontSize: 20, fontWeight: 900, color: "#1E293B" }}>{c.v1}</div>
                      </div>
                      <div style={{ width: 1, height: 30, backgroundColor: "#CBD5E1" }} />
                      <div>
                        <div style={{ fontSize: 10, fontWeight: 800, color: "#64748B" }}>{c.l2}</div>
                        <div style={{ fontSize: 20, fontWeight: 900, color: "#1E293B" }}>{c.v2}</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </AdFullscreenAppShell>
  );
};

/**
 * UI 2: Panel Detallado 360° (`ClienteDetalle.jsx` 1:1 EXACTO):
 * - Overlay full-bleed `fixed inset-0 bg-slate-50` (SIN sidebar, tal cual línea 807 de `ClienteDetalle.jsx`)
 * - Header real con `Interés:` + 5 estrellas, iconos de contacto en cajitas `bg-slate-50`, botones Plantillas + WhatsApp + Gmail
 * - `KpiRotativas.jsx` 1:1 (Llamadas `8 / 1` con rojo `rose-500`, Facturado `$` al 50% + `145K`)
 * - 4 botones de acción + `ModulosCliente.jsx` (`Notas`, `Recordatorios`, `Historial de Ventas`, `Suscripciones`)
 * - `OportunidadesPanel.jsx` 1:1 con botón amarillo `Ir a Oportunidades ↗` + `+ Nueva` + cuadrícula de tarjetas cuadradas
 * - Columna derecha `Historial de interacciones` + escritura en vivo en el mural
 */
export const AdClienteDetalleLiveScene: React.FC<{ localFrame: number; duration: number }> = ({
  localFrame,
  duration,
}) => {
  const { fps } = useVideoConfig();
  const theme = CRM_THEMES.blue;

  const enter = spring({
    frame: localFrame,
    fps,
    config: { damping: 18, stiffness: 320, mass: 0.55 },
  });
  const exitP = interpolate(localFrame, [duration - 4, duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });
  const opacity = Math.min(enter, 1 - exitP);

  const kpiCount = interpolate(localFrame, [2, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const noteText = "Confirmó expansión de 10 usuarios para dic";
  const typedLen = Math.floor(
    interpolate(localFrame, [6, 28], [0, noteText.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const sendClick = aSec(1.1); // frame 33
  const noteSent = localFrame >= sendClick;

  const newItemPop = spring({
    frame: Math.max(0, localFrame - sendClick),
    fps,
    config: { damping: 12, stiffness: 280 },
  });

  // Empieza arriba mostrando el Header + KPIs + Acciones completos, luego scrollea suave para mostrar Ventas + Suscripciones + OportunidadesPanel
  const leftScrollY = interpolate(localFrame, [24, 76], [0, 420], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const baseTimeline = [
    { dot: "#3B82F6", title: "Llamada exitosa", meta: "26 nov 2026 · 10:15 · Brayan Morales", res: "Contestó ✔", note: '"Pidió cotización final Enterprise"' },
    { dot: "#22C55E", title: "WhatsApp", meta: "24 nov 2026 · 16:40 · Brayan Morales", res: "Mensaje enviado", note: '"Se envió propuesta PDF"' },
    { dot: "#10B981", title: "🛒 Venta: Licencia Enterprise — $145,000", meta: "18 nov 2026 · 13:20 · Brayan Morales", res: "exitoso", note: '"Pago inicial acreditado"' },
    { dot: "#3B82F6", title: "Cita Agendada", meta: "15 nov 2026 · 11:00 · Brayan Morales", res: "Reunión realizada", note: '"Demo completada con directivos"' },
  ];

  return (
    <>
      <AdFullscreenAppShell localFrame={localFrame} duration={duration} activeNav="clientes">
        <div
          style={{
            flex: 1,
            backgroundColor: "#F8FAFC",
            padding: "18px 22px",
            display: "flex",
            flexDirection: "column",
            gap: 10,
            minHeight: 0,
            overflow: "hidden",
            fontFamily: "'Inter', system-ui, sans-serif",
          }}
        >
        {/* Botón regresar 1:1 */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, color: "#6B7280", fontSize: 15, fontWeight: 500, marginBottom: 4, flexShrink: 0 }}>
          <ArrowLeft size={20} /> Regresar a la lista
        </div>

        {/* Grid 1:1 (lg:grid-cols-3 gap-6) */}
        <div style={{ flex: 1, display: "grid", gridTemplateColumns: "2fr 1fr", gap: 22, minHeight: 0, overflow: "hidden" }}>
          {/* ===================== COLUMNA IZQUIERDA (lg:col-span-2) ===================== */}
          <div style={{ minHeight: 0, overflow: "hidden", paddingRight: 4 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 16, transform: `translateY(${-leftScrollY}px)` }}>
              {/* 1. Cabecera + Estrellas + Datos de contacto 1:1 (`ClienteDetalle.jsx` líneas 826–984) */}
              <div style={{ backgroundColor: "#FFFFFF", border: "1px solid #E2E8F0", borderRadius: 12, padding: "18px 24px", boxShadow: "0 1px 2px rgba(15,23,42,0.04)", position: "relative", overflow: "hidden" }}>
                {/* Top-Right: Cliente Ganado + Interés: 5 estrellas */}
                <div style={{ position: "absolute", top: 18, right: 24, display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 8 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "4px 12px", backgroundColor: "#DCFCE7", color: "#15803D", borderRadius: 8, fontSize: 11.5, fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.1em", border: "1px solid #BBF7D0" }}>
                    <Star size={14} fill="#22C55E" color="#22C55E" />
                    Cliente Ganado
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ fontSize: 11, fontWeight: 700, color: "#94A3B8", textTransform: "uppercase", letterSpacing: "0.1em" }}>Interés:</span>
                    <div style={{ display: "flex", gap: 2 }}>
                      {[1, 2, 3, 4, 5].map((v) => (
                        <Star key={v} size={19} fill="#FACC15" color="#EAB308" />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Nombre + Edit2 */}
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <h1 style={{ margin: 0, fontSize: 25, fontWeight: 700, color: "#111827", lineHeight: 1.2 }}>
                    Sofía Mendoza
                  </h1>
                  <Edit2 size={18} color="#94A3B8" />
                </div>

                {/* Estado + separador + Etiquetas + separador + Empresa */}
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 8 }}>
                  <span style={{ padding: "4px 10px", borderRadius: 99, fontSize: 10, fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", backgroundColor: "#F3E8FF", color: "#7E22CE" }}>
                    Oportunidad
                  </span>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, paddingLeft: 10, borderLeft: "1px solid #E5E7EB" }}>
                    <span style={{ padding: "3px 9px", borderRadius: 99, fontSize: 10, fontWeight: 800, backgroundColor: "#FEF9C3", color: "#A16207" }}>VIP</span>
                    <span style={{ padding: "3px 9px", borderRadius: 99, fontSize: 10, fontWeight: 800, backgroundColor: "#E0E7FF", color: "#4338CA" }}>ENTERPRISE</span>
                    <span style={{ padding: "2px 7px", borderRadius: 99, fontSize: 10, fontWeight: 700, border: "1px dashed #CBD5E1", color: "#94A3B8" }}>+ Etiqueta</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, paddingLeft: 12, borderLeft: "1px solid #E2E8F0", fontSize: 14, fontWeight: 500, color: "#6B7280" }}>
                    <Building2 size={15} color="#94A3B8" />
                    Grupo Altavista
                  </div>
                </div>

                {/* Fila de contacto 1:1 con cajitas bg-slate-50 + Plantillas / WhatsApp / Gmail a la derecha */}
                <div style={{ display: "flex", alignItems: "center", gap: 22, marginTop: 14, paddingTop: 12, borderTop: "1px solid #F1F5F9" }}>
                  {[
                    { Icon: Phone, label: "TELÉFONO", val: "+52 55 4821 9034", link: false },
                    { Icon: Mail, label: "CORREO", val: "sofia@altavista.mx", link: false },
                    { Icon: MapPin, label: "UBICACIÓN", val: "CDMX, México", link: false },
                    { Icon: Globe, label: "WEB", val: "altavista.mx", link: true },
                  ].map((c) => (
                    <div key={c.label} style={{ display: "flex", alignItems: "center", gap: 9 }}>
                      <div style={{ width: 30, height: 30, borderRadius: 8, backgroundColor: "#F8FAFC", border: "1px solid #F1F5F9", display: "flex", alignItems: "center", justifyContent: "center", color: "#94A3B8" }}>
                        <c.Icon size={14} />
                      </div>
                      <div style={{ display: "flex", flexDirection: "column" }}>
                        <span style={{ fontSize: 9, fontWeight: 800, color: "#94A3B8", letterSpacing: "0.08em", lineHeight: 1.1 }}>{c.label}</span>
                        <span style={{ fontSize: 12.5, fontWeight: 700, color: c.link ? theme.primary600 : "#334155", marginTop: 2 }}>{c.val}</span>
                      </div>
                    </div>
                  ))}

                  {/* Botones de acción derecha: Plantillas + WhatsApp + Gmail */}
                  <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{ height: 32, padding: "0 11px", borderRadius: 8, backgroundColor: "#EFF6FF", border: "1px solid #BFDBFE", color: "#2563EB", fontSize: 11, fontWeight: 700, display: "flex", alignItems: "center", gap: 5 }}>
                      <FileText size={13} /> Plantillas
                    </div>
                    <div style={{ width: 32, height: 32, borderRadius: 8, backgroundColor: "#F0FDF4", border: "1px solid #BBF7D0", color: "#16A34A", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                      </svg>
                    </div>
                    <div style={{ width: 32, height: 32, borderRadius: 8, backgroundColor: "#F8FAFC", border: "1px solid #E2E8F0", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Mail size={15} color="#EA4335" />
                    </div>
                  </div>
                </div>
              </div>

              {/* 2. KpiRotativas.jsx 1:1 (`lines 115–130`) */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
                {[
                  { id: "ant", label: "ANTIGÜEDAD", sub: "Desde 15 oct", border: "#E2E8F0" },
                  { id: "lla", label: "LLAMADAS", sub: "Sí / No contestó", border: "#E2E8F0", italic: true },
                  { id: "reu", label: "REUNIONES", sub: "Realizadas", border: "#E2E8F0" },
                  { id: "fac", label: "FACTURADO", sub: "Ingresos confirmados", border: "#A7F3D0" },
                ].map((k, idx) => {
                  const kPop = spring({ frame: Math.max(0, localFrame - idx * 2), fps, config: { damping: 14, stiffness: 280 } });
                  return (
                    <div
                      key={k.id}
                      style={{
                        backgroundColor: "#FFFFFF",
                        border: `1px solid ${k.border}`,
                        borderRadius: 12,
                        padding: 16,
                        textAlign: "center",
                        boxShadow: "0 1px 2px rgba(15,23,42,0.04)",
                        transform: `scale(${interpolate(kPop, [0, 1], [0.94, 1])})`,
                        opacity: kPop,
                      }}
                    >
                      <div style={{ fontSize: 11.5, fontWeight: 700, color: "#9CA3AF", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 8 }}>{k.label}</div>
                      {k.id === "ant" && <div style={{ fontSize: 26, fontWeight: 900, color: theme.primary600 }}>{Math.round(42 * kpiCount)}d</div>}
                      {k.id === "lla" && (
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 5 }}>
                          <span style={{ fontSize: 26, fontWeight: 900, color: theme.primary500 }}>{Math.round(8 * kpiCount)}</span>
                          <span style={{ fontSize: 22, fontWeight: 700, color: "#CBD5E1" }}>/</span>
                          <span style={{ fontSize: 26, fontWeight: 900, color: "#F43F5E" }}>{Math.round(1 * kpiCount)}</span>
                        </div>
                      )}
                      {k.id === "reu" && <div style={{ fontSize: 30, fontWeight: 900, color: theme.primary500, lineHeight: 1.05 }}>{Math.round(3 * kpiCount)}</div>}
                      {k.id === "fac" && (
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 2 }}>
                          <span style={{ fontSize: 21, fontWeight: 900, color: "#059669", opacity: 0.5 }}>$</span>
                          <span style={{ fontSize: 26, fontWeight: 900, color: "#059669" }}>{Math.round(145 * kpiCount)}K</span>
                        </div>
                      )}
                      <div style={{ fontSize: 10.5, fontWeight: 700, fontStyle: k.italic ? "italic" : "normal", color: "#9CA3AF", marginTop: 6 }}>{k.sub}</div>
                    </div>
                  );
                })}
              </div>

              {/* 3. 4 Botones de Acción 1:1 (`lines 1104–1139`) */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
                {[
                  { l: "Registrar Llamada", Icon: Phone, c: theme.primary500 },
                  { l: "Registrar Venta", Icon: TrendingUp, c: "#10B981" },
                  { l: "Crear Recordatorio", Icon: Clock, c: theme.primary500 },
                  { l: "Agendar Reunión", Icon: Calendar, c: "#374151" },
                ].map((b) => (
                  <div
                    key={b.l}
                    style={{
                      backgroundColor: "#FFFFFF",
                      border: "2px solid #E2E8F0",
                      borderRadius: 12,
                      padding: 16,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 8,
                      fontSize: 14,
                      fontWeight: 700,
                      color: "#374151",
                      boxShadow: "0 1px 2px rgba(15,23,42,0.04)",
                    }}
                  >
                    <b.Icon size={24} color={b.c} />
                    <span>{b.l}</span>
                  </div>
                ))}
              </div>

              {/* 4. ModulosCliente 1:1 (grid 2x2 de altura fija `h-[240px]`: Notas, Recordatorios, Historial de Ventas, Suscripciones) */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                {/* Slot 1: Notas del Cliente */}
                <div style={{ backgroundColor: "#FFFFFF", border: "1px solid #E2E8F0", borderRadius: 12, padding: 16, height: 220, display: "flex", flexDirection: "column", boxShadow: "0 1px 2px rgba(15,23,42,0.04)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, fontWeight: 700, color: "#6B7280", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                      <FileText size={14} color={theme.primary500} /> Notas del Cliente
                    </span>
                    <Save size={14} color="#CBD5E1" />
                  </div>
                  <div style={{ flex: 1, marginTop: 12, backgroundColor: "#F8FAFC", border: "1px solid #F1F5F9", borderRadius: 8, padding: 12, fontSize: 13.5, color: "#334155", lineHeight: 1.55 }}>
                    Cliente estratégico en CDMX. Equipo comercial de 18 asesores. Prioridad alta para activación de cuentas compartidas.
                  </div>
                </div>

                {/* Slot 2: Recordatorios */}
                <div style={{ backgroundColor: "#FFFFFF", border: "1px solid #E2E8F0", borderRadius: 12, padding: 14, height: 220, display: "flex", flexDirection: "column", gap: 10, boxShadow: "0 1px 2px rgba(15,23,42,0.04)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 10.5, fontWeight: 700, color: "#475569", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                      <Bell size={14} color={theme.primary500} /> Recordatorios
                    </span>
                    <span style={{ fontSize: 10, fontWeight: 700, color: theme.primary600, backgroundColor: "#EFF6FF", padding: "4px 9px", borderRadius: 8, display: "flex", alignItems: "center", gap: 3 }}>
                      <Plus size={11} /> Nuevo
                    </span>
                  </div>
                  <div style={{ backgroundColor: "#EFF6FF", border: "1px solid #BFDBFE", borderRadius: 9, padding: "10px 12px", display: "flex", flexDirection: "column", gap: 8 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontSize: 12, fontWeight: 600, color: "#1E3A8A", display: "flex", alignItems: "center", gap: 6 }}>
                        <Calendar size={14} color="#2563EB" /> Reunión agendada
                      </span>
                      <span style={{ fontSize: 10.5, color: "#9CA3AF" }}>27/11/26, 11:00</span>
                    </div>
                    <div style={{ display: "flex", gap: 6 }}>
                      <div style={{ flex: 1, backgroundColor: theme.primary600, color: "#FFFFFF", borderRadius: 5, padding: "6px 0", fontSize: 10.5, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", gap: 5 }}>
                        <CheckCircle2 size={12} /> Realizada
                      </div>
                      <div style={{ backgroundColor: "#FFFFFF", border: "1px solid #E2E8F0", borderRadius: 5, padding: "6px 8px", display: "flex" }}><Eye size={13} color="#475569" /></div>
                      <div style={{ backgroundColor: "#FFFFFF", border: "1px solid #E2E8F0", borderRadius: 5, padding: "6px 8px", display: "flex" }}><Edit2 size={13} color="#475569" /></div>
                      <div style={{ backgroundColor: "#FFFFFF", border: "1px solid #FECDD3", borderRadius: 5, padding: "6px 8px", display: "flex" }}><Trash2 size={13} color="#E11D48" /></div>
                    </div>
                  </div>
                </div>

                {/* Slot 3: Historial de Ventas */}
                <div style={{ backgroundColor: "#FFFFFF", border: "1px solid #E2E8F0", borderRadius: 12, padding: 16, height: 200, display: "flex", flexDirection: "column", justifyContent: "space-between", boxShadow: "0 1px 2px rgba(15,23,42,0.04)" }}>
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
                      <ShoppingBag size={18} color="#10B981" />
                      <span style={{ fontSize: 14, fontWeight: 700, color: "#1F2937" }}>Historial de Ventas</span>
                    </div>
                    <div style={{ backgroundColor: "#F8FAFC", border: "1px solid #F1F5F9", borderRadius: 9, padding: "11px 13px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div>
                        <div style={{ fontSize: 13.5, fontWeight: 700, color: "#0F172A" }}>Licencia Enterprise Anual</div>
                        <div style={{ fontSize: 11, color: "#64748B", marginTop: 2 }}>18 nov 2026 · Pago acreditado</div>
                      </div>
                      <span style={{ fontSize: 13.5, fontWeight: 900, color: "#047857", backgroundColor: "#D1FAE5", padding: "4px 10px", borderRadius: 99 }}>$145,000</span>
                    </div>
                  </div>
                  <div style={{ padding: "8px 0", borderRadius: 8, border: "1px dashed #CBD5E1", textAlign: "center", fontSize: 11.5, fontWeight: 700, color: "#64748B" }}>
                    + Registrar Venta
                  </div>
                </div>

                {/* Slot 4: Suscripciones */}
                <div style={{ backgroundColor: "#FFFFFF", border: "1px solid #E2E8F0", borderRadius: 12, padding: 16, height: 200, display: "flex", flexDirection: "column", justifyContent: "space-between", boxShadow: "0 1px 2px rgba(15,23,42,0.04)" }}>
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
                      <Repeat size={18} color="#8B5CF6" />
                      <span style={{ fontSize: 14, fontWeight: 700, color: "#1F2937" }}>Suscripciones</span>
                    </div>
                    <div style={{ backgroundColor: "#F8FAFC", border: "1px solid #F1F5F9", borderRadius: 9, padding: "11px 13px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div>
                        <div style={{ fontSize: 13.5, fontWeight: 700, color: "#0F172A" }}>Soporte + 18 Seats</div>
                        <div style={{ fontSize: 11, color: "#64748B", marginTop: 2 }}>Renovación mensual · Activa</div>
                      </div>
                      <span style={{ fontSize: 11, fontWeight: 800, color: "#6D28D9", backgroundColor: "#EDE9FE", padding: "4px 10px", borderRadius: 99 }}>ACTIVA</span>
                    </div>
                  </div>
                  <div style={{ padding: "8px 0", borderRadius: 8, border: "1px dashed #CBD5E1", textAlign: "center", fontSize: 11.5, fontWeight: 700, color: "#64748B" }}>
                    + Nueva Suscripción
                  </div>
                </div>
              </div>

              {/* 5. OportunidadesPanel.jsx 1:1 (`lines 258–419`: Header con botón amarillo `Ir a Oportunidades ↗` + `+ Nueva` y grid de tarjetas cuadradas!) */}
              <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 4 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: 8, borderBottom: "1px solid #E2E8F0" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <Target size={16} color="#64748B" />
                    <span style={{ fontSize: 12.5, fontWeight: 700, color: "#334155", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                      Oportunidades (3)
                    </span>
                  </div>
                  <div style={{ display: "flex", gap: 8 }}>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "6px 12px", borderRadius: 8, backgroundColor: "#FBBF24", color: "#451A03", fontSize: 12, fontWeight: 700 }}>
                      Ir a Oportunidades ↗
                    </span>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 5, padding: "6px 12px", borderRadius: 8, backgroundColor: theme.primary600, color: "#FFFFFF", fontSize: 12, fontWeight: 700 }}>
                      <Plus size={14} /> Nueva
                    </span>
                  </div>
                </div>

                {/* Cuadrícula 3 columnas de tarjetas cuadradas reales */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
                  {[
                    { etapa: "EN NEGOCIACIÓN", etapaBg: "#F59E0B", titulo: "Expansión 10 Usuarios Adicionales", nota: "Aprobación de dirección para diciembre", valor: "$62,000.00", ganada: false },
                    { etapa: "VENTA GANADA", etapaBg: "#059669", titulo: "Licencia Enterprise Anual", nota: "Contrato firmado 18 asesores", valor: "$145,000.00", ganada: true },
                    { etapa: "COTIZACIÓN ENVIADA", etapaBg: "#7C3AED", titulo: "Módulo Integración WhatsApp", nota: "Propuesta enviada por correo", valor: "$28,500.00", ganada: false },
                  ].map((opp) => (
                    <div
                      key={opp.titulo}
                      style={{
                        backgroundColor: opp.ganada ? "#ECFDF5" : "#FFFFFF",
                        border: opp.ganada ? "1px solid #6EE7B7" : "1px solid #E2E8F0",
                        borderRadius: 12,
                        padding: 14,
                        minHeight: 168,
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        boxShadow: "0 1px 2px rgba(15,23,42,0.04)",
                      }}
                    >
                      <div>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                          <span style={{ padding: "4px 9px", borderRadius: 6, backgroundColor: opp.etapaBg, color: "#FFFFFF", fontSize: 9.5, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.06em" }}>
                            {opp.etapa}
                          </span>
                          <div style={{ display: "flex", gap: 6, color: "#94A3B8" }}>
                            {!opp.ganada && <Edit2 size={13} />}
                            <Trash2 size={13} />
                          </div>
                        </div>
                        <div style={{ fontSize: 13.5, fontWeight: 700, color: "#1E293B", lineHeight: 1.3 }}>{opp.titulo}</div>
                        <div style={{ fontSize: 11, color: "#64748B", marginTop: 4 }}>{opp.nota}</div>
                      </div>
                      <div style={{ paddingTop: 10, marginTop: 10, borderTop: "1px solid #F1F5F9", display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
                        <div>
                          <div style={{ fontSize: 9, fontWeight: 700, color: "#94A3B8", textTransform: "uppercase" }}>Valor</div>
                          <div style={{ fontSize: 14, fontWeight: 900, color: "#0F172A" }}>{opp.valor}</div>
                        </div>
                        {opp.ganada ? (
                          <span style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "5px 9px", borderRadius: 8, backgroundColor: "#D1FAE5", color: "#065F46", fontSize: 10, fontWeight: 900 }}>
                            <CheckCircle2 size={12} color="#059669" /> Ganada
                          </span>
                        ) : (
                          <span style={{ padding: "5px 10px", borderRadius: 8, backgroundColor: "#F1F5F9", color: "#334155", fontSize: 11, fontWeight: 700 }}>
                            Cerrar Venta
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* ===================== COLUMNA DERECHA: HISTORIAL 1:1 (`lines 1303–1435`) ===================== */}
          <div style={{ backgroundColor: "#FFFFFF", border: "1px solid #E2E8F0", borderRadius: 12, boxShadow: "0 1px 2px rgba(15,23,42,0.04)", display: "flex", flexDirection: "column", overflow: "hidden", minHeight: 0 }}>
            <div style={{ padding: "16px 18px", borderBottom: "1px solid #F1F5F9", backgroundColor: "#F8FAFC", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontSize: 14.5, fontWeight: 700, color: "#111827" }}>Historial de interacciones</div>
                <div style={{ fontSize: 10.5, color: "#94A3B8", marginTop: 2 }}>↑ Más reciente arriba</div>
              </div>
              <span style={{ fontSize: 12, fontWeight: 600, backgroundColor: noteSent ? "#DBEAFE" : "#E2E8F0", color: noteSent ? "#1D4ED8" : "#475569", padding: "2px 9px", borderRadius: 99 }}>
                {noteSent ? 5 : 4}
              </span>
            </div>

            <div style={{ flex: 1, padding: 18, overflow: "hidden", position: "relative" }}>
              <div style={{ position: "absolute", left: 23, top: 26, bottom: 26, width: 1, backgroundColor: "#E2E8F0" }} />
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {noteSent && (
                  <div style={{ display: "flex", gap: 12, transform: `scale(${interpolate(newItemPop, [0, 1], [0.88, 1])})`, opacity: newItemPop }}>
                    <div style={{ width: 11, height: 11, borderRadius: 99, backgroundColor: "#3B82F6", border: "2px solid #FFFFFF", marginTop: 6, flexShrink: 0, position: "relative", zIndex: 2, boxShadow: "0 1px 2px rgba(0,0,0,0.1)" }} />
                    <div style={{ flex: 1 }}>
                      <span style={{ display: "inline-block", fontSize: 9, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.09em", color: "#FFFFFF", backgroundColor: "#3B82F6", borderRadius: 4, padding: "2px 6px", marginBottom: 4 }}>
                        Más reciente
                      </span>
                      <div style={{ backgroundColor: "#EFF6FF", border: "1px solid #93C5FD", borderRadius: 8, padding: "9px 12px" }}>
                        <div style={{ fontSize: 12.5, fontWeight: 700, color: "#1F2937" }}>Interacción</div>
                        <div style={{ fontSize: 10, color: "#64748B", marginTop: 2 }}>27 nov 2026 · Ahora · Brayan Morales</div>
                        <div style={{ fontSize: 11, fontStyle: "italic", color: "#1E40AF", marginTop: 4 }}>"{noteText}"</div>
                      </div>
                    </div>
                  </div>
                )}

                {baseTimeline.map((act, i) => (
                  <div key={i} style={{ display: "flex", gap: 12 }}>
                    <div style={{ width: 11, height: 11, borderRadius: 99, backgroundColor: act.dot, border: "2px solid #FFFFFF", marginTop: 6, flexShrink: 0, position: "relative", zIndex: 2, boxShadow: "0 1px 2px rgba(0,0,0,0.1)" }} />
                    <div style={{ flex: 1 }}>
                      {!noteSent && i === 0 && (
                        <span style={{ display: "inline-block", fontSize: 9, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.09em", color: "#FFFFFF", backgroundColor: "#3B82F6", borderRadius: 4, padding: "2px 6px", marginBottom: 4 }}>
                          Más reciente
                        </span>
                      )}
                      <div style={{ backgroundColor: "#F8FAFC", border: "1px solid #F1F5F9", borderRadius: 8, padding: "9px 12px" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                          <div>
                            <div style={{ fontSize: 12.5, fontWeight: 700, color: "#1F2937" }}>{act.title}</div>
                            <div style={{ fontSize: 10, color: "#94A3B8", marginTop: 2 }}>{act.meta}</div>
                          </div>
                          <Trash2 size={12} color="#E2E8F0" />
                        </div>
                        <div style={{ fontSize: 10.5, fontWeight: 500, color: "#6B7280", marginTop: 4 }}>{act.res}</div>
                        {act.note && <div style={{ fontSize: 10.5, fontStyle: "italic", color: "#6B7280", marginTop: 3 }}>{act.note}</div>}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Mural input 1:1 (`lines 1408–1434`) */}
            <div style={{ padding: 16, borderTop: "1px solid #F1F5F9", backgroundColor: "#F8FAFC" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, backgroundColor: "#FFFFFF", border: !noteSent && typedLen > 0 ? "1.5px solid #3B82F6" : "1px solid #E2E8F0", borderRadius: 16, padding: 6, boxShadow: "0 1px 2px rgba(15,23,42,0.04)" }}>
                <span style={{ flex: 1, padding: "8px 10px", fontSize: 13.5, color: !noteSent && typedLen > 0 ? "#0F172A" : "#94A3B8", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                  {!noteSent && typedLen > 0 ? noteText.slice(0, typedLen) : "Escribe una nota rápida en el mural..."}
                </span>
                <div style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: theme.primary600, color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Send size={18} />
                </div>
              </div>
            </div>
          </div>
        </div>
        </div>
      </AdFullscreenAppShell>

      <CleanCursor
        frame={localFrame}
        points={[
          { frame: 0, x: 1580, y: 820 },
          { frame: 26, x: 1815, y: 995 },
          { frame: sendClick, x: 1848, y: 1004 },
          { frame: 84, x: 1848, y: 1004 },
        ]}
        clicks={[sendClick]}
      />
    </>
  );
};

/**
 * UI 5: TRABAJO COLABORATIVO — LISTAS SEPARADAS 1:1 (`Seguimiento.jsx` líneas 1833–1839)
 * Muestra las 3 listas reales separadas exactamente como en el software:
 *  1. Mi Lista (Privados)           [bg-slate-50 text-slate-700]
 *  2. Mis Prospectos Compartidos    [bg-emerald-50 text-emerald-800]
 *  3. Compartidos por Andrea Gómez  [bg-indigo-50 text-indigo-800]
 */
interface ProspectRow {
  nombre: string;
  empresa: string;
  stars: number;
  valor: string;
  tel: string;
  correo: string;
  estado: string;
  bg: string;
  color: string;
  tags: { n: string; c: string }[];
  cita: string | null;
  compartido: boolean;
  isOwner: boolean;
}

const GROUP_PRIVADOS: ProspectRow[] = [
  { nombre: "Mariana Torres", empresa: "Clínica Dental Nova", stars: 5, valor: "MXN $64,000", tel: "+52 33 1902 7781", correo: "mariana@dentalnova.mx", estado: "En contacto", bg: "#CFFAFE", color: "#0E7490", tags: [{ n: "SALUD", c: "#059669" }, { n: "META ADS", c: "#2563EB" }], cita: null, compartido: false, isOwner: true },
  { nombre: "Roberto Castillo", empresa: "Constructora del Valle", stars: 4, valor: "MXN $112,000", tel: "+52 55 8812 3409", correo: "rcastillo@cvalle.mx", estado: "Nuevo", bg: "#DBEAFE", color: "#1D4ED8", tags: [{ n: "B2B", c: "#475569" }], cita: "Cita: 29 nov, 10:00", compartido: false, isOwner: true },
];

const GROUP_COMPARTIDOS: ProspectRow[] = [
  { nombre: "Sofía Mendoza", empresa: "Grupo Altavista", stars: 5, valor: "MXN $145,000", tel: "+52 55 4821 9034", correo: "sofia@altavista.mx", estado: "Oportunidad", bg: "#F3E8FF", color: "#7E22CE", tags: [{ n: "VIP", c: "#CA8A04" }, { n: "ENTERPRISE", c: "#4F46E5" }], cita: "Cita: 27 nov, 11:00", compartido: true, isOwner: true },
  { nombre: "Carlos Vega", empresa: "Logística Norte", stars: 4, valor: "MXN $85,000", tel: "+52 81 3019 4412", correo: "cvega@lognorte.com", estado: "Activo", bg: "#D1FAE5", color: "#047857", tags: [{ n: "HOT", c: "#DC2626" }], cita: "Cita: 28 nov, 16:30", compartido: true, isOwner: true },
];

const GROUP_OTROS: ProspectRow[] = [
  { nombre: "Héctor Navarro", empresa: "Financiera Centro", stars: 5, valor: "MXN $190,000", tel: "+52 55 9012 3340", correo: "hnavarro@fcentro.mx", estado: "Oportunidad", bg: "#F3E8FF", color: "#7E22CE", tags: [{ n: "VIP", c: "#CA8A04" }], cita: "Cita: 28 nov, 12:00", compartido: true, isOwner: false },
  { nombre: "Valeria Ríos", empresa: "Tech Solutions LATAM", stars: 5, valor: "MXN $98,500", tel: "+52 55 6120 9982", correo: "vrios@techlatam.io", estado: "Activo", bg: "#D1FAE5", color: "#047857", tags: [{ n: "SAAS", c: "#7C3AED" }], cita: null, compartido: true, isOwner: false },
];

const SeparatedListCard: React.FC<{
  title: string;
  headerBg: string;
  headerColor: string;
  borderColor: string;
  rows: ProspectRow[];
  pop: number;
  highlightShare?: boolean;
}> = ({ title, headerBg, headerColor, borderColor, rows, pop, highlightShare }) => (
  <div
    style={{
      borderRadius: 16,
      border: `1.5px solid ${borderColor}`,
      backgroundColor: "#FFFFFF",
      overflow: "hidden",
      boxShadow: "0 4px 14px rgba(15,23,42,0.05)",
      transform: `translateY(${interpolate(pop, [0, 1], [24, 0])}px) scale(${interpolate(pop, [0, 1], [0.97, 1])})`,
      opacity: pop,
    }}
  >
    <div
      style={{
        padding: "11px 18px",
        backgroundColor: headerBg,
        borderBottom: `1px solid ${borderColor}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <span style={{ fontSize: 12, fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.08em", color: headerColor }}>
        {title} ({rows.length})
      </span>
      {highlightShare && (
        <span style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 11, fontWeight: 800, color: headerColor, backgroundColor: "rgba(255,255,255,0.75)", padding: "3px 10px", borderRadius: 99 }}>
          <Share2 size={12} /> Sincronizado con el equipo
        </span>
      )}
    </div>

    <div style={{ display: "grid", gridTemplateColumns: "1.35fr 0.95fr 1.55fr 0.85fr 1.15fr 1.1fr 0.75fr", padding: "8px 18px", backgroundColor: "#F1F5F9", fontSize: 10.5, fontWeight: 800, color: "#475569", textTransform: "uppercase" }}>
      <div>Cliente</div><div>Valor estimado</div><div>Contacto</div><div style={{ textAlign: "center" }}>Estado</div><div style={{ textAlign: "center" }}>Etiquetas</div><div>Recordatorio</div><div style={{ textAlign: "center" }}>Acciones</div>
    </div>

    {rows.map((p) => (
      <div
        key={p.nombre}
        style={{
          display: "grid",
          gridTemplateColumns: "1.35fr 0.95fr 1.55fr 0.85fr 1.15fr 1.1fr 0.75fr",
          alignItems: "center",
          padding: "11px 18px",
          borderTop: "1px solid #E2E8F0",
          backgroundColor: "#FFFFFF",
        }}
      >
        <div>
          <div style={{ fontSize: 14, fontWeight: 800, color: "#0F172A" }}>{p.nombre}</div>
          <div style={{ fontSize: 11.5, color: "#475569" }}>{p.empresa}</div>
          <div style={{ display: "flex", gap: 2, marginTop: 2 }}>
            {[1, 2, 3, 4, 5].map((s) => <Star key={s} size={11} fill={p.stars >= s ? "#FACC15" : "#E2E8F0"} color={p.stars >= s ? "#EAB308" : "#94A3B8"} />)}
          </div>
        </div>
        <div style={{ fontSize: 13.5, fontWeight: 800, color: "#0F172A" }}>{p.valor}</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 12, color: "#334155", fontWeight: 600 }}><Phone size={11} color="#64748B" /> {p.tel}</div>
          <div style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 11.5, color: "#475569" }}><Mail size={11} color="#64748B" /> {p.correo}</div>
        </div>
        <div style={{ textAlign: "center" }}>
          <span style={{ padding: "4px 10px", borderRadius: 99, fontSize: 9.5, fontWeight: 800, textTransform: "uppercase", backgroundColor: p.bg, color: p.color }}>{p.estado}</span>
        </div>
        <div style={{ display: "flex", justifyContent: "center", gap: 5 }}>
          {p.tags.map((t) => <span key={t.n} style={{ padding: "3px 8px", borderRadius: 99, fontSize: 9.5, fontWeight: 800, backgroundColor: `${t.c}22`, color: t.c }}>{t.n}</span>)}
        </div>
        <div>
          {p.cita ? (
            <span style={{ display: "flex", alignItems: "center", gap: 5, color: "#4338CA", fontSize: 11, fontWeight: 800, textTransform: "uppercase" }}>
              <Video size={12} /> {p.cita}
            </span>
          ) : (
            <span style={{ fontSize: 11.5, color: "#64748B", fontStyle: "italic" }}>Sin pendiente</span>
          )}
        </div>
        <div style={{ display: "flex", justifyContent: "center", gap: 6 }}>
          {p.isOwner && (
            <div
              style={{
                width: 30,
                height: 30,
                borderRadius: 99,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: p.compartido ? "#D1FAE5" : "#F8FAFC",
                color: p.compartido ? "#047857" : "#64748B",
                border: p.compartido ? "2px solid #34D399" : "1px solid #CBD5E1",
              }}
            >
              <Share2 size={14} />
            </div>
          )}
          <div style={{ width: 28, height: 28, display: "flex", alignItems: "center", justifyContent: "center", color: "#64748B" }}><Edit2 size={14} /></div>
          <div style={{ width: 28, height: 28, display: "flex", alignItems: "center", justifyContent: "center", color: "#64748B" }}><Trash2 size={14} /></div>
        </div>
      </div>
    ))}
  </div>
);

export const AdProspectosSeparadosScene: React.FC<{ localFrame: number; duration: number }> = ({
  localFrame,
  duration,
}) => {
  const { fps } = useVideoConfig();
  const theme = CRM_THEMES.blue;

  const pop1 = spring({ frame: localFrame, fps, config: { damping: 15, stiffness: 280 } });
  const pop2 = spring({ frame: Math.max(0, localFrame - 7), fps, config: { damping: 14, stiffness: 270 } });
  const pop3 = spring({ frame: Math.max(0, localFrame - 14), fps, config: { damping: 14, stiffness: 270 } });

  const scrollY = interpolate(localFrame, [24, 58], [0, 72], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  return (
    <AdFullscreenAppShell localFrame={localFrame} duration={duration} activeNav="prospectos">
      <div style={{ flex: 1, padding: "20px 24px", display: "flex", flexDirection: "column", gap: 16, minHeight: 0, overflow: "hidden" }}>
        {/* Header real de Seguimiento.jsx + filtro de visibilidad activo ("Todos visibles") */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div>
              <h1 style={{ margin: 0, fontSize: 24, fontWeight: 900, color: "#0F172A" }}>Prospectos</h1>
              <p style={{ margin: "2px 0 0", fontSize: 13, color: "#475569" }}>Cartera de prospectos · Privados y compartidos</p>
            </div>
            {/* Avatares compactos del equipo colaborando */}
            <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 12px", borderRadius: 99, backgroundColor: "#FFFFFF", border: "1px solid #CBD5E1" }}>
              <div style={{ display: "flex" }}>
                {[
                  { i: "BM", bg: "#DBEAFE", c: "#1D4ED8" },
                  { i: "AG", bg: "#D1FAE5", c: "#047857" },
                  { i: "DL", bg: "#EDE9FE", c: "#6D28D9" },
                  { i: "SR", bg: "#FEF3C7", c: "#B45309" },
                ].map((u, idx) => (
                  <span
                    key={u.i}
                    style={{
                      width: 26,
                      height: 26,
                      borderRadius: 99,
                      backgroundColor: u.bg,
                      color: u.c,
                      fontSize: 10,
                      fontWeight: 900,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      border: "2px solid #FFFFFF",
                      marginLeft: idx === 0 ? 0 : -8,
                    }}
                  >
                    {u.i}
                  </span>
                ))}
              </div>
              <span style={{ fontSize: 11.5, fontWeight: 800, color: "#334155" }}>4 en equipo</span>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", backgroundColor: "#FFFFFF", border: "1px solid #CBD5E1", borderRadius: 10, height: 38, width: 360, overflow: "hidden" }}>
            <div style={{ width: 38, height: "100%", display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: "#EFF6FF", borderRight: "1px solid #CBD5E1", color: "#2563EB", position: "relative" }}>
              <Filter size={15} />
              <span style={{ position: "absolute", top: 7, right: 7, width: 6, height: 6, borderRadius: 99, backgroundColor: "#2563EB" }} />
            </div>
            <div style={{ padding: "0 12px", display: "flex", alignItems: "center", gap: 8, fontSize: 12.5, color: "#64748B" }}>
              <Search size={14} /> Todos visibles · Buscar prospecto...
            </div>
          </div>

          <div style={{ display: "flex", gap: 8 }}>
            <div style={{ width: 38, height: 38, borderRadius: 9, backgroundColor: "#059669", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}><Download size={16} /></div>
            <div style={{ width: 38, height: 38, borderRadius: 9, backgroundColor: "#334155", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}><Upload size={16} /></div>
            <div style={{ height: 38, padding: "0 16px", borderRadius: 9, backgroundColor: theme.primary600, color: "#FFFFFF", display: "flex", alignItems: "center", gap: 7, fontSize: 13, fontWeight: 700 }}><UserPlus size={16} /> Crear prospecto</div>
          </div>
        </div>

        {/* Las 3 listas REALES separadas de Seguimiento.jsx */}
        <div style={{ flex: 1, minHeight: 0, overflow: "hidden" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 16, transform: `translateY(${-scrollY}px)` }}>
            <SeparatedListCard
              title="Mi Lista (Privados)"
              headerBg="#F8FAFC"
              headerColor="#334155"
              borderColor="#CBD5E1"
              rows={GROUP_PRIVADOS}
              pop={pop1}
            />
            <SeparatedListCard
              title="Mis Prospectos Compartidos"
              headerBg="#ECFDF5"
              headerColor="#065F46"
              borderColor="#6EE7B7"
              rows={GROUP_COMPARTIDOS}
              pop={pop2}
              highlightShare
            />
            <SeparatedListCard
              title="Compartidos por Andrea Gómez"
              headerBg="#EEF2FF"
              headerColor="#3730A3"
              borderColor="#A5B4FC"
              rows={GROUP_OTROS}
              pop={pop3}
              highlightShare
            />
          </div>
        </div>
      </div>
    </AdFullscreenAppShell>
  );
};
