export const colors = {
  brand: {
    primary: "#084DA0",
    primaryHover: "#063C7D",
    primaryPressed: "#052F63",
    tint50: "#EFF5FC",
    tint100: "#DCEBF9",
  },
  text: {
    onPrimary: "#FFFFFF",
    default: "#111827",
    disabled: "#9CA3AF",
  },
  surface: {
    default: "#FFFFFF",
    subtle: "#F9FAFB",
    muted: "#F3F4F6",
    disabled: "#E5E7EB",
  },
  border: {
    default: "#D1D5DB",
    disabled: "#E5E7EB",
  },
};
export const radius = {
  lg: "12px",
  md: "10px",
  sm: "8px",
};

export const typography = {
  fontFamily: "'Poppins', system-ui, sans-serif",
  scale: [
    { name: "Display", role: "Hero başlık",        mobile: 40, web: 96, weight: 700, line: 1.1 },
    { name: "H1",      role: "Büyük bölüm başlığı", mobile: 34, web: 64, weight: 700, line: 1.15 },
    { name: "H2",      role: "Bölüm başlığı",       mobile: 26, web: 48, weight: 600, line: 1.15 },
    { name: "H3",      role: "Alt başlık",          mobile: 20, web: 32, weight: 600, line: 1.2 },
    { name: "H4",      role: "Kart başlığı",        mobile: 18, web: 24, weight: 600, line: 1.25 },
    { name: "Stat",    role: "Büyük sayı",          mobile: 20, web: 32, weight: 700, line: 1.25 },
    { name: "Body L",  role: "Büyük gövde",         mobile: 16, web: 20, weight: 400, line: 1.6 },
    { name: "Body",    role: "Gövde metni",         mobile: 14, web: 16, weight: 400, line: 1.6 },
    { name: "Label",   role: "Buton / etiket",      mobile: 13, web: 16, weight: 600, line: 1.5 },
    { name: "Caption", role: "Dipnot / küçük",      mobile: 11, web: 13, weight: 400, line: 1.5 },
  ],
};
export const spacing = {
  xs: "4px",
  sm: "8px",
  md: "12px",
  lg: "16px",   // en sık kart içi boşluk
  xl: "24px",   // web grid gutter
  "2xl": "32px",
  "3xl": "40px",
  "4xl": "48px",
  "5xl": "64px",
  "6xl": "80px", // web sayfa kenar payı
};

export const layout = {
  container: { mobile: "100%", web: "1440px" },
  section:   { mobile: "48px", web: "64px" },   // bölüm dikey padding
  grid: {
    mobile: { columns: 4,  margin: "16px", gutter: "16px" },
    web:    { columns: 12, margin: "80px", gutter: "24px" },
  },
};