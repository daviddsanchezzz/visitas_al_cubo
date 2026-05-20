/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        sand: "#f2eadf",
        ivory: "#f8f5ee",
        wood: "#c59a6c",
        walnut: "#4b2f24",
        espresso: "#1f1712",
        ember: "#b66b2f"
      },
      fontFamily: {
        heading: ["'Sora'", "system-ui", "sans-serif"],
        body: ["'Manrope'", "system-ui", "sans-serif"]
      },
      boxShadow: {
        soft: "0 16px 40px rgba(31, 23, 18, 0.08)",
        card: "0 14px 30px rgba(31, 23, 18, 0.12)"
      },
      backgroundImage: {
        grain:
          "radial-gradient(circle at 10% 10%, rgba(197,154,108,0.08), transparent 42%), radial-gradient(circle at 85% 15%, rgba(75,47,36,0.06), transparent 35%), radial-gradient(circle at 60% 85%, rgba(182,107,47,0.09), transparent 45%)"
      }
    }
  },
  plugins: []
};
