import { useState } from "react";
import { colors, radius } from "../tokens";

// her tip için 4 state'in stilleri
const variants = {
  primary: {
    default:  { bg: colors.brand.primary,        color: colors.text.onPrimary, border: "transparent" },
    hover:    { bg: colors.brand.primaryHover,   color: colors.text.onPrimary, border: "transparent" },
    pressed:  { bg: colors.brand.primaryPressed, color: colors.text.onPrimary, border: "transparent" },
    disabled: { bg: colors.surface.disabled,     color: colors.text.disabled,  border: "transparent" },
  },
  secondary: {
    default:  { bg: colors.surface.default, color: colors.text.default,  border: colors.border.default },
    hover:    { bg: colors.surface.subtle,  color: colors.text.default,  border: colors.border.default },
    pressed:  { bg: colors.surface.muted,   color: colors.text.default,  border: colors.border.default },
    disabled: { bg: colors.surface.subtle,  color: colors.text.disabled, border: colors.border.disabled },
  },
  outline: {
    default:  { bg: colors.surface.default, color: colors.brand.primary, border: colors.brand.primary },
    hover:    { bg: colors.brand.tint50,    color: colors.brand.primary, border: colors.brand.primary },
    pressed:  { bg: colors.brand.tint100,   color: colors.brand.primary, border: colors.brand.primary },
    disabled: { bg: colors.surface.default, color: colors.text.disabled, border: colors.border.disabled },
  },
  ghost: {
    default:  { bg: "transparent",        color: colors.brand.primary, border: "transparent" },
    hover:    { bg: colors.brand.tint50,  color: colors.brand.primary, border: "transparent" },
    pressed:  { bg: colors.brand.tint100, color: colors.brand.primary, border: "transparent" },
    disabled: { bg: "transparent",        color: colors.text.disabled, border: "transparent" },
  },
};

// boyutlar (Figma "Boyutlar": Large / Medium / Small)
const sizes = {
  lg: { fontSize: 16, padding: "12px 28px", radius: radius.lg },
  md: { fontSize: 14, padding: "10px 20px", radius: radius.md },
  sm: { fontSize: 13, padding: "8px 16px",  radius: radius.sm },
};

export default function Button({
  label = "Buton",
  variant = "primary",
  size = "lg",
  disabled = false,
  forceState, // showcase için bir state'i sabitler; normal kullanımda boş bırak
}) {
  const [hover, setHover] = useState(false);
  const [pressed, setPressed] = useState(false);

  const state = disabled
    ? "disabled"
    : forceState
    ? forceState
    : pressed
    ? "pressed"
    : hover
    ? "hover"
    : "default";

  const v = variants[variant][state];
  const s = sizes[size];

  return (
    <button
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => { setHover(false); setPressed(false); }}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      disabled={disabled}
      style={{
        fontFamily: "'Poppins', system-ui, sans-serif",
        fontWeight: 600,
        fontSize: `${s.fontSize}px`,
        padding: s.padding,
        borderRadius: s.radius,
        backgroundColor: v.bg,
        color: v.color,
        border: `1px solid ${v.border}`,
        cursor: disabled ? "not-allowed" : "pointer",
        whiteSpace: "nowrap",
        transition: "all 0.15s ease",
      }}
    >
      {label}
    </button>
  );
}