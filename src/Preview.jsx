import { useState } from "react";
import App from "./App.jsx";
import HomePage from "./pages/HomePage.jsx";
import SegmentedControl from "./components/SegmentedControl.jsx";
import { colors } from "./tokens.js";

export default function Preview() {
  const [view, setView] = useState("Showcase");

  return (
    <div>
      <div
        style={{
          position: "sticky",
          top: 0,
          zIndex: 10,
          display: "flex",
          justifyContent: "center",
          padding: "12px",
          backgroundColor: colors.surface.default,
          borderBottom: `1px solid ${colors.border.default}`,
        }}
      >
        <SegmentedControl
          options={["Showcase", "Sayfa"]}
          value={view}
          onChange={setView}
        />
      </div>

      {view === "Showcase" ? <App /> : <HomePage />}
    </div>
  );
}