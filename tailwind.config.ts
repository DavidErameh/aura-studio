import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        aura: {
          taupe: "#EAE5DB",
          cream: "#F5F2EB",
          sand: "#ECE7DF",
          charcoal: "#23201D",
          dark: "#181614",
          brass: "#B89774",
          muted: "#78726A",
        },
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Cormorant Garamond", "Georgia", "serif"],
        sans: ["var(--font-jakarta)", "Plus Jakarta Sans", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        widest: "0.25em",
        mega: "0.35em",
      },
    },
  },
  plugins: [],
};

export default config;
