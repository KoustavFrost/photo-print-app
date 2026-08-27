import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Base canvas behind the glass
        canvas: "#EEF1FA",
        ink: "#1B2033",
        inkSoft: "#565D77",
        inkFaint: "#8189A3",
        // Primary accent (glass tint + solid buttons)
        teal: "#0FB3A6",
        tealDark: "#0A7F76",
        amber: "#C98A1F",
        // Ambient background blobs (used only in the atmosphere layer)
        blobViolet: "#8B7FF0",
        blobAqua: "#29C5D8",
        blobCoral: "#FF9C8A",
        line: "rgba(27, 32, 51, 0.10)",
      },
      fontFamily: {
        display: [
          "-apple-system",
          "BlinkMacSystemFont",
          "SF Pro Display",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
        body: [
          "-apple-system",
          "BlinkMacSystemFont",
          "SF Pro Text",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
        mono: [
          "ui-monospace",
          "SF Mono",
          "SFMono-Regular",
          "Menlo",
          "Consolas",
          "Liberation Mono",
          "monospace",
        ],
      },
      boxShadow: {
        glass: "0 8px 32px rgba(27, 32, 51, 0.10), inset 0 1px 0 rgba(255,255,255,0.55)",
        glassLg: "0 20px 60px rgba(27, 32, 51, 0.16), inset 0 1px 0 rgba(255,255,255,0.6)",
        glassBtn: "0 6px 20px rgba(15, 179, 166, 0.35), inset 0 1px 0 rgba(255,255,255,0.5)",
        glassBtnHover: "0 10px 28px rgba(15, 179, 166, 0.45), inset 0 1px 0 rgba(255,255,255,0.6)",
      },
      keyframes: {
        drift1: {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "50%": { transform: "translate(4%, 6%) scale(1.08)" },
        },
        drift2: {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "50%": { transform: "translate(-5%, 4%) scale(1.05)" },
        },
        drift3: {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "50%": { transform: "translate(3%, -5%) scale(1.1)" },
        },
      },
      animation: {
        drift1: "drift1 22s ease-in-out infinite",
        drift2: "drift2 26s ease-in-out infinite",
        drift3: "drift3 30s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
