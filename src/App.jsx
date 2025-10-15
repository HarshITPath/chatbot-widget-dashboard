import React from "react";
import LandingPage from "./container/landing";
import { ThemeProvider } from "@mui/material";
import { createTheme } from "./utils/theme";

const App = () => {
  const theme = createTheme();
  return (
    <ThemeProvider theme={theme}>
      <LandingPage />
    </ThemeProvider>
  );
};

export default App;
