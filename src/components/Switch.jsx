import { useState } from "react";
import { colors } from "../tokens";

export default function Switch({ checked, defaultChecked = false, disabled = false, onChange }) {
  const [internal, setInternal] = useState(defaultChecked);
  const isOn = checked !== undefined ? checked : internal;

  const track = disabled ? colors.surface.disabled : isOn ? colors.brand.primary : colors.border.default;

  const toggle = () => {
    if (disabled) return;
    const next = !isOn;
    if (checked === undefined) setInternal(next);
    onChange?.(next);
  };

  return (
    <button
      onClick={toggle}
      disabled={disabled}
      style={{
        width: "44px", height: "24px", borderRadius: "999px", border: "none", padding: 0,
        position: "relative", backgroundColor: track,
        cursor: disabled ? "not-allowed" : "pointer",
        transition: "background-color 0.2s ease", opacity: disabled ? 0.7 : 1,
      }}
    >
      <span style={{
        position: "absolute", top: "2px", left: isOn ? "22px" : "2px",
        width: "20px", height: "20px", borderRadius: "50%", backgroundColor: "#fff",
        boxShadow: "0 1px 2px rgba(0,0,0,0.2)", transition: "left 0.2s ease",
      }} />
    </button>
  );
}