import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        // Politie huisstijl
        police: {
          blue: "#003366",
          lightblue: "#0066CC",
          green: "#28A745",
          orange: "#FF9900",
          red: "#DC3545"
        },
        primary: {
          DEFAULT: "#003366",
          foreground: "#FFFFFF"
        },
        secondary: {
          DEFAULT: "#F1F5F9",
          foreground: "#003366"
        },
        muted: {
          DEFAULT: "#F1F5F9",
          foreground: "#64748B"
        },
        accent: {
          DEFAULT: "#0066CC",
          foreground: "#FFFFFF"
        },
        destructive: {
          DEFAULT: "#DC3545",
          foreground: "#FFFFFF"
        },
        success: {
          DEFAULT: "#28A745",
          foreground: "#FFFFFF"
        },
        warning: {
          DEFAULT: "#FF9900",
          foreground: "#003366"
        },
        card: {
          DEFAULT: "#FFFFFF",
          foreground: "#0F172A"
        }
      },
      borderRadius: {
        lg: "0.5rem",
        md: "0.375rem",
        sm: "0.25rem"
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Segoe UI", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: [require("tailwindcss-animate")]
};

export default config;
