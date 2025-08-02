import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./client/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'system-ui', 'sans-serif'],
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
        // CivicTrack Professional Color Palette
        civic: {
          blue: {
            50: "hsl(var(--civic-blue-50))",
            100: "hsl(var(--civic-blue-100))",
            200: "hsl(var(--civic-blue-200))",
            300: "hsl(var(--civic-blue-300))",
            400: "hsl(var(--civic-blue-400))",
            500: "hsl(var(--civic-blue-500))", // Primary Professional Blue
            600: "hsl(var(--civic-blue-600))",
            700: "hsl(var(--civic-blue-700))",
            800: "hsl(var(--civic-blue-800))",
            900: "hsl(var(--civic-blue-900))",
          },
          green: {
            50: "hsl(var(--civic-green-50))",
            100: "hsl(var(--civic-green-100))",
            200: "hsl(var(--civic-green-200))",
            300: "hsl(var(--civic-green-300))",
            400: "hsl(var(--civic-green-400))",
            500: "hsl(var(--civic-green-500))", // Success Green
            600: "hsl(var(--civic-green-600))",
            700: "hsl(var(--civic-green-700))",
            800: "hsl(var(--civic-green-800))",
            900: "hsl(var(--civic-green-900))",
          },
          orange: {
            50: "hsl(var(--civic-orange-50))",
            100: "hsl(var(--civic-orange-100))",
            200: "hsl(var(--civic-orange-200))",
            300: "hsl(var(--civic-orange-300))",
            400: "hsl(var(--civic-orange-400))",
            500: "hsl(var(--civic-orange-500))", // Warning Orange
            600: "hsl(var(--civic-orange-600))",
            700: "hsl(var(--civic-orange-700))",
            800: "hsl(var(--civic-orange-800))",
            900: "hsl(var(--civic-orange-900))",
          },
          red: {
            50: "hsl(var(--civic-red-50))",
            100: "hsl(var(--civic-red-100))",
            200: "hsl(var(--civic-red-200))",
            300: "hsl(var(--civic-red-300))",
            400: "hsl(var(--civic-red-400))",
            500: "hsl(var(--civic-red-500))", // Error Red
            600: "hsl(var(--civic-red-600))",
            700: "hsl(var(--civic-red-700))",
            800: "hsl(var(--civic-red-800))",
            900: "hsl(var(--civic-red-900))",
          },
          grey: {
            50: "hsl(var(--civic-grey-50))",
            100: "hsl(var(--civic-grey-100))",
            200: "hsl(var(--civic-grey-200))",
            300: "hsl(var(--civic-grey-300))",
            400: "hsl(var(--civic-grey-400))",
            500: "hsl(var(--civic-grey-500))",
            600: "hsl(var(--civic-grey-600))",
            700: "hsl(var(--civic-grey-700))",
            800: "hsl(var(--civic-grey-800))",
            900: "hsl(var(--civic-grey-900))",
          },
        },
        // Status colors for issue tracking
        status: {
          reported: "hsl(var(--status-reported))",
          progress: "hsl(var(--status-progress))",
          resolved: "hsl(var(--status-resolved))",
          flagged: "hsl(var(--status-flagged))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in": "fadeIn 0.6s ease-out",
        "slide-up": "slideUp 0.6s ease-out",
        "scale-in": "scaleIn 0.4s ease-out",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "fadeIn": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        "slideUp": {
          from: { 
            opacity: "0",
            transform: "translateY(20px)"
          },
          to: { 
            opacity: "1",
            transform: "translateY(0)"
          },
        },
        "scaleIn": {
          from: { 
            opacity: "0",
            transform: "scale(0.95)"
          },
          to: { 
            opacity: "1",
            transform: "scale(1)"
          },
        },
      },
      boxShadow: {
        'soft': '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
        'medium': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        'large': '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
