/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./*.html" // Thêm dòng này để quét tất cả file html ở thư mục gốc
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}