import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#09080D",
        panel: "#111016",
        violet: "#8B3DFF",
        magenta: "#C62BD3",
        champagne: "#D8BD8A",
        ivory: "#F7F2EA",
      },
      boxShadow: {
        glow: "0 0 46px rgba(139,61,255,.20)",
      },
      backgroundImage: {
        "hero-radial": "radial-gradient(circle at 72% 32%, rgba(139,61,255,.20), transparent 34%)",
      },
    },
  },
  plugins: [],
};

export default config;
