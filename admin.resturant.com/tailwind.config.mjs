/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      keyframes: {
        bounce: {
          "0%, 100%": { transform: "translateY(-10px)" },
          "50%": { transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: 0 },
          "100%": { opacity: 1 },
        },
        stretch: {
          "0%": { transform: "scale(0.5)", backgroundColor: "#aaaaaa" },
          "50%": { backgroundColor: "#cccccc" },
          "100%": { transform: "scale(1)", backgroundColor: "#ffffff" },
        },
      },
      animation: {
        stretch: "stretch 0.5s ease-out infinite alternate",
        bounce: "bounce 1s ease infinite",
        fadeIn: "fadeIn 1.5s ease-out",
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
    },
  },
  plugins: [],
};
