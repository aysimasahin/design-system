export default function Button({ label, variant = "primary" }) {
  const styles = {
    primary: { backgroundColor: "#4f46e5", color: "white", border: "none" },
    secondary: { backgroundColor: "white", color: "#4f46e5", border: "1px solid #4f46e5" },
  };

  return (
    <button
      style={{
        padding: "10px 20px",
        borderRadius: "8px",
        cursor: "pointer",
        ...styles[variant],
      }}
    >
      {label}
    </button>
  );
}