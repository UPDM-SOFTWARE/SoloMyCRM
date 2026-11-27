import React from "react";
import { Img, interpolate, spring, staticFile, useVideoConfig } from "remotion";
import {
  Crown,
  Download,
  Edit2,
  Filter,
  Mail,
  Phone,
  Plus,
  Power,
  Search,
  Share2,
  Star,
  Trash2,
  Upload,
  UserPlus,
  Video,
} from "lucide-react";
import { CRM_THEMES, FONT_MONO, FONT_SANS } from "../theme";
import { CleanCursor, RealMainLayout, tSec } from "./FixedShell";

const GoogleG: React.FC = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
    <path d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.83z" fill="#FBBC05" />
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.83c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335" />
  </svg>
);

const MEMBERS = [
  { initials: "BM", bg: "#DBEAFE", color: "#1D4ED8", name: "Brayan Morales", user: "@brayan", email: "brayan@solomycrm.com", phone: "+52 55 4102 8831", owner: true, isMe: true, google: true },
  { initials: "AG", bg: "#D1FAE5", color: "#047857", name: "Andrea Gómez", user: "@andrea.g", email: "andrea@solomycrm.com", phone: "+52 55 9012 3340", owner: false, isMe: false, google: true },
  { initials: "DL", bg: "#EDE9FE", color: "#6D28D9", name: "Diego Luna", user: "@dluna", email: "diego@solomycrm.com", phone: "+52 81 4429 1102", owner: false, isMe: false, google: true },
  { initials: "SR", bg: "#FEF3C7", color: "#B45309", name: "Sofía Ramírez", user: "@sramirez", email: "sofia@solomycrm.com", phone: "+52 33 7781 2054", owner: false, isMe: false, google: true },
  { initials: "MC", bg: "#E0F2FE", color: "#0369A1", name: "Mateo Cruz", user: "@mcruz", email: "mateo@solomycrm.com", phone: "+52 55 2190 4487", owner: false, isMe: false, google: false },
  { initials: "LP", bg: "#FFE4E6", color: "#BE123C", name: "Lucía Paredes", user: "@lparedes", email: "lucia@solomycrm.com", phone: "+52 55 6630 1923", owner: false, isMe: false, google: true },
  { initials: "RH", bg: "#D1FAE5", color: "#047857", name: "Ricardo Herrera", user: "@rherrera", email: "ricardo@solomycrm.com", phone: "+52 81 5532 8871", owner: false, isMe: false, google: true },
  { initials: "VN", bg: "#EDE9FE", color: "#6D28D9", name: "Valentina Navarro", user: "@vnavarro", email: "valentina@solomycrm.com", phone: "+52 33 8841 0092", owner: false, isMe: false, google: true },
];

export const RealEquipoScene: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const { fps } = useVideoConfig();

  return (
    <div style={{ position: "relative", width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <RealMainLayout url="app.solomycrm.com/vendedor/equipo" activeNav="equipo">
        <div style={{ flex: 1, padding: 26, backgroundColor: "#F1F5F9", display: "flex", flexDirection: "column", gap: 22 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <h1 style={{ margin: 0, fontSize: 24, fontWeight: 900, color: "#0F172A" }}>Equipo Comercial</h1>
                <Edit2 size={15} color="#64748B" />
              </div>
              <p style={{ margin: "3px 0 0", fontSize: 13.5, color: "#475569" }}>Propietario del Equipo</p>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, backgroundColor: "#FFFFFF", border: "1px solid #CBD5E1", borderRadius: 12, height: 40, width: 280, padding: "0 12px", color: "#64748B", fontSize: 12.5 }}>
                <Search size={15} />
                <span>Buscar miembro o correo...</span>
              </div>
              <div style={{ height: 40, padding: "0 16px", backgroundColor: "#2563EB", color: "#FFFFFF", borderRadius: 12, display: "flex", alignItems: "center", gap: 8, fontSize: 13.5, fontWeight: 700 }}>
                <UserPlus size={16} /> Agregar Miembro
              </div>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 18, alignContent: "start" }}>
            {MEMBERS.map((m, idx) => {
              const enter = spring({
                frame: Math.max(0, localFrame - idx * 2),
                fps,
                config: { damping: 18, stiffness: 220 },
              });
              return (
                <div
                  key={m.user}
                  style={{
                    backgroundColor: "#FFFFFF",
                    border: "1px solid #CBD5E1",
                    borderRadius: 18,
                    padding: 18,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    boxShadow: "0 2px 6px rgba(15,23,42,0.05)",
                    transform: `translateY(${interpolate(enter, [0, 1], [12, 0])}px)`,
                    opacity: enter,
                  }}
                >
                  <div>
                    <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 8, marginBottom: 14 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 0 }}>
                        <div style={{ position: "relative", flexShrink: 0 }}>
                          <div style={{ width: 42, height: 42, borderRadius: 99, backgroundColor: m.bg, color: m.color, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 14 }}>
                            {m.initials}
                          </div>
                          {m.owner && (
                            <span style={{ position: "absolute", bottom: -2, right: -2, width: 20, height: 20, borderRadius: 99, backgroundColor: "#FFFFFF", border: "1px solid #CBD5E1", display: "flex", alignItems: "center", justifyContent: "center" }}>
                              <Crown size={11} color="#F59E0B" />
                            </span>
                          )}
                        </div>
                        <div style={{ minWidth: 0 }}>
                          <div style={{ fontSize: 14, fontWeight: 800, color: "#0F172A", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{m.name}</div>
                          <div style={{ fontSize: 11.5, color: "#64748B" }}>{m.user}</div>
                        </div>
                      </div>
                      <div style={{ display: "flex", gap: 4, flexShrink: 0 }}>
                        {m.isMe && <span style={{ padding: "2px 7px", borderRadius: 99, fontSize: 10, fontWeight: 800, backgroundColor: "#DBEAFE", color: "#1D4ED8" }}>Tú</span>}
                        <span style={{ padding: "2px 7px", borderRadius: 99, fontSize: 9.5, fontWeight: 800, textTransform: "uppercase", backgroundColor: "#DCFCE7", color: "#047857" }}>Activo</span>
                      </div>
                    </div>

                    <div style={{ backgroundColor: "#F8FAFC", border: "1px solid #E2E8F0", borderRadius: 12, padding: 11, display: "flex", flexDirection: "column", gap: 7, marginBottom: 14 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 12, color: "#334155", fontWeight: 500 }}>
                        <Mail size={12} color="#64748B" /> <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{m.email}</span>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 12, color: "#334155", fontWeight: 500 }}>
                        <Phone size={12} color="#64748B" /> <span>{m.phone}</span>
                      </div>
                    </div>
                  </div>

                  <div style={{ paddingTop: 11, borderTop: "1px solid #E2E8F0", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6, opacity: m.google ? 1 : 0.45 }}>
                      <GoogleG />
                      <span style={{ fontSize: 11, fontWeight: 600, color: m.google ? "#334155" : "#64748B" }}>
                        {m.google ? "Calendar conectado" : "Sin Calendar"}
                      </span>
                    </div>
                    {!m.isMe && (
                      <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                        <span style={{ padding: "4px 8px", backgroundColor: "#F8FAFC", border: "1px solid #CBD5E1", borderRadius: 7, fontSize: 10.5, fontWeight: 700, color: "#334155", display: "inline-flex", alignItems: "center", gap: 4 }}>
                          <Edit2 size={10} /> Editar
                        </span>
                        <span style={{ padding: 5, color: "#E11D48" }}><Power size={13} /></span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </RealMainLayout>
    </div>
  );
};

export const RealColaboracionScene: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const theme = CRM_THEMES.blue;
  const clickShare = tSec(0.75); // frame 22
  const sharedNow = localFrame >= clickShare;

  const TableHead = () => (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "1.4fr 1fr 1.45fr 0.9fr 1.15fr 1.1fr 0.85fr",
        padding: "10px 18px",
        backgroundColor: "#E2E8F0",
        fontSize: 10.5,
        fontWeight: 800,
        color: "#475569",
        textTransform: "uppercase",
        letterSpacing: "0.05em",
      }}
    >
      <div>Cliente</div>
      <div>Valor estimado</div>
      <div>Contacto</div>
      <div style={{ textAlign: "center" }}>Estado</div>
      <div style={{ textAlign: "center" }}>Etiquetas</div>
      <div>Recordatorio</div>
      <div style={{ textAlign: "center" }}>Acciones</div>
    </div>
  );

  const renderRow = (r: {
    nombre: string;
    empresa: string;
    stars: number;
    valor: string;
    tel: string;
    correo: string;
    estado: string;
    bg: string;
    color: string;
    tag: string;
    tagColor: string;
    cita: string | null;
    compartido: boolean;
    isMine: boolean;
  }) => (
    <div
      key={r.nombre}
      style={{
        display: "grid",
        gridTemplateColumns: "1.4fr 1fr 1.45fr 0.9fr 1.15fr 1.1fr 0.85fr",
        alignItems: "center",
        padding: "13px 18px",
        borderTop: "1px solid #E2E8F0",
      }}
    >
      <div>
        <div style={{ fontSize: 13.5, fontWeight: 800, color: "#0F172A" }}>{r.nombre}</div>
        <div style={{ fontSize: 10.5, color: "#475569", marginTop: 2 }}>{r.empresa}</div>
        <div style={{ display: "flex", gap: 2, marginTop: 3 }}>
          {[1, 2, 3, 4, 5].map((s) => (
            <Star key={s} size={10.5} fill={r.stars >= s ? "#FACC15" : "#E2E8F0"} color={r.stars >= s ? "#EAB308" : "#94A3B8"} />
          ))}
        </div>
      </div>
      <div style={{ fontSize: 13, fontWeight: 700, color: "#0F172A" }}>{r.valor}</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 12, color: "#334155" }}><Phone size={11} color="#64748B" /> {r.tel}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 11.5, color: "#475569" }}><Mail size={11} color="#64748B" /> {r.correo}</div>
      </div>
      <div style={{ textAlign: "center" }}>
        <span style={{ padding: "4px 10px", borderRadius: 99, fontSize: 10, fontWeight: 800, textTransform: "uppercase", backgroundColor: r.bg, color: r.color }}>{r.estado}</span>
      </div>
      <div style={{ display: "flex", justifyContent: "center" }}>
        <span style={{ padding: "3px 9px", borderRadius: 99, fontSize: 9.5, fontWeight: 800, backgroundColor: `${r.tagColor}22`, color: r.tagColor }}>{r.tag}</span>
      </div>
      <div>
        {r.cita ? (
          <span style={{ display: "flex", alignItems: "center", gap: 5, color: "#4338CA", fontSize: 10, fontWeight: 800, textTransform: "uppercase" }}>
            <Video size={11} /> {r.cita}
          </span>
        ) : (
          <span style={{ fontSize: 11, color: "#64748B", fontStyle: "italic" }}>Sin pendiente</span>
        )}
      </div>
      <div style={{ display: "flex", justifyContent: "center", gap: 7 }}>
        {r.isMine && (
          <div style={{ width: 30, height: 30, borderRadius: 99, display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: r.compartido ? "#D1FAE5" : "#F8FAFC", color: r.compartido ? "#047857" : "#64748B", border: r.compartido ? "1.5px solid #34D399" : "1px solid #CBD5E1" }}>
            <Share2 size={14} />
          </div>
        )}
        <div style={{ width: 28, height: 28, display: "flex", alignItems: "center", justifyContent: "center", color: "#64748B" }}><Edit2 size={14} /></div>
        <div style={{ width: 28, height: 28, display: "flex", alignItems: "center", justifyContent: "center", color: "#64748B" }}><Trash2 size={14} /></div>
      </div>
    </div>
  );

  return (
    <div style={{ position: "relative", width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <RealMainLayout url="app.solomycrm.com/vendedor/prospectos" activeNav="prospectos">
        <div style={{ flex: 1, padding: 24, backgroundColor: "#F1F5F9", display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div>
              <h1 style={{ margin: 0, fontSize: 24, fontWeight: 900, color: "#0F172A" }}>Prospectos</h1>
              <p style={{ margin: "3px 0 0", fontSize: 13.5, color: "#475569" }}>Cartera compartida con el equipo</p>
            </div>
            <div style={{ display: "flex", alignItems: "center", backgroundColor: "#FFFFFF", border: "1px solid #CBD5E1", borderRadius: 10, height: 38, width: 340, overflow: "hidden" }}>
              <div style={{ width: 38, height: "100%", display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: "#F8FAFC", borderRight: "1px solid #CBD5E1", color: "#2563EB", position: "relative" }}>
                <Filter size={15} />
                <span style={{ position: "absolute", top: 7, right: 7, width: 6, height: 6, borderRadius: 99, backgroundColor: "#3B82F6" }} />
              </div>
              <div style={{ padding: "0 12px", fontSize: 12, fontWeight: 700, color: "#1E293B" }}>Filtro: Todos visibles</div>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <div style={{ width: 38, height: 38, borderRadius: 9, backgroundColor: "#059669", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}><Download size={16} /></div>
              <div style={{ width: 38, height: 38, borderRadius: 9, backgroundColor: "#334155", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}><Upload size={16} /></div>
              <div style={{ height: 38, padding: "0 16px", borderRadius: 9, backgroundColor: theme.primary600, color: "#FFFFFF", display: "flex", alignItems: "center", gap: 8, fontSize: 13, fontWeight: 600 }}>
                <Plus size={16} /> Crear prospecto
              </div>
            </div>
          </div>

          <div style={{ backgroundColor: "#FFFFFF", border: "1px solid #CBD5E1", borderRadius: 16, overflow: "hidden" }}>
            <div style={{ padding: "11px 18px", backgroundColor: "#ECFDF5", borderBottom: "1px solid #A7F3D0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: 11.5, fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.08em", color: "#065F46" }}>
                Mis Prospectos Compartidos ({sharedNow ? 2 : 1})
              </span>
              {sharedNow && (
                <span style={{ fontSize: 11, fontWeight: 800, color: "#047857", backgroundColor: "#FFFFFF", padding: "3px 10px", borderRadius: 99, border: "1px solid #6EE7B7" }}>
                  ✓ Compartido con todo el equipo
                </span>
              )}
            </div>
            <TableHead />
            {renderRow({ nombre: "Sofía Mendoza", empresa: "Grupo Altavista", stars: 5, valor: "MXN $145,000", tel: "+52 55 4821 9034", correo: "sofia@altavista.mx", estado: "Oportunidad", bg: "#F3E8FF", color: "#7E22CE", tag: "VIP", tagColor: "#CA8A04", cita: "Cita: 27 nov, 11:00", compartido: true, isMine: true })}
            {renderRow({ nombre: "Carlos Vega", empresa: "Logística Norte", stars: 4, valor: "MXN $85,000", tel: "+52 81 3019 4412", correo: "cvega@lognorte.com", estado: "Activo", bg: "#D1FAE5", color: "#047857", tag: "B2B", tagColor: "#2563EB", cita: "Cita: 28 nov, 16:30", compartido: sharedNow, isMine: true })}
          </div>

          <div style={{ backgroundColor: "#FFFFFF", border: "1px solid #CBD5E1", borderRadius: 16, overflow: "hidden" }}>
            <div style={{ padding: "11px 18px", backgroundColor: "#EEF2FF", borderBottom: "1px solid #C7D2FE" }}>
              <span style={{ fontSize: 11.5, fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.08em", color: "#3730A3" }}>
                Compartidos por Andrea Gómez (2)
              </span>
            </div>
            <TableHead />
            {renderRow({ nombre: "Héctor Navarro", empresa: "Financiera del Centro", stars: 5, valor: "MXN $190,000", tel: "+52 55 3390 1200", correo: "hnavarro@fincentro.mx", estado: "Oportunidad", bg: "#F3E8FF", color: "#7E22CE", tag: "ENTERPRISE", tagColor: "#4F46E5", cita: "Cita: 29 nov, 15:00", compartido: true, isMine: false })}
            {renderRow({ nombre: "Laura Medina", empresa: "Distribuidora Sol", stars: 4, valor: "MXN $72,000", tel: "+52 33 8810 4432", correo: "lmedina@distsol.mx", estado: "En contacto", bg: "#CFFAFE", color: "#0E7490", tag: "REFERIDO", tagColor: "#059669", cita: null, compartido: true, isMine: false })}
          </div>
        </div>
      </RealMainLayout>

      <CleanCursor
        frame={localFrame}
        points={[
          { frame: 0, x: 1480, y: 400 },
          { frame: clickShare, x: 1685, y: 448 },
          { frame: 55, x: 1685, y: 448 },
        ]}
        clicks={[clickShare]}
      />
    </div>
  );
};

/**
 * ESCENA 9: Cierre limpio sobre FONDO CLARO.
 * Logo SUELTO — SIN caja, SIN borde, SIN contenedor.
 */
export const FinalOutroScene: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const { fps } = useVideoConfig();
  const enter = spring({
    frame: localFrame,
    fps,
    config: { damping: 18, stiffness: 200 },
  });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        opacity: enter,
        transform: `translateY(${interpolate(enter, [0, 1], [18, 0])}px)`,
        fontFamily: FONT_SANS,
      }}
    >
      {/* Logo COMPLETAMENTE SUELTO sin contenedor ni caja */}
      <Img
        src={staticFile("logosolomycrm.png")}
        style={{
          height: 118,
          width: "auto",
          objectFit: "contain",
          marginBottom: 24,
        }}
      />

      <h1 style={{ margin: 0, fontSize: 68, fontWeight: 900, color: "#0F172A", letterSpacing: "-0.04em", lineHeight: 1.06 }}>
        Menos ruido. <span style={{ color: "#2563EB" }}>Más cierres.</span>
      </h1>
      <p style={{ margin: "14px 0 0", fontSize: 23, color: "#475569", fontWeight: 500 }}>
        Simple, rápido y hecho para equipos que venden.
      </p>
      <div
        style={{
          marginTop: 26,
          fontFamily: FONT_MONO,
          fontSize: 20,
          fontWeight: 800,
          color: "#2563EB",
          letterSpacing: "-0.01em",
        }}
      >
        www.solomycrm.com
      </div>
    </div>
  );
};
