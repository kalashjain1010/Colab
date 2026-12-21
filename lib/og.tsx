import React from "react";

export const OG_SIZE = { width: 1200, height: 630 };

const C = { paper: "#FAF8F4", ink: "#171614", muted: "#5F5B55", brand: "#2747CF", lime: "#D6EF6C", line: "#D3CCC1" };

interface OgCardProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  chips?: string[];
  footer?: string;
}

/** Shared layout for generated Open Graph / Twitter images (rendered by next/og). */
export const OgCard = ({ eyebrow, title, highlight, chips = [], footer = "cre8-iota.vercel.app" }: OgCardProps) => {
  const size = title.length > 70 ? 56 : title.length > 40 ? 68 : 80;
  // Satori can't wrap inside a span, so each word is its own flex item.
  const words = title.split(/\s+/).map((text) => ({ text, marked: !!highlight && text === highlight }));
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: C.paper,
        padding: "72px 80px",
        fontFamily: "sans-serif",
        backgroundImage: `radial-gradient(${C.line} 1.5px, transparent 1.5px)`,
        backgroundSize: "28px 28px",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", fontSize: 40, fontWeight: 800, color: C.brand, letterSpacing: -1 }}>Cre8Team</div>
        <div
          style={{
            display: "flex",
            fontSize: 24,
            fontWeight: 600,
            color: C.ink,
            background: C.lime,
            padding: "10px 22px",
            borderRadius: 999,
          }}
        >
          {eyebrow}
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            columnGap: size * 0.25,
            fontSize: size,
            fontWeight: 800,
            color: C.ink,
            lineHeight: 1.1,
            letterSpacing: -2,
          }}
        >
          {words.map(({ text, marked }, i) => (
            <span key={i} style={marked ? { background: C.lime, padding: "0 8px" } : undefined}>
              {text}
            </span>
          ))}
        </div>
        {chips.length > 0 && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 32 }}>
            {chips.slice(0, 5).map((chip) => (
              <div
                key={chip}
                style={{
                  display: "flex",
                  fontSize: 26,
                  color: C.ink,
                  border: `2px solid ${C.line}`,
                  background: "#fff",
                  padding: "8px 20px",
                  borderRadius: 999,
                }}
              >
                {chip}
              </div>
            ))}
          </div>
        )}
      </div>

      <div style={{ display: "flex", fontSize: 26, color: C.muted }}>{footer}</div>
    </div>
  );
};
