import type { Config } from "tailwindcss";
const config: Config = { content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"], theme: { extend: { colors: { forest: "#344C3A", cream: "#F5F0E7", terracotta: "#D68B55", sage: "#65705F" }, fontFamily: { display: ["Georgia", "serif"] } } }, plugins: [] };
export default config;
