/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        hsb: {
          primary: "#865022",
          "primary-dark": "#6d3f1a",
          "primary-light": "#9A6C42",
          accent: "#A27A48",
          "accent-dark": "#8A6338",
          "accent-light": "#C4A574",
          dark: "#24302c",
          text: "#2c3531",
          muted: "#5f6b66",
          cream: "#f6f1e8",
          sand: "#ebe3d4",
          border: "#ddd5ca",
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', "Georgia", "serif"],
        body: ['"Source Sans 3"', "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
