export const tokens = (mode) => ({
  palette: {
    mode,
    primary: {
      main: mode === "light" ? "#1976d2" : "#90caf9",
    },
    background: {
      default: mode === "light" ? "#f5f5f5" : "#0f172a",
    },
  },
});
