import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { initializeInternalTraffic } from "./analytics";
import "./styles.css";
import "./editorial.css";

initializeInternalTraffic();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
