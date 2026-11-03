import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { bg: "#101010", surface: "#181818", surface2: "#202020", line: "rgba(255,255,255,.1)", ink: "#F4F1EA", mute: "#A9A9A2", accent: "#2EE6A6" },
    fontFamily: { sans: ["var(--font-ar)", "Tahoma", "Arial", "sans-serif"] },
  } },
  plugins: [],
};
export default config;
