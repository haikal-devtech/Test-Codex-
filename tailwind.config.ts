import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0A0A0F",
        night: "#111118",
        panel: "#1A1A24",
        line: "#2A2A3A",
        gold: {
          50: "#FFF8E1",
          100: "#FBE7A0",
          400: "#D4A017",
          500: "#B9850A",
          700: "#705006"
        },
        signal: {
          green: "#31D07D",
          cyan: "#33C5D8",
          red: "#EF4444"
        }
      },
      boxShadow: {
        gold: "0 0 24px rgba(212, 160, 23, 0.36)",
        panel: "0 20px 80px rgba(0, 0, 0, 0.35)"
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Sora", "Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      backgroundImage: {
        "radial-gold": "radial-gradient(circle at 50% 0%, rgba(212,160,23,0.22), transparent 32rem)",
        "gold-line": "linear-gradient(135deg, #FFF2B0 0%, #D4A017 45%, #705006 100%)"
      }
    }
  },
  plugins: []
};

export default config;
