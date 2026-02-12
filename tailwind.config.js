/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      fontFamily: {
        mono: ["SpaceMono"],
        system: ["System"], // Will use platform defaults
        "helvetica-display-now": ["HelveticaDisplayNow-Medium"],
        serif: ["serif"],
        "sans-serif": ["sans-serif"],
        cursive: ["cursive"],
        fantasy: ["fantasy"],
      },
      fontSize: {
        // Native mobile-optimized font sizes
        caption: ["12px", { lineHeight: "16px" }], // iOS: Caption, Android: Caption
        footnote: ["13px", { lineHeight: "18px" }], // iOS: Footnote
        subhead: ["15px", { lineHeight: "20px" }], // iOS: Subheadline
        body: ["17px", { lineHeight: "22px" }], // iOS: Body (primary), Android: Body 1
        callout: ["16px", { lineHeight: "21px" }], // iOS: Callout, Android: Body 2
        headline: ["17px", { lineHeight: "22px", fontWeight: "600" }], // iOS: Headline
        title3: ["20px", { lineHeight: "25px", fontWeight: "400" }], // iOS: Title 3
        title2: ["22px", { lineHeight: "28px", fontWeight: "700" }], // iOS: Title 2
        title1: ["28px", { lineHeight: "34px", fontWeight: "700" }], // iOS: Title 1
        "large-title": ["34px", { lineHeight: "41px", fontWeight: "700" }], // iOS: Large Title
        // Keep some standard sizes for compatibility
        xs: ["12px", { lineHeight: "16px" }],
        sm: ["14px", { lineHeight: "20px" }],
        base: ["17px", { lineHeight: "22px" }], // Updated to native standard
        lg: ["20px", { lineHeight: "25px" }], // Updated to native standard
        xl: ["22px", { lineHeight: "28px" }], // Updated to native standard
        "2xl": ["28px", { lineHeight: "34px" }],
        "3xl": ["34px", { lineHeight: "41px" }],
      },
    },
  },
  plugins: [],
};
