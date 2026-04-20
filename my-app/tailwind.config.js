/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./App.tsx", "./app/**/*.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "surface-road": "var(--surface-road)",
        "surface-frame": "var(--surface-frame)",
        "surface-dashboard": "var(--surface-dashboard)",
        "surface-gauge": "var(--surface-gauge)",
        active: "var(--color-active)",
        muted: "var(--color-muted)",
        "on-surface": "var(--on-surface)",
      },
    },
  },
  plugins: [],
};
