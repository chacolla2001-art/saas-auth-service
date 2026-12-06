import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: {
      colors: {
        brand: {
          50: "#f7f0f3",
          100: "#eedfe4",
          200: "#ddbfca",
          300: "#c795a7",
          400: "#b06b83",
          500: "#9d4765",
          600: "#8E2B4E",
          700: "#792644",
          800: "#64213b",
          900: "#501c32",
          950: "#3a1728",
        },
      },
    } },
  plugins: [],
};
export default config;
