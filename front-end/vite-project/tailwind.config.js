const withMT = require("@material-tailwind/react/utils/withMT");

module.exports = withMT({
  content: [
    "../vite-project/index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
});
