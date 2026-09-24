import { useState } from "react";
import { colors } from "../tokens";

export default function SegmentedControl({ options = ["Left", "Right"], value, defaultValue, onChange }) {
  const [internal, setInternal] = useState(defaultValue ?? options[0]);
  const active = value !== undefined ? value : internal;

  const select = (opt) => {
    if (value === undefined) setInternal(opt);
    onChange?.(opt);
  };

  return (
    <div style={{ display: "inline-flex", gap: "4px", padding: "4px", backgroundColor: colors.surface.disabled, borderRadius: "999px" }}>
      {options.map((opt) => {
        const isActive = opt === active;
        return (
          <button
            key={opt}
            onClick={() => select(opt)}
            style={{
              border: "none", cursor: "pointer", padding: "9px 22px", borderRadius: "999px",
              fontFamily: "'Poppins', system-ui, sans-serif", fontSize: "14px", fontWeight: 500,
              backgroundColor: isActive ? colors.brand.primary : "transparent",
              color: isActive ? colors.text.onPrimary : colors.text.disabled,
              transition: "all 0.15s ease",
            }}
          >
            {opt}
          </button>
        );
      })}
    </div>
  );
}