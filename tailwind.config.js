// Warna dan font Piara. Setelah mengubah kelas di HTML:
// npx tailwindcss@3.4.17 -i tailwind.src.css -o assets/tailwind.css --minify
module.exports = {
  content: ['./*.html', './*/index.html'],
  darkMode: 'class',
  theme: { extend: {
    colors: {
      merek: { 50: '#FFF1E9', 100: '#FFE0D1', 200: '#FFC4AC', 300: '#FFAF93', 400: '#FF9B7A', 500: '#E4572B', 600: '#C2410C', 700: '#A33509', 800: '#7F2A0A', 900: '#5C200A' },
      gold: { 400: '#FFD23F', 600: '#8A5A00' },
      api: '#E4572B',
      kertas: '#FFF6F0',
      tinta: '#2A1A4A',
      malam: '#1C1626',
      'kartu-malam': '#2D2540',
    },
    fontFamily: { sans: ['Nunito', 'system-ui', '-apple-system', '"Segoe UI"', 'sans-serif'] },
  } },
}
