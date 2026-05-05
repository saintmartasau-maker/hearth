import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        cream: {
          50: "#FDF9F2",
          100: "#FAF3E7",
          200: "#F4E8D1",
          300: "#EBD9B6",
        },
        terracotta: {
          50: "#FBEFE8",
          100: "#F4D7C7",
          300: "#E2A685",
          500: "#C97A4F",
          600: "#B5613A",
          700: "#8F4828",
          900: "#5C2D18",
        },
        sage: {
          100: "#E5EBE0",
          300: "#B5C2A8",
          500: "#7A8A6B",
          700: "#566249",
        },
        ink: {
          900: "#2A1F18",
          700: "#4A3A2E",
          500: "#7A6A5C",
        },
        butter: "#F5C97B",
        rose: "#D88B8B",
      },
      fontFamily: {
        display: ["Fraunces", "Georgia", "serif"],
        body: ["'DM Sans'", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      borderRadius: {
        soft: "14px",
        pillow: "22px",
      },
      boxShadow: {
        soft: "0 1px 2px rgba(92, 45, 24, 0.04), 0 4px 16px rgba(92, 45, 24, 0.06)",
        warm: "0 2px 4px rgba(92, 45, 24, 0.06), 0 12px 32px rgba(92, 45, 24, 0.08)",
      },
    },
  },
  plugins: [],
};

export default config;
