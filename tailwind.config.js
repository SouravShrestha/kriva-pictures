/** @type {import('tailwindcss').Config} */

module.exports = {
  darkMode: 'class',
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        mainBg: 'var(--color-mainBg)',
        borderColor: 'var(--color-borderColor)',
        borderLight: 'var(--color-borderLight)',
        mainText: 'var(--color-mainText)',
        secondaryText: 'var(--color-secondaryText)',
        colorSecondary: 'var(--color-colorSecondary)',
        colorSecondaryDark: 'var(--color-colorSecondaryDark)',
        blurOverlay: 'var(--color-blurOverlay)',
        input: 'var(--color-input)',
        cardBg: 'var(--color-cardBg)',
        btnBg: 'var(--color-btnBg)',
        btnText: 'var(--color-btnText)',
      },
      fontFamily: {
        meysha: ['Meysha', 'serif'],
        barlow: ['Barlow', 'sans-serif'],
        ttjenevers: ['TT Jenevers', 'serif'],
        almarai: ['Almarai', 'sans-serif'],
        ubermove: ['Ubermove', 'sans-serif'],
      },
      borderWidth: {
        '1.5': '1.45px',
      },
      screens: {
        sm: "480px",
        rg: "660px",
        md: "768px",
        mdl: "840px",
        mdxl: "880px",
        lg: "1024px",
        xl: "1280px",
        "1.5xl": "1440px",
        "2xl": "1536px",
      },
    },
  },
  plugins: [],
};
