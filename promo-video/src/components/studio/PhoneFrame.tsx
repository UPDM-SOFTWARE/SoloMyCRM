import React from "react";
import { FONT_SANS } from "../../theme";

interface PhoneFrameProps {
  width?: number;
  height?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}

/**
 * Marco iPhone moderno para mostrar `DashboardMobile.jsx` en sincronía con Desktop.
 */
export const PhoneFrame: React.FC<PhoneFrameProps> = ({
  width = 350,
  height = 710,
  children,
  style,
}) => {
  return (
    <div
      style={{
        width,
        height,
        borderRadius: 46,
        padding: 11,
        background: "linear-gradient(145deg, #334155 0%, #0F172A 55%, #1E293B 100%)",
        boxShadow:
          "0 40px 95px rgba(2, 6, 23, 0.72), 0 0 0 1px rgba(255,255,255,0.14) inset",
        display: "flex",
        flexDirection: "column",
        fontFamily: FONT_SANS,
        ...style,
      }}
    >
      <div
        style={{
          flex: 1,
          borderRadius: 36,
          backgroundColor: "#F8FAFC",
          overflow: "hidden",
          position: "relative",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Dynamic Island + barra de estado */}
        <div
          style={{
            height: 36,
            backgroundColor: "#FFFFFF",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 22px",
            fontSize: 11,
            fontWeight: 700,
            color: "#0F172A",
            flexShrink: 0,
          }}
        >
          <span>9:41</span>
          <div
            style={{
              width: 84,
              height: 20,
              borderRadius: 999,
              backgroundColor: "#090D16",
            }}
          />
          <span>5G · 100%</span>
        </div>

        <div style={{ flex: 1, overflow: "hidden", position: "relative" }}>
          {children}
        </div>
      </div>
    </div>
  );
};
