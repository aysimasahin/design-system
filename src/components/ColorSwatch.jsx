import { colors } from "../tokens";

export default function ColorSwatch({ color, selected = false, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        width: "32px", height: "32px", borderRadius: "50%", backgroundColor: color,
        cursor: "pointer", padding: 0, outline: "none",
        border: `1px solid ${colors.border.default}`,
        boxShadow: selected ? `0 0 0 2px #fff, 0 0 0 4px ${colors.brand.primary}` : "none",
      }}
    />
  );
}