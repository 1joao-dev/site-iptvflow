import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: { colors: { flow: { ink: "#070a12", panel: "#101726", cyan: "#45e5ff", blue: "#477bff", lime: "#b8ff6a" } } } },
  plugins: [],
};
export default config;
