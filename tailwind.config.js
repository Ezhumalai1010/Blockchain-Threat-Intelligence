/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0B0F1A",
        card: "#121826",
        primary: {
          DEFAULT: "#00C2FF",
          dark: "#0099CC",
          light: "#33CEFF",
        },
        warning: "#F59E0B",
        danger: "#EF4444",
        success: "#10B981",
        risk: {
          low: "#10B981",
          medium: "#F59E0B",
          high: "#EF4444",
          critical: "#7F1D1D",
        },
        border: "rgba(255, 255, 255, 0.1)",
      },
      backgroundImage: {
        'glass': 'linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.01) 100%)',
      },
      boxShadow: {
        'neon': '0 0 15px rgba(0, 194, 255, 0.3)',
        'neon-strong': '0 0 25px rgba(0, 194, 255, 0.5)',
      }
    },
  },
  plugins: [],
}
