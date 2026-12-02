import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Extracted from WESTTRON Logo & Engineering Standards
        primary: "#0A2E5C",      // Deep Engineering Blue
        accent: "#D32F2F",       // Safety Red
        success: "#16A34A",      // Verified Permit Green
        neutral: {
          dark: "#1E293B",       // Body text
          light: "#F8FAFC",      // Backgrounds
        },
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        heading: ["Plus Jakarta Sans", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"], // Permit numbers, specs
      },
      spacing: {
        "safe-bottom": "env(safe-area-inset-bottom)",
        "nav-height": "64px",   // Bottom nav height
      },
      screens: {
        xs: "375px",             // iPhone SE / Small Android
        sm: "390px",             // Standard phones (Infinix X689F)
        md: "768px",             // Tablets
        lg: "1024px",            // Desktop
      },
    },
  },
  plugins: [require("tailwindcss-safe-area")],
};
export default config;