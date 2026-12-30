import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { LazyMotion, MotionConfig, domAnimation } from "motion/react";
import App, { preloadCurrentRouteChunk } from "./App";
import { initializeInternalTraffic } from "./analytics";
import "./styles.css";
import "./editorial.css";
import "./consultation.css";
import "./quick-contact.css";
import "./business-card.css";

initializeInternalTraffic();

preloadCurrentRouteChunk().finally(() => {
  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <LazyMotion features={domAnimation}>
        <MotionConfig reducedMotion="user">
          <App />
        </MotionConfig>
      </LazyMotion>
    </StrictMode>,
  );
});
