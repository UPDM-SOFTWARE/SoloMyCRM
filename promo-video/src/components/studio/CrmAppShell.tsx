import React from "react";
import { Img, staticFile } from "remotion";
import {
  Briefcase,
  Calendar,
  Handshake,
  LayoutDashboard,
  Settings,
  UserCheck,
  Users,
} from "lucide-react";
import { CRM_THEMES, CrmThemeTokens, FONT_MONO, FONT_SANS } from "../../theme";

interface CrmAppShellProps {
  url: string;
  activeNav: "dashboard" | "calendario" | "prospectos" | "clientes" | "oportunidades";
  theme?: CrmThemeTokens;
  width?: number;
  height?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}

const NAV_ITEMS: Array<{
  id: CrmAppShellProps["activeNav"] | "equipo" | "ajustes";
  label: string;
  Icon: React.FC<{ size?: number; color?: string; strokeWidth?: number }>;
  bottom?: boolean;
}> = [
  { id: "dashboard", label: "Dashboard", Icon: LayoutDashboard },
  { id: "calendario", label: "Calendario", Icon: Calendar },
  { id: "prospectos", label: "Prospectos", Icon: Users },
  { id: "clientes", label: "Clientes", Icon: UserCheck },
  { id: "oportunidades", label: "Oportunidades", Icon: Handshake },
  { id: "equipo", label: "Equipo", Icon: Briefcase, bottom: true },
  { id: "ajustes", label: "Ajustes", Icon: Settings, bottom: true },
];

/**
 * Ventana moderna de navegador + FloatingSidebar fiel a `MainLayout.jsx` y `FloatingSidebar.jsx`
 */
export const CrmAppShell: React.FC<CrmAppShellProps> = ({
  url,
  activeNav,
  theme = CRM_THEMES.blue,
  width = 1520,
  height = 880,
  children,
  style,
}) => {
  const topItems = NAV_ITEMS.filter((i) => !i.bottom);
  const bottomItems = NAV_ITEMS.filter((i) => i.bottom);

  return (
    <div
      style={{
        width,
        height,
        borderRadius: 24,
        overflow: "hidden",
        backgroundColor: theme.surfaceBg,
        border: theme.isDarkUi
          ? "1px solid rgba(255, 255, 255, 0.14)"
          : "1px solid rgba(15, 23, 42, 0.12)",
        boxShadow:
          "0 45px 110px rgba(2, 6, 23, 0.62), 0 12px 32px rgba(2, 6, 23, 0.35), 0 0 0 1px rgba(255, 255, 255, 0.06)",
        display: "flex",
        flexDirection: "column",
        fontFamily: FONT_SANS,
        ...style,
      }}
    >
      {/* Barra de navegador estilo macOS / Arc */}
      <div
        style={{
          height: 44,
          padding: "0 20px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          backgroundColor: theme.isDarkUi ? "#090E1A" : "#FFFFFF",
          borderBottom: `1px solid ${theme.border}`,
          flexShrink: 0,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8, width: 150 }}>
          <span style={{ width: 12, height: 12, borderRadius: 99, backgroundColor: "#FF5F56" }} />
          <span style={{ width: 12, height: 12, borderRadius: 99, backgroundColor: "#FFBD2E" }} />
          <span style={{ width: 12, height: 12, borderRadius: 99, backgroundColor: "#27C93F" }} />
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            padding: "5px 22px",
            borderRadius: 9,
            backgroundColor: theme.isDarkUi ? "rgba(255,255,255,0.06)" : "#F1F5F9",
            border: `1px solid ${theme.border}`,
            fontFamily: FONT_MONO,
            fontSize: 12.5,
            fontWeight: 600,
            color: theme.textMuted,
          }}
        >
          <span
            style={{
              width: 7,
              height: 7,
              borderRadius: 99,
              backgroundColor: "#22C55E",
            }}
          />
          {url}
        </div>

        <div
          style={{
            width: 150,
            display: "flex",
            justifyContent: "flex-end",
            alignItems: "center",
            gap: 8,
            fontSize: 12,
            fontWeight: 700,
            color: theme.textMuted,
          }}
        >
          <span
            style={{
              padding: "3px 9px",
              borderRadius: 999,
              backgroundColor: theme.primary50,
              color: theme.isDarkUi ? theme.primary400 : theme.primary600,
              fontSize: 11,
              fontWeight: 700,
            }}
          >
            Sales Full
          </span>
        </div>
      </div>

      {/* Cuerpo del CRM: FloatingSidebar + Área Principal */}
      <div
        style={{
          flex: 1,
          display: "flex",
          padding: 16,
          gap: 16,
          backgroundColor: theme.surfaceBg,
          overflow: "hidden",
        }}
      >
        {/* FloatingSidebar fiel a SoloMyCRM */}
        <div
          style={{
            width: 215,
            borderRadius: 18,
            backgroundColor: theme.sidebarBg,
            border: `1px solid ${theme.border}`,
            boxShadow: theme.isDarkUi
              ? "0 10px 25px rgba(0,0,0,0.3)"
              : "0 6px 20px rgba(15, 23, 42, 0.04)",
            display: "flex",
            flexDirection: "column",
            padding: 14,
            flexShrink: 0,
          }}
        >
          {/* Logo Header */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              paddingBottom: 14,
              marginBottom: 12,
              borderBottom: `1px solid ${theme.border}`,
            }}
          >
            <div style={{ position: "relative", width: 36, height: 36 }}>
              <Img
                src={staticFile("isotipo-solomycrm.png")}
                style={{ width: 36, height: 36, objectFit: "contain" }}
              />
              <span
                style={{
                  position: "absolute",
                  right: -1,
                  bottom: -1,
                  width: 10,
                  height: 10,
                  borderRadius: 99,
                  backgroundColor: "#22C55E",
                  border: `2px solid ${theme.sidebarBg}`,
                }}
              />
            </div>
            <div>
              <div
                style={{
                  fontSize: 15,
                  fontWeight: 800,
                  letterSpacing: "-0.02em",
                  color: theme.textMain,
                  lineHeight: 1.1,
                }}
              >
                solomycrm
              </div>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 600,
                  color: theme.textMuted,
                  marginTop: 2,
                }}
              >
                Equipo Comercial
              </div>
            </div>
          </div>

          {/* Items principales */}
          <div style={{ display: "flex", flexDirection: "column", gap: 5, flex: 1 }}>
            {topItems.map(({ id, label, Icon }) => {
              const active = id === activeNav;
              return (
                <div
                  key={id}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 11,
                    padding: "10px 12px",
                    borderRadius: 12,
                    backgroundColor: active ? theme.primary500 : "transparent",
                    color: active ? "#FFFFFF" : theme.textMuted,
                    fontWeight: active ? 700 : 600,
                    fontSize: 13.5,
                    boxShadow: active ? `0 8px 18px ${theme.primary500}44` : "none",
                  }}
                >
                  <Icon size={17} strokeWidth={active ? 2.5 : 2} />
                  <span>{label}</span>
                </div>
              );
            })}
          </div>

          {/* Items inferiores */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 4,
              paddingTop: 10,
              borderTop: `1px solid ${theme.border}`,
            }}
          >
            {bottomItems.map(({ id, label, Icon }) => (
              <div
                key={id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 11,
                  padding: "9px 12px",
                  borderRadius: 11,
                  color: theme.textMuted,
                  fontWeight: 600,
                  fontSize: 13,
                }}
              >
                <Icon size={16} />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Vista activa del módulo */}
        <div
          style={{
            flex: 1,
            minWidth: 0,
            borderRadius: 18,
            position: "relative",
            overflow: "hidden",
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
};
