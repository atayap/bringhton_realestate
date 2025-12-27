export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "brighton-dark": "#0F172A",   // navy gelap
        "brighton-gray": "#1E293B",   // slate
        "brighton-yellow": "#FACC15", // yellow utama
        "brighton-gold": "#EAB308",   // gold
        "brighton-light": "#F8FAFC",  // light background
      },
      animation: {
        fadeIn: "fadeIn 1s ease-out forwards",
        fadeInUp: "fadeInUp 1s ease-out forwards",
        bounce: "bounce 1.5s infinite",
        "pulse-glow": "pulseGlow 2s infinite",
      },
      keyframes: {
        fadeIn: {
          from: { opacity: 0 },
          to: { opacity: 1 },
        },
        fadeInUp: {
          from: { opacity: 0, transform: "translateY(20px)" },
          to: { opacity: 1, transform: "translateY(0)" },
        },
        pulseGlow: {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(250, 204, 21, 0.6)" },
          "50%": { boxShadow: "0 0 30px 10px rgba(250, 204, 21, 0.4)" },
        },
      },
    },
  },
  plugins: [],
};
