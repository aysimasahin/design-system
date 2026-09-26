import { colors, radius, typography, spacing, layout } from "./tokens";
import Button from "./components/Button";
import Switch from "./components/Switch";
import SegmentedControl from "./components/SegmentedControl";
import ColorSwatch from "./components/ColorSwatch";

const colorList = [
  { name: "brand/primary", label: "Primary", value: colors.brand.primary },
  { name: "brand/primary-hover", label: "Primary · Hover", value: colors.brand.primaryHover },
  { name: "brand/primary-pressed", label: "Primary · Pressed", value: colors.brand.primaryPressed },
  { name: "text/on-primary", label: "Text on primary", value: colors.text.onPrimary },
  { name: "text/default", label: "Default text", value: colors.text.default },
  { name: "text/disabled", label: "Disabled text", value: colors.text.disabled },
  { name: "surface/disabled", label: "Disabled surface", value: colors.surface.disabled },
  { name: "border/default", label: "Default border", value: colors.border.default },
  { name: "border/disabled", label: "Disabled border", value: colors.border.disabled },
];

const page = {
  minHeight: "100vh",
  backgroundColor: "#FFFFFF",
  fontFamily: "system-ui, -apple-system, sans-serif",
  color: colors.text.default,
  padding: "72px 24px",
};
const container = { maxWidth: "960px", margin: "0 auto" };
const sectionTitle = {
  fontSize: "24px",
  fontWeight: 700,
  letterSpacing: "-0.01em",
  color: colors.text.default,
  margin: "0 0 20px",
};
const table = {
  width: "100%",
  borderCollapse: "separate",
  borderSpacing: 0,
  border: `1px solid ${colors.border.default}`,
  borderRadius: "12px",
  overflow: "hidden",
};
const th = {
  textAlign: "left",
  fontSize: "12px",
  fontWeight: 600,
  color: colors.text.disabled,
  backgroundColor: "#F3F4F6",
  padding: "12px 20px",
  borderBottom: `1px solid ${colors.border.default}`,
};
const td = {
  padding: "16px 20px",
  fontSize: "13px",
  verticalAlign: "middle",
  borderBottom: `1px solid ${colors.border.default}`,
};
const chip = {
  display: "inline-flex",
  alignItems: "center",
  gap: "8px",
  padding: "6px 10px",
  borderRadius: "8px",
  border: `1px solid ${colors.border.default}`,
  backgroundColor: "#FFFFFF",
  fontSize: "13px",
  color: colors.text.default,
};
const card = {
  display: "flex",
  alignItems: "center",
  backgroundColor: "#FFFFFF",
  border: `1px solid ${colors.border.default}`,
  borderRadius: "12px",
  padding: "24px",
};

const Swatch = ({ color }) => (
  <span style={{ width: "18px", height: "18px", borderRadius: "5px", backgroundColor: color, border: `1px solid ${colors.border.default}`, display: "inline-block", flexShrink: 0 }} />
);

const RowIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={colors.text.disabled} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
    <circle cx="12" cy="12" r="9" />
    <circle cx="12" cy="12" r="3.2" />
  </svg>
);

export default function App() {
  return (
    <div style={page}>
      <div style={container}>

        <header style={{ marginBottom: "56px" }}>
          <h1 style={{ fontSize: "34px", fontWeight: 700, letterSpacing: "-0.02em", margin: 0 }}>
            Fiat Türkiye Redesign — Design System
          </h1>
        </header>

        {/* COLORS */}
        <section style={{ marginBottom: "64px" }}>
          <h2 style={sectionTitle}>Colors</h2>
          <table style={table}>
            <thead>
              <tr>
                <th style={th}>Name</th>
                <th style={th}>Sample</th>
                <th style={{ ...th, textAlign: "right" }}>Value</th>
              </tr>
            </thead>
            <tbody>
              {colorList.map((c, i) => {
                const b = i === colorList.length - 1 ? "none" : td.borderBottom;
                return (
                  <tr key={c.name}>
                    <td style={{ ...td, borderBottom: b }}>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: "10px" }}>
                        <RowIcon />
                        <span style={{ fontFamily: "monospace", color: colors.text.default }}>{c.name}</span>
                      </span>
                    </td>
                    <td style={{ ...td, borderBottom: b }}>
                      <span style={chip}>
                        <Swatch color={c.value} />
                        {c.label}
                      </span>
                    </td>
                    <td style={{ ...td, textAlign: "right", fontFamily: "monospace", color: colors.text.disabled, borderBottom: b }}>
                      {c.value}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </section>

        {/* RADIUS */}
        <section style={{ marginBottom: "64px" }}>
          <h2 style={sectionTitle}>Radius</h2>
          <div style={{ display: "flex", gap: "40px", flexWrap: "wrap" }}>
            {[
              { name: "radius/lg", value: radius.lg },
              { name: "radius/md", value: radius.md },
              { name: "radius/sm", value: radius.sm },
            ].map((r) => (
              <div key={r.name} style={{ textAlign: "center" }}>
                <div style={{ width: "88px", height: "64px", borderRadius: r.value, border: `1.5px solid ${colors.brand.primary}`, backgroundColor: "#F3F4F6", marginBottom: "12px" }} />
                <div style={{ fontFamily: "monospace", fontSize: "13px", fontWeight: 600 }}>{r.name}</div>
                <div style={{ fontSize: "12px", color: colors.text.disabled, marginTop: "2px" }}>{r.value}</div>
              </div>
            ))}
          </div>
        </section>

        {/* TYPOGRAPHY */}
        <section style={{ marginBottom: "64px", fontFamily: typography.fontFamily }}>
          <h2 style={sectionTitle}>Typography</h2>
          <p style={{ color: colors.text.disabled, fontSize: "13px", margin: "-8px 0 20px" }}>Poppins</p>
          <table style={table}>
            <thead>
              <tr>
                <th style={th}>Style</th>
                <th style={th}>Preview</th>
                <th style={{ ...th, textAlign: "right" }}>Mobile</th>
                <th style={{ ...th, textAlign: "right" }}>Web</th>
              </tr>
            </thead>
            <tbody>
              {typography.scale.map((t, i) => {
                const b = i === typography.scale.length - 1 ? "none" : td.borderBottom;
                const weightName = { 400: "Regular", 500: "Medium", 600: "SemiBold", 700: "Bold" }[t.weight];
                return (
                  <tr key={t.name}>
                    <td style={{ ...td, borderBottom: b, fontFamily: "monospace", fontSize: "13px" }}>{t.name}</td>
                    <td style={{ ...td, borderBottom: b }}>
                      <span style={{ fontSize: `${t.mobile}px`, fontWeight: t.weight, lineHeight: t.line, color: colors.text.default }}>Aa Bb Cc</span>
                    </td>
                    <td style={{ ...td, textAlign: "right", borderBottom: b, fontFamily: "monospace", fontSize: "12px", color: colors.text.disabled }}>{t.mobile}px · {weightName}</td>
                    <td style={{ ...td, textAlign: "right", borderBottom: b, fontFamily: "monospace", fontSize: "12px", color: colors.text.disabled }}>{t.web}px</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </section>

        {/* SPACING */}
        <section style={{ marginBottom: "64px" }}>
          <h2 style={sectionTitle}>Spacing</h2>
          <div style={{ border: `1px solid ${colors.border.default}`, borderRadius: "12px", padding: "8px 24px" }}>
            {Object.entries(spacing).map(([name, value], i, arr) => (
              <div key={name} style={{ display: "flex", alignItems: "center", gap: "24px", padding: "12px 0", borderBottom: i === arr.length - 1 ? "none" : `1px solid ${colors.border.default}` }}>
                <div style={{ width: "48px", fontFamily: "monospace", fontSize: "13px", fontWeight: 600 }}>{name}</div>
                <div style={{ width: "44px", fontFamily: "monospace", fontSize: "12px", color: colors.text.disabled }}>{value}</div>
                <div style={{ height: "16px", width: value, backgroundColor: colors.brand.primary, borderRadius: "4px" }} />
              </div>
            ))}
          </div>
        </section>

        {/* GRID & LAYOUT */}
        <section style={{ marginBottom: "64px" }}>
          <h2 style={sectionTitle}>Grid & Layout</h2>

          {[
            { label: "Web", cfg: layout.grid.web, note: `${layout.container.web} · margin ${layout.grid.web.margin} · gutter ${layout.grid.web.gutter}` },
            { label: "Mobile", cfg: layout.grid.mobile, note: `margin ${layout.grid.mobile.margin} · gutter ${layout.grid.mobile.gutter}` },
          ].map((g) => {
            const colColor = "#F3C969";     // kolon — amber
            const gutterColor = "#CFE3F7";  // gutter — açık mavi (kolon araları)
            const marginColor = "#7EA4D8";  // margin — koyu mavi (kenarlar)
            return (
              <div key={g.label} style={{ marginBottom: "24px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                  <span style={{ fontWeight: 600, fontSize: "14px" }}>{g.label} · {g.cfg.columns} columns</span>
                  <span style={{ fontFamily: "monospace", fontSize: "12px", color: colors.text.disabled }}>{g.note}</span>
                </div>

                {/* grid diyagramı — gutter arka planda görünür */}
                <div
                  style={{
                    position: "relative",
                    display: "flex",
                    gap: g.cfg.gutter,
                    padding: `0 ${g.cfg.margin}`,
                    height: "160px",
                    backgroundColor: gutterColor,   // kolon araları bu renkte görünür
                    border: `1px solid ${colors.border.default}`,
                    borderRadius: "12px",
                    overflow: "hidden",
                  }}
                >
                  {/* margin — sol / sağ koyu mavi şeritler */}
                  <div style={{ position: "absolute", top: 0, bottom: 0, left: 0, width: g.cfg.margin, backgroundColor: marginColor }} />
                  <div style={{ position: "absolute", top: 0, bottom: 0, right: 0, width: g.cfg.margin, backgroundColor: marginColor }} />

                  {/* kolonlar — amber */}
                  {Array.from({ length: g.cfg.columns }).map((_, i) => (
                    <div key={i} style={{ flex: 1, backgroundColor: colColor, position: "relative", zIndex: 1 }} />
                  ))}
                </div>

                {/* legend */}
                <div style={{ display: "flex", gap: "20px", marginTop: "8px", fontSize: "12px", color: colors.text.disabled }}>
                  <span><span style={{ display: "inline-block", width: "12px", height: "12px", borderRadius: "2px", backgroundColor: colColor, marginRight: "6px", verticalAlign: "middle" }} />Column</span>
                  <span><span style={{ display: "inline-block", width: "12px", height: "12px", borderRadius: "2px", backgroundColor: gutterColor, marginRight: "6px", verticalAlign: "middle" }} />Gutter</span>
                  <span><span style={{ display: "inline-block", width: "12px", height: "12px", borderRadius: "2px", backgroundColor: marginColor, marginRight: "6px", verticalAlign: "middle" }} />Margin</span>
                </div>
              </div>
            );
          })}
        </section>

        {/* BUTTONS */}
        <section style={{ marginBottom: "64px" }}>
          <h2 style={sectionTitle}>Buttons</h2>
          <div style={{ border: `1px solid ${colors.border.default}`, borderRadius: "12px", overflow: "hidden" }}>
            <div style={{ display: "grid", gridTemplateColumns: "150px repeat(4, 1fr)", backgroundColor: colors.surface.muted, borderBottom: `1px solid ${colors.border.default}` }}>
              <div style={{ padding: "12px 16px" }} />
              {["Default", "Hover", "Pressed", "Disabled"].map((h) => (
                <div key={h} style={{ padding: "12px 16px", fontSize: "12px", fontWeight: 600, color: colors.text.disabled }}>{h}</div>
              ))}
            </div>
            {["primary", "secondary", "outline", "ghost"].flatMap((variant) =>
              ["lg", "md", "sm"].map((size) => (
                <div key={variant + size} style={{ display: "grid", gridTemplateColumns: "150px repeat(4, 1fr)", alignItems: "center", borderBottom: `1px solid ${colors.border.default}` }}>
                  <div style={{ padding: "16px" }}>
                    <div style={{ fontWeight: 600, fontSize: "13px", textTransform: "capitalize" }}>{variant}</div>
                    <div style={{ fontSize: "12px", color: colors.text.disabled }}>{ { lg: "Large", md: "Medium", sm: "Small" }[size] }</div>
                  </div>
                  <div style={{ padding: "16px" }}><Button variant={variant} size={size} forceState="default" /></div>
                  <div style={{ padding: "16px" }}><Button variant={variant} size={size} forceState="hover" /></div>
                  <div style={{ padding: "16px" }}><Button variant={variant} size={size} forceState="pressed" /></div>
                  <div style={{ padding: "16px" }}><Button variant={variant} size={size} disabled /></div>
                </div>
              ))
            )}
          </div>
        </section>

        {/* SEGMENTED CONTROL */}
        <section style={{ marginBottom: "64px" }}>
          <h2 style={sectionTitle}>Segmented Control</h2>
          <div style={{ ...card, gap: "24px", flexWrap: "wrap" }}>
            <SegmentedControl options={["La Prima", "Icon"]} />
            <SegmentedControl options={["Elektrikli", "Hibrit"]} />
          </div>
        </section>

        {/* SWITCH */}
        <section style={{ marginBottom: "64px" }}>
          <h2 style={sectionTitle}>Switch</h2>
          <div style={{ border: `1px solid ${colors.border.default}`, borderRadius: "12px", overflow: "hidden" }}>
            <div style={{ display: "grid", gridTemplateColumns: "120px repeat(2, 1fr)", backgroundColor: colors.surface.muted, borderBottom: `1px solid ${colors.border.default}` }}>
              <div style={{ padding: "12px 16px" }} />
              {["Enabled", "Disabled"].map((h) => (
                <div key={h} style={{ padding: "12px 16px", fontSize: "12px", fontWeight: 600, color: colors.text.disabled }}>{h}</div>
              ))}
            </div>
            {[{ label: "On", on: true }, { label: "Off", on: false }].map((r, i) => (
              <div key={r.label} style={{ display: "grid", gridTemplateColumns: "120px repeat(2, 1fr)", alignItems: "center", borderBottom: i === 1 ? "none" : `1px solid ${colors.border.default}` }}>
                <div style={{ padding: "16px", fontWeight: 600, fontSize: "13px" }}>{r.label}</div>
                <div style={{ padding: "16px" }}><Switch defaultChecked={r.on} /></div>
                <div style={{ padding: "16px" }}><Switch checked={r.on} disabled /></div>
              </div>
            ))}
          </div>
        </section>

        {/* COLOR SWATCH */}
        <section style={{ marginBottom: "64px" }}>
          <h2 style={sectionTitle}>Color Swatch</h2>
          <div style={{ ...card, gap: "16px", flexWrap: "wrap" }}>
            <ColorSwatch color="#084DA0" selected />
            <ColorSwatch color="#111827" />
            <ColorSwatch color="#7E5537" />
            <ColorSwatch color="#E5E7EB" />
            <ColorSwatch color="#9CA3AF" />
          </div>
        </section>

      </div>
    </div>
  );
}