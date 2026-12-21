import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App, { preloadCurrentRouteChunk } from "./App";
import { initializeInternalTraffic } from "./analytics";
import "./styles.css";
import "./editorial.css";
import "./consultation.css";
import "./business-card.css";

initializeInternalTraffic();

preloadCurrentRouteChunk().finally(() => {
  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
});
