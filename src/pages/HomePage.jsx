import { colors, typography } from "../tokens";
import Button from "../components/Button";

export default function HomePage() {
  return (
    <div style={{ fontFamily: typography.fontFamily, backgroundColor: colors.surface.default, color: colors.text.default, minHeight: "100vh" }}>
      {/* İletişim / CTA — Figma'daki bölüm, design system'den besleniyor */}
      <section
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "32px",
          maxWidth: "1440px",
          margin: "0 auto",
          padding: "48px 40px",
        }}
      >
        <div>
          <h2 style={{ fontSize: "24px", fontWeight: 700, letterSpacing: "-0.5px", margin: 0 }}>
            Bir Fiat Danışmanına Ulaşın
          </h2>
          <p style={{ fontSize: "16px", fontWeight: 400, color: "#555555", margin: "8px 0 0" }}>
            Hafta içi 09:00–18:00 arasında destek alın.
          </p>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
          <Button label="BİZE ULAŞIN" variant="secondary" size="lg" />
          <Button label="TEST SÜRÜŞÜ REZERVE ET" variant="primary" size="lg" />
          <Button label="BAYİİ BUL" variant="secondary" size="lg" />
        </div>
      </section>
    </div>
  );
}