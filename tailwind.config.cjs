// tailwind.config.cjs
/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}"],
  theme: {
    extend: {
      // Mapeo de Variables CSS a Nombres de Colores de Tailwind
      colors: {
        primary: "rgb(var(--color-primary) / <alpha-value>)",
        secondary: "rgb(var(--color-secondary) / <alpha-value>)",
        coffee: "rgb(var(--clr-coffee) / <alpha-value>)",
        "coffee-light": "rgb(var(--clr-coffee-light) / <alpha-value>)",
        "coffee-dark": "rgb(var(--clr-coffee-dark) / <alpha-value>)",
        "bg-base": "rgb(var(--color-bg) / <alpha-value>)",
        "text-base": "rgb(var(--color-text) / <alpha-value>)",
        "sidebar-dark": "rgb(var(--clr-sidebar-dark) / <alpha-value>)",
        "sidebar-text": "rgb(var(--clr-sidebar-text) / <alpha-value>)",
      },
    },
  },
  plugins: [],
};
