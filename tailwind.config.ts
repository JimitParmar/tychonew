import type { Config } from 'tailwindcss'

const config: Config = {
  // This tells Tailwind where to look for your classes
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],

  // The safelist is GONE. We don't need it.
  theme: {
    extend: {
      // ...
    },
  },
  plugins: [
  ],
}

export default config