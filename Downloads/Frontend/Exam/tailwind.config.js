module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#f0f9ff",
          100: "#e0f2fe",
          500: "#0ea5e9",
          600: "#0284c7",
          700: "#0369a1",
          900: "#082f49",
        },
        success: {
          100: "#dcfce7",
          500: "#22c55e",
          600: "#16a34a",
        },
        warning: {
          100: "#fef3c7",
          500: "#f59e0b",
        },
        danger: {
          100: "#fee2e2",
          500: "#ef4444",
        },
      },
      spacing: {
        safe: "max(1rem, env(safe-area-inset-bottom))",
      },
    },
  },
  plugins: [],
}
