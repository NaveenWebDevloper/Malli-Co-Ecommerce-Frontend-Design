/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#FFFFFF",
        secondary: "#F7F5F2", // warm off-white
        accent: "#541212", // deep burgundy/maroon (matches Haqiqat)
        terracotta: "#C8502B", // terracotta accent
        "neutral-dark": "#1A1A1A", // primary text
        "neutral-muted": "#5A5A5A", // secondary text
        "border-warm": "#E8E4DF", // dividers and borders
        "hover-dark": "#2D2D2D",
        success: "#3D7A5A",
        error: "#B33A3A",
      },
      fontFamily: {
        serif: ["'Playfair Display'", "serif"],
        sans: ["'DM Sans'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      boxShadow: {
        warm: "0 4px 24px rgba(26, 26, 26, 0.06)",
      },
      borderRadius: {
        'card': '24px',
        'button': '9999px', // pill-shaped buttons
        'input': '14px', // elegant rounded inputs
      },
      spacing: {
        '80': '80px',
        '120': '120px',
      }
    },
  },
  plugins: [],
}
