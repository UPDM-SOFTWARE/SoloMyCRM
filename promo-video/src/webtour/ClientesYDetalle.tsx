import React from "react";
import { Easing, interpolate } from "remotion";
import {
  ArrowLeft,
  Bell,
  Building2,
  Calendar,
  CheckCircle2,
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
  Star,
  Target,
  Trash2,
  TrendingUp,
  Upload,
  Video,
} from "lucide-react";
import { CRM_THEMES } from "../theme";
import { CleanCursor, RealMainLayout, tSec } from "./FixedShell";

const CLIENTES_LIST = [
  { nombre: "Carlos Vega", empresa: "Logística Norte", stars: 4, valor: "MXN $85,000", tel: "+52 81 3019 4412", correo: "cvega@lognorte.com", estado: "Activo", bg: "#D1FAE5", color: "#047857", tags: [{ n: "B2B", c: "#2563EB" }], cita: "Cita: 28 nov, 16:30", compartido: true },
  { nombre: "Mariana Torres", empresa: "Clínica Dental Nova", stars: 5, valor: "MXN $64,000", tel: "+52 33 1902 7781", correo: "mariana@dentalnova.mx", estado: "Activo", bg: "#D1FAE5", color: "#047857", tags: [{ n: "SALUD", c: "#059669" }], cita: null, compartido: false },
  { nombre: "Roberto Castillo", empresa: "Constructora del Valle", stars: 4, valor: "MXN $112,000", tel: "+52 55 8812 3409", correo: "rcastillo@cvalle.mx", estado: "Oportunidad", bg: "#F3E8FF", color: "#7E22CE", tags: [{ n: "OBRA", c: "#475569" }], cita: null, compartido: false },
  { nombre: "Valeria Ríos", empresa: "Tech Solutions LATAM", stars: 4, valor: "MXN $98,500", tel: "+52 55 6120 9982", correo: "vrios@techlatam.io", estado: "Activo", bg: "#D1FAE5", color: "#047857", tags: [{ n: "SAAS", c: "#7C3AED" }], cita: "Cita: 29 nov, 10:00", compartido: true },
  { nombre: "Sofía Mendoza", empresa: "Grupo Altavista", stars: 5, valor: "MXN $145,000", tel: "+52 55 4821 9034", correo: "sofia@altavista.mx", estado: "Oportunidad", bg: "#F3E8FF", color: "#7E22CE", tags: [{ n: "VIP", c: "#CA8A04" }, { n: "ENTERPRISE", c: "#4F46E5" }], cita: "Cita: 27 nov, 11:00", compartido: true },
  { nombre: "Andrés Salazar", empresa: "Ferretería Industrial MX", stars: 3, valor: "MXN $52,000", tel: "+52 33 4421 0081", correo: "asalazar@ferremx.com", estado: "Activo", bg: "#D1FAE5", color: "#047857", tags: [{ n: "RETAIL", c: "#0284C7" }], cita: null, compartido: false },
  { nombre: "Daniela Fuentes", empresa: "Agencia Pulso Digital", stars: 5, valor: "MXN $78,000", tel: "+52 55 7710 3322", correo: "dfuentes@pulsodigital.mx", estado: "En contacto", bg: "#CFFAFE", color: "#0E7490", tags: [{ n: "AGENCIA", c: "#DB2777" }], cita: "Cita: 30 nov, 12:00", compartido: false },
  { nombre: "Fernando Ortiz", empresa: "Importadora Pacífico", stars: 4, valor: "MXN $130,000", tel: "+52 66 4390 1120", correo: "fortiz@pacifico.mx", estado: "Activo", bg: "#D1FAE5", color: "#047857", tags: [{ n: "VIP", c: "#CA8A04" }], cita: null, compartido: true },
  { nombre: "Gabriela Méndez", empresa: "Estudio Arquitectura Sur", stars: 4, valor: "MXN $69,500", tel: "+52 55 9912 4401", correo: "gmendez@arqsur.mx", estado: "Activo", bg: "#D1FAE5", color: "#047857", tags: [{ n: "DISEÑO", c: "#7C3AED" }], cita: null, compartido: false },
];

/**
 * ESCENA 3: Lista de Clientes REAL (`Clientes.jsx` 1:1) — ágil (2.5s): scroll + clic en Sofía Mendoza
 */
export const RealClientesListScene: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const theme = CRM_THEMES.blue;

  const scrollY = interpolate(localFrame, [8, 46], [0, 175], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const clickFrame = tSec(2.0); // frame 60
  const isHoveringSofia = localFrame >= 48;

  return (
    <div style={{ position: "relative", width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <RealMainLayout url="app.solomycrm.com/vendedor/clientes" activeNav="clientes">
        <div style={{ flex: 1, padding: 22, backgroundColor: "#F1F5F9", display: "flex", flexDirection: "column", gap: 16, minHeight: 0, overflow: "hidden" }}>
          {/* Header 1:1 */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, flexShrink: 0 }}>
            <div>
              <h1 style={{ margin: 0, fontSize: 24, fontWeight: 800, color: "#0F172A", lineHeight: 1.15 }}>Clientes</h1>
              <p style={{ margin: "3px 0 0", fontSize: 13.5, color: "#475569" }}>Cartera de clientes ganados.</p>
            </div>

            <div style={{ display: "flex", alignItems: "center", backgroundColor: "#FFFFFF", border: "1px solid #CBD5E1", borderRadius: 10, height: 38, width: 350, overflow: "hidden" }}>
              <div style={{ width: 38, height: "100%", display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: "#F8FAFC", borderRight: "1px solid #CBD5E1", color: "#475569" }}>
                <Filter size={15} />
              </div>
              <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 8, padding: "0 12px", color: "#64748B", fontSize: 12.5 }}>
                <Search size={15} />
                <span>Buscar clientes...</span>
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ width: 38, height: 38, borderRadius: 9, backgroundColor: "#059669", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Download size={16} />
              </div>
              <div style={{ width: 38, height: 38, borderRadius: 9, backgroundColor: "#334155", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Upload size={16} />
              </div>
              <div style={{ height: 38, padding: "0 16px", borderRadius: 9, backgroundColor: theme.primary600, color: "#FFFFFF", display: "flex", alignItems: "center", gap: 8, fontSize: 13.5, fontWeight: 600 }}>
                <Plus size={16} />
                <span>Crear Cliente</span>
              </div>
            </div>
          </div>

          {/* Tabla con bordes bien definidos #CBD5E1 */}
          <div style={{ flex: 1, minHeight: 0, overflow: "hidden", borderRadius: 16, border: "1px solid #CBD5E1", backgroundColor: "#FFFFFF", display: "flex", flexDirection: "column", boxShadow: "0 2px 8px rgba(15,23,42,0.05)" }}>
            <div style={{ padding: "12px 18px", backgroundColor: "#F8FAFC", borderBottom: "1px solid #CBD5E1", flexShrink: 0 }}>
              <span style={{ fontSize: 11.5, fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.08em", color: "#334155" }}>
                Mi Lista (Privados) (9)
              </span>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1.4fr 1fr 1.45fr 0.9fr 1.15fr 1.1fr 0.85fr",
                padding: "11px 18px",
                backgroundColor: "#E2E8F0",
                fontSize: 11,
                fontWeight: 800,
                color: "#475569",
                textTransform: "uppercase",
                letterSpacing: "0.05em",
                flexShrink: 0,
              }}
            >
              <div>Cliente</div>
              <div>Facturado</div>
              <div>Contacto</div>
              <div style={{ textAlign: "center" }}>Estado</div>
              <div style={{ textAlign: "center" }}>Etiquetas</div>
              <div>Recordatorio</div>
              <div style={{ textAlign: "center" }}>Acciones</div>
            </div>

            <div style={{ flex: 1, overflow: "hidden", position: "relative" }}>
              <div style={{ transform: `translateY(${-scrollY}px)` }}>
                {CLIENTES_LIST.map((p) => {
                  const isSofia = p.nombre === "Sofía Mendoza";
                  const hl = isSofia && isHoveringSofia;
                  return (
                    <div
                      key={p.nombre}
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1.4fr 1fr 1.45fr 0.9fr 1.15fr 1.1fr 0.85fr",
                        alignItems: "center",
                        padding: "14px 18px",
                        borderTop: "1px solid #E2E8F0",
                        backgroundColor: hl ? "#DBEAFE" : "#FFFFFF",
                      }}
                    >
                      <div>
                        <div style={{ fontSize: 14, fontWeight: 800, color: hl ? theme.primary700 : "#0F172A" }}>{p.nombre}</div>
                        <div style={{ fontSize: 11, color: "#475569", marginTop: 2 }}>{p.empresa}</div>
                        <div style={{ display: "flex", gap: 2, marginTop: 4 }}>
                          {[1, 2, 3, 4, 5].map((s) => (
                            <Star key={s} size={11} fill={p.stars >= s ? "#FACC15" : "#E2E8F0"} color={p.stars >= s ? "#EAB308" : "#94A3B8"} />
                          ))}
                        </div>
                      </div>
                      <div style={{ fontSize: 13.5, fontWeight: 700, color: "#0F172A" }}>{p.valor}</div>
                      <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12.5, fontWeight: 600, color: "#334155" }}>
                          <Phone size={12} color="#64748B" /> {p.tel}
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "#475569" }}>
                          <Mail size={12} color="#64748B" /> {p.correo}
                        </div>
                      </div>
                      <div style={{ textAlign: "center" }}>
                        <span style={{ padding: "4px 10px", borderRadius: 999, fontSize: 10, fontWeight: 800, textTransform: "uppercase", backgroundColor: p.bg, color: p.color }}>
                          {p.estado}
                        </span>
                      </div>
                      <div style={{ display: "flex", justifyContent: "center", gap: 5 }}>
                        {p.tags.map((t) => (
                          <span key={t.n} style={{ padding: "3px 9px", borderRadius: 999, fontSize: 9.5, fontWeight: 800, backgroundColor: `${t.c}22`, color: t.c }}>
                            {t.n}
                          </span>
                        ))}
                      </div>
                      <div>
                        {p.cita ? (
                          <div style={{ display: "flex", alignItems: "center", gap: 5, color: "#4338CA", fontSize: 10.5, fontWeight: 800, textTransform: "uppercase" }}>
                            <Video size={12} /> {p.cita}
                          </div>
                        ) : (
                          <span style={{ fontSize: 11.5, color: "#64748B", fontStyle: "italic" }}>Sin pendiente</span>
                        )}
                      </div>
                      <div style={{ display: "flex", justifyContent: "center", gap: 8 }}>
                        <div style={{ width: 30, height: 30, borderRadius: 99, display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: p.compartido ? "#D1FAE5" : "#F8FAFC", color: p.compartido ? "#047857" : "#64748B", border: p.compartido ? "1.5px solid #6EE7B7" : "1px solid #CBD5E1" }}>
                          <Share2 size={14} />
                        </div>
                        <div style={{ width: 30, height: 30, display: "flex", alignItems: "center", justifyContent: "center", color: "#64748B" }}>
                          <Edit2 size={14} />
                        </div>
                        <div style={{ width: 30, height: 30, display: "flex", alignItems: "center", justifyContent: "center", color: "#64748B" }}>
                          <Trash2 size={14} />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </RealMainLayout>

      <CleanCursor
        frame={localFrame}
        points={[
          { frame: 0, x: 960, y: 420 },
          { frame: 44, x: 740, y: 510 },
          { frame: clickFrame, x: 520, y: 505 },
          { frame: 80, x: 520, y: 505 },
        ]}
        clicks={[clickFrame]}
      />
    </div>
  );
};

/**
 * ESCENA 4 (PROTAGONISTA #1): Panel Detallado del Cliente REAL 1:1
 * Contraste nítido `#CBD5E1` en cada card + scroll fluido recorriendo TODO el panel.
 */
export const RealClienteDetalleScene: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const theme = CRM_THEMES.blue;

  const leftScrollY = interpolate(localFrame, [20, 128], [0, 410], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const timelineItems = [
    { recent: true, dot: "#2563EB", title: "Llamada exitosa", meta: "26 nov 2026 · 10:15 · Brayan Morales", res: "Contestó ✔", note: '"Confirmó interés en renovar licencia anual + 5 usuarios"' },
    { recent: false, dot: "#16A34A", title: "WhatsApp", meta: "24 nov 2026 · 16:40 · Brayan Morales", res: "Mensaje enviado", note: '"Se envió propuesta actualizada en PDF"' },
    { recent: false, dot: "#059669", title: "🛒 Venta: Licencia Enterprise — $145,000", meta: "18 nov 2026 · 13:20 · Brayan Morales", res: "exitoso", note: '"Pago inicial acreditado"' },
    { recent: false, dot: "#2563EB", title: "Reunión realizada", meta: "15 nov 2026 · 11:00 · Brayan Morales", res: "Demo completada con directivos", note: null },
    { recent: false, dot: "#CA8A04", title: "Convertido a cliente", meta: "15 nov 2026 · 12:05 · Brayan Morales", res: "Cliente ganador", note: null },
  ];

  return (
    <div style={{ position: "relative", width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <RealMainLayout url="app.solomycrm.com/vendedor/clientes" activeNav="clientes">
        <div style={{ flex: 1, padding: "18px 22px", backgroundColor: "#F1F5F9", display: "flex", flexDirection: "column", gap: 10, minHeight: 0, overflow: "hidden" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, color: "#475569", fontSize: 14, fontWeight: 700, flexShrink: 0 }}>
            <ArrowLeft size={18} /> Regresar a la lista
          </div>

          <div style={{ flex: 1, display: "grid", gridTemplateColumns: "2fr 1fr", gap: 20, minHeight: 0, overflow: "hidden" }}>
            {/* COLUMNA IZQUIERDA (scrolleable) */}
            <div style={{ minHeight: 0, overflow: "hidden", position: "relative" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 15, transform: `translateY(${-leftScrollY}px)` }}>
                {/* 1. CABECERA + CONTACTO 1:1 */}
                <div style={{ backgroundColor: "#FFFFFF", border: "1px solid #CBD5E1", borderRadius: 14, padding: "18px 22px", position: "relative", boxShadow: "0 1px 4px rgba(15,23,42,0.06)" }}>
                  <div style={{ position: "absolute", top: 16, right: 20, display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "4px 12px", backgroundColor: "#DCFCE7", color: "#15803D", borderRadius: 8, fontSize: 11, fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.08em", border: "1px solid #86EFAC" }}>
                      <Star size={13} fill="#22C55E" color="#22C55E" /> Cliente Ganado
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <span style={{ fontSize: 10.5, fontWeight: 800, color: "#64748B", textTransform: "uppercase", letterSpacing: "0.08em" }}>Interés:</span>
                      <div style={{ display: "flex", gap: 2 }}>
                        {[1, 2, 3, 4, 5].map((v) => (
                          <Star key={v} size={17} fill="#FACC15" color="#EAB308" />
                        ))}
                      </div>
                    </div>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <h1 style={{ margin: 0, fontSize: 24, fontWeight: 900, color: "#0F172A" }}>Sofía Mendoza</h1>
                    <Edit2 size={16} color="#64748B" />
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 8 }}>
                    <span style={{ padding: "4px 10px", borderRadius: 999, fontSize: 10, fontWeight: 800, textTransform: "uppercase", backgroundColor: "#F3E8FF", color: "#7E22CE" }}>
                      Oportunidad
                    </span>
                    <div style={{ borderLeft: "1px solid #CBD5E1", paddingLeft: 10, display: "flex", gap: 6 }}>
                      <span style={{ padding: "3px 9px", borderRadius: 999, fontSize: 10, fontWeight: 800, backgroundColor: "#FEF9C3", color: "#A16207" }}>VIP</span>
                      <span style={{ padding: "3px 9px", borderRadius: 999, fontSize: 10, fontWeight: 800, backgroundColor: "#E0E7FF", color: "#4338CA" }}>ENTERPRISE</span>
                    </div>
                    <div style={{ borderLeft: "1px solid #CBD5E1", paddingLeft: 10, display: "flex", alignItems: "center", gap: 5, fontSize: 13.5, fontWeight: 600, color: "#475569" }}>
                      <Building2 size={14} color="#64748B" /> Grupo Altavista
                    </div>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: 18, marginTop: 14, paddingTop: 12, borderTop: "1px solid #E2E8F0" }}>
                    {[
                      { Icon: Phone, label: "TELÉFONO", val: "+52 55 4821 9034" },
                      { Icon: Mail, label: "CORREO", val: "sofia@altavista.mx" },
                      { Icon: MapPin, label: "UBICACIÓN", val: "CDMX, México" },
                      { Icon: Globe, label: "WEB", val: "altavista.mx", isLink: true },
                    ].map((f) => (
                      <div key={f.label} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <div style={{ width: 28, height: 28, borderRadius: 8, backgroundColor: "#F1F5F9", border: "1px solid #E2E8F0", display: "flex", alignItems: "center", justifyContent: "center", color: "#475569" }}>
                          <f.Icon size={13} />
                        </div>
                        <div>
                          <div style={{ fontSize: 8.5, fontWeight: 800, color: "#64748B", letterSpacing: "0.08em" }}>{f.label}</div>
                          <div style={{ fontSize: 12, fontWeight: 700, color: f.isLink ? theme.primary600 : "#1E293B" }}>{f.val}</div>
                        </div>
                      </div>
                    ))}

                    <div style={{ marginLeft: "auto", display: "flex", gap: 7 }}>
                      <div style={{ width: 32, height: 32, borderRadius: 8, backgroundColor: "#EEF2FF", border: "1px solid #C7D2FE", color: "#4F46E5", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <FileText size={16} />
                      </div>
                      <div style={{ width: 32, height: 32, borderRadius: 8, backgroundColor: "#DCFCE7", border: "1px solid #86EFAC", color: "#15803D", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <Phone size={15} />
                      </div>
                      <div style={{ width: 32, height: 32, borderRadius: 8, backgroundColor: "#FEE2E2", border: "1px solid #FECACA", color: "#DC2626", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <Mail size={15} />
                      </div>
                    </div>
                  </div>
                </div>

                {/* 2. KPIs ROTATIVAS 1:1 */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
                  <div style={{ backgroundColor: "#FFFFFF", border: "1px solid #CBD5E1", borderRadius: 12, padding: 14, textAlign: "center", boxShadow: "0 1px 3px rgba(15,23,42,0.05)" }}>
                    <div style={{ fontSize: 11, fontWeight: 800, color: "#64748B", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 6 }}>Antigüedad</div>
                    <div style={{ fontSize: 26, fontWeight: 900, color: theme.primary600 }}>42d</div>
                    <div style={{ fontSize: 10, fontWeight: 700, color: "#64748B", marginTop: 4 }}>Desde 15 oct</div>
                  </div>
                  <div style={{ backgroundColor: "#FFFFFF", border: "1px solid #CBD5E1", borderRadius: 12, padding: 14, textAlign: "center", boxShadow: "0 1px 3px rgba(15,23,42,0.05)" }}>
                    <div style={{ fontSize: 11, fontWeight: 800, color: "#64748B", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 6 }}>Llamadas</div>
                    <div style={{ fontSize: 26, fontWeight: 900 }}>
                      <span style={{ color: theme.primary600 }}>8</span> <span style={{ color: "#94A3B8" }}>/</span> <span style={{ color: "#E11D48" }}>1</span>
                    </div>
                    <div style={{ fontSize: 10, fontWeight: 700, fontStyle: "italic", color: "#64748B", marginTop: 4 }}>Sí / No contestó</div>
                  </div>
                  <div style={{ backgroundColor: "#FFFFFF", border: "1px solid #CBD5E1", borderRadius: 12, padding: 14, textAlign: "center", boxShadow: "0 1px 3px rgba(15,23,42,0.05)" }}>
                    <div style={{ fontSize: 11, fontWeight: 800, color: "#64748B", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 6 }}>Reuniones</div>
                    <div style={{ fontSize: 28, fontWeight: 900, color: theme.primary600 }}>3</div>
                    <div style={{ fontSize: 10, fontWeight: 700, color: "#64748B", marginTop: 4 }}>Realizadas</div>
                  </div>
                  <div style={{ backgroundColor: "#FFFFFF", border: "1.5px solid #6EE7B7", borderRadius: 12, padding: 14, textAlign: "center", boxShadow: "0 1px 3px rgba(15,23,42,0.05)" }}>
                    <div style={{ fontSize: 11, fontWeight: 800, color: "#64748B", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 6 }}>Facturado</div>
                    <div style={{ fontSize: 26, fontWeight: 900, color: "#059669" }}>$145K</div>
                    <div style={{ fontSize: 10, fontWeight: 700, color: "#64748B", marginTop: 4 }}>Ingresos confirmados</div>
                  </div>
                </div>

                {/* 3. BOTONES DE ACCIÓN REALES */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
                  {[
                    { label: "Registrar Llamada", Icon: Phone, color: theme.primary600 },
                    { label: "Registrar Venta", Icon: TrendingUp, color: "#059669" },
                    { label: "Crear Recordatorio", Icon: Clock, color: theme.primary600 },
                    { label: "Agendar Reunión", Icon: Calendar, color: "#1E293B" },
                  ].map((btn) => (
                    <div
                      key={btn.label}
                      style={{
                        backgroundColor: "#FFFFFF",
                        border: "1.5px solid #CBD5E1",
                        borderRadius: 12,
                        padding: 15,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 8,
                        fontSize: 13,
                        fontWeight: 700,
                        color: "#1E293B",
                        boxShadow: "0 1px 3px rgba(15,23,42,0.05)",
                      }}
                    >
                      <btn.Icon size={22} color={btn.color} />
                      <span>{btn.label}</span>
                    </div>
                  ))}
                </div>

                {/* 4. MÓDULOS DEL CLIENTE */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                  <div style={{ backgroundColor: "#FFFFFF", border: "1px solid #CBD5E1", borderRadius: 14, padding: 16, height: 220, display: "flex", flexDirection: "column" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                        <FileText size={14} color={theme.primary600} />
                        <span style={{ fontSize: 11.5, fontWeight: 800, color: "#475569", textTransform: "uppercase", letterSpacing: "0.08em" }}>Notas del Cliente</span>
                      </div>
                      <Save size={14} color="#94A3B8" />
                    </div>
                    <div style={{ flex: 1, backgroundColor: "#F8FAFC", border: "1px solid #E2E8F0", borderRadius: 10, padding: 12, fontSize: 13, color: "#1E293B", lineHeight: 1.55 }}>
                      Cliente estratégico en CDMX. Equipo comercial de 18 asesores. Prioridad alta para activación de módulos de Google Calendar y cuentas compartidas en Q4.
                    </div>
                  </div>

                  <div style={{ backgroundColor: "#FFFFFF", border: "1px solid #CBD5E1", borderRadius: 14, padding: 16, height: 220, display: "flex", flexDirection: "column", gap: 10 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                        <Bell size={14} color={theme.primary600} />
                        <span style={{ fontSize: 11, fontWeight: 800, color: "#475569", textTransform: "uppercase", letterSpacing: "0.08em" }}>Recordatorios</span>
                      </div>
                      <span style={{ fontSize: 10, fontWeight: 800, color: theme.primary600, backgroundColor: "#DBEAFE", padding: "4px 9px", borderRadius: 8 }}>+ Nuevo</span>
                    </div>
                    <div style={{ backgroundColor: "#EFF6FF", border: "1px solid #93C5FD", borderRadius: 10, padding: 10, display: "flex", flexDirection: "column", gap: 8 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                          <Calendar size={13} color="#2563EB" />
                          <span style={{ fontSize: 12, fontWeight: 700, color: "#1E3A8A" }}>Reunión agendada</span>
                        </div>
                        <span style={{ fontSize: 10, color: "#475569" }}>27/11/26 11:00</span>
                      </div>
                      <div style={{ display: "flex", gap: 6 }}>
                        <div style={{ flex: 1, backgroundColor: theme.primary600, color: "#FFFFFF", borderRadius: 6, padding: "5px 0", fontSize: 10, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center", gap: 4 }}>
                          <CheckCircle2 size={11} /> Realizada
                        </div>
                        <div style={{ backgroundColor: "#FFFFFF", border: "1px solid #CBD5E1", borderRadius: 6, padding: "5px 8px", color: "#475569", display: "flex" }}><Eye size={12} /></div>
                        <div style={{ backgroundColor: "#FFFFFF", border: "1px solid #CBD5E1", borderRadius: 6, padding: "5px 8px", color: "#475569", display: "flex" }}><Edit2 size={12} /></div>
                      </div>
                    </div>
                  </div>

                  <div style={{ backgroundColor: "#FFFFFF", border: "1px solid #CBD5E1", borderRadius: 14, padding: 16, height: 205, display: "flex", flexDirection: "column", gap: 10 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                      <ShoppingBag size={14} color="#059669" />
                      <span style={{ fontSize: 11.5, fontWeight: 800, color: "#475569", textTransform: "uppercase", letterSpacing: "0.08em" }}>Historial de Ventas</span>
                    </div>
                    <div style={{ backgroundColor: "#F8FAFC", border: "1px solid #CBD5E1", borderRadius: 10, padding: 12, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div>
                        <div style={{ fontSize: 13, fontWeight: 700, color: "#0F172A" }}>Licencia Enterprise Anual</div>
                        <div style={{ fontSize: 11, color: "#64748B", marginTop: 2 }}>18 nov 2026 · Completada</div>
                      </div>
                      <span style={{ fontSize: 13, fontWeight: 900, color: "#047857", backgroundColor: "#D1FAE5", padding: "4px 10px", borderRadius: 99 }}>$145,000</span>
                    </div>
                  </div>

                  <div style={{ backgroundColor: "#FFFFFF", border: "1px solid #CBD5E1", borderRadius: 14, padding: 16, height: 205, display: "flex", flexDirection: "column", gap: 10 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                      <Repeat size={14} color="#7C3AED" />
                      <span style={{ fontSize: 11.5, fontWeight: 800, color: "#475569", textTransform: "uppercase", letterSpacing: "0.08em" }}>Suscripciones</span>
                    </div>
                    <div style={{ backgroundColor: "#F8FAFC", border: "1px solid #CBD5E1", borderRadius: 10, padding: 12, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div>
                        <div style={{ fontSize: 13, fontWeight: 700, color: "#0F172A" }}>Soporte Dedicado + 18 Seats</div>
                        <div style={{ fontSize: 11, color: "#64748B", marginTop: 2 }}>Mensual · Activa</div>
                      </div>
                      <span style={{ fontSize: 11, fontWeight: 800, color: "#6D28D9", backgroundColor: "#EDE9FE", padding: "4px 10px", borderRadius: 99 }}>ACTIVA</span>
                    </div>
                  </div>
                </div>

                {/* 5. OPORTUNIDADES DE VENTA */}
                <div style={{ backgroundColor: "#FFFFFF", border: "1px solid #CBD5E1", borderRadius: 14, padding: 18 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <Target size={16} color={theme.primary600} />
                      <span style={{ fontSize: 12.5, fontWeight: 900, color: "#0F172A", textTransform: "uppercase", letterSpacing: "0.08em" }}>Oportunidades de Venta</span>
                    </div>
                    <span style={{ padding: "6px 12px", borderRadius: 9, backgroundColor: theme.primary600, color: "#FFFFFF", fontSize: 11.5, fontWeight: 700 }}>
                      + Nueva Oportunidad
                    </span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: 14, backgroundColor: "#F8FAFC", border: "1px solid #CBD5E1", borderRadius: 12 }}>
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 800, color: "#0F172A" }}>Expansión 10 Usuarios Adicionales</div>
                      <div style={{ fontSize: 12, color: "#475569", marginTop: 2 }}>Cierre estimado: Diciembre 2026</div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <span style={{ fontSize: 13, fontWeight: 900, color: "#047857", backgroundColor: "#D1FAE5", padding: "4px 12px", borderRadius: 99 }}>$62,000</span>
                      <span style={{ fontSize: 10.5, fontWeight: 800, color: "#FFFFFF", backgroundColor: "#F59E0B", padding: "5px 12px", borderRadius: 8 }}>En Negociación</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* COLUMNA DERECHA: HISTORIAL DE INTERACCIONES 1:1 */}
            <div style={{ backgroundColor: "#FFFFFF", border: "1px solid #CBD5E1", borderRadius: 14, display: "flex", flexDirection: "column", overflow: "hidden", minHeight: 0, boxShadow: "0 1px 4px rgba(15,23,42,0.06)" }}>
              <div style={{ padding: "14px 16px", borderBottom: "1px solid #CBD5E1", backgroundColor: "#F8FAFC", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 800, color: "#0F172A" }}>Historial de interacciones</div>
                  <div style={{ fontSize: 10, color: "#64748B", marginTop: 2 }}>↑ Más reciente arriba</div>
                </div>
                <span style={{ fontSize: 12, fontWeight: 800, backgroundColor: "#E2E8F0", color: "#334155", padding: "2px 9px", borderRadius: 99 }}>5</span>
              </div>

              <div style={{ flex: 1, padding: 16, overflow: "hidden", position: "relative" }}>
                <div style={{ position: "absolute", left: 21, top: 24, bottom: 24, width: 1.5, backgroundColor: "#CBD5E1" }} />
                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  {timelineItems.map((act, i) => (
                    <div key={i} style={{ display: "flex", gap: 12, position: "relative" }}>
                      <div style={{ width: 11, height: 11, borderRadius: 99, backgroundColor: act.dot, border: "2px solid #FFFFFF", marginTop: 6, flexShrink: 0, position: "relative", zIndex: 2 }} />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        {act.recent && (
                          <span style={{ display: "inline-block", fontSize: 9, fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.09em", color: "#FFFFFF", backgroundColor: theme.primary600, borderRadius: 4, padding: "2px 6px", marginBottom: 4 }}>
                            Más reciente
                          </span>
                        )}
                        <div style={{ backgroundColor: "#F8FAFC", border: "1px solid #E2E8F0", borderRadius: 10, padding: "9px 12px" }}>
                          <div style={{ fontSize: 12, fontWeight: 800, color: "#0F172A" }}>{act.title}</div>
                          <div style={{ fontSize: 10, color: "#64748B", marginTop: 2 }}>{act.meta}</div>
                          <div style={{ fontSize: 10.5, fontWeight: 600, color: "#475569", marginTop: 4 }}>{act.res}</div>
                          {act.note && <div style={{ fontSize: 10.5, fontStyle: "italic", color: "#475569", marginTop: 3 }}>{act.note}</div>}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ padding: 14, borderTop: "1px solid #CBD5E1", backgroundColor: "#F8FAFC" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, backgroundColor: "#FFFFFF", border: "1px solid #CBD5E1", borderRadius: 14, padding: 6 }}>
                  <span style={{ flex: 1, padding: "0 10px", fontSize: 13, color: "#64748B" }}>
                    Escribe una nota rápida en el mural...
                  </span>
                  <div style={{ width: 38, height: 38, borderRadius: 11, backgroundColor: theme.primary600, color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Send size={16} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </RealMainLayout>
    </div>
  );
};
