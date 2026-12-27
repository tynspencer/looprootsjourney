export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      // Type floor (TYP-01): 13px for small labels, 15px for anything you read, 16px for inputs (FRM-14).
      fontSize: {
        xs: ["13px", "18px"],
        sm: ["15px", "21px"],
        base: ["16px", "23px"],
      },
    },
  },
  plugins: [],
};
