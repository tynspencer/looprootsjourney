export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      // Type floor (TYP-01): 14px for small labels, 15px for anything you read, 16px for inputs (FRM-14).
      fontSize: {
        xs: ["14px", "20px"],
        sm: ["15px", "21px"],
        base: ["16px", "23px"],
      },
      // Montserrat runs light on screens, so strong text sits at 650. Body text is 550, set in GlobalStyles.
      fontWeight: { semibold: "650" },
    },
  },
  plugins: [],
};
