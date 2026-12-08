/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Source Serif 4"', "Georgia", "Cambria", '"Times New Roman"', "serif"],
      },
      colors: {
        paper: "#fbfaf7",
        ink: {
          DEFAULT: "#26241f",
          soft: "#55524b",
          faint: "#6f6b62",
        },
        rule: "#e4e0d6",
        accent: {
          DEFAULT: "#7a3b2e",
          hover: "#5c2a20",
        },
      },
      maxWidth: {
        column: "34rem",
      },
      typography: ({ theme }) => ({
        page: {
          css: {
            "--tw-prose-body": theme("colors.ink.DEFAULT"),
            "--tw-prose-headings": theme("colors.ink.DEFAULT"),
            "--tw-prose-links": theme("colors.accent.DEFAULT"),
            "--tw-prose-bold": theme("colors.ink.DEFAULT"),
            "--tw-prose-quotes": theme("colors.ink.soft"),
            "--tw-prose-quote-borders": theme("colors.rule"),
            "--tw-prose-counters": theme("colors.ink.faint"),
            "--tw-prose-bullets": theme("colors.ink.faint"),
            "--tw-prose-hr": theme("colors.rule"),
            "--tw-prose-code": theme("colors.ink.DEFAULT"),
            "--tw-prose-pre-bg": "#f1eee7",
            "--tw-prose-pre-code": theme("colors.ink.DEFAULT"),
            "--tw-prose-th-borders": theme("colors.rule"),
            "--tw-prose-td-borders": theme("colors.rule"),
            a: {
              textDecorationThickness: "1px",
              textUnderlineOffset: "3px",
              fontWeight: "inherit",
            },
            "h2, h3": { fontWeight: "600", letterSpacing: "-0.01em" },
          },
        },
      }),
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
