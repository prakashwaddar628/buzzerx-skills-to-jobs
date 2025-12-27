import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          cream: "#F7EFE7",    // Backgrounds
          tan: "#D1B18B",      // Accents/Borders
          teal: "#729BA3",     // Primary Buttons/Icons
          blue: "#2E5A74",     // Headings
          navy: "#1B3A4B",     // Dark Backgrounds/Footer
        },
      },
      fontFamily: {
        sans: ['"Inter"', 'sans-serif'], // Ensure you have Inter or similar loaded in layout
      },
    },
  },
  plugins: [],
};
export default config;