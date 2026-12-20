import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ThemeProvider, createTheme, CssBaseline } from "@mui/material";
import App from "./App.jsx";
import "./index.css";

const theme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#818cf8" // Мягкий неоново-индиго акцент
    },
    background: {
      default: "#0f172a", // Глубокий тёмно-синий фон (Slate 900)
      paper: "#1e293b"    // Фон карточек и панели фильтров (Slate 800)
    }
  },
  shape: {
    borderRadius: 12
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Arial", sans-serif',
    button: {
      textTransform: "none",
      fontWeight: 600
    }
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          border: "1px solid #334155",
          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.25)",
          transition: "transform 0.15s ease, box-shadow 0.15s ease",
          "&:hover": {
            transform: "translateY(-2px)",
            boxShadow: "0 8px 24px rgba(0, 0, 0, 0.4)"
          }
        }
      }
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          border: "1px solid #334155",
          backgroundImage: "none"
        }
      }
    }
  }
});

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <App />
    </ThemeProvider>
  </StrictMode>
);
