/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0B0A09",
          soft: "#14110F",
        },
        surface: {
          DEFAULT: "#1A1714",
          2: "#211D19",
        },
        line: "#2A2520",
        cream: {
          DEFAULT: "#F4EFE6",
          muted: "#A89F8F",
        },
        gold: {
          DEFAULT: "#C9A227",
          soft: "#DCBB5C",
          deep: "#9C7C18",
        },
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-montserrat)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        widest: "0.25em",
        ultra: "0.4em",
      },
      maxWidth: {
        content: "1240px",
      },
      transitionTimingFunction: {
        lux: "cubic-bezier(0.22, 0.61, 0.36, 1)",
      },
      keyframes: {
        "slow-zoom": {
          "0%": { transform: "scale(1.05)" },
          "100%": { transform: "scale(1.16)" },
        },
        "fade-down": {
          "0%": { opacity: "0", transform: "translateY(-8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "slow-zoom": "slow-zoom 18s ease-out forwards",
        "fade-down": "fade-down 0.5s ease-out both",
      },
    },
  },
  plugins: [],
};
