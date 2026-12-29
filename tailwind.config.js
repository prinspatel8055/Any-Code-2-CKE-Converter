/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "Segoe UI", "sans-serif"],
        mono: ["JetBrains Mono", "SFMono-Regular", "Consolas", "monospace"]
      },
      boxShadow: {
        premium: "0 24px 80px rgba(15, 23, 42, 0.14)",
        panel: "0 16px 48px rgba(15, 23, 42, 0.12)",
        glow: "0 0 0 1px rgba(20, 184, 166, 0.20), 0 18px 50px rgba(20, 184, 166, 0.16)"
      },
      animation: {
        "slow-pulse": "slowPulse 3.8s ease-in-out infinite",
        shimmer: "shimmer 1.6s linear infinite"
      },
      keyframes: {
        slowPulse: {
          "0%, 100%": { opacity: "0.72" },
          "50%": { opacity: "1" }
        },
        shimmer: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" }
        }
      }
    }
  },
  plugins: []
};
