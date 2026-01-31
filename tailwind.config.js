// tailwind.config.js
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#1a3b8e",
          primaryHover: "#153075",

          footer: "#1a1f4b",
          accent: "#fdd835",
        },

        surface: {
          base: "#ffffff",
          soft: "#f9fafb",
          dark: "#0f172a",
        },

        text: {
          primary: "#000000",
          secondary: "#4b5563",
          muted: "#6b7280",

          inverted: "#ffffff",
          invertedMuted: "rgba(255,255,255,0.7)",
        },

        border: {
          soft: "#e5e7eb",
          accent: "#fdd835",
          invertedSoft: "rgba(255,255,255,0.2)",
          // inside theme.extend.colors
          footerText: {
            primary: "#000000", // almost white
            secondary: "rgba(0, 0, 0, 0.75)",
            muted: "rgba(0, 0, 0, 0.55)",
          },
        },
      },
    },
  },
  plugins: [],
};
