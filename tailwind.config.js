/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"]
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(255,255,255,0.1), 0 10px 40px rgba(59,130,246,0.25)",
        soft: "0 12px 50px rgba(15, 23, 42, 0.45)"
      },
      backgroundImage: {
        "hero-grid":
          "radial-gradient(circle at 1px 1px, rgba(148,163,184,0.08) 1px, transparent 0)"
      }
    }
  },
  plugins: []
};
