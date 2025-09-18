/** @type {import('tailwindcss').Config} */
export default {
    darkMode: 'class', // <-- important
content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
    theme: {
    extend: {
        fontFamily: {
        nunito: ["Nunito", "sans-serif"], // custom font
      },
    },
  },
  plugins: [require("daisyui")],
}

