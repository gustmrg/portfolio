import { ImageResponse } from "next/og";

export const alt = "Gustavo Miranda — Engenheiro Backend e de Plataforma";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px",
        background: "#f7f8fa",
        color: "#171a21",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24 }}>
        <strong>Gustavo Miranda</strong>
        <span style={{ color: "#525866" }}>Fortaleza, Brasil</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
        <span style={{ color: "#315efb", fontSize: 24, textTransform: "uppercase" }}>
          Engenheiro backend &amp; plataforma
        </span>
        <div style={{ maxWidth: 980, fontSize: 74, lineHeight: 1.03, letterSpacing: "-3px" }}>
          Sistemas que continuam úteis depois de publicados.
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 22, color: "#525866", fontSize: 22 }}>
        <span>TypeScript</span><span style={{ color: "#315efb" }}>→</span>
        <span>C#</span><span style={{ color: "#315efb" }}>→</span>
        <span>Go</span><span style={{ color: "#315efb" }}>→</span>
        <span>Docker</span>
      </div>
    </div>,
    size,
  );
}
