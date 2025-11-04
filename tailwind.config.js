/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ["./app/**/*.{ts,tsx,js,jsx}", "./components/**/*.{ts,tsx,js,jsx}"],
  theme: { extend: { colors: { accent: "#2563eb", primary: "#0f172a" }, fontFamily: { sans: ["Inter","Poppins","ui-sans-serif","system-ui"] } } },
  plugins: [],
};
