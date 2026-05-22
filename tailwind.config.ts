import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Plus Jakarta Sans", "sans-serif"],
      },
      keyframes: {
        float1: {
          "0%, 100%": { transform: "translateY(0px) rotate(var(--rotate))" },
          "50%": { transform: "translateY(-12px) rotate(var(--rotate))" },
        },
        float2: {
          "0%, 100%": { transform: "translateY(0px) rotate(var(--rotate))" },
          "50%": { transform: "translateY(-8px) rotate(var(--rotate))" },
        },
        float3: {
          "0%, 100%": { transform: "translateY(0px) rotate(var(--rotate))" },
          "50%": { transform: "translateY(-14px) rotate(var(--rotate))" },
        },
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        blobPulse: {
          "0%, 100%": { transform: "scale(1) translate(0,0)" },
          "33%": { transform: "scale(1.08) translate(10px,-10px)" },
          "66%": { transform: "scale(0.95) translate(-8px,8px)" },
        },
      },
      animation: {
        float1: "float1 4s ease-in-out infinite",
        float2: "float2 5s ease-in-out infinite 0.5s",
        float3: "float3 4.5s ease-in-out infinite 1s",
        float4: "float1 6s ease-in-out infinite 1.5s",
        float5: "float2 5.5s ease-in-out infinite 0.8s",
        fadeInUp: "fadeInUp 0.7s ease-out forwards",
        blobPulse: "blobPulse 8s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
