import React from "react";
import { Easing, interpolate, spring, useVideoConfig } from "remotion";
import {
  AlertCircle,
  Building2,
  CheckCircle2,
  Clock,
  Maximize2,
  Minimize2,
  Phone,
  Star,
} from "lucide-react";
import { CRM_THEMES, FONT_MONO } from "../theme";
import { CHOREO } from "../timeline.config";
import { CrmAppShell } from "../components/studio/CrmAppShell";

interface Scene2KanbanProps {
  frame: number;
}

interface DealCardData {
  id: string;
  titulo: string;
  empresa: string;
  monto: string;
  telefono: string;
  tipo: "CLIENTE" | "PROSPECTO";
  stars: number;
  semaforo: "rojo" | "amarillo" | "verde";
  semaforoTexto: string;
}

const SEMAFORO_STYLES = {
  rojo: { bg: "#FEE2E2", text: "#DC2626", border: "#FECACA", dot: "#EF4444" },
  amarillo: { bg: "#FEF3C7", text: "#B45309", border: "#FDE68A", dot: "#F59E0B" },
  verde: { bg: "#DCFCE7", text: "#15803D", border: "#BBF7D0", dot: "#22C55E" },
};

const COLUMNS: Array<{
  id: string;
  label: string;
  headerBg: string;
  totalBase: number;
  cards: DealCardData[];
}> = [
  {
    id: "calificacion",
    label: "Calificación",
    headerBg: "#2563EB",
    totalBase: 118000,
    cards: [
      {
        id: "c1",
        titulo: "ERP Sucursales Bajío",
        empresa: "Distribuidora San Marcos",
        monto: "$74,000",
        telefono: "+52 477 392 1104",
        tipo: "PROSPECTO",
        stars: 4,
        semaforo: "verde",
        semaforoTexto: "Hoy · 2:30 PM",
      },
      {
        id: "c2",
        titulo: "Automatización Cobranza",
        empresa: "Clínica Dental Avante",
        monto: "$44,000",
        telefono: "+52 33 1908 4421",
        tipo: "PROSPECTO",
        stars: 5,
        semaforo: "rojo",
        semaforoTexto: "Atrasado · 2d",
      },
    ],
  },
  {
    id: "cotizacion",
    label: "Cotización Enviada",
    headerBg: "#7C3AED",
    totalBase: 162000,
    cards: [
      {
        id: "c3",
        titulo: "Suite Comercial 25 Usuarios",
        empresa: "Constructora Vértice",
        monto: "$98,000",
        telefono: "+52 55 4821 9032",
        tipo: "CLIENTE",
        stars: 5,
        semaforo: "amarillo",
        semaforoTexto: "En riesgo · 4d",
      },
      {
        id: "c4",
        titulo: "Renovación Anual Flotilla",
        empresa: "Transportes del Norte",
        monto: "$64,000",
        telefono: "+52 81 8340 2219",
        tipo: "CLIENTE",
        stars: 4,
        semaforo: "verde",
        semaforoTexto: "Hoy · 5:00 PM",
      },
    ],
  },
  {
    id: "negociacion",
    label: "En Negociación",
    headerBg: "#D97706",
    totalBase: 214000,
    cards: [
      {
        id: "drag-card",
        titulo: "Licencia Anual Enterprise",
        empresa: "Grupo Industrial Regio",
        monto: "$128,000",
        telefono: "+52 81 1920 7745",
        tipo: "CLIENTE",
        stars: 5,
        semaforo: "verde",
        semaforoTexto: "Listo p/ cierre",
      },
      {
        id: "c5",
        titulo: "Expansión 12 Vendedores",
        empresa: "Inmobiliaria Cumbres",
        monto: "$86,000",
        telefono: "+52 81 2044 8891",
        tipo: "PROSPECTO",
        stars: 4,
        semaforo: "rojo",
        semaforoTexto: "Atrasado · 1d",
      },
    ],
  },
  {
    id: "ganada",
    label: "Venta Ganada",
    headerBg: "#059669",
    totalBase: 215000,
    cards: [
      {
        id: "c6",
        titulo: "Implementación Nacional",
        empresa: "Agroindustrias del Valle",
        monto: "$135,000",
        telefono: "+52 667 714 9082",
        tipo: "CLIENTE",
        stars: 5,
        semaforo: "verde",
        semaforoTexto: "Cerrada hoy",
      },
      {
        id: "c7",
        titulo: "Plan Corporativo CRM",
        empresa: "Laboratorios Médicos Sur",
        monto: "$80,000",
        telefono: "+52 55 5612 3309",
        tipo: "CLIENTE",
        stars: 5,
        semaforo: "verde",
        semaforoTexto: "Pagado",
      },
    ],
  },
];

const KanbanCardView: React.FC<{
  card: DealCardData;
  detailed: boolean;
  won?: boolean;
  elevated?: boolean;
}> = ({ card, detailed, won = false, elevated = false }) => {
  const sem = SEMAFORO_STYLES[card.semaforo];

  return (
    <div
      style={{
        position: "relative",
        borderRadius: 14,
        padding: detailed ? "13px 14px" : "10px 12px",
        backgroundColor: won ? "#ECFDF5" : "#FFFFFF",
        border: won ? "1.5px solid #34D399" : "1px solid #E2E8F0",
        boxShadow: elevated
          ? "0 24px 48px rgba(15, 23, 42, 0.26), 0 0 0 2px #3B82F6"
          : "0 4px 12px rgba(15, 23, 42, 0.04)",
        overflow: "hidden",
      }}
    >
      {/* Listón diagonal GANADA idéntico a KanbanOportunidades.jsx */}
      {won && (
        <div
          style={{
            position: "absolute",
            right: -24,
            top: 10,
            backgroundColor: "#10B981",
            color: "#FFFFFF",
            fontSize: 8,
            fontWeight: 900,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            padding: "3px 26px",
            transform: "rotate(42deg)",
          }}
        >
          Ganada
        </div>
      )}

      {/* Semáforo + Estrellas */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 7 }}>
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 5,
            padding: "2.5px 8px",
            borderRadius: 999,
            backgroundColor: sem.bg,
            color: sem.text,
            border: `1px solid ${sem.border}`,
            fontSize: 10.5,
            fontWeight: 800,
          }}
        >
          <span style={{ width: 6.5, height: 6.5, borderRadius: 99, backgroundColor: sem.dot }} />
          {card.semaforoTexto}
        </span>

        {detailed && (
          <div style={{ display: "flex", gap: 1.5 }}>
            {Array.from({ length: card.stars }).map((_, idx) => (
              <Star key={idx} size={11} fill="#FACC15" color="#FACC15" />
            ))}
          </div>
        )}
      </div>

      {/* Título y Empresa */}
      <div style={{ fontSize: 13.5, fontWeight: 800, color: "#0F172A", lineHeight: 1.2 }}>
        {card.titulo}
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 5,
          fontSize: 11.5,
          fontWeight: 600,
          color: "#64748B",
          marginTop: 4,
        }}
      >
        <Building2 size={12} />
        {card.empresa}
      </div>

      {detailed && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            fontSize: 11,
            fontFamily: FONT_MONO,
            color: "#475569",
            marginTop: 7,
            paddingTop: 7,
            borderTop: "1px dashed #E2E8F0",
          }}
        >
          <Phone size={11} color="#2563EB" />
          {card.telefono}
        </div>
      )}

      {/* Footer Monto + Tipo */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginTop: detailed ? 10 : 8,
        }}
      >
        <span
          style={{
            fontSize: 12,
            fontWeight: 800,
            color: "#047857",
            backgroundColor: "#ECFDF5",
            padding: "3px 10px",
            borderRadius: 999,
          }}
        >
          {card.monto}
        </span>
        <span
          style={{
            fontSize: 9,
            fontWeight: 800,
            letterSpacing: "0.06em",
            padding: "3px 7px",
            borderRadius: 6,
            backgroundColor: card.tipo === "PROSPECTO" ? "#FEF3C7" : "#DBEAFE",
            color: card.tipo === "PROSPECTO" ? "#B45309" : "#1D4ED8",
          }}
        >
          {card.tipo}
        </span>
      </div>
    </div>
  );
};

export const Scene2Kanban: React.FC<Scene2KanbanProps> = ({ frame }) => {
  const { fps } = useVideoConfig();
  const isDetailed = frame >= CHOREO.kanbanToggleModeClick;
  const isDragging = frame >= CHOREO.kanbanDragStart && frame < CHOREO.kanbanDragDrop;
  const isDropped = frame >= CHOREO.kanbanDragDrop;

  const dragProgress = interpolate(
    frame,
    [CHOREO.kanbanDragStart, CHOREO.kanbanDragDrop],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.22, 1, 0.36, 1),
    }
  );

  const dropCelebration = spring({
    frame: Math.max(0, frame - CHOREO.kanbanDragDrop),
    fps,
    config: { damping: 14, stiffness: 220 },
  });

  const dragCardData = COLUMNS[2].cards[0];

  return (
    <CrmAppShell
      url="app.solomycrm.com/vendedor/oportunidades"
      activeNav="oportunidades"
      theme={CRM_THEMES.blue}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          padding: "20px 22px",
          backgroundColor: "#F1F5F9",
          display: "flex",
          flexDirection: "column",
          gap: 16,
          position: "relative",
        }}
      >
        {/* Barra superior: Título + Semáforo + Toggle Modo Escáner / Operativo */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            backgroundColor: "#FFFFFF",
            padding: "12px 18px",
            borderRadius: 16,
            border: "1px solid #E2E8F0",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <span style={{ fontSize: 19, fontWeight: 800, color: "#0F172A", letterSpacing: "-0.02em" }}>
              Pipeline Comercial
            </span>

            {/* Badges del Semáforo */}
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 5,
                  padding: "4px 10px",
                  borderRadius: 999,
                  backgroundColor: "#FEE2E2",
                  color: "#DC2626",
                  fontSize: 11.5,
                  fontWeight: 800,
                }}
              >
                <AlertCircle size={13} /> 2 Atrasadas
              </span>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 5,
                  padding: "4px 10px",
                  borderRadius: 999,
                  backgroundColor: "#FEF3C7",
                  color: "#B45309",
                  fontSize: 11.5,
                  fontWeight: 800,
                }}
              >
                <Clock size={13} /> 1 En riesgo
              </span>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 5,
                  padding: "4px 10px",
                  borderRadius: 999,
                  backgroundColor: "#DCFCE7",
                  color: "#15803D",
                  fontSize: 11.5,
                  fontWeight: 800,
                }}
              >
                <CheckCircle2 size={13} /> 5 Al día
              </span>
            </div>
          </div>

          {/* Switch Modo Escáner vs Modo Operativo (target exacto del cursor en frame 312) */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 4,
              padding: 4,
              borderRadius: 11,
              backgroundColor: "#F1F5F9",
              border: "1px solid #CBD5E1",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                padding: "6px 12px",
                borderRadius: 8,
                backgroundColor: !isDetailed ? "#2563EB" : "transparent",
                color: !isDetailed ? "#FFFFFF" : "#64748B",
                fontSize: 12,
                fontWeight: 700,
              }}
            >
              <Minimize2 size={13} /> Modo Escáner
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                padding: "6px 12px",
                borderRadius: 8,
                backgroundColor: isDetailed ? "#2563EB" : "transparent",
                color: isDetailed ? "#FFFFFF" : "#64748B",
                fontSize: 12,
                fontWeight: 700,
                boxShadow: isDetailed ? "0 4px 12px rgba(37,99,235,0.3)" : "none",
              }}
            >
              <Maximize2 size={13} /> Modo Operativo
            </div>
          </div>
        </div>

        {/* 4 Columnas Kanban */}
        <div
          style={{
            flex: 1,
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: 14,
            minHeight: 0,
          }}
        >
          {COLUMNS.map((col) => {
            const isNegociacion = col.id === "negociacion";
            const isGanada = col.id === "ganada";

            const dynamicTotal =
              isNegociacion && (isDragging || isDropped)
                ? col.totalBase - 128000
                : isGanada && isDropped
                ? col.totalBase + 128000
                : col.totalBase;

            return (
              <div
                key={col.id}
                style={{
                  backgroundColor: "rgba(255,255,255,0.82)",
                  borderRadius: 16,
                  border:
                    isGanada && isDropped
                      ? "2px solid #10B981"
                      : "1px solid #E2E8F0",
                  display: "flex",
                  flexDirection: "column",
                  overflow: "hidden",
                  boxShadow:
                    isGanada && isDropped
                      ? "0 16px 36px rgba(16, 185, 129, 0.18)"
                      : "none",
                }}
              >
                {/* Header de Columna */}
                <div
                  style={{
                    backgroundColor: col.headerBg,
                    padding: "11px 14px",
                    color: "#FFFFFF",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <span style={{ fontSize: 13, fontWeight: 800 }}>{col.label}</span>
                  <span
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 11.5,
                      fontWeight: 700,
                      padding: "2px 8px",
                      borderRadius: 999,
                      backgroundColor: "rgba(255,255,255,0.2)",
                    }}
                  >
                    ${dynamicTotal.toLocaleString("es-MX")}
                  </span>
                </div>

                {/* Lista de Tarjetas */}
                <div
                  style={{
                    padding: 12,
                    display: "flex",
                    flexDirection: "column",
                    gap: 10,
                    flex: 1,
                  }}
                >
                  {/* Placeholder punteado en Venta Ganada mientras se arrastra */}
                  {isGanada && isDragging && (
                    <div
                      style={{
                        height: 118,
                        borderRadius: 14,
                        border: "2px dashed #60A5FA",
                        backgroundColor: "rgba(59, 130, 246, 0.08)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#2563EB",
                        fontSize: 12,
                        fontWeight: 700,
                      }}
                    >
                      Soltar para cerrar venta
                    </div>
                  )}

                  {/* Tarjeta recién soltada en Venta Ganada */}
                  {isGanada && isDropped && (
                    <div
                      style={{
                        transform: `scale(${interpolate(dropCelebration, [0, 0.6, 1], [0.94, 1.03, 1])})`,
                      }}
                    >
                      <KanbanCardView
                        card={{ ...dragCardData, semaforoTexto: "¡Venta Ganada!" }}
                        detailed={isDetailed}
                        won
                      />
                    </div>
                  )}

                  {col.cards.map((card) => {
                    if (card.id === "drag-card" && (isDragging || isDropped)) {
                      return null;
                    }
                    return (
                      <KanbanCardView
                        key={card.id}
                        card={card}
                        detailed={isDetailed}
                        won={isGanada}
                      />
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Tarjeta flotante durante el Drag & Drop de Negociación -> Venta Ganada */}
        {isDragging && (
          <div
            style={{
              position: "absolute",
              width: 276,
              left: interpolate(dragProgress, [0, 1], [636, 938]),
              top: interpolate(dragProgress, [0, 0.5, 1], [156, 134, 156]),
              transform: `rotate(${interpolate(dragProgress, [0, 0.5, 1], [0, -4.5, -1.5])}deg) scale(1.04)`,
              zIndex: 50,
              pointerEvents: "none",
            }}
          >
            <KanbanCardView card={dragCardData} detailed={isDetailed} elevated />
          </div>
        )}

        {/* Toast de celebración cuando cae en Venta Ganada */}
        {isDropped && (
          <div
            style={{
              position: "absolute",
              top: 78,
              right: 28,
              padding: "10px 18px",
              borderRadius: 12,
              backgroundColor: "#059669",
              color: "#FFFFFF",
              display: "flex",
              alignItems: "center",
              gap: 10,
              fontSize: 13,
              fontWeight: 800,
              boxShadow: "0 16px 35px rgba(5, 150, 105, 0.35)",
              transform: `translateY(${interpolate(dropCelebration, [0, 1], [-16, 0])}px)`,
              opacity: dropCelebration,
              zIndex: 60,
            }}
          >
            <CheckCircle2 size={17} />
            +$128,000 MXN sumados a Ventas Ganadas
          </div>
        )}
      </div>
    </CrmAppShell>
  );
};
