import localFont from "next/font/local";

export const display = localFont({
  src: [
    {
      path: "../node_modules/@fontsource-variable/lora/files/lora-latin-wght-normal.woff2",
      weight: "400 700",
      style: "normal",
    },
    {
      path: "../node_modules/@fontsource-variable/lora/files/lora-latin-wght-italic.woff2",
      weight: "400 700",
      style: "italic",
    },
  ],
  variable: "--font-display-family",
  display: "swap",
});

export const sans = localFont({
  src: "../node_modules/@fontsource-variable/outfit/files/outfit-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-sans-family",
  display: "swap",
});
