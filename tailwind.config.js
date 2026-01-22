module.exports = {
  darkMode: 'class',
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        sage: "#A3B18A",
        mint: "#D8F3DC",
        cream: "#FAF9F6",
        beige: "#EDE6DB",
        brown: "#7F5539",
        gold: "#D4A373",
        olive: "#CCD5AE",
        peach: "#FEC89A"
      },
      animation: {
        'bounce': 'bounce 1s infinite',
      }
    }
  },
  plugins: [],
}
