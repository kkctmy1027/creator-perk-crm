import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#232323",
        paper: "#fffdfa",
        mist: "#f5efe6",
        line: "#ded8cf",
        rose: "#c84f6a",
        teal: "#217f83",
        gold: "#aa7627",
        plum: "#6b4a7d"
      },
      boxShadow: {
        soft: "0 18px 45px rgba(67, 52, 41, 0.12)"
      }
    }
  },
  plugins: []
};

export default config;

