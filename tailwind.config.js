/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        midnight: "#11172B",
        indigo: "#20223D",
        rose: "#C89CA9",
        blush: "#E8C7CD",
        champagne: "#D8BD91",
        ivory: "#F7F0E8",
        lavender: "#B9AFCB",
        // soft cool grey used for secondary body text on dark backgrounds
        silver: "#C8CBD6",
      },
      fontFamily: {
        // Playfair Display — a high-contrast serif that stays legible on
        // dark backgrounds even at small sizes (Cormorant was too thin)
        serif: ['"Playfair Display"', "Georgia", "serif"],
        // Plus Jakarta Sans — a geometric sans with a tall x-height, far
        // easier to read than DM Sans at 10-14px
        sans: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
        // Caveat — a legible handwriting face (Allura was too thin)
        hand: ['"Caveat"', "cursive"],
      },
      transitionTimingFunction: {
        cinematic: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};
