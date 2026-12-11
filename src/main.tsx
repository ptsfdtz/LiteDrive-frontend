import "@ant-design/v5-patch-for-react-19";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";

// Remove passwords persisted by older builds, including on non-login routes.
try {
  window.localStorage.removeItem("rememberedPassword");
} catch {
  // Storage may be unavailable in a restricted browser context.
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
