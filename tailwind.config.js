/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'noun-blue': '#3B82F6',
        'verb-green': '#10B981',
        'modifier-purple': '#8B5CF6',
        'functional-gray': '#6B7280',
      },
    },
  },
  plugins: [],
}
