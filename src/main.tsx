import { createRoot } from "react-dom/client";
import BoardProvider from "./components/Shared/Context/BoardContext/BoardContext.tsx";
import { ThemeProvider } from "./components/Shared/Context/ThemeContext/ThemeContext.tsx";
import App from "./App.tsx";
import { ToastProvider } from "./components/Shared/Context/ToastContext/ToastContext.tsx";

createRoot(document.getElementById("root")!).render(
  <ToastProvider>
    <ThemeProvider>
      <BoardProvider>
        <App />
      </BoardProvider>
    </ThemeProvider>
  </ToastProvider>,
);
