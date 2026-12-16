import type { Config } from "tailwindcss";

export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./constants/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0C0E13",
        surface: "#12151B",
        well: "#0F1117",
        chip: "#171A22",
        line: "#262A33",
        rim: "#2A2E38",
        edge: "#2F3440",
        faint: "#3A3F4B",
        ghost: "#6E7280",
        dim: "#8A8D98",
        muted: "#A3A5AE",
        soft: "#C9C8C4",
        paper: "#EDEBE6",
        accent: "#7C93FF",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-space-grotesk)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "ui-monospace", "monospace"],
      },
      maxWidth: {
        page: "1120px",
      },
    },
  },
  plugins: [],
} satisfies Config;
