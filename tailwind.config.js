/** @type {import('tailwindcss').Config} */
import forms from '@tailwindcss/forms';
import containerQueries from '@tailwindcss/container-queries';

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "on-primary-fixed": "#1a1c1f",
        "on-tertiary": "#ffffff",
        "tertiary": "#000000",
        "primary-fixed-dim": "#c6c6ca",
        "on-primary-container": "#838487",
        "on-secondary-container": "#efefff",
        "secondary": "#0040e0",
        "surface-bright": "#f8f9ff",
        "error-container": "#ffdad6",
        "on-tertiary-fixed-variant": "#43474d",
        "secondary-container": "#2e5bff",
        "on-background": "#0b1c30",
        "on-tertiary-fixed": "#181c21",
        "tertiary-fixed-dim": "#c3c6ce",
        "on-surface": "#0b1c30",
        "primary-fixed": "#e2e2e6",
        "on-surface-variant": "#45474a",
        "tertiary-fixed": "#dfe2ea",
        "on-error-container": "#93000a",
        "surface-tint": "#5d5e62",
        "surface-variant": "#d3e4fe",
        "surface-container": "#e5eeff",
        "inverse-primary": "#c6c6ca",
        "surface-container-highest": "#d3e4fe",
        "inverse-on-surface": "#eaf1ff",
        "surface-container-low": "#eff4ff",
        "outline-variant": "#c6c6ca",
        "surface-container-lowest": "#ffffff",
        "on-secondary-fixed-variant": "#0035be",
        "primary-container": "#1a1c1f",
        "error": "#ba1a1a",
        "secondary-fixed-dim": "#b8c3ff",
        "on-secondary": "#ffffff",
        "surface": "#f8f9ff",
        "on-secondary-fixed": "#001356",
        "on-primary-fixed-variant": "#45474a",
        "inverse-surface": "#213145",
        "surface-dim": "#cbdbf5",
        "on-error": "#ffffff",
        "surface-container-high": "#dce9ff",
        "primary": "#000000",
        "on-tertiary-container": "#80848b",
        "outline": "#76777b",
        "tertiary-container": "#181c21",
        "on-primary": "#ffffff",
        "background": "#f8f9ff",
        "secondary-fixed": "#dde1ff"
      },
      borderRadius: {
        "sm": "0.125rem",
        "DEFAULT": "0.25rem",
        "md": "0.375rem",
        "lg": "0.5rem",
        "xl": "0.75rem",
        "full": "9999px"
      },
      spacing: {
        "base": "8px",
        "margin-mobile": "24px",
        "section-gap-mobile": "80px",
        "section-gap-desktop": "160px",
        "gutter": "32px",
        "container-max": "1200px"
      },
      fontFamily: {
        sans: ["Manrope", '"Pretendard Variable"', "Pretendard", "-apple-system", "BlinkMacSystemFont", "system-ui", "sans-serif"],
        "headline-lg-mobile": ["Manrope", '"Pretendard Variable"', "Pretendard", "sans-serif"],
        "display-lg-mobile": ["Manrope", '"Pretendard Variable"', "Pretendard", "sans-serif"],
        "display-lg": ["Manrope", '"Pretendard Variable"', "Pretendard", "sans-serif"],
        "body-lg": ["Manrope", '"Pretendard Variable"', "Pretendard", "sans-serif"],
        "headline-md": ["Manrope", '"Pretendard Variable"', "Pretendard", "sans-serif"],
        "label-md": ["Manrope", '"Pretendard Variable"', "Pretendard", "sans-serif"],
        "body-md": ["Manrope", '"Pretendard Variable"', "Pretendard", "sans-serif"],
        "headline-lg": ["Manrope", '"Pretendard Variable"', "Pretendard", "sans-serif"]
      },
      fontSize: {
        "headline-lg-mobile": ["32px", { lineHeight: "1.2", fontWeight: "700" }],
        "display-lg-mobile": ["48px", { lineHeight: "1.15", letterSpacing: "-0.03em", fontWeight: "800" }],
        "display-lg": ["72px", { lineHeight: "1.1", letterSpacing: "-0.04em", fontWeight: "800" }],
        "body-lg": ["18px", { lineHeight: "1.6", fontWeight: "400" }],
        "headline-md": ["24px", { lineHeight: "1.4", fontWeight: "600" }],
        "label-md": ["14px", { lineHeight: "1.0", letterSpacing: "0.05em", fontWeight: "600" }],
        "body-md": ["16px", { lineHeight: "1.6", fontWeight: "400" }],
        "headline-lg": ["40px", { lineHeight: "1.2", letterSpacing: "-0.02em", fontWeight: "700" }]
      },
      animation: {
        fadeIn: "fadeIn 0.2s ease-out forwards",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(-10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        }
      }
    },
  },
  plugins: [forms, containerQueries],
}
